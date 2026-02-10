import { HeroSection } from "@/sections/HeroSection";
import { ContentSection } from "@/sections/ContentSection";
import { CarouselSection } from "@/sections/CarouselSection";
import { TechnologySection } from "@/sections/TechnologySection";
import { VideoSection } from "@/sections/VideoSection";
import { PartnersSection } from "@/sections/PartnersSection";
import { CTASection } from "@/sections/CTASection";
import { NewsSection } from "@/sections/NewsSection";

export const Main = () => {
  return (
    <main className="relative box-border caret-transparent">
      <HeroSection />
      <div className="box-border caret-transparent">
        <ContentSection />
        <CarouselSection />
        <TechnologySection />
        <VideoSection />
      </div>
      <PartnersSection />
      <CTASection />
      <NewsSection />
    </main>
  );
};
