export const HeroContent = () => {
  return (
    <div className="relative text-white box-border caret-transparent h-full min-h-0 max-w-[1680px] w-full m-auto px-5 md:px-6">
      <div className="box-border caret-transparent gap-x-4 flex flex-col grid-cols-[repeat(6,1fr)] h-full gap-y-4 w-full pt-20 pb-24 md:gap-x-8 md:grid md:flex-row md:grid-cols-[repeat(12,1fr)] md:h-auto md:gap-y-6 md:pt-28 md:pb-12">
        <div className="self-start box-border caret-transparent col-start-[span_6] md:col-span-5 max-w-xl">
          <h1 className="text-4xl box-border caret-transparent tracking-[-0.72px] leading-tight md:text-5xl md:tracking-[-0.96px]">
            End tyre waste.
            <br />
            Build better roads.
          </h1>
        </div>
        <div className="items-end self-start box-border caret-transparent flex col-start-[span_6] h-full md:items-center md:col-span-5 max-w-md">
          <div className="text-lg box-border caret-transparent tracking-[-0.18px] leading-[25.2px] md:text-xl md:tracking-[-0.2px] md:leading-7">
            <p className="text-lg box-border caret-transparent tracking-[-0.18px] leading-[25.2px] md:text-xl md:tracking-[-0.2px] md:leading-7">
              We turn end-of-life tyres into durable, climate-resistant road
              surfacing with our patented bonding technology. Together we can
              stop the waste and fix the roads.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
