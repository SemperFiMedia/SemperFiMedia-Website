import Link from 'next/link';
import { referralRewardLabel } from '@/lib/referral';
import { TrackedLink } from '@/components/analytics/tracked-link';
import { PrivacyChoicesLink } from '@/components/analytics/consent-banner';

const SERVICES = [
  { href: '/corporate', label: 'Corporate Video' },
  { href: '/weddings', label: 'Cinema Weddings' },
  { href: '/corporate/music-videos', label: 'Music Videos' },
  { href: '/corporate/mission-and-tactical', label: 'Mission & Tactical' },
  { href: '/corporate/small-business', label: 'Small Business Video' },
  { href: '/corporate/promos', label: 'Promos & Commercials' },
  { href: '/corporate/talking-head-video', label: 'Talking-Head Video' },
  { href: '/social-reels', label: 'Social Media Reels' },
  { href: '/session-capture', label: 'Session Capture' },
  { href: '/corporate/drone', label: 'Drone & Aerial' },
  { href: '/corporate/trailer-editing', label: 'Trailer Editing' },
  { href: '/corporate/website-design', label: 'Website Design' },
  { href: '/filmmaking', label: 'Filmmaking' },
  { href: '/film-production', label: 'Film Production Crew' },
  { href: '/pricing', label: 'Pricing' },
] as const;

const EVENTS = [
  { href: '/weddings', label: 'Weddings' },
  { href: '/corporate/quinceaneras', label: 'Quinceañeras' },
  { href: '/corporate/birthday-parties', label: 'Birthday Parties' },
  { href: '/corporate/dj-events', label: 'DJ & Live Music' },
  { href: '/corporate/galas-and-fundraisers', label: 'Galas & Fundraisers' },
  { href: '/corporate/marine-corps-ball', label: 'Marine Corps Balls' },
  { href: '/corporate/conventions', label: 'Conventions & Conferences' },
] as const;

const COMPANY = [
  { href: '/about', label: 'About' },
  { href: '/work', label: 'Work' },
  { href: '/shoots', label: 'Recent Shoots' },
  { href: '/blog', label: 'The Field Notes' },
  { href: '/reel-recon', label: 'Reel Recon' },
  { href: '/refer', label: `Refer & Earn ${referralRewardLabel()}` },
  { href: '/contact', label: 'Contact' },
] as const;

const SOCIAL = [
  { href: 'https://www.facebook.com/SemperFiMedia', label: 'Facebook' },
  { href: 'https://www.instagram.com/semperfimediallc/', label: 'Instagram' },
  { href: 'https://www.youtube.com/@SemperFiMedia', label: 'YouTube' },
  { href: 'https://x.com/SemperFiMediaTX', label: 'X' },
  { href: 'https://www.tiktok.com/@semperfimedia', label: 'TikTok' },
  { href: 'https://www.linkedin.com/in/antonio-gutierrez-/', label: 'LinkedIn' },
  { href: 'https://vimeo.com/semperfimedia', label: 'Vimeo' },
] as const;

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="border-t border-brass/15 bg-black px-6 py-16 text-bone-subtle md:px-12"
      role="contentinfo"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <div className="font-serif text-2xl italic text-bone">
            Semper Fi <span className="text-brass">Media</span>
          </div>
          <div className="data-label text-brass">Always Faithful to Your Story</div>
          <p className="text-sm leading-relaxed">
            Marine-led cinematic video production. Forney, TX — serving all of Dallas–Fort Worth.
          </p>
        </div>
        <div>
          <div className="data-label mb-4 text-brass">Services</div>
          <ul className="space-y-2 text-sm">
            {SERVICES.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-bone">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="data-label mb-4 mt-8 text-brass">Events</div>
          <ul className="space-y-2 text-sm">
            {EVENTS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-bone">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="data-label mb-4 text-brass">Company</div>
          <ul className="space-y-2 text-sm">
            {COMPANY.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-bone">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="data-label mb-4 text-brass">Contact</div>
          <ul className="space-y-2 text-sm">
            <li>
              <TrackedLink
                href="tel:+18172392664"
                className="hover:text-bone"
                trackEvent="Contact"
                trackParams={{ method: 'tel', location: 'footer' }}
              >
                817.239.2664
              </TrackedLink>
            </li>
            <li>
              <TrackedLink
                href="mailto:hello@semperfimedia.llc"
                className="hover:text-bone"
                trackEvent="Contact"
                trackParams={{ method: 'mailto', location: 'footer' }}
              >
                hello@semperfimedia.llc
              </TrackedLink>
            </li>
            <li className="pt-1 data-label flex flex-wrap gap-x-1 text-[10px]">
              {SOCIAL.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-bone"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label}
                </a>
              ))}
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-[1440px] flex-wrap items-center justify-between gap-3 border-t border-brass/10 pt-6 data-label text-[10px]">
        <span>Semper Fi Media · Forney TX · {year}</span>
        <PrivacyChoicesLink className="hover:text-bone underline" />
        <span>Semper Fi Media · Established 2020</span>
      </div>
    </footer>
  );
}
