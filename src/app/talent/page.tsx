import { TalentHero } from "@/components/sections/TalentHero";
import { TalentSection, type Person } from "@/components/sections/TalentSection";
import { TalentTC } from "@/components/sections/TalentTC";
import { TalentCollaborate } from "@/components/sections/TalentCollaborate";

const photographers: Person[] = [
  {
    name: "DESHANN REED (LURCHERO)",
    role: "Co-Founder, Photographer",
    bio: "Twenty years behind the camera and the chair. Deshann built H&H as a space where precision meets portrait. Every session is a collaboration.",
    image: null,
    placeholderLabel: "Talent — Deshann (Photographer)",
  },
  {
    name: "JAVON LEE",
    role: "Photographer",
    bio: "Javon's eye for light and character brings something different to every portrait. His work blurs the line between editorial and intimate.",
    image: null,
    placeholderLabel: "Talent — Javon",
  },
];

const barbers: Person[] = [
  {
    name: "DESHANN REED (LURCHERO)",
    role: "Co-Founder, Master Barber",
    bio: "Precision cuts, sharp lines, and twenty years of earned trust. Lurchero set the standard at H&H.",
    image: null,
    placeholderLabel: "Talent — Deshann (Barber)",
  },
  {
    name: "ERNEST",
    role: "Co-Founder, Master Barber",
    bio: "Ernest built his clientele the old-fashioned way — one great cut at a time. The co-founder of Ernie's in the Cut brings that same standard to every H&H session.",
    image: null,
    placeholderLabel: "Talent — Ernest",
  },
];

export default function TalentPage() {
  return (
    <main>
      <TalentHero />
      <TalentSection header="Behind the Lens" people={photographers} />
      <TalentSection header="At the Chair" people={barbers} />
      <TalentTC />
      <TalentCollaborate />
    </main>
  );
}