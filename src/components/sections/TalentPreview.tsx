"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const talent = [
  {
    name: "Deshann (Lurchero)",
    role: "Co-Founder · Photographer & Barber",
    placeholder: "Talent — Deshann",
  },
  {
    name: "Javon Lee",
    role: "Photographer",
    placeholder: "Talent — Javon",
  },
  {
    name: "Ernest",
    role: "Co-Founder · Barber",
    placeholder: "Talent — Ernest",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function TalentPreview() {
  return (
    <section className="bg-bg py-24 lg:py-32">
      <Container>
        <motion.div
          className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-10"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {talent.map((person) => (
            <motion.a
              key={person.name}
              href="/talent"
              className="group flex flex-col"
              variants={item}
              transition={{ duration: 0.5 }}
            >
              <div
                className="img-placeholder aspect-[3/4] w-full"
                data-label={person.placeholder}
              />
              <h3 className="mt-5 font-display text-2xl font-bold text-bone underline decoration-transparent decoration-1 underline-offset-4 transition-colors group-hover:decoration-gold">
                {person.name}
              </h3>
              <p className="mt-1 font-body text-xs uppercase tracking-widest text-muted">
                {person.role}
              </p>
            </motion.a>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}