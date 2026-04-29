"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const slots = [
  { col: "md:col-span-6", aspect: "aspect-[4/3]", label: "Gallery 1" },
  { col: "md:col-span-6", aspect: "aspect-[4/3]", label: "Gallery 2" },
  { col: "md:col-span-4", aspect: "aspect-square", label: "Gallery 3" },
  { col: "md:col-span-4", aspect: "aspect-square", label: "Gallery 4" },
  { col: "md:col-span-4", aspect: "aspect-square", label: "Gallery 5" },
  { col: "md:col-span-8", aspect: "aspect-[16/9]", label: "Gallery 6" },
  { col: "md:col-span-4", aspect: "aspect-[3/4]", label: "Gallery 7" },
  { col: "md:col-span-4", aspect: "aspect-[3/4]", label: "Gallery 8" },
  { col: "md:col-span-8", aspect: "aspect-[16/9]", label: "Gallery 9" },
];

export function PortraitGallery() {
  return (
    <section className="bg-bg py-24 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-4"
        >
          {slots.map((s, i) => (
            <div
              key={i}
              className={`${s.col} ${s.aspect} img-placeholder grain-overlay !min-h-0 overflow-hidden`}
              data-label={s.label}
            />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}