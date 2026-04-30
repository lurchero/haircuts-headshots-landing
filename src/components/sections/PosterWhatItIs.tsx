"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

export function PosterWhatItIs() {
  return (
    <section className="bg-bg py-24 lg:py-32">
      <Container>
        <motion.div
          className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <p className="font-body text-lg leading-relaxed text-bone/90 lg:text-xl">
              The barber poster has always been the heartbeat of the shop. Every cut on the wall is a person, a style, a moment. We&apos;re bringing that tradition into the modern era. Every client who comes through Haircuts &amp; Headshots becomes part of the living archive. A portrait. A cut. A poster.
            </p>
          </div>
          <div className="relative aspect-[2/3] w-full overflow-hidden">
            <Image
              src="/images/hh/poster-mockup.jpg"
              alt="Barber poster mockup"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}