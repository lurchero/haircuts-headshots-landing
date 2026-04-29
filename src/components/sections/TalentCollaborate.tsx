"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

export function TalentCollaborate() {
  return (
    <section className="bg-bg py-24 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-display text-4xl font-bold text-bone sm:text-5xl lg:text-6xl">
            Want to work with us?
          </h2>
          <a
            href="mailto:hello@haircutsandheadshots.com?subject=Collaboration"
            className="mt-10 inline-flex items-center justify-center rounded-md bg-gold px-8 py-4 font-body text-base font-semibold uppercase tracking-wider text-bg transition-colors hover:bg-gold/90"
          >
            Get in Touch
          </a>
        </motion.div>
      </Container>
    </section>
  );
}