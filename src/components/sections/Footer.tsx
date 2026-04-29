import { Container } from "@/components/ui/Container";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/portraits", label: "Portraits" },
  { href: "/the-poster", label: "The Poster" },
  { href: "/talent", label: "Talent" },
  { href: "/cuts", label: "Cuts" },
];

export function Footer() {
  return (
    <footer className="border-t border-muted/20 bg-bg py-16 text-bone">
      <Container>
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <a href="/" className="font-display text-3xl font-bold text-bone">
              H&amp;H
            </a>
            <p className="mt-4 max-w-xs font-body text-sm text-muted">
              Atlanta&apos;s premier barbershop and portrait studio.
            </p>
          </div>

          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-sm uppercase tracking-wider text-muted transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-4 md:items-end">
            <p className="font-body text-sm uppercase tracking-wider text-muted">
              Hours
            </p>
            <p className="font-body text-base text-bone">10AM – 8PM</p>
            <a
              href="https://book.thecut.co/lurchero"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center rounded-md bg-gold px-5 py-2.5 font-body text-sm font-semibold uppercase tracking-wider text-bg transition-colors hover:bg-gold/90"
            >
              Book a Session
            </a>
          </div>
        </div>

        <div className="mt-16 border-t border-muted/20 pt-6 text-center">
          <p className="font-body text-xs uppercase tracking-widest text-muted">
            © 2026 Haircuts &amp; Headshots. Atlanta, GA.
          </p>
        </div>
      </Container>
    </footer>
  );
}
