import { PosterHero } from "@/components/sections/PosterHero";
import { PosterWhatItIs } from "@/components/sections/PosterWhatItIs";
import { PosterCollection } from "@/components/sections/PosterCollection";
import { PosterHowTo } from "@/components/sections/PosterHowTo";
import { PosterOrder } from "@/components/sections/PosterOrder";
import { PosterHeritage } from "@/components/sections/PosterHeritage";

export default function ThePosterPage() {
  return (
    <main>
      <PosterHero />
      <PosterWhatItIs />
      <PosterCollection />
      <PosterHowTo />
      <PosterOrder />
      <PosterHeritage />
    </main>
  );
}