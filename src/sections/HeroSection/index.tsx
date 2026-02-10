import { HeroContent } from "@/sections/HeroSection/components/HeroContent";

export const HeroSection = () => {
  return (
    <section className="relative items-center box-border caret-transparent flex h-screen min-h-screen overflow-hidden -mt-16 md:mt-[-84px]">
      <div className="absolute box-border caret-transparent w-full inset-0 overflow-hidden">
        <div className="absolute box-border caret-transparent inset-0 min-w-full min-h-full">
          <video
            src="/Video loop.mp4"
            loop
            playsInline
            muted
            autoPlay
            preload="auto"
            className="absolute box-border caret-transparent min-h-full min-w-full w-full h-full object-cover object-center pointer-events-none"
          />
        </div>
        <div className="absolute bg-stone-700 box-border caret-transparent opacity-20 inset-0"></div>
      </div>
      <div className="box-border caret-transparent w-full px-0 md:px-6">
        <HeroContent />
      </div>
    </section>
  );
};
