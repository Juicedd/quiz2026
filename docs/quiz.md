# Oudjaarsquiz 2026

Bron voor quiz-data.js. Elke ronde is een "##"-kop, elke vraag een "###"-kop.
Media staat in ./media. Alles tussen [haken] moet nog ingevuld worden.
Teams staan hier niet in: die voeg je toe in de app.

## Ronde 1: Dit was 2026
type: text

### 1
vraag: Wat is het Van Dale Woord van het Jaar?
opties: A) faaah, B) koeltekaart, C) sloopmelk, D) hittekracht
antwoord: B) koeltekaart


### Reserve
vraag: Welk land won het Songfestival?
antwoord: Bulgarije

## Ronde 2: Wie zei het?
type: quote

### 1
quote: [quote]
antwoord: [naam]

## Ronde 3: Pixelreveal
type: pixel

### 1
beeld: media/[foto].jpg
antwoord: [wie of wat]

## Ronde 4: GeoGuessr
type: geo

### 1
beeld: media/[foto].jpg
kaart: media/[wereld of nederland].jpg
kaartgrenzen: [west, zuid, oost, noord]
locatie: [breedtegraad, lengtegraad]
antwoord: [plaats]

## Ronde 5: AI-liedjes
type: audio

### 1
audio: media/[liedje].mp3
antwoord: [originele titel en artiest]

## Ronde 6: Joost verlaat de Randstad
type: wager

### 1
vraag: [vraag]
antwoord: [antwoord]