"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const testimonials = [
  {
    quote: "Best cut I've had in Atlanta — and the photos were crazy.",
    image: "/images/hh/testimonial-1.jpg",
  },
  {
    quote: "Perfect for creatives who actually care about how they look on camera.",
    image: "/images/hh/testimonial-2.jpg",
  },
  {
    quote: "Didn't feel rushed. The whole experience felt intentional.",
    image: "/images/hh/testimonial-3.jpg",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function Testimonials() {
  return (
    <section className="bg-bg py-24 lg:py-32">
      <Container>
        <motion.div
          className="grid gap-10 md:grid-cols-3 md:gap-12"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={item}
              transition={{ duration: 0.5 }}
              className="flex flex-col"
            >
              <div className="relative h-16 w-16 overflow-hidden rounded-full border border-muted/30">
                <Image
                  src={t.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
              <p className="mt-6 font-display text-2xl italic leading-relaxed text-bone lg:text-3xl">
                &quot;{t.quote}&quot;
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}