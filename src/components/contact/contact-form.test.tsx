import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { hydrateRoot, type Root } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, it, expect, vi, beforeEach, afterEach, onTestFinished } from 'vitest';
import { CONSENT_COOKIE, writeConsentCookie } from '@/lib/analytics/consent';
import { _resetTrackerForTest, _setConsentForTest } from '@/lib/analytics/track';
import { ContactForm } from './contact-form';

beforeEach(() => {
  global.fetch = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ ok: true }),
  }) as never;
});

afterEach(() => {
  document.cookie = `${CONSENT_COOKIE}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  _resetTrackerForTest();
});

// The JSON body of the POST the form made.
function sentBody(): Record<string, unknown> {
  const init = vi.mocked(global.fetch).mock.calls[0]?.[1];
  return JSON.parse(String(init?.body)) as Record<string, unknown>;
}

describe('ContactForm', () => {
  it('renders all required fields', () => {
    render(<ContactForm />);
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/service/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^tell me about/i)).toBeInTheDocument();
  });

  it('submits form with valid data', async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.type(screen.getByLabelText(/name/i), 'Jane Doe');
    await user.type(screen.getByLabelText(/email/i), 'jane@example.com');
    await user.selectOptions(screen.getByLabelText(/service/i), 'corporate');
    await user.type(
      screen.getByLabelText(/^tell me about/i),
      'Need a brand film for my DTC company launch.'
    );
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(global.fetch).toHaveBeenCalledWith(
      '/api/contact',
      expect.objectContaining({ method: 'POST' })
    );
    // No cookie choice made: nothing about the visit and no Meta event id is sent.
    expect(sentBody()).not.toHaveProperty('source');
    expect(sentBody()).not.toHaveProperty('event_id');
  });

  it('gives the visitor an email and a phone number when the send fails', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ error: 'Failed to send email' }),
    }) as never;
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.type(screen.getByLabelText(/name/i), 'Jane Doe');
    await user.type(screen.getByLabelText(/email/i), 'jane@example.com');
    await user.selectOptions(screen.getByLabelText(/service/i), 'corporate');
    await user.type(screen.getByLabelText(/^tell me about/i), 'Need a brand film for my company.');
    await user.click(screen.getByRole('button', { name: /send message/i }));
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Failed to send email');
    expect(screen.getByRole('link', { name: 'hello@semperfimedia.llc' })).toHaveAttribute(
      'href',
      'mailto:hello@semperfimedia.llc',
    );
    expect(screen.getByRole('link', { name: '(817) 239-2664' })).toHaveAttribute('href', 'tel:+18172392664');
  });

  it('gives the same way out when the network fails', async () => {
    global.fetch = vi.fn().mockRejectedValue(new TypeError('Failed to fetch')) as never;
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.type(screen.getByLabelText(/name/i), 'Jane Doe');
    await user.type(screen.getByLabelText(/email/i), 'jane@example.com');
    await user.selectOptions(screen.getByLabelText(/service/i), 'corporate');
    await user.type(screen.getByLabelText(/^tell me about/i), 'Need a brand film for my company.');
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Failed to fetch');
    expect(screen.getByRole('link', { name: 'hello@semperfimedia.llc' })).toHaveAttribute(
      'href',
      'mailto:hello@semperfimedia.llc',
    );
    expect(screen.getByRole('link', { name: '(817) 239-2664' })).toHaveAttribute('href', 'tel:+18172392664');
  });

  it('keeps Send off until the page script runs, then keeps what was typed early', async () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    let root: Root | undefined;
    // Clean up even when an expect fails, or the next test finds two forms on the page.
    onTestFinished(async () => {
      if (root) await act(async () => root!.unmount());
      container.remove();
    });
    // Served as Cloudflare would serve it if it scrambled the form's email address (it does that to addresses
    // it is not told to skip). Before EmailLink, that made React rebuild the form and wipe the early typing.
    container.innerHTML = renderToString(<ContactForm />).replaceAll(
      '>hello@semperfimedia.llc</a>',
      '><span class="__cf_email__" data-cfemail="00">[email&#160;protected]</span></a>',
    );
    expect(container.innerHTML).toContain('__cf_email__');
    const send = () => container.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    // As served: Send is off (pressing it would reload the page and send nothing) and the way out is there.
    expect(send().disabled).toBe(true);
    expect(container.querySelector('a[href="mailto:hello@semperfimedia.llc"]')).not.toBeNull();
    expect(container.querySelector('a[href="tel:+18172392664"]')).not.toBeNull();

    // The visitor picks a service and types before the script starts.
    container.querySelector<HTMLSelectElement>('#service')!.value = 'event';
    container.querySelector<HTMLTextAreaElement>('#message')!.value = 'Typed early.';
    const rebuilt: unknown[] = [];
    root = await act(async () =>
      hydrateRoot(container, <ContactForm />, { onRecoverableError: (error) => rebuilt.push(error) }),
    );

    expect(rebuilt).toEqual([]); // React kept the served form instead of rebuilding it empty
    expect(send().disabled).toBe(false);
    expect(container.querySelector<HTMLSelectElement>('#service')!.value).toBe('event');
    expect(container.querySelector<HTMLTextAreaElement>('#message')!.value).toBe('Typed early.');
    expect(container.querySelector('a[href="mailto:hello@semperfimedia.llc"]')!.textContent).toBe('hello@semperfimedia.llc');
  });

  it('counts fill time from the start of the page load, not from when the script woke up', () => {
    render(<ContactForm />);
    const loadedAt = Number(document.querySelector<HTMLInputElement>('input[name="loadedAt"]')!.value);
    expect(loadedAt).toBe(Math.round(performance.timeOrigin));
  });

  it('sends the lead source, and still no event_id, with analytics on and ads off', async () => {
    // The cookie and the tracker state, as ConsentProvider sets both in the browser.
    const choice = { decided: true, analytics: true, ads: false };
    writeConsentCookie(choice);
    _setConsentForTest(choice);
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.type(screen.getByLabelText(/name/i), 'Jane Doe');
    await user.type(screen.getByLabelText(/email/i), 'jane@example.com');
    await user.selectOptions(screen.getByLabelText(/service/i), 'corporate');
    await user.type(
      screen.getByLabelText(/^tell me about/i),
      'Need a brand film for my DTC company launch.'
    );
    await user.click(screen.getByRole('button', { name: /send message/i }));
    await waitFor(() => expect(global.fetch).toHaveBeenCalled());
    expect(sentBody()).toHaveProperty('source');
    expect(sentBody()).not.toHaveProperty('event_id');
  });
});
