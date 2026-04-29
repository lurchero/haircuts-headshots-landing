"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const slots = Array.from({ length: 12 }, (_, i) => i + 1);

export function PosterCollection() {
  return (
    <section className="bg-surface py-24 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-center font-display text-4xl font-bold text-bone sm:text-5xl lg:text-6xl">
            The Collection
          </h2>

          <div className="mt-12 grid grid-cols-2 gap-px bg-bone/30 sm:grid-cols-3 md:grid-cols-4 lg:mt-16">
            {slots.map((n) => (
              <div
                key={n}
                className="img-placeholder aspect-square !min-h-0 sepia-[0.4]"
                data-label={`Poster ${n}`}
              />
            ))}
          </div>

          <p className="mt-8 text-center font-body text-sm italic text-muted">
            Updated with every new session.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}