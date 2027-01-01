export interface StarMemory {
  id: string;
  title: string;
  subtitle: string;
  message: string;
  /** Percentage coordinates (0-100) inside the constellation sky */
  x: number;
  y: number;
  size: 'sm' | 'md' | 'lg';
}

export interface LoveReason {
  id: string;
  frontLabel: string;
  title: string;
  message: string;
  accent: 'pink' | 'lavender' | 'gold';
}

export interface YearWish {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface PhotoMemory {
  id: string;
  /** Place your photo in public/media/photos/ and reference it like '/media/photos/memory-1.jpg' */
  src: string;
  caption: string;
  dateLabel: string;
  note: string;
  fallbackGradient: string;
}

export const siteContent = {
  recipientName: 'Ctei',
  year: '2027',

  opening: {
    eyebrow: 'Midnight • January 1, 2027',
    headline: 'Happy New Year, Ctei ❤️',
    subtitle: 'Another year, another chance to make beautiful memories together.',
    buttonLabel: 'Open Your Surprise ✨',
  },

  loveLetter: {
    sectionEyebrow: 'A Letter For You',
    sectionTitle: 'Written under the midnight sky',
    dateLabel: 'January 1, 2027',
    /**
     * Edit the paragraphs of your love letter below.
     * Each string in the array is rendered as a paragraph in the typewriter reveal.
     */
    paragraphs: [
      'Dear Ctei,',
      'As another year begins, I want you to know how special you are to me.',
      "I don't know what this year has planned for us, but I hope it brings you happiness, beautiful memories, success and countless reasons to smile.",
      "Thank you for being part of my life. I hope we continue growing together, laughing together, supporting each other and creating memories that we'll look back on someday.",
      'No matter what this year brings, I hope you never forget how much you mean to me.',
      "Here's to another year of us.",
      'With love ❤️',
    ],
    replayLabel: 'Read again',
    skipLabel: 'Show full letter',
  },

  universe: {
    sectionEyebrow: 'Our Little Universe',
    sectionTitle: 'Every star holds a piece of us',
    sectionSubtitle:
      'Tap any glowing star in our night sky to reveal a quiet thought meant only for you, Ctei.',
    stars: [
      {
        id: 'star-1',
        title: 'Your Laugh',
        subtitle: 'Brightest Constellation',
        message:
          'Even on the longest days, hearing you laugh turns everything warm and effortless again.',
        x: 18,
        y: 28,
        size: 'lg',
      },
      {
        id: 'star-2',
        title: 'Quiet Moments',
        subtitle: 'Midnight Orbit',
        message:
          'My favorite place to be is nowhere special — just wherever you happen to be sitting beside me.',
        x: 46,
        y: 20,
        size: 'md',
      },
      {
        id: 'star-3',
        title: 'The Way You Care',
        subtitle: 'Soft Pink Nebula',
        message:
          'You notice the little things nobody else sees, and you make everyone around you feel understood.',
        x: 76,
        y: 26,
        size: 'lg',
      },
      {
        id: 'star-4',
        title: 'Late Night Talks',
        subtitle: 'Starlight Echo',
        message:
          'Hours feel like minutes whenever we talk about everything and nothing at all.',
        x: 30,
        y: 66,
        size: 'md',
      },
      {
        id: 'star-5',
        title: 'Your Strength',
        subtitle: 'Golden North Star',
        message:
          'I admire how gracefully you keep going, dreaming, and shining in your own way.',
        x: 62,
        y: 58,
        size: 'lg',
      },
      {
        id: 'star-6',
        title: '2027 Together',
        subtitle: 'New Horizon',
        message:
          'Three hundred and sixty-five new pages waiting for our favorite stories.',
        x: 84,
        y: 72,
        size: 'sm',
      },
    ] as StarMemory[],
  },

  reasons: {
    sectionEyebrow: 'Reasons I Love You',
    sectionTitle: 'Tap a card to turn it over',
    sectionSubtitle:
      'A few of the countless reasons you make my world brighter, Ctei.',
    cards: [
      {
        id: 'reason-1',
        frontLabel: '01 • Your Smile',
        title: 'It lights up every room',
        message:
          'The moment you smile, all the noise fades out. It is still my favorite sight in the world.',
        accent: 'pink',
      },
      {
        id: 'reason-2',
        frontLabel: '02 • Your Kindness',
        title: 'Softness with real strength',
        message:
          'You carry so much warmth and patience, and it inspires me to be gentler and better every day.',
        accent: 'lavender',
      },
      {
        id: 'reason-3',
        frontLabel: '03 • Our Humor',
        title: 'Inside jokes & silly laughs',
        message:
          'Nobody else makes me laugh the way you do — even over the smallest, most random things.',
        accent: 'gold',
      },
      {
        id: 'reason-4',
        frontLabel: '04 • Your Presence',
        title: 'You feel like home',
        message:
          'With you, I never have to pretend. Being beside you is where I can always breathe easy.',
        accent: 'pink',
      },
      {
        id: 'reason-5',
        frontLabel: '05 • Your Dreams',
        title: 'Cheering for everything you do',
        message:
          'Watching you chase what matters to you makes me prouder than words can ever say.',
        accent: 'gold',
      },
      {
        id: 'reason-6',
        frontLabel: '06 • Simply You',
        title: 'Every little detail',
        message:
          'From your voice to your thoughtfulness, I love who you are — today, tomorrow, and all through 2027.',
        accent: 'lavender',
      },
    ] as LoveReason[],
  },

  wishes: {
    sectionEyebrow: 'A Year Of Wishes',
    sectionTitle: 'What I wish for you in 2027',
    sectionSubtitle:
      'Click each wish or reveal them all — every single one is sent with all my heart.',
    items: [
      {
        id: 'wish-1',
        number: '01',
        title: 'Mornings that start with peace',
        description:
          'May your days begin gently, with light in your heart and nothing heavy on your mind.',
      },
      {
        id: 'wish-2',
        number: '02',
        title: 'Proud milestones & quiet wins',
        description:
          'May every goal you work toward open doors that surprise even you.',
      },
      {
        id: 'wish-3',
        number: '03',
        title: 'Laughter that leaves us breathless',
        description:
          'More spontaneous adventures, late-night snacks, and moments we talk about for years.',
      },
      {
        id: 'wish-4',
        number: '04',
        title: 'Strength whenever days feel heavy',
        description:
          'And whenever you need a hand to hold, mine will always be right there.',
      },
      {
        id: 'wish-5',
        number: '05',
        title: 'Endless reasons to feel loved',
        description:
          'May you always feel as cherished, seen, and adored as you truly are, Ctei.',
      },
    ] as YearWish[],
  },

  memories: {
    sectionEyebrow: 'Our Memories',
    sectionTitle: 'Moments worth keeping forever',
    sectionSubtitle:
      'Place our favorite photos in public/media/photos/ and they will appear right here.',
    items: [
      {
        id: 'mem-1',
        src: '/media/photos/memory-1.jpg',
        caption: 'Our favorite golden hour',
        dateLabel: 'Chapter I',
        note: 'Add memory-1.jpg in public/media/photos/ to display your photo here.',
        fallbackGradient: 'from-[#2e174f] via-[#51205e] to-[#141738]',
      },
      {
        id: 'mem-2',
        src: '/media/photos/memory-2.jpg',
        caption: 'The day we couldn’t stop laughing',
        dateLabel: 'Chapter II',
        note: 'Add memory-2.jpg in public/media/photos/ to display your photo here.',
        fallbackGradient: 'from-[#171b45] via-[#3c2459] to-[#4b1f48]',
      },
      {
        id: 'mem-3',
        src: '/media/photos/memory-3.jpg',
        caption: 'Under the city lights',
        dateLabel: 'Chapter III',
        note: 'Add memory-3.jpg in public/media/photos/ to display your photo here.',
        fallbackGradient: 'from-[#121636] via-[#2a1f4d] to-[#56333d]',
      },
      {
        id: 'mem-4',
        src: '/media/photos/memory-4.jpg',
        caption: 'Just us, exactly as we are',
        dateLabel: 'Chapter IV',
        note: 'Add memory-4.jpg in public/media/photos/ to display your photo here.',
        fallbackGradient: 'from-[#251845] via-[#3d1f54] to-[#13183b]',
      },
    ] as PhotoMemory[],
  },

  promise: {
    sectionEyebrow: 'A Promise For 2027',
    quote:
      'I promise to keep choosing you in the small moments and the big ones — to listen, to celebrate your light, to stand beside you through every season, and to never let a day pass without reminding you how deeply you are loved, Ctei.',
    signature: 'Always yours, into 2027 and beyond ❤️',
  },

  finalSurprise: {
    sectionEyebrow: 'One Last Thing',
    sectionTitle: 'A midnight gift for you, Ctei',
    closedPrompt: 'Tap the gift box to open your final surprise',
    buttonLabel: 'Open Gift Box ✨',
    revealedTitle: 'My Favorite Part of 2027 Is You',
    revealedMessage:
      'No matter where this year takes us, having you in my life is already the greatest gift I could ever ask for. Thank you for being my favorite person, my calm, and my happiest adventure. Happy New Year, Ctei — I love you endlessly.',
    replayFireworksLabel: 'Celebrate Again 🎆',
  },

  music: {
    /**
     * Place your own royalty-free or personal MP3/OGG/WAV file at:
     * public/media/music/our-song.mp3
     * If no file is present, a soft ambient midnight music-box melody plays gently as a fallback.
     */
    audioSrc: '/media/music/our-song.mp3',
    trackTitle: 'Midnight With Ctei',
    playLabel: 'Play Music',
    pauseLabel: 'Pause Music',
  },
};
