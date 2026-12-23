/**
 * The reels shown on /social-reels, and the first three on the homepage.
 * Hand-picked 2026 work, in display order. Vertical 9:16 videos on Mux.
 * posterTime is the second of the video used as the cover; pick a clean frame.
 */
export type RecentReel = {
  playbackId: string;
  title: string;
  event: string;
  posterTime: number;
  /** Page on this site with the rest of that event's work. */
  href: string;
};

export const RECENT_REELS: RecentReel[] = [
  {
    playbackId: 'K5D01Q34ElVV3BFSapoaLn52qJLoPOdpnJ302kvmnmqXI',
    title: 'Why Marines Cut the Cake With a Sword',
    event: 'MAG-41 Marine Corps Ball',
    posterTime: 2,
    href: '/corporate/marine-corps-ball/mag-41-marine-corps-ball-2026',
  },
  {
    playbackId: 'fR02WcJhYLN02QblX8j016Dr93OTwGFSQww2ZXYmmxnOJk',
    title: 'WeebCon 2026 Recap',
    event: 'WeebCon 2026',
    posterTime: 5,
    href: '/work/weebcon-2026',
  },
  {
    playbackId: '9VgBFm74t92Wqv9CTBQ3onXfVH4rAHlzJqFjnFOaeLo',
    title: 'The Recap Reel',
    event: 'Texas Haunters Convention 2026',
    posterTime: 1,
    href: '/work/2026-texas-haunters-convention',
  },
  {
    playbackId: 'or6d6NLivpQUAheY6yd8oN7QePn0101zXNhbYitRDI6qA',
    title: 'Behind the Camera at VidSummit',
    event: 'VidSummit 2026',
    posterTime: 8,
    href: '/work/vidsummit-2026',
  },
  {
    playbackId: 'HVZNIEltVx527eiR01eXsiTGWFagsxTj55rhGI2HKLQM',
    title: '102-Year-Old Marine: “I Love the Corps”',
    event: '2nd Battalion, 14th Marines Ball',
    posterTime: 28,
    href: '/corporate/marine-corps-ball/2nd-battalion-14th-marines-ball-2026',
  },
  {
    playbackId: 'nxWOezR4012skWQLP2SC5AZ702m6W2eUCR7UvD9saD1Oo',
    title: 'Daredevil Times Two',
    event: 'Otaku Odyssey 2026',
    posterTime: 4,
    href: '/work/otaku-odyssey-2026',
  },
  {
    playbackId: 'RTgjJ00KyTER01F9x6Sv022fL96bDsIX02pnm2kjoKVzFNE',
    title: 'The Marine Corps Turns 251',
    event: 'VMGR-234 “Rangers” Marine Corps Ball',
    posterTime: 10,
    href: '/corporate/marine-corps-ball/vmgr-234-rangers-marine-corps-ball-2026',
  },
  {
    playbackId: 'v601rdb2XCz6bUjL4xCsz7KVLZQxvcbmlCLUNXC1Sphw',
    title: 'The Scare Zone',
    event: 'Texas Haunters Convention 2026',
    posterTime: 15,
    href: '/work/2026-texas-haunters-convention',
  },
  {
    playbackId: 'uvMFAIdwtUF2GA1Lrhouq3RZfTrA01lhaxA18sldz3HY',
    title: 'What We Filmed vs. What You See',
    event: 'VidSummit 2026',
    posterTime: 12,
    href: '/work/vidsummit-2026',
  },
  {
    playbackId: 'PPIhBvSKL1xRgS0102e1fDr3j01QZL4Uinz60101eooPPRxI',
    title: 'Iwo Jima, Re-Created on Stage',
    event: '2nd Battalion, 14th Marines Ball',
    posterTime: 21,
    href: '/corporate/marine-corps-ball/2nd-battalion-14th-marines-ball-2026',
  },
  {
    playbackId: 'rdV8bldopwvMloyjhuLFzNKF500MmUlxabEZlbiotLV8',
    title: 'Why Kids Never Want to Leave',
    event: 'Spec promo · Six Flags Over Texas',
    posterTime: 12,
    href: '/corporate/promos',
  },
  {
    playbackId: 'h5tGEzmBGLlxmCXNakkYvBKOyuvUaPlFEL8VlQE2xDs',
    title: '“This Is America’s MAG”',
    event: 'MAG-41 Marine Corps Ball',
    posterTime: 6,
    href: '/corporate/marine-corps-ball/mag-41-marine-corps-ball-2026',
  },
];
