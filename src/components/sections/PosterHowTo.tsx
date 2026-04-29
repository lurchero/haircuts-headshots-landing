"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const steps = [
  { number: "01", text: "Book a session" },
  { number: "02", text: "Get your portrait" },
  { number: "03", text: "You're on the poster" },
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

export function PosterHowTo() {
  return (
    <section className="bg-bg py-24 lg:py-32">
      <Container>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-12 md:grid-cols-3 md:gap-8"
        >
          {steps.map((step) => (
            <motion.div
              key={step.number}
              variants={item}
              transition={{ duration: 0.5 }}
              className="flex flex-col"
            >
              <span
                aria-hidden="true"
                className="font-display text-6xl font-bold italic leading-none text-gold"
              >
                {step.number}
              </span>
              <p className="mt-4 font-display text-2xl font-bold text-bone lg:text-3xl">
                {step.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}