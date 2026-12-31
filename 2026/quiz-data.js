// Alle inhoud van de quiz. Uitleg per veld staat in README.md.
// Gegenereerd uit docs/quiz.md. Rondes 2, 3 en 4 staan daar nog niet ingevuld:
// die hebben hier nog TESTVRAGEN.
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
          question: 'Wat is het Van Dale Woord van het Jaar?',
          options: ['faaah', 'koeltekaart', 'sloopmelk', 'hittekracht'],
          answer: 'koeltekaart',
        },
        // Reserve: haal de // weg om deze vraag mee te spelen.
        // { question: 'Welk land won het Songfestival?', answer: 'Bulgarije' },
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
          map: 'media/nederland.png',
          bounds: [3.0, 50.7, 7.4, 53.7], // west, zuid, oost, noord
          location: [52.3731, 4.8926], // breedtegraad, lengtegraad
          answer: 'TEST: Amsterdam',
        },
        {
          image: 'media/test-geo-2.jpg',
          map: 'media/wereld.png',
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
        // Demovraag
        { audio: 'media/liedjes/bohemian-rhapsody.mp3', answer: 'Bohemian Rhapsody', artist: 'Queen' },
        { audio: 'media/liedjes/i-just-might.mp3', answer: 'I just might', artist: 'Bruno Mars' },
        { audio: 'media/liedjes/man-i-need.mp3', answer: 'Man I need', artist: 'Olivia Dean' },
        { audio: 'media/liedjes/where-is-my-husband.mp3', answer: 'WHERE IS MY HUSBAND!', artist: 'Raye' },
        { audio: 'media/liedjes/lush-life.mp3', answer: 'Lush Life', artist: 'Zara Larsson' },
        { audio: 'media/liedjes/fate-of-ophelia.mp3', answer: 'The Fate of Ophelia', artist: 'Taylor Swift' },
        { audio: 'media/liedjes/moet-dat-nou.mp3', answer: 'Moet Dat Nou', artist: 'Robert van Hemert, Donnie' },
        { audio: 'media/liedjes/end-of-beginning.mp3', answer: 'End of Beginning', artist: 'Djo' },
        { audio: 'media/liedjes/billie-jean.mp3', answer: 'Billie Jean', artist: 'Michael Jackson' },
      ],
    },
    {
      type: 'wager',
      name: 'Joost verlaat de Randstad',
      intro: 'Dubbel of niets: zet 1, 2 of 3 punten in. Fout is inzet kwijt!',
      questions: [
        {
          question: "hoeveel katten foto's heeft joost van rietje genomen sinds haar komst?",
          answer: '[antwoord nog invullen]',
        },
      ],
    },
  ],
};
