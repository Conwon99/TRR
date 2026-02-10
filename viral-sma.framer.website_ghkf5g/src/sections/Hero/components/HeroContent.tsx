import { LogoCarousel } from "@/sections/Hero/components/LogoCarousel";
import { HeroText } from "@/sections/Hero/components/HeroText";
import { HeroButton } from "@/sections/Hero/components/HeroButton";

export const HeroContent = () => {
  return (
    <div className="relative content-start items-start box-border caret-transparent gap-x-8 flex basis-auto flex-col grow-0 shrink-0 h-min justify-center gap-y-8 w-full md:basis-0 md:grow md:w-px">
      <div className="relative content-center items-center box-border caret-transparent gap-x-8 flex flex-col shrink-0 h-min justify-center gap-y-8 w-full md:content-start md:items-start">
        <div className="relative content-center items-center bg-black/0 box-border caret-transparent gap-x-1.5 flex shrink-0 h-min justify-center gap-y-1.5 w-min overflow-hidden rounded-lg">
          <LogoCarousel />
        </div>
        <HeroText />
        <HeroButton />
      </div>
    </div>
  );
};
