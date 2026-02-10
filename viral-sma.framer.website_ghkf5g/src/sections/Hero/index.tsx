import { HeroContent } from "@/sections/Hero/components/HeroContent";
import { MobilePreview } from "@/sections/Hero/components/MobilePreview";

export const Hero = () => {
  return (
    <section className="relative content-center items-center box-border caret-transparent gap-x-16 flex flex-col shrink-0 h-min justify-start max-w-[1200px] gap-y-16 w-full z-[1] overflow-hidden pt-[120px] pb-20 px-6 md:flex-row md:px-16">
      <HeroContent />
      <MobilePreview />
    </section>
  );
};
