export const CarouselSlide = () => {
  return (
    <div className="relative self-start box-border caret-transparent flex col-end-[span_6] col-start-1 overflow-x-hidden overflow-y-auto mb-0 md:col-end-[span_5] md:col-start-6 md:mb-32">
      <div className="box-border caret-transparent shrink-0 w-full">
        <h2 className="text-xl box-border caret-transparent tracking-[0.2px] leading-7 mb-4 md:text-2xl md:tracking-[-0.24px] md:leading-[29.76px]">
          The problem we solve
        </h2>
        <div className="text-stone-600 text-base box-border caret-transparent leading-[23.04px] mb-4 md:leading-6">
          <div className="box-border caret-transparent leading-[23.04px] md:leading-6">
            <p className="box-border caret-transparent leading-[23.04px] md:leading-6">
              <span className="font-normal box-border caret-transparent leading-[23.04px] md:leading-6">
                Around 75 million tyres are discarded every year. Too many are
                burned or shipped abroad with no real recycling — with serious
                environmental and health impacts. We turn that waste into roads.
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
