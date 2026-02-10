import { ProcessCard } from "@/sections/ProcessSection/components/ProcessCard";

export const ProcessGrid = () => {
  return (
    <div className="static box-content caret-black gap-x-[normal] block shrink auto-rows-auto grid-cols-none grid-rows-none h-auto justify-normal min-h-0 min-w-0 gap-y-[normal] w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:gap-x-8 md:grid md:shrink-0 md:auto-rows-min md:grid-cols-[repeat(3,minmax(200px,1fr))] md:grid-rows-[repeat(1,min-content)] md:h-min md:justify-center md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:gap-y-8 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
      <img
        src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-13.svg"
        alt="Icon"
        className="static box-content caret-black shrink transform-none align-middle w-auto z-auto left-auto top-auto md:absolute md:aspect-[7.81111_/_1] md:box-border md:caret-transparent md:shrink-0 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:translate-x-[-50.0%] md:align-baseline md:w-[703px] md:z-0 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:left-2/4 md:top-[11px]"
      />
      <ProcessCard
        iconUrl="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-14.svg"
        iconAlt="Icon"
        title="Strategy First"
        description="We align on goals, audience, and content direction before anything goes live."
      />
      <ProcessCard
        iconUrl="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-15.svg"
        iconAlt="Icon"
        title="Create & Manage"
        description="We handle the production, scheduling, and posting across all key platforms."
      />
      <ProcessCard
        iconUrl="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-16.svg"
        iconAlt="Icon"
        title="Review & Refine"
        description="We track performance, learn what’s working, and adjust as needed."
      />
    </div>
  );
};
