import { PortraitsHero } from "@/components/sections/PortraitsHero";
import { PortraitTypes } from "@/components/sections/PortraitTypes";
import { PortraitGallery } from "@/components/sections/PortraitGallery";
import { PortraitsProcess } from "@/components/sections/PortraitsProcess";
import { BookingPanel } from "@/components/sections/BookingPanel";

export default function PortraitsPage() {
  return (
    <main>
      <PortraitsHero />
      <PortraitTypes />
      <PortraitGallery />
      <PortraitsProcess />
      <BookingPanel headline="Ready to get your portrait?" />
    </main>
  );
}