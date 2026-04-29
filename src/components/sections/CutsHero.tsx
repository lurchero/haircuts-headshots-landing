"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

export function CutsHero() {
  return (
    <section className="relative h-[80vh] min-h-[500px] w-full overflow-hidden bg-bg">
      <div
        className="img-placeholder grain-overlay !min-h-0 absolute inset-0 h-full w-full"
        data-label="Cuts hero"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 pb-12 lg:pb-20">
        <Container>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-body text-6xl font-semibold uppercase leading-[0.9] tracking-tight text-bone sm:text-7xl lg:text-8xl xl:text-9xl"
          >
            The Work Speaks.
          </motion.h1>
        </Container>
      </div>
    </section>
  );
}