"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const steps = [
  {
    number: "01",
    title: "The Cut",
    body: "Get your hair right first.",
    image: "/images/hh/process-1.jpg",
  },
  {
    number: "02",
    title: "The Setup",
    body: "Backdrop, lighting, direction.",
    image: "/images/hh/process-2.jpg",
  },
  {
    number: "03",
    title: "The Shot",
    body: "Same-day selects, retouched finals.",
    image: "/images/hh/process-3.jpg",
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

export function PortraitsProcess() {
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
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={step.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <span
                aria-hidden="true"
                className="mt-6 font-display text-6xl font-bold italic leading-none text-gold"
              >
                {step.number}
              </span>
              <h3 className="mt-3 font-display text-3xl font-bold text-bone">
                {step.title}
              </h3>
              <p className="mt-2 font-body text-base text-muted">
                {step.body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}