"use client";

import { motion } from "framer-motion";

export function TalentTC() {
  return (
    <section className="bg-bg">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="border-t-2 border-gold"
      >
        <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-20">
          <div
            className="img-placeholder grain-overlay aspect-[3/4] w-full max-w-[300px]"
            data-label="TC — portrait"
          />
          <h2 className="mt-10 font-display text-6xl font-bold leading-none text-bone sm:text-7xl">
            TC
          </h2>
          <p className="mt-8 max-w-[480px] font-body text-lg leading-relaxed text-bone">
            TC would have been one of our featured photographers. His eye for Atlanta — for its people, its light, its energy — was singular. This page holds a place for him. Rest easy.
          </p>
        </div>
      </motion.div>
      <div className="h-px w-full bg-gold" />
    </section>
  );
}