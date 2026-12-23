import { DataLabel } from '@/components/primitives/data-label';
import { ContactForm } from '@/components/contact/contact-form';

type Props = {
  /** This page's own path, so the inquiry email names it. */
  page: string;
  service: string;
  heading: string;
  body: string;
};

/** The contact form, placed on a landing page. Buttons on the page link to #quote. */
export function LeadFormSection({ page, service, heading, body }: Props) {
  return (
    <section id="quote" className="scroll-mt-24 border-t border-brass/15 bg-gunpowder px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 md:grid-cols-[2fr_3fr] md:gap-16">
        <div>
          <DataLabel className="mb-5">GET A QUOTE</DataLabel>
          <h2 className="font-serif text-4xl italic leading-tight md:text-5xl">{heading}</h2>
          <p className="mt-6 text-lg text-bone-muted">{body}</p>
        </div>
        <ContactForm page={page} service={service} />
      </div>
    </section>
  );
}
