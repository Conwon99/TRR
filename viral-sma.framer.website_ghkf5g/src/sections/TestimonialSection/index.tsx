import { TestimonialCard } from "@/sections/TestimonialSection/components/TestimonialCard";
import { TestimonialVideo } from "@/sections/TestimonialSection/components/TestimonialVideo";

export const TestimonialSection = () => {
  return (
    <div className="static box-content caret-black shrink max-w-none min-h-0 min-w-0 w-auto z-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:max-w-[1200px] md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:z-[1] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
      <section className="static [align-items:normal] box-content caret-black gap-x-[normal] block h-auto justify-normal max-w-none gap-y-[normal] w-auto p-0 md:relative md:content-center md:items-center md:aspect-auto md:box-border md:caret-transparent md:gap-x-4 md:flex md:h-min md:justify-center md:max-w-full md:overscroll-x-auto md:overscroll-y-auto md:gap-y-4 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:px-16 md:py-20 md:scroll-m-0 md:scroll-p-[auto]">
        <TestimonialCard />
        <TestimonialVideo />
      </section>
    </div>
  );
};
