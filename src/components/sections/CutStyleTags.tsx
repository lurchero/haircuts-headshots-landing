import { Container } from "@/components/ui/Container";

// TODO: wire filter — currently presentational only, no click handlers or active state
const tags = ["Fade", "Lineup", "Textured", "Classic", "Bald"];

export function CutStyleTags() {
  return (
    <section className="bg-bg py-12 lg:py-16">
      <Container>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-gold px-4 py-1.5 font-body text-xs uppercase tracking-widest text-gold"
            >
              {tag}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}