"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const lurcheroSlots = [
  { aspect: "aspect-[3/4]", label: "Lurchero — Cut 1" },
  { aspect: "aspect-square", label: "Lurchero — Cut 2" },
  { aspect: "aspect-[4/5]", label: "Lurchero — Cut 3" },
  { aspect: "aspect-[3/4]", label: "Lurchero — Cut 4" },
  { aspect: "aspect-[4/5]", label: "Lurchero — Cut 5" },
  { aspect: "aspect-square", label: "Lurchero — Cut 6" },
];

const ernestSlots = [
  { aspect: "aspect-[3/4]", label: "Ernest — Cut 1" },
  { aspect: "aspect-square", label: "Ernest — Cut 2" },
  { aspect: "aspect-[3/4]", label: "Ernest — Cut 3" },
  { aspect: "aspect-[4/5]", label: "Ernest — Cut 4" },
  { aspect: "aspect-square", label: "Ernest — Cut 5" },
  { aspect: "aspect-[4/5]", label: "Ernest — Cut 6" },
];

interface MasonryProps {
  slots: { aspect: string; label: string }[];
}

function Masonry({ slots }: MasonryProps) {
  return (
    <div className="columns-2 gap-3 md:columns-3 md:gap-4">
      {slots.map((s, i) => (
        <div
          key={i}
          className={`${s.aspect} img-placeholder !min-h-0 mb-3 break-inside-avoid md:mb-4`}
          data-label={s.label}
        />
      ))}
    </div>
  );
}

export function CutGallery() {
  return (
    <section className="bg-bg py-24 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-body text-sm font-semibold uppercase tracking-widest text-gold">
            Lurchero
          </h2>
          <div className="mt-6">
            <Masonry slots={lurcheroSlots} />
          </div>

          <h2 className="mt-16 font-body text-sm font-semibold uppercase tracking-widest text-gold lg:mt-24">
            Ernest
          </h2>
          <div className="mt-6">
            <Masonry slots={ernestSlots} />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}