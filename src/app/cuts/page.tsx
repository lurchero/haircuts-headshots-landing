import { CutsHero } from "@/components/sections/CutsHero";
import { CutGallery } from "@/components/sections/CutGallery";
import { CutStyleTags } from "@/components/sections/CutStyleTags";
import { BookingPanel } from "@/components/sections/BookingPanel";

export default function CutsPage() {
  return (
    <main>
      <CutsHero />
      <CutGallery />
      <CutStyleTags />
      <BookingPanel headline="Ready for your cut?" ctaLabel="Book Now" />
    </main>
  );
}