"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

export function PortraitsHero() {
  return (
    <section className="grain-overlay relative bg-bg py-32 lg:py-48">
      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl"
        >
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-bone sm:text-6xl lg:text-7xl xl:text-8xl">
            Portraits Built for People Who Move.
          </h1>
          <p className="mt-8 max-w-2xl font-body text-xl text-muted lg:text-2xl">
            Professional headshots, creative portraits, and executive sessions — all shot in-studio after your cut.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}