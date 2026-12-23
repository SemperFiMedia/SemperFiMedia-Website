import type { Metadata } from 'next';
import Link from 'next/link';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { BreadcrumbJsonLd } from '@/components/seo/structured-data';
import { FaqSection } from '@/components/seo/faq-section';
import { YouTubeFacade } from '@/components/media/youtube-facade';
import { LeadFormSection } from '@/components/contact/lead-form-section';
import {
  MUSIC_VIDEO_ADDITIONAL_LOCATION,
  formatPrice,
  musicVideoDeliveryLabel,
  musicVideoPriceLabel,
} from '@/lib/music-videos';

const PATH = '/corporate/music-videos/locations';

export const metadata: Metadata = {
  alternates: { canonical: PATH },
  title: { absolute: 'Dallas Music Video Locations: Looks, Permits & Rules' },
  description:
    'Where to film a music video in Dallas: skyline bridges, Deep Ellum murals, Fair Park and more, with the permit rules and the official contact for each one.',
};

/** Our own videos. TJ confirmed where each was filmed on 23 December 2026. */
const FILMED = [
  { id: '9TX9YD7rgyQ', artist: 'Cole', title: 'Cut Up', place: 'at the Fabrication Yard, West Dallas', look: 'Graffiti-covered metal walls', note: 'Daylight through the open sides, color on every wall. The background does half the work.' },
  { id: '7UqWS909pMU', artist: 'Arron Michael', title: 'Feels Like The First Time', place: 'at Rockwall Harbor, on Lake Ray Hubbard', look: 'Open water, low sun', note: 'A quiet shoreline with the sun near the horizon. Two people and a sky, nothing else in frame.' },
  { id: 'B0rDMCnvL8g', artist: 'Arron Michael', title: 'Good Time', place: 'at a ranch in Fort Worth', look: 'A barn full of friends', note: 'Tin walls, tools, red cups and a truck outside. A party reads as real when the room is.' },
  { id: 'k026yBJS6FI', artist: 'Arron Michael', title: 'Make It Work', place: 'in Albuquerque, New Mexico', look: 'Brick street, backlit', note: 'Old brick buildings with the sun behind the couple, then shade under the trees.' },
];

const CITY_FILMING = 'https://dallascityhall.com/departments/office-special-events/Pages/Commercial-Filming.aspx';
const CITY_LANDMARKS =
  'https://dallascityhall.com/departments/office-special-events/Documents/Iconic%20Landmarks%20-%20CIty%20of%20Dallas.pdf';
const CITY_AREAS =
  'https://dallascityhall.com/departments/office-special-events/Documents/High%20Impact%20Areas.pdf';

/** City, park and Arboretum rules were read on the linked official pages on 23 December 2026. */
const PLACES: {
  name: string;
  look: string;
  permission: string;
  know: string;
  /** Only where TJ says he has filmed. */
  filmed?: string;
  sources: { label: string; href: string }[];
}[] = [
  {
    name: 'The Fabrication Yard',
    look: 'Metal walls in West Dallas covered in graffiti from top to bottom. Open and free to the public.',
    permission: 'It is private property, so get the owner’s permission before a paid shoot.',
    know: 'The walls get painted over all the time, so what you scout may be gone by shoot day.',
    filmed: 'We filmed Cole’s “Cut Up” here.',
    sources: [
      { label: 'Oak Cliff Advocate story', href: 'https://oakcliff.advocatemag.com/2019/09/free-walls-the-fabrication-yard-wont-last-forever/' },
    ],
  },
  {
    name: 'Ronald Kirk Pedestrian Bridge',
    look: 'The downtown skyline and the white arch of the Margaret Hunt Hill Bridge, from a bridge with no cars on it.',
    permission: 'City film permit required.',
    know: 'The city’s event rules for this area stop outdoor amplified sound at 10 p.m. Ask how that applies to your playback speaker.',
    sources: [
      { label: 'City landmarks list', href: CITY_LANDMARKS },
      { label: 'City area rules', href: CITY_AREAS },
    ],
  },
  {
    name: 'Margaret Hunt Hill Bridge',
    filmed: 'We have filmed here.',
    look: 'The arch itself. It works best as a background, seen from the pedestrian bridge next to it.',
    permission: 'City film permit required.',
    know: 'Do not plan on closing it. The city only allows closures for established events of 6,000 people or more.',
    sources: [
      { label: 'City landmarks list', href: CITY_LANDMARKS },
      { label: 'City area rules', href: CITY_AREAS },
    ],
  },
  {
    name: 'Deep Ellum',
    filmed: 'We have filmed here.',
    look: 'Murals and old brick along Main, Commerce and Elm, just east of downtown.',
    permission: 'City permit for filming on the streets or sidewalks. Inside a bar, venue or shop, the owner’s permission.',
    know: 'The city’s event rules allow no main-street closures during rush hour (7–9 a.m. and 3:30–6:30 p.m. on weekdays). A mural is also an artist’s work, so ask before you feature one.',
    sources: [
      { label: 'City filming page', href: CITY_FILMING },
      { label: 'City area rules', href: CITY_AREAS },
      { label: 'Visit Dallas mural guide', href: 'https://visitdallas.com/blog/deep-ellums-most-instaworthy-murals' },
    ],
  },
  {
    name: 'Fair Park',
    filmed: 'We have filmed here.',
    look: 'Art Deco buildings from the 1936 Texas Centennial, with murals, statues and a long reflecting pool.',
    permission: 'Managed by Dallas Park and Recreation, which handles requests for the grounds, the lagoon and the Cotton Bowl.',
    know: 'Plan around the State Fair of Texas each fall. The Texas Star Ferris wheel belongs to the State Fair.',
    sources: [
      { label: 'City landmarks list', href: CITY_LANDMARKS },
      { label: 'City history page', href: 'https://dallascityhall.com/departments/sustainabledevelopment/historicpreservation/Pages/fair_park.aspx' },
    ],
  },
  {
    name: 'Klyde Warren Park',
    filmed: 'We have filmed here.',
    look: 'Lawn and trees with downtown towers on both sides.',
    permission: 'The park’s own permit is required for commercial filming.',
    know: 'Amplified sound, drones and anything larger than 4 feet in any direction are on the park’s permit list too.',
    sources: [{ label: 'Park rules', href: 'https://www.klydewarrenpark.org/klyde-warren-park-rules' }],
  },
  {
    name: 'Dealey Plaza, Pioneer Plaza and City Hall Plaza',
    filmed: 'We have filmed at City Hall Plaza.',
    look: 'Downtown landmarks people recognize right away.',
    permission: 'City film permit required, even for B-roll.',
    know: 'The city seal and the city flag are on the permit list as well.',
    sources: [
      { label: 'City filming page', href: CITY_FILMING },
      { label: 'City landmarks list', href: CITY_LANDMARKS },
    ],
  },
  {
    name: 'Dallas Arboretum',
    filmed: 'We have filmed here.',
    look: 'Formal gardens beside White Rock Lake.',
    permission: 'Arranged with the Arboretum. Commercial sessions carry an extra fee, on top of admission.',
    know: 'Its photography rules allow tripods and lights only from 3 to 5 p.m., and nothing professional before 9 a.m. No drones at all. Ask how the rules apply to video.',
    sources: [
      { label: 'Arboretum photography rules', href: 'https://www.dallasarboretum.org/visitor-information/planning-your-visit/photography-policies/' },
    ],
  },
  {
    name: 'Lake Ray Hubbard and Rockwall Harbor',
    filmed: 'We filmed Arron Michael’s “Feels Like The First Time” at Rockwall Harbor.',
    look: 'Wide water and open sky east of Dallas.',
    permission: 'The shoreline belongs to the cities around it: Garland, Rockwall, Rowlett, Sunnyvale and Heath. Ask the one you are standing in.',
    know: 'Dallas Water Utilities oversees the water itself, so filming from a boat is a separate question.',
    sources: [{ label: 'City area rules', href: CITY_AREAS }],
  },
];

const FAQS = [
  {
    q: 'Do you need a permit to film a music video in Dallas?',
    a: 'On public property, yes. The City of Dallas lists music videos among the shoots that need a commercial filming permit on streets, sidewalks, parks, plazas and other city property. The Office of Special Events handles it: 214-939-2701.',
  },
  {
    q: 'Do you need a permit on private property?',
    a: 'Usually not. The Texas Film Commission says a film permit is not needed on private property, but you do need the owner’s permission in a signed location agreement. If your crew, vehicles or equipment block public access, you need the city’s permit too.',
  },
  {
    q: 'Can Semper Fi Media find a location for my music video?',
    a: 'Yes, on request, and we usually recommend private ones. If the property allows it, we send you scout photos first. Any location fee is set by the property owner, not by us.',
  },
  {
    q: 'How much does a music video cost with Semper Fi Media?',
    a: `${musicVideoPriceLabel()}, with a single-day shoot at one location and ${musicVideoDeliveryLabel()}. Each additional location is ${formatPrice(MUSIC_VIDEO_ADDITIONAL_LOCATION)}.`,
  },
];

export default function MusicVideoLocationsPage() {
  const [lead, ...others] = FILMED;
  return (
    <>
      <Nav />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', href: '/' },
          { name: 'Corporate', href: '/corporate' },
          { name: 'Music Videos', href: '/corporate/music-videos' },
          { name: 'Dallas Music Video Locations', href: PATH },
        ]}
      />
      <main>
        <section className="bg-gradient-to-br from-gunpowder via-dusk-teal to-black px-6 pt-28 pb-16 md:px-12 md:pt-36 md:pb-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-6">MUSIC VIDEOS · LOCATION GUIDE</DataLabel>
            <h1 className="font-serif text-5xl italic leading-[0.95] md:text-7xl">Dallas Music Video Locations</h1>
            <p className="mt-6 max-w-2xl text-lg text-bone-muted">
              Nine places to film in and around Dallas, what each one looks like, and who has to
              say yes before you roll. Written by a crew that has filmed at most of them.
            </p>
            {lead && (
              <figure className="mt-10">
                <YouTubeFacade id={lead.id} title={`${lead.artist}: ${lead.title}`} alt={`${lead.artist} performing in front of graffiti-covered walls`} />
                <figcaption className="mt-3 text-sm text-bone-subtle">
                  {lead.artist}, &ldquo;{lead.title}&rdquo;, filmed {lead.place}. Shot, edited and color graded by Semper Fi Media.
                </figcaption>
              </figure>
            )}
            <div className="mt-10 flex flex-wrap gap-4">
              <BrassButton href="#quote">Plan my music video</BrassButton>
              <BrassButton href="#places" variant="outline">See the locations</BrassButton>
            </div>
            <p className="mt-8 text-bone-muted">
              <span className="text-brass">{musicVideoPriceLabel()}.</span> One day, one location, {musicVideoDeliveryLabel()}.{' '}
              <Link href="/corporate/music-videos" className="text-brass underline">See our music video work</Link>.
            </p>
          </div>
        </section>

        <section id="places" className="scroll-mt-24 bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-5">THE PLACES</DataLabel>
            <h2 className="font-serif text-4xl italic leading-tight md:text-5xl">Where to film, and who to ask.</h2>
            <p className="mt-6 max-w-2xl text-bone-muted">
              We checked these rules in December 2026, on the pages linked under each place. They
              change, so confirm with the owner or the city before you book a crew.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {PLACES.map((p) => (
                <article key={p.name} className="border border-bone/15 bg-gunpowder/80 p-8">
                  <h3 className="font-serif text-2xl italic">{p.name}</h3>
                  <p className="mt-3 text-bone-muted">{p.look}</p>
                  {p.filmed && <p className="mt-3 text-sm text-brass">{p.filmed}</p>}
                  <dl className="mt-6 space-y-4 text-sm leading-relaxed">
                    <div>
                      <dt className="text-brass">Permission</dt>
                      <dd className="mt-1 text-bone-muted">{p.permission}</dd>
                    </div>
                    <div>
                      <dt className="text-brass">Know before you go</dt>
                      <dd className="mt-1 text-bone-muted">{p.know}</dd>
                    </div>
                  </dl>
                  <p className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {p.sources.map((s) => (
                      <a key={s.href} href={s.href} target="_blank" rel="noopener" className="text-bone-subtle underline hover:text-brass">
                        {s.label}
                      </a>
                    ))}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-brass/15 bg-black px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 md:grid-cols-2">
            <div>
              <DataLabel className="mb-5">BEFORE YOU PICK ONE</DataLabel>
              <h2 className="font-serif text-4xl italic leading-tight md:text-5xl">Light, sound, parking, permission.</h2>
            </div>
            <ul className="space-y-5 text-bone-muted">
              <li><strong className="text-bone">Light.</strong> Go look at the place at the hour you plan to film. The first and last hour of sun are the softest, and early morning has the fewest people walking through your shot.</li>
              <li><strong className="text-bone">Sound.</strong> You perform to playback, so a speaker will be running. Ask about noise when you ask about filming.</li>
              <li><strong className="text-bone">Parking.</strong> Gear has to get from the car to the spot. In Dallas, parking on a restricted curb lane is itself a reason you need a permit.</li>
              <li>
                <strong className="text-bone">Permission.</strong> Public place: call the{' '}
                <a href={CITY_FILMING} target="_blank" rel="noopener" className="text-brass underline">Office of Special Events</a>{' '}
                at 214-939-2701. Private place: get the owner&apos;s signature. The{' '}
                <a href="https://gov.texas.gov/film/page/permitting_overview" target="_blank" rel="noopener" className="text-brass underline">Texas Film Commission</a>{' '}
                explains both.
              </li>
            </ul>
          </div>
        </section>

        <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-5">MUSIC VIDEOS WE FILMED</DataLabel>
            <h2 className="font-serif text-4xl italic leading-tight md:text-5xl">Three more music videos, and where we shot them.</h2>
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {others.map((v) => (
                <article key={v.id}>
                  <YouTubeFacade id={v.id} title={`${v.artist}: ${v.title}`} alt={`${v.look}, from ${v.title} by ${v.artist}`} />
                  <h3 className="mt-4 font-serif text-2xl italic">{v.look}</h3>
                  <p className="mt-2 text-bone-muted">{v.note}</p>
                  <p className="mt-3 text-sm text-bone-subtle">{v.artist}, &ldquo;{v.title}&rdquo;. Filmed {v.place}.</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <LeadFormSection
          page={PATH}
          service="music-video"
          heading="Have a song and a place in mind?"
          body="Tell us the track, the look you want and your release date. No location yet is fine. We reply within one business day."
        />

        <FaqSection eyebrow="LOCATION FAQ" heading="Permits, places and price." items={FAQS} />

        <section className="bg-gunpowder px-6 py-20 text-center md:px-12 md:py-24">
          <h2 className="font-serif text-4xl italic md:text-5xl">Ready to film it?</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <BrassButton href="#quote">Plan my music video</BrassButton>
            <BrassButton href="/corporate/music-videos" variant="outline">See music video work</BrassButton>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
