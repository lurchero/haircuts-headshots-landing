"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

export function PosterHero() {
  return (
    <section className="relative overflow-hidden bg-bg py-32 lg:py-48">
      <div className="pointer-events-none absolute inset-0 bg-bone opacity-[0.03]" />
      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight text-bone sm:text-7xl lg:text-8xl xl:text-9xl">
            THE MODERN
            <br />
            BARBER POSTER
          </h1>
          <p className="mt-8 max-w-xl font-body text-xl uppercase tracking-wider text-muted lg:text-2xl">
            All the cuts. One wall. Every face a story.
          </p>
          <div className="mt-12 h-px w-full bg-gold" />
        </motion.div>
      </Container>
    </section>
  );
}