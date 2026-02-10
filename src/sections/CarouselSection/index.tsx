import { CarouselControls } from "@/sections/CarouselSection/components/CarouselControls";
import { CarouselSlide } from "@/sections/CarouselSection/components/CarouselSlide";
import { ProblemResultsBlock } from "@/sections/CarouselSection/components/ProblemResultsBlock";

export const CarouselSection = () => {
  return (
    <section className="box-border caret-transparent w-full px-0 md:px-6">
      <div className="bg-white box-border caret-transparent max-w-[1680px] w-full m-auto px-5 md:px-6">
        <div className="box-border caret-transparent py-6">
          <div className="box-border caret-transparent gap-x-4 grid grid-cols-[repeat(6,1fr)] gap-y-4 w-full md:gap-x-6 md:grid-cols-[repeat(12,1fr)] md:gap-y-6">
            <div className="self-start box-border caret-transparent col-start-[span_6] md:col-start-[span_4]">
              <CarouselControls />
            </div>
            <CarouselSlide />
          </div>
          <div className="box-border caret-transparent gap-x-4 grid grid-cols-[repeat(6,1fr)] gap-y-4 w-full md:gap-x-6 md:grid-cols-[repeat(12,1fr)] md:gap-y-6">
            <div className="self-auto box-content caret-black col-start-auto min-h-0 min-w-0 md:self-start md:aspect-auto md:box-border md:caret-transparent md:col-start-[span_12] md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
              <div className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"></div>
            </div>
          </div>
        </div>
      </div>
      <ProblemResultsBlock />
    </section>
  );
};
