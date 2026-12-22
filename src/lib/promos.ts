/** YouTube videos shown as click-to-play cards. Six Flags did not hire us: name the park as the location only. */
export type YouTubeVideo = {
  title: string;
  youtubeId: string;
  /** Vertical Short of the same piece, if there is one. */
  shortId?: string;
  category: string;
  blurb: string;
  alt: string;
  duration: string; // ISO 8601
  /** YouTube publish date; defaults to VIDEOS_UPLOAD_DATE. */
  uploadDate?: string;
  /** Our own poster under /public, used instead of YouTube's thumbnail. */
  poster?: string;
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

/** Summer 2023 DJ pool parties at The Village apartments, Dallas (NUTRL Vodka was a sponsor). */
export const VILLAGE_PARTY_VIDEOS: YouTubeVideo[] = [
  {
    title: 'Memorial Day Pool Party at The Village, Dallas',
    youtubeId: 'MqF8aFdRkbA',
    category: 'DJ pool party · 100K+ views on YouTube',
    blurb:
      'A DJ, a packed pool and a Memorial Day crowd at The Village in Dallas. Our most-watched party film.',
    alt: 'A packed pool of guests at the Memorial Day pool party at The Village, Dallas',
    duration: 'PT3M12S',
    uploadDate: '2023-07-09',
    poster: '/images/village/memorial-day-pool-party.webp',
  },
  {
    title: 'NUTRL Vodka Pool Party at The Village, Dallas',
    youtubeId: 'P1JcOKjcIAM',
    category: 'DJ pool party · Brand sponsor',
    blurb: 'The NUTRL Vodka pool party at The Village: the DJ, the crowd and the sponsor’s product in the shot.',
    alt: 'A guest raising a NUTRL Vodka can in the pool at The Village, Dallas',
    duration: 'PT1M1S',
    uploadDate: '2023-07-09',
    poster: '/images/village/nutrl-vodka-pool-party.webp',
  },
  {
    title: 'July 4th Pool Party Promo at The Village Apartments',
    youtubeId: 'SEL0A57zZF4',
    category: 'Event promo · DJ pool party',
    blurb: 'A 47-second promo for The Village’s July 4th pool party, cut from the summer’s party footage.',
    alt: 'July 4th Pool Party, Village in Dallas title card over the crowd in the pool',
    duration: 'PT47S',
    uploadDate: '2023-07-09',
    poster: '/images/village/july-4th-pool-party.webp',
  },
];

/** Vertical DJ clips from the same Village parties. */
export const VILLAGE_PARTY_SHORTS = [
  { id: 'FczXSofEP_c', title: 'Summer Vibez: a DJ performance at The Village Apartments' },
  { id: 'VrHGCeByapk', title: 'Music, dance and celebration at The Village Apartments' },
];
