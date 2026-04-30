"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const slots = [
  { col: "md:col-span-6", aspect: "aspect-[4/3]", src: "/images/hh/gallery-1.jpg" },
  { col: "md:col-span-6", aspect: "aspect-[4/3]", src: "/images/hh/gallery-2.jpg" },
  { col: "md:col-span-4", aspect: "aspect-square", src: "/images/hh/gallery-3.jpg" },
  { col: "md:col-span-4", aspect: "aspect-square", src: "/images/hh/gallery-4.jpg" },
  { col: "md:col-span-4", aspect: "aspect-square", src: "/images/hh/gallery-5.jpg" },
  { col: "md:col-span-8", aspect: "aspect-[16/9]", src: "/images/hh/gallery-6.jpg" },
  { col: "md:col-span-4", aspect: "aspect-[3/4]", src: "/images/hh/gallery-7.jpg" },
  { col: "md:col-span-4", aspect: "aspect-[3/4]", src: "/images/hh/gallery-8.jpg" },
  { col: "md:col-span-8", aspect: "aspect-[16/9]", src: "/images/hh/gallery-9.jpg" },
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
            <div key={i} className={`${s.col} ${s.aspect} relative overflow-hidden`}>
              <Image
                src={s.src}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}