import { Hero } from "@/components/sections/Hero";
import { SplitStatement } from "@/components/sections/SplitStatement";
import { WorkPreview } from "@/components/sections/WorkPreview";
import { PosterTease } from "@/components/sections/PosterTease";
import { TalentPreview } from "@/components/sections/TalentPreview";
import { Testimonials } from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <main>
      <Hero />
      <SplitStatement />
      <WorkPreview />
      <PosterTease />
      <TalentPreview />
      <Testimonials />
    </main>
  );
}