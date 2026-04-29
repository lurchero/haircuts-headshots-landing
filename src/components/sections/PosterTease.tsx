import { Container } from "@/components/ui/Container";

export function PosterTease() {
  return (
    <section className="grain-overlay relative bg-surface py-32 lg:py-40">
      <Container className="relative z-10">
        <div className="max-w-4xl">
          <h2 className="font-display text-5xl font-bold leading-tight text-bone sm:text-7xl lg:text-8xl">
            One Wall. Every Cut.
          </h2>
          <p className="mt-8 max-w-2xl font-body text-lg leading-relaxed text-muted lg:text-xl">
            The Modern Barber Poster is a living collection of Atlanta portraits. Every session adds a face to the wall.
          </p>
          <a
            href="/the-poster"
            className="mt-10 inline-flex items-center justify-center rounded-md border border-gold bg-transparent px-6 py-3 font-body text-sm font-semibold uppercase tracking-widest text-gold transition-colors hover:bg-gold hover:text-bg"
          >
            See the Poster →
          </a>
        </div>
      </Container>
    </section>
  );
}