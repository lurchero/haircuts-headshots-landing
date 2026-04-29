import { Container } from "@/components/ui/Container";

interface BookingPanelProps {
  headline: string;
  ctaLabel?: string;
}

export function BookingPanel({
  headline,
  ctaLabel = "Book a Session",
}: BookingPanelProps) {
  return (
    <section className="grain-overlay relative bg-surface py-24 lg:py-32">
      <Container className="relative z-10">
        <div className="text-center">
          <h2 className="font-display text-4xl font-bold leading-tight text-bone sm:text-5xl lg:text-6xl">
            {headline}
          </h2>
          <a
            href="https://book.thecut.co/lurchero"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center justify-center rounded-md bg-gold px-8 py-4 font-body text-base font-semibold uppercase tracking-wider text-bg transition-colors hover:bg-gold/90"
          >
            {ctaLabel}
          </a>
        </div>
      </Container>
    </section>
  );
}