// Alle inhoud van de quiz. Uitleg per veld staat in README.md.
// Gegenereerd uit docs/quiz.md. Ronde 4 (GeoGuessr) staat daar nog niet ingevuld:
// die heeft hier nog TESTVRAGEN.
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
        { question: 'Hoe vaak won TeamNL goud op de Winterspelen?', answer: '10 keer' },
        { question: 'Hoe oud was Rob Jetten toen hij premier werd?', answer: '38' },
        { question: 'Wat was op Spotify het meest gestreamde nummer van Nederland?', answer: 'Bruno Mars, I Just Might' },
        {
          question: 'Hoeveel vijfde dinsdagen van de maand telde 2026?',
          options: ['3', '4', '5', '6'],
          answer: '4',
          note: '31 maart, 30 juni, 29 september, 29 december',
        },
        { question: 'Wie won de WK-finale, en wie scoorde?', answer: 'Spanje, 1-0 tegen Argentinië, door Ferran Torres' },
        {
          question: 'Wie vertelde Taylor Swift en Travis Kelce op hun bruiloft om elke dag een kusje te geven?',
          options: ['Ed Sheeran', 'Ryan Reynolds', 'Adam Sandler', 'Jason Kelce'],
          answer: 'Adam Sandler',
        },
        {
          question: 'De Ig Nobelprijs voor natuurkunde ging naar een opvallend ontwerp. Wat was het?',
          options: ['een urinoir dat niet spettert', 'een kaas die niet stinkt', 'een paraplu die niet omklapt'],
          answer: 'een urinoir dat niet spettert',
        },
        {
          question: 'Zet deze Thuisbezorgd-gerechten van meest naar minst besteld.',
          options: ['kapsalon döner', 'pizza salami', 'pizza margherita', 'cheeseburger'],
          answer: 'C, D, A, B',
        },
        {
          question: 'Zet op volgorde van vroeg naar laat.',
          options: ['GTA VI komt uit', 'PSV wordt kampioen', 'de zonsverduistering', 'Taylor Swift trouwt'],
          answer: 'B, D, C, A',
        },
        // Reserve: haal de // weg om deze vraag mee te spelen.
        // { question: 'Welk land won het Songfestival?', answer: 'Bulgarije' },
      ],
    },
    {
      type: 'text',
      name: 'In welke maand?',
      intro: 'Schrijf de maand op',
      questions: [
        { question: 'In welke maand vertrok Artemis II naar de maan?', answer: 'april' },
        { question: 'In welke maand trouwde Taylor Swift?', answer: 'juli' },
        { question: 'In welke maand werd Robert Pattinson de nieuwe James Bond?', answer: 'november' },
        { question: 'In welke maand won Bulgarije het Songfestival?', answer: 'mei' },
        { question: 'In welke maand werd Rob Jetten beëdigd als premier?', answer: 'februari' },
        { question: 'In welke maand waren de gemeenteraadsverkiezingen?', answer: 'maart' },
        { question: 'In welke maand zegende de paus de Jezustoren in Barcelona?', answer: 'juni' },
        { question: 'In welke maand verhuisde het station van Vught 136 meter?', answer: 'oktober' },
      ],
    },
    {
      type: 'pixel',
      name: 'Pixelreveal',
      intro: 'Hoe eerder je het ziet, hoe meer punten. Noteer de punten bij je antwoord.',
      questions: [
        { image: 'media/fotos/punch.png', answer: 'Punch' },
        { image: 'media/fotos/pattinson.png', answer: 'Robert Pattinson' },
        { image: 'media/fotos/vondeltoren.png', answer: 'De brand in de Vondelkerk' },
        { image: 'media/fotos/maduro.png', answer: 'Maduro' },
        { image: 'media/fotos/kusama.png', answer: 'Kusama' },
        { image: 'media/fotos/overbeek.png', answer: 'Overbeek' },
        { image: 'media/fotos/extreemrechts.png', answer: 'Extreemrechtse demonstratie' },
        { image: 'media/fotos/paulien.png', answer: 'Paulien' },
        { image: 'media/fotos/munitiefabriek.png', answer: 'Servische munitiefabriek' },
        { image: 'media/fotos/hormuz.png', answer: 'De Straat van Hormuz' },
        { image: 'media/fotos/zonsverduistering.png', answer: 'De zonsverduistering' },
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
