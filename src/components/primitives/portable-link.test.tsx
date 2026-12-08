import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { PortableLink, ownSitePath } from './portable-link';

describe('ownSitePath', () => {
  it.each([
    ['https://www.semperfimedia.llc/contact', '/contact'],
    ['https://semperfimedia.llc/pricing#corporate', '/pricing#corporate'],
    ['http://WWW.SemperFiMedia.llc', '/'],
    ['https://www.semperfimedia.llc?x=1', '/?x=1'],
    ['https://semperfimedia.llc//pricing', '/pricing'],
  ])('turns %s into %s', (href, path) => {
    expect(ownSitePath(href)).toBe(path);
  });

  it.each([
    '/contact',
    '#faq',
    'mailto:hello@semperfimedia.llc',
    'https://www.youtube.com/watch?v=abc',
    'https://semperfimedia.llc.example.com/contact',
    'https://notsemperfimedia.llc/contact',
  ])('leaves %s alone', (href) => {
    expect(ownSitePath(href)).toBe(href);
  });
});

describe('PortableLink', () => {
  it('keeps an own-site link in the same tab, so the lead source survives the click', () => {
    render(<PortableLink value={{ href: 'https://www.semperfimedia.llc/contact' }}>Book a call</PortableLink>);
    const link = screen.getByRole('link', { name: 'Book a call' });
    expect(link).toHaveAttribute('href', '/contact');
    expect(link).not.toHaveAttribute('target');
  });

  it('opens another site in a new tab', () => {
    render(<PortableLink value={{ href: 'https://www.youtube.com/watch?v=abc' }}>Watch</PortableLink>);
    const link = screen.getByRole('link', { name: 'Watch' });
    expect(link).toHaveAttribute('href', 'https://www.youtube.com/watch?v=abc');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
