import Link from 'next/link';

// Older blog posts spell out the full site address instead of a path.
const OWN_SITE = /^https?:\/\/(?:www\.)?semperfimedia\.llc(?=[/?#]|$)/i;

/** An own-site address as a path ("/contact"). Anything else comes back unchanged. */
export function ownSitePath(href: string): string {
  if (!OWN_SITE.test(href)) return href;
  // One leading slash only: "//pricing" would be read as another site.
  return `/${href.replace(OWN_SITE, '').replace(/^\/+/, '')}`;
}

/** The link mark for Portable Text bodies (blog posts and Reel Recon reviews). */
export function PortableLink({
  children,
  value,
}: {
  children?: React.ReactNode;
  value?: { href?: string };
}) {
  const href = ownSitePath((value?.href ?? '').trim());
  const className = 'text-brass underline hover:text-golden-hour';
  // In-site links stay in this tab as in-app navigations. A new tab or a full page load makes
  // the inquiry email lose how the visitor found the site (lib/lead-source.ts).
  if (href.startsWith('/') && !href.startsWith('//')) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  const external = /^(https?:)?\/\//.test(href);
  return (
    <a
      href={href || undefined}
      className={className}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      {children}
    </a>
  );
}
