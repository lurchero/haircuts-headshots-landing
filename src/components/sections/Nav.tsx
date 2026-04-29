"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/portraits", label: "Portraits" },
  { href: "/the-poster", label: "The Poster" },
  { href: "/talent", label: "Talent" },
  { href: "/cuts", label: "Cuts" },
];

export function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-muted/20 bg-bg/90 backdrop-blur-md">
      <Container>
        <nav className="flex h-16 items-center justify-between">
          <a
            href="/"
            className="font-display text-2xl font-bold tracking-tight text-bone"
          >
            H&amp;H
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative font-body text-sm uppercase tracking-wider transition-colors hover:text-gold ${
                  isActive(link.href) ? "text-gold" : "text-muted"
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute -bottom-1 left-0 right-0 h-px bg-gold" />
                )}
              </a>
            ))}
          </div>

          <a
            href="https://book.thecut.co/lurchero"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-md bg-gold px-4 py-2 font-body text-sm font-semibold uppercase tracking-wider text-bg transition-colors hover:bg-gold/90 md:inline-flex"
          >
            Book
          </a>

          <button
            className="rounded-md p-2 text-bone hover:text-gold md:hidden"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </nav>
      </Container>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col bg-bg md:hidden"
          >
            <div className="flex h-16 items-center justify-between px-4 sm:px-6">
              <a
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="font-display text-2xl font-bold tracking-tight text-bone"
              >
                H&amp;H
              </a>
              <button
                className="rounded-md p-2 text-bone hover:text-gold"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={28} />
              </button>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-display text-4xl font-bold transition-colors hover:text-gold ${
                    isActive(link.href) ? "text-gold" : "text-bone"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://book.thecut.co/lurchero"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-8 rounded-md bg-gold px-8 py-3 font-body text-base font-semibold uppercase tracking-wider text-bg transition-colors hover:bg-gold/90"
              >
                Book a Session
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
