export const REDIRECTS = [
  { source: '/services-5', destination: '/corporate', permanent: true },
  { source: '/cinema-wedding', destination: '/weddings', permanent: true },
  { source: '/faqs', destination: '/about#faq', permanent: true },
  { source: '/agency-services', destination: '/corporate', permanent: true },
  { source: '/branded-content', destination: '/corporate', permanent: true },
  { source: '/experiential-marketing', destination: '/corporate', permanent: true },
  { source: '/a-la-carte-services', destination: '/pricing', permanent: true },
  { source: '/wedding-videos', destination: '/weddings', permanent: true },
  { source: '/party-event-videos', destination: '/corporate', permanent: true },
  // Arena Events had no videos left after the Six Flags promo moved to Promos (Dec 22, 2026).
  { source: '/corporate/arena-events', destination: '/corporate', permanent: true },
  { source: '/music-videos', destination: '/corporate/music-videos', permanent: true },
  { source: '/drone-capture-real-estate', destination: '/corporate', permanent: true },
  { source: '/real-estate-videos', destination: '/corporate', permanent: true },
  // An old-site address Google still ranks for the brand name.
  { source: '/who-we-are', destination: '/about', permanent: true },
  // The artist is Arron Michael. These two case studies were published under a
  // misspelled slug; the old addresses keep their links and search standing.
  { source: '/work/aaron-michael-make-it-work', destination: '/work/arron-michael-make-it-work', permanent: true },
  { source: '/work/aaron-michael-feels-like-the-first-time', destination: '/work/arron-michael-feels-like-the-first-time', permanent: true },
  // The on-set case study was renamed to the production's working title; the
  // show it was later said to belong to could not be confirmed, so the name came off.
  { source: '/work/the-chosen-joseph-on-set-production', destination: '/work/joseph-on-set-production', permanent: true },
  // Revision policy moved from two rounds to three; the article was rewritten and renamed with it.
  { source: '/blog/two-revision-rounds-is-generous', destination: '/blog/three-revision-rounds-is-generous', permanent: true },
];
