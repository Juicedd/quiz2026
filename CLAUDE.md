## Agent skills

### Issue tracker

Issues and specs are local markdown files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.


# Frontend Design

Make it very over-the-top and extravagant. Try to take everything to a high level of rediculousness.

# Oudjaarsquiz

- Offline app, runs from file://. No server, no CDN.
- Design: follow DESIGN.md when changing UI.
- Content: quiz.md is the source. Regenerate quiz-data.js from it,
  only when I ask. Never invent questions or answers.
- UI text in Dutch.