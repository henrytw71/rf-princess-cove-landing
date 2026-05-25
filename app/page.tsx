import { Header } from "@/components/layout/Header";
import { StickyWhatsApp } from "@/components/layout/StickyWhatsApp";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { CoreValues } from "@/components/sections/CoreValues";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { Gallery } from "@/components/sections/Gallery";
import { UnitTabs } from "@/components/units/UnitTabs";
import { Amenities } from "@/components/sections/Amenities";
import { Location } from "@/components/sections/Location";
import { Trust } from "@/components/sections/Trust";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <CoreValues />
        <WhyChoose />
        <Gallery />
        <UnitTabs />
        <Amenities />
        <Location />
        <Trust />
        <FinalCTA />
      </main>
      <Footer />
      <StickyWhatsApp />
    </>
  );
}
