"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

export interface Person {
  name: string;
  role: string;
  bio: string;
  image: string | null;
  placeholderLabel: string;
}

interface TalentSectionProps {
  header: string;
  people: Person[];
}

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

export function TalentSection({ header, people }: TalentSectionProps) {
  return (
    <section className="bg-bg py-24 lg:py-32">
      <Container>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="font-display text-4xl font-bold text-bone sm:text-5xl"
        >
          {header}
        </motion.h2>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16 lg:mt-16"
        >
          {people.map((person, i) => (
            <motion.article
              key={`${person.name}-${i}`}
              variants={item}
              transition={{ duration: 0.5 }}
              className="flex flex-col"
            >
              {person.image ? (
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={person.image}
                    alt={person.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              ) : (
                <div
                  className="img-placeholder aspect-[3/4] w-full"
                  data-label={person.placeholderLabel}
                />
              )}
              <h3 className="mt-6 font-display text-3xl font-bold uppercase text-bone lg:text-4xl">
                {person.name}
              </h3>
              <p className="mt-2 font-body text-sm uppercase tracking-widest text-gold">
                {person.role}
              </p>
              <p className="mt-5 font-body text-base leading-relaxed text-bone/80 lg:text-lg">
                {person.bio}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}