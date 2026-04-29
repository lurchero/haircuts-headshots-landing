"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

export function TalentHero() {
  return (
    <section className="grain-overlay relative bg-bg py-24 lg:py-32">
      <Container className="relative z-10">
        <motion.div
          className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-bone sm:text-6xl lg:text-7xl xl:text-8xl">
            The People Behind the Work.
          </h1>
          <div
            className="img-placeholder aspect-[4/5] w-full"
            data-label="Studio / group"
          />
        </motion.div>
      </Container>
    </section>
  );
}