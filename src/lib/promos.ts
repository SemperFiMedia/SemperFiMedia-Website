/** YouTube videos shown as click-to-play cards. Six Flags did not hire us: name the park as the location only. */
export type YouTubeVideo = {
  title: string;
  youtubeId: string;
  shortId: string;
  category: string;
  blurb: string;
  alt: string;
  duration: string; // ISO 8601
};

export const VIDEOS_UPLOAD_DATE = '2026-12-22';

export const SIX_FLAGS_PROMOS: YouTubeVideo[] = [
  {
    title: 'Every Big Ride at Six Flags Over Texas in 30 Seconds',
    youtubeId: 'HbPaJOs4s8w',
    shortId: 'x_DMh5UCPPE',
    category: 'Theme park / commercial',
    blurb:
      'One finger on the dispatch button, then every big ride at Six Flags Over Texas in 30 seconds.',
    alt: 'Roller coaster train full of screaming riders blasting past the camera at Six Flags Over Texas',
    duration: 'PT32S',
  },
  {
    title: 'Not a Coaster Person? Six Flags Over Texas Is Still for You',
    youtubeId: 'uYz-B-brwak',
    shortId: 'XAIfP-h4hw0',
    category: 'Theme park / commercial',
    blurb:
      'Funnel cakes, carnival games, the carousel and Bugs Bunny: the park for the rest of us.',
    alt: 'Bugs Bunny costumed character throwing his arms up outside a building at Six Flags Over Texas',
    duration: 'PT33S',
  },
];

/** Wicked Ways, a Halestorm tribute band, filmed at Six Flags Over Texas. Not "live recordings". */
export const WICKED_WAYS_VIDEOS: YouTubeVideo[] = [
  {
    title: 'Wicked Ways: Back From The Dead (Halestorm tribute)',
    youtubeId: 'ZDgLxZ0lgKk',
    shortId: 'Qxj2j-kXzuQ',
    category: 'Live music / concert',
    blurb:
      'Wicked Ways, the Halestorm tribute band, closing out Back From The Dead at Six Flags Over Texas.',
    alt: 'Wicked Ways singer belting into the mic with one arm raised under strings of stage lights',
    duration: 'PT36S',
  },
  {
    title: 'Wicked Ways: Love Bites (So Do I) (Halestorm tribute)',
    youtubeId: '4PJGc-EscG8',
    shortId: 'fh1hx__XY7w',
    category: 'Live music / concert',
    blurb: 'Wicked Ways on Love Bites (So Do I) under the midway lights at Six Flags Over Texas.',
    alt: 'Wicked Ways singer screaming a line with her arm stretched out under the midway lights',
    duration: 'PT36S',
  },
];
