"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const slots = Array.from({ length: 6 }, (_, i) => ({
  src: `/images/hh/work-${i + 1}.jpg`,
  alt: `Studio portrait ${i + 1}`,
}));

export function WorkPreview() {
  return (
    <section className="bg-bg py-24 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
            {slots.map((s, i) => (
              <div
                key={i}
                className="group relative aspect-[4/5] w-[260px] flex-none snap-start overflow-hidden rounded-sm transition-shadow hover:ring-1 hover:ring-gold sm:w-[300px] lg:w-[340px]"
              >
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 260px, (max-width: 1024px) 300px, 340px"
                />
              </div>
            ))}
          </div>

          <div className="mt-10">
            <a
              href="/portraits"
              className="font-body text-sm uppercase tracking-widest text-gold transition-opacity hover:opacity-80"
            >
              From the studio →
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}