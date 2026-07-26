// ★ EDIT THIS FILE ONLY ★

const content = {
  // --- Background music ---
  // Put your .mp3 file in public/music/ and set the filename here
  // Set to null to hide the music button
  music: '/music/music.mp3',

  welcome: {
    greeting: 'hello ',
    name: 'my love',
    question: 'would you like to open your gift?',
    yesButton: 'YES PLEASE',
    noButton: 'NO THANKS',
  },

  noThanks: {
    message: "i promise you'll like it",
    tryAgainButton: 'TRY AGAIN',
  },

  menu: {
    title: 'pick a gift',
    subtitle: 'choose one to open ↓',
    items: [
      { id: 'memories', icon: '📸', label: 'Captured\nMemories' },
      { id: 'flowers',  icon: '🌷', label: 'Virtual\nFlowers'   },
      { id: 'song',   icon: '🎵', label: 'our\nsong'       },
      { id: 'letter',   icon: '💌', label: 'Love\nLetter'       },
      
    ],
  },

  memories: {
    title: 'our memories',
    returnButton: 'RETURN',
    images: [
      { src: '/images/memory1.jpg', label: '❤️',    tag: 'my fav' },
      { src: '/images/memory2.jpg', label: '❤️',  tag: 'cute'   },
      { src: '/images/memory3.jpg', label: '❤️', tag: 'forever' },
      { src: '/images/memory4.jpg', label: '❤️',       tag: 'love'   },
      { src: '/images/memory5.jpg', label: '❤️', tag: 'always'  },
      { src: '/images/memory6.jpg', label: '❤️',    tag: 'mine'   },
    ],
  },

  

  flowers: {
    title: 'for you',
    returnButton: 'RETURN',
    flowerName: 'TULIP',
    flowerSubtitle: 'just like you — rare & beautiful',
    poems: [
      '"I will always be here for you.❣️"',
      `"You're the only one for me.❣️"`,
      '"I love the way you look at me."❣️',
      `" You're the person I want to spend my life with."❣️`,
      `" You're my safe place."❣️`,
      '"I love the way you kiss me."❣️',
      `"i'll always be here for u, i promise."❣️`,
      `"the world is beutiful because you're in it."❣️`,
    ],
  },

  song: {
    title: 'our song',
    returnButton: 'RETURN',
    // Put your .mp3 in public/music/ and update this path:
    audioSrc: '/music/music.mp3',
    remindsText: 'this song always makes me think of you',
    songTitle: 'our song',
    artist: 'for you 🎵',
    highlight: 'every lyric feels like us 💕',
  },

  letter: {
    title: 'a letter',
    returnButton: 'RETURN',
    message: `  Happy Birthday, Hayawi.💙
"I hope your day is filled with happiness, laughter, and everything you wish for. Thank you for being such an important part of my life. You truly mean the world to me.

Thank you for being kind, caring, and full of love. You mean so much to me, and I’ll always be here to support you, love you, and do my best to make you smile. I can’t wait to make more memories with you, laugh with you, and grow together.

You deserve all the happiness in the world today and always. I hope this year brings you success, good health, and countless beautiful moments.

Thank you for listening to all my stories and random thoughts. Thank you for always being there whenever I need someone to talk to.

Words will never be enough to express how grateful I am to have you in my life. I’ll always be here for you whenever you need someone by your side.

I love you more than words could ever explain.

Happy Birthday once again, Hayawi. 💙🎂"`,
    signoff: 'with all my love,',
    signature: 'Malak 💙',
  },


}

export default content
