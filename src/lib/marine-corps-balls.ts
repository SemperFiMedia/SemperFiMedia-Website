/**
 * Marine Corps Birthday Balls (251st birthday, 2026) and the 2025 birthday ceremony we filmed. All videos are on the
 * Semper Fi Media YouTube channel. Shorts with a future publishAt are scheduled
 * private uploads: pages hide them until that time.
 */
export type BallShort = { id: string; title: string; publishAt: string };

export type MarineCorpsBall = {
  slug: string;
  unit: string;
  shortUnit: string;
  /** Page heading and card title. */
  name: string;
  metaTitle: string;
  /** e.g. "251st Marine Corps birthday". */
  occasion: string;
  when: string;
  where: string;
  film: { id: string; title: string; duration: string; length: string; publishAt: string };
  metaDescription: string;
  intro: string[];
  highlights: string[];
  shorts: BallShort[];
};

export const MARINE_CORPS_BALLS: MarineCorpsBall[] = [
  {
    slug: '2nd-battalion-14th-marines-ball-2026',
    unit: '2nd Battalion, 14th Marines',
    shortUnit: '2/14',
    name: '2nd Battalion, 14th Marines Marine Corps Birthday Ball',
    metaTitle: '2/14 Marine Corps Ball 2026 | 251st Birthday Film',
    occasion: '251st Marine Corps birthday',
    when: '21 November 2026',
    where: 'Dallas–Fort Worth, Texas',
    film: {
      id: 'UT0OALTGZzg',
      title: '102-Year-Old Iwo Jima Veteran | 251st Marine Corps Birthday Ball',
      duration: 'PT7M15S',
      length: '7:15',
      publishAt: '2026-12-09T03:57:32Z',
    },
    metaDescription:
      'Marine Corps Ball videography: the 2nd Battalion, 14th Marines 251st Marine Corps Birthday Ball, a 7-minute film and 15 Shorts. Filmed by Semper Fi Media, Dallas–Fort Worth.',
    intro: [
      'The 251st Marine Corps Birthday Ball of 2nd Battalion, 14th Marines, filmed on 21 November 2026. The oldest Marine in the room was Cpl Don Graves: 102 years old, a flamethrower on Iwo Jima, and still telling the room, "I love the Marine Corps, and we\'ve got to keep our tradition going."',
      'We delivered a full 7-minute film of the night, then cut 15 vertical Shorts from the same footage: the speeches, the history pageant and the cake ceremony, each one built to post on its own.',
    ],
    highlights: [
      '"Sound, attention!" and a happy birthday to every Marine in the room',
      'A live pageant of Marine Corps history, from the Continental Marines of 1775 to the flag raising on Iwo Jima',
      'A 102-year-old Iwo Jima veteran in his own words',
      'The cake ceremony: the oldest Marine passes the first piece to the youngest',
    ],
    shorts: [
      { id: 'jLFBQpM5Ur4', title: '102-Year-Old Marine: "You Don\'t Know What This Means to Me"', publishAt: '2026-12-12T01:00:00Z' },
      { id: 'sloZ4pV1-6E', title: 'Why the Germans Called the Marines "Devil Dogs"', publishAt: '2026-12-13T01:00:00Z' },
      { id: 'iqHtfezf46g', title: '"They\'re Mine." The First Sergeant Who Had His Lieutenants\' Backs', publishAt: '2026-12-14T01:00:00Z' },
      { id: 'Uhg4BKN6izc', title: 'Iwo Jima Re-Created on Stage, With a 102-Year-Old Iwo Jima Marine in the Room', publishAt: '2026-12-15T01:00:00Z' },
      { id: 'q-fKFkbRg-g', title: '"It\'s Still in My Record Today": A Colonel\'s Page 11 Story', publishAt: '2026-12-16T01:00:00Z' },
      { id: 'Bz8NdsGcQNM', title: '"We Wanted to Go": Enlisted at 17, Flamethrower on Iwo Jima, Now 102', publishAt: '2026-12-17T01:00:00Z' },
      { id: '3abnNDJHg_U', title: '"Retreat, Hell": The Chosin Reservoir Story', publishAt: '2026-12-18T01:00:00Z' },
      { id: '81LO13jWCt8', title: '"What\'s the Liberty Plan?" A Colonel\'s Question for Every Battalion', publishAt: '2026-12-19T01:00:00Z' },
      { id: 'QN5R93w6w6E', title: 'Oldest Marine in the Room: 102. The Birthday Cake Tradition', publishAt: '2026-12-20T01:00:00Z' },
      { id: 'JbcrMcZ6_jM', title: 'From Tun Tavern to Tripoli: The Marine Corps Story Since 1775', publishAt: '2026-12-21T01:00:00Z' },
      { id: 'Oa8r_LVVpa4', title: '"I Miss You Terribly": A Retired Colonel to the Marines', publishAt: '2026-12-22T01:00:00Z' },
      { id: 'IDyCZ_881bo', title: '102-Year-Old Marine Remembers His First Day of Boot Camp', publishAt: '2026-12-23T01:00:00Z' },
      { id: 'McRtaOH9QLw', title: 'From Desert Storm to Fallujah: The Few. The Proud.', publishAt: '2026-12-24T01:00:00Z' },
      { id: 'jO4FwAFJw9E', title: '"You\'re All a Part of That Legacy": A Battalion Commander\'s Ball Speech', publishAt: '2026-12-25T01:00:00Z' },
      { id: 'KXrGMSGpgm8', title: 'Happy 251st Birthday, Marines: How the 2/14 Ball Opened', publishAt: '2026-12-26T01:00:00Z' },
    ],
  },
  {
    slug: 'mag-41-marine-corps-ball-2026',
    unit: 'Marine Aircraft Group 41 (MAG-41)',
    shortUnit: 'MAG-41',
    name: 'MAG-41 Marine Corps Birthday Ball',
    metaTitle: 'MAG-41 Marine Corps Ball 2026 | 251st Birthday Film',
    occasion: '251st Marine Corps birthday',
    when: 'November 2026',
    where: 'Fort Worth, Texas',
    film: {
      id: 'qQDYfhA7so0',
      title: 'We Stand Free Because of Them | MAG-41 Marine Corps Birthday Ball 2026',
      duration: 'PT3M36S',
      length: '3:36',
      publishAt: '2026-11-26T03:29:50Z',
    },
    metaDescription:
      'MAG-41 Marine Corps Birthday Ball 2026 in Fort Worth: the full film plus 16 Shorts for the 251st Marine Corps birthday. Military ball videography by Semper Fi Media.',
    intro: [
      'One night with Marine Aircraft Group 41 for the 251st Marine Corps birthday in Fort Worth. The Fallen Comrades table, a live Taps, the Commandant\'s birthday message and a ballroom answering "HOORAH."',
      'We delivered the full film, a vertical cut of it, and 15 more Shorts from the same night: the traditions, the speeches and the shout-outs, each ready to post on its own.',
    ],
    highlights: [
      'The Fallen Comrades table, the Purple Heart and a live Taps',
      'The colors presented as the ballroom stands at attention',
      'The Commandant\'s 251st birthday message',
      'The cake cutting with the Mameluke sword, oldest Marine to youngest',
    ],
    shorts: [
      { id: 'vUTeHWKJA-s', title: 'We Stand Free Because of Them (vertical cut)', publishAt: '2026-11-26T16:04:23Z' },
      { id: 'Jc5y8VM6I0M', title: 'Why Marines Cut the Cake With a Sword and Pass It to the Youngest', publishAt: '2026-12-12T04:00:00Z' },
      { id: 'Cv8FcGCOu8k', title: 'Ever Notice the Cross on Top of a Marine Officer\'s Cover?', publishAt: '2026-12-13T04:00:00Z' },
      { id: 'UgMxpT-mX_s', title: '"We Stand Free Today Because of Them": Taps at the Marine Corps Ball', publishAt: '2026-12-14T04:00:00Z' },
      { id: 'mA5fXBJ75Hs', title: '"No One Told Me I\'d Have to Follow a Marine General"', publishAt: '2026-12-15T04:00:00Z' },
      { id: 'ZkAC0qRcJ0E', title: '"Born From the Sea": The Commandant\'s 251st Birthday Message', publishAt: '2026-12-16T04:00:00Z' },
      { id: 'ltp2L7nZENs', title: '"Can I Get the Families to Stand Up, Please?"', publishAt: '2026-12-17T04:00:00Z' },
      { id: 'dpmdVBqh9Bo', title: 'Read at Every Marine Corps Birthday Since 1921: Lejeune\'s Message', publishAt: '2026-12-18T04:00:00Z' },
      { id: '4qUNGaOoJvI', title: '"This Is America\'s MAG": Inside MAG 41\'s Marine Corps Birthday Ball', publishAt: '2026-12-19T04:00:00Z' },
      { id: 'sPVzlQRFMxw', title: 'Blood, Sweat and Tears of Joy: What It Takes to Put On a Marine Corps Ball', publishAt: '2026-12-20T04:00:00Z' },
      { id: 'P3THffSydjE', title: '"Technology Always Goes Obsolete, and High Quality People Never Do."', publishAt: '2026-12-21T04:00:00Z' },
      { id: 'TBNHAn4hgX8', title: '"In Every Clime and Place": The Invocation', publishAt: '2026-12-22T04:00:00Z' },
      { id: '4M5qiYN_zfU', title: '"Tradition Is Defined by Things That Will Never Pass."', publishAt: '2026-12-23T04:00:00Z' },
      { id: 'gxsQy83X_5k', title: 'First Ball, Best Ball: Shout-Outs From the MAG 41 Ball', publishAt: '2026-12-24T04:00:00Z' },
      { id: '6NbemsOLsy4', title: '"Shout Out to My Family": Behind Every Marine Is a Family', publishAt: '2026-12-25T04:00:00Z' },
      { id: 'YPdimOzByoc', title: 'Hurrah, Marines! Then the Line Dance Takes the Floor', publishAt: '2026-12-26T04:00:00Z' },
    ],
  },
  {
    slug: 'vmgr-234-rangers-marine-corps-ball-2026',
    unit: 'VMGR-234 "Rangers"',
    shortUnit: 'VMGR-234',
    name: 'VMGR-234 "Rangers" Marine Corps Birthday Ball',
    metaTitle: 'VMGR-234 Marine Corps Ball 2026 | 251st Birthday Film',
    occasion: '251st Marine Corps birthday',
    when: '7 November 2026',
    where: 'Fort Worth, Texas',
    film: {
      id: 'MreAco_xS-k',
      title: 'This Is What a 251-Year-Old Promise Looks Like | Marine Corps Birthday Ball',
      duration: 'PT2M45S',
      length: '2:45',
      publishAt: '2026-11-17T23:44:24Z',
    },
    metaDescription:
      'VMGR-234 "Rangers" 251st Marine Corps Birthday Ball, Fort Worth, 7 November 2026. Cinematic Marine Corps Ball film by Semper Fi Media, Dallas–Fort Worth.',
    intro: [
      '251 years ago, the Marine Corps was founded in a bar. On 7 November 2026, the Marines of VMGR-234 "Rangers" gathered in Fort Worth to honor every year since, at the 251st Marine Corps Birthday Ball.',
      'We delivered a cinematic film of the night and a vertical cut for social media.',
    ],
    highlights: [
      'The colors are posted and the room rises for honors',
      'An unbroken line from Tun Tavern through Belleau Wood, Iwo Jima, the Chosin Reservoir, Fallujah and Kabul',
      'Major General Lejeune\'s birthday message and the traditional cake cutting',
      '"Semper Fidelis… it isn\'t a greeting. It\'s a promise."',
    ],
    shorts: [
      { id: 'n5UUk3oxStk', title: 'The Marine Corps Turns 251 and This Is What It Looks Like', publishAt: '2026-11-17T23:46:45Z' },
    ],
  },
  {
    slug: 'marine-corps-birthday-ceremony-2025',
    unit: 'Marine Corps birthday ceremony',
    shortUnit: '2025',
    name: '2025 Marine Corps Birthday Ceremony',
    metaTitle: '2025 Marine Corps Birthday Ceremony | Cinematic Film',
    occasion: 'Marine Corps birthday ceremony, 2025',
    when: '2025',
    where: 'Texas',
    film: {
      id: 'SrrWhzUc04U',
      title: '2025 Marine Corps Birthday Ceremony | Cinematic Style',
      duration: 'PT3M17S',
      length: '3:17',
      publishAt: '2025-09-23T14:51:09Z',
    },
    metaDescription:
      'A cinematic film of a 2025 Marine Corps birthday ceremony: the tradition, the brotherhood and the pride. Military event videography by Semper Fi Media, Dallas–Fort Worth.',
    intro: [
      'The Marine Corps birthday ceremony we filmed in 2025, the year of the 250th birthday. The tradition, the brotherhood and the pride, cut into a cinematic 3-minute film.',
      'Alongside the film we cut two Shorts from the same day for social media.',
    ],
    highlights: [
      'The ceremony, filmed cinematic style on cinema cameras',
      'The tradition, the brotherhood and the pride of the Corps',
      'Two Shorts cut from the same day',
    ],
    shorts: [
      { id: 'YOOjCTYuTrg', title: 'Why Do Marines Celebrate Like This?', publishAt: '2025-09-22T18:13:13Z' },
      { id: '4CteeRYtmlc', title: 'What Happens at a Marine Reunion?', publishAt: '2025-09-22T18:12:24Z' },
    ],
  },
];

export function getBall(slug: string) {
  return MARINE_CORPS_BALLS.find((b) => b.slug === slug);
}

/** Shorts already public; scheduled ones appear once their time passes (pages revalidate hourly). */
export function publishedShorts(ball: MarineCorpsBall, now = new Date()) {
  return ball.shorts.filter((s) => new Date(s.publishAt) <= now);
}

export const TOTAL_BALL_SHORTS = MARINE_CORPS_BALLS.reduce((n, b) => n + b.shorts.length, 0);
