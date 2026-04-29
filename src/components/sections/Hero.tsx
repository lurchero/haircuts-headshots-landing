"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export function Hero() {
  return (
    <section className="grain-overlay relative flex min-h-screen items-center bg-bg">
      <Container className="relative z-10 py-16 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.h1
              className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-bone sm:text-6xl lg:text-7xl xl:text-8xl"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              The Cut. The Shot. The Culture.
            </motion.h1>

            <motion.p
              className="mt-8 max-w-md font-body text-xl text-muted"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              Atlanta&apos;s premier barbershop and portrait studio.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-col gap-4 sm:flex-row"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              <a
                href="https://book.thecut.co/lurchero"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md bg-gold px-6 py-3 font-body text-base font-semibold uppercase tracking-wider text-bg transition-colors hover:bg-gold/90"
              >
                Book a Session
              </a>
              <a
                href="/portraits"
                className="inline-flex items-center justify-center rounded-md border border-bone/40 bg-transparent px-6 py-3 font-body text-base font-semibold uppercase tracking-wider text-bone transition-colors hover:border-gold hover:text-gold"
              >
                See the Work
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative aspect-[4/5] overflow-hidden rounded-sm lg:aspect-[3/4]"
          >
            <Image
              src="/images/hh/hero.jpg"
              alt="Haircuts and Headshots — Atlanta studio"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/40 to-transparent" />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}