// Run with: node --test   (from the 2026 folder)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const source = html.match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
const L = new Function(source + '; return Logic;')();

test('distance from Amsterdam to Paris is about 430 km', () => {
  const km = L.haversineKm([52.3676, 4.9041], [48.8566, 2.3522]);
  assert.ok(Math.abs(km - 430) < 5, String(km));
});

test('a click on the map becomes a latitude and longitude within the bounds', () => {
  assert.deepEqual(L.pointFromClick(0.5, 0.5, [-180, -90, 180, 90]), [0, 0]);
  assert.deepEqual(L.pointFromClick(0, 0, [3, 50, 7, 54]), [54, 3]);
  assert.deepEqual(L.positionOnMap([50, 7], [3, 50, 7, 54]), { x: 1, y: 1 });
});

test('closest team gets 3, then 2, then 1, and no guess gets nothing', () => {
  assert.deepEqual(L.geoAwards({ a: 900, b: 10, c: 50, d: 2000, e: null }), { b: 3, c: 2, a: 1 });
});

test('teams that tie share the higher points and the next place is skipped', () => {
  assert.deepEqual(L.geoAwards({ a: 10, b: 10, c: 50, d: 60 }), { a: 3, b: 3, c: 1 });
});

const scores = s => Object.fromEntries(s.teams.map(t => [t.id, t.score]));

test('revealing the same geo question twice never counts its points twice', () => {
  const s = L.newState(['A', 'B']);
  const [a, b] = s.teams.map(t => t.id);
  s.teams[0].score = 5; // typed in by the host
  L.applyAward(s, 'r1q1', { [a]: 3, [b]: 2 });
  L.applyAward(s, 'r1q1', { [a]: 3, [b]: 2 });
  assert.deepEqual(scores(s), { [a]: 8, [b]: 2 });
  L.applyAward(s, 'r1q1', { [b]: 3 }); // a pin was moved
  assert.deepEqual(scores(s), { [a]: 5, [b]: 3 });
});

test('the ranking is highest first and ties share a place', () => {
  const s = L.newState(['A', 'B', 'C']);
  [4, 9, 4].forEach((n, i) => { s.teams[i].score = n; });
  assert.deepEqual(L.ranking(s.teams).map(r => [r.name, r.place]), [['B', 1], ['A', 2], ['C', 2]]);
});

test('each round runs intro, questions, answers, scoreboard', () => {
  const quiz = { rounds: [{ type: 'text', questions: [{}, {}] }] };
  assert.deepEqual(L.buildSlides(quiz).map(s => s.key),
    ['title', 'teams', 'r0.intro', 'r0.q0', 'r0.q1', 'r0.pens', 'r0.a0', 'r0.a1', 'r0.scores', 'winner']);
});

test('a saved game is restored with position and scores', () => {
  const s = L.newState(['A']);
  s.pos = 'r0.q1';
  s.teams[0].score = 7;
  const back = L.loadState(JSON.stringify(s), 5);
  assert.equal(back.pos, 'r0.q1');
  assert.deepEqual(back.teams, s.teams);
});

test('nothing saved, or a damaged save, starts a new game with empty team names', () => {
  for (const saved of [null, '{broken', '{"v":99}', '[]']) {
    const s = L.loadState(saved, 5);
    assert.equal(s.pos, 'title');
    assert.equal(s.teams.length, 5);
    assert.equal(new Set(s.teams.map(t => t.id)).size, 5);
  }
});

test('a pixel question is worth less after each sharpen step', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5].map(step => L.pixelPoints(step, [3, 3, 2, 2, 1])), [3, 3, 2, 2, 1, 1]);
});
