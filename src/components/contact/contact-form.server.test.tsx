// @vitest-environment node
import { renderToString } from 'react-dom/server';
import { describe, it, expect } from 'vitest';
import { ContactForm } from './contact-form';

describe('ContactForm as served', () => {
  // The served fill-time stamp must be the server's clock, so a bot that posts the served page at once is still caught.
  it("stamps the hidden fill-time field with the server's time", () => {
    const before = Date.now();
    const html = renderToString(<ContactForm />);
    const loadedAt = Number(/name="loadedAt" value="(\d+)"/.exec(html)?.[1]);
    expect(loadedAt).toBeGreaterThanOrEqual(before);
    expect(loadedAt).toBeLessThanOrEqual(Date.now());
  });
});
