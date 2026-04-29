"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

export function SplitStatement() {
  return (
    <section className="bg-bg py-24 lg:py-32">
      <Container>
        <motion.div
          className="grid gap-12 lg:grid-cols-2 lg:gap-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col">
            <span
              aria-hidden="true"
              className="font-display text-[160px] font-bold italic leading-none text-gold lg:text-[240px]"
            >
              &ldquo;
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold leading-tight text-bone sm:text-5xl lg:text-6xl">
              We don&apos;t just cut hair.
            </h2>
          </div>

          <div className="flex items-center">
            <p className="font-body text-xl leading-relaxed text-bone/90 lg:text-2xl">
              We build the whole look.
              <br />
              Precision cuts. Portrait-quality photography.
              <br />
              One session, one result. Ready for what&apos;s next.
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}