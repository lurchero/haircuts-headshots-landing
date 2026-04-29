"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const types = [
  {
    title: "Professional",
    body: "Clean, confident. Built for LinkedIn, press kits, and business profiles.",
    placeholder: "Professional Type",
  },
  {
    title: "Creative",
    body: "Editorial energy. For musicians, artists, and creatives who need more than a headshot.",
    placeholder: "Creative Type",
  },
  {
    title: "Executive",
    body: "Authority framing. For founders, speakers, and leaders.",
    placeholder: "Executive Type",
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

export function PortraitTypes() {
  return (
    <section className="bg-bg py-24 lg:py-32">
      <Container>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-10 md:grid-cols-3 md:gap-8"
        >
          {types.map((t) => (
            <motion.article
              key={t.title}
              variants={item}
              transition={{ duration: 0.5 }}
              className="flex flex-col"
            >
              <div
                className="img-placeholder aspect-[4/5] w-full"
                data-label={t.placeholder}
              />
              <h3 className="mt-6 font-display text-3xl font-bold text-bone">
                {t.title}
              </h3>
              <p className="mt-3 font-body text-base text-muted">{t.body}</p>
              <a
                href="https://book.thecut.co/lurchero"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center self-start rounded-md border border-bone/40 px-5 py-2.5 font-body text-sm font-semibold uppercase tracking-wider text-bone transition-colors hover:border-gold hover:text-gold"
              >
                Book this session
              </a>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}