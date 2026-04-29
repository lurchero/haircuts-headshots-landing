"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const options = [
  {
    label: "Option A",
    title: "Digital Print File",
  },
  {
    label: "Option B",
    title: "Printed & Shipped",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function PosterOrder() {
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
            Get the Poster
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:gap-10"
        >
          {options.map((opt) => (
            <motion.article
              key={opt.label}
              variants={item}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-start rounded-sm border border-muted/30 bg-surface p-8 lg:p-10"
            >
              <span className="font-body text-xs uppercase tracking-widest text-gold">
                {opt.label}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-bone lg:text-3xl">
                {opt.title}
              </h3>
              <span className="mt-4 inline-flex rounded-full border border-muted/40 px-3 py-1 font-body text-xs uppercase tracking-widest text-muted">
                Pricing TBD
              </span>
              <a
                href="mailto:hello@haircutsandheadshots.com?subject=Barber%20Poster%20Order"
                className="mt-8 inline-flex items-center justify-center rounded-md bg-gold px-6 py-3 font-body text-sm font-semibold uppercase tracking-wider text-bg transition-colors hover:bg-gold/90"
              >
                Order
              </a>
            </motion.article>
          ))}
        </motion.div>

        <p className="mx-auto mt-10 max-w-2xl text-center font-body text-sm italic text-muted">
          Each print is limited run. Printed on heavyweight matte stock.
        </p>
      </Container>
    </section>
  );
}