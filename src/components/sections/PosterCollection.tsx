"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const slots = Array.from({ length: 12 }, (_, i) => ({
  src: `/images/hh/poster-${i + 1}.jpg`,
  alt: `Barber poster portrait ${i + 1}`,
}));

export function PosterCollection() {
  return (
    <section className="bg-surface py-24 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-center font-display text-4xl font-bold text-bone sm:text-5xl lg:text-6xl">
            The Collection
          </h2>

          <div className="mt-12 grid grid-cols-2 gap-px bg-bone/30 sm:grid-cols-3 md:grid-cols-4 lg:mt-16">
            {slots.map((s, i) => (
              <div key={i} className="relative aspect-square overflow-hidden sepia-[0.4]">
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                />
              </div>
            ))}
          </div>

          <p className="mt-8 text-center font-body text-sm italic text-muted">
            Updated with every new session.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}