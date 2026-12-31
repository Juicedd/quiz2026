// Alle inhoud van de quiz. Uitleg per veld staat in README.md.
// Dit zijn nu TESTVRAGEN. Vervang ze door de echte vragen uit docs/quiz.md.
window.QUIZ = {
  title: 'Oudjaarsquiz 2026',
  teams: 5, // aantal lege teamvelden bij de start
  midnight: '2027-01-01T00:00:00', // aftellen op het titelscherm
  points: { pixel: [3, 3, 2, 2, 1] }, // punten bij stap 0, 1, 2, 3, 4 en hoger

  // Lopende tekst onderaan de tekstronde. Zet hier geen antwoorden in.
  ticker: [
    'BREAKING: quizmaster weet zelf ook niet alles',
    'Spieken wordt bestraft met oliebollen zonder poedersuiker',
    'Protest indienen kan, maar pas in 2027',
    'Telefoons op tafel, schermpjes naar beneden',
  ],

  rounds: [
    {
      type: 'text',
      name: 'Dit was 2026',
      intro: 'Schrijf je antwoord op',
      questions: [
        {
          question: 'TESTVRAAG 1 (meerkeuze): welke optie is goed?',
          options: ['Optie een', 'Optie twee', 'Optie drie', 'Optie vier'],
          answer: 'Optie twee',
          image: 'media/test-text.jpg',
        },
        {
          question: 'TESTVRAAG 2 (open): hoe heet dit testantwoord?',
          answer: 'Testantwoord',
        },
      ],
    },
    {
      type: 'quote',
      name: 'Wie zei het?',
      intro: 'Wie deed deze uitspraak?',
      questions: [
        { quote: 'Dit is de eerste testquote, lang genoeg om over twee regels te lopen.', answer: 'Testpersoon Een' },
        { quote: 'En dit is testquote nummer twee.', answer: 'Testpersoon Twee' },
      ],
    },
    {
      type: 'pixel',
      name: 'Pixelreveal',
      intro: 'Hoe eerder je het ziet, hoe meer punten. Noteer de punten bij je antwoord.',
      questions: [
        { image: 'media/test-pixel-1.jpg', answer: 'Een eend' },
        { image: 'media/test-pixel-2.jpg', answer: 'Een fiets' },
      ],
    },
    {
      type: 'geo',
      name: 'GeoGuessr',
      intro: 'Waar is dit? Zet een kruisje. Dichtstbij wint 3, dan 2, dan 1.',
      questions: [
        {
          image: 'media/test-geo-1.jpg',
          map: 'media/nederland.jpg',
          bounds: [1.8, 50.6, 9.2, 53.8], // west, zuid, oost, noord
          location: [52.3731, 4.8926], // breedtegraad, lengtegraad
          answer: 'TEST: Amsterdam',
        },
        {
          image: 'media/test-geo-2.jpg',
          map: 'media/wereld.jpg',
          bounds: [-180, -90, 180, 90],
          location: [48.8584, 2.2945],
          answer: 'TEST: Parijs',
        },
      ],
    },
    {
      type: 'audio',
      name: 'AI-liedjes',
      intro: 'Welk nummer is dit? Titel en artiest, 1 punt per stuk.',
      questions: [
        { audio: 'media/test-audio-1.mp3', answer: 'Testliedje Een', artist: 'De Testband' },
        { audio: 'media/test-audio-2.mp3', answer: 'Testliedje Twee', artist: 'De Proefzangers' },
      ],
    },
    {
      type: 'wager',
      name: 'Joost verlaat de Randstad',
      intro: 'Dubbel of niets: zet 1, 2 of 3 punten in. Fout is inzet kwijt!',
      questions: [
        { question: 'TESTVRAAG inzet 1: wat is het goede antwoord?', answer: 'Testantwoord een' },
        {
          question: 'TESTVRAAG inzet 2: welke letter?',
          options: ['Alfa', 'Bravo', 'Charlie'],
          answer: 'Charlie',
        },
      ],
    },
  ],
};
