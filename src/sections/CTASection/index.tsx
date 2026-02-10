export const CTASection = () => {
  return (
    <section className="box-border caret-transparent w-full px-0 md:px-6">
      <div className="box-border caret-transparent max-w-[1680px] w-full m-auto px-5 md:px-6">
        <div className="box-border caret-transparent gap-x-4 grid grid-cols-[repeat(6,1fr)] gap-y-4 w-full md:gap-x-6 md:grid-cols-[repeat(12,1fr)] md:gap-y-6">
          <div className="items-center self-start box-border caret-transparent gap-x-[88px] flex flex-col col-end-[span_6] col-start-1 justify-center gap-y-[88px] py-[174px] md:col-end-[span_10] md:col-start-2 md:py-24">
            <div className="box-border caret-transparent w-[333px] md:w-[722px]">
              <h2 className="text-4xl box-border caret-transparent tracking-[-0.72px] leading-[41.4px] text-center md:text-5xl md:tracking-[-0.96px] md:leading-[56.64px]">
                Let&apos;s work together and cure tyre waste
              </h2>
            </div>
            <a
              href="mailto:hello@tyrerubberroads.com"
              className="items-center bg-white box-border caret-transparent gap-x-4 flex gap-y-4 text-center w-fit px-8 py-6 rounded-[48px]"
            >
              <span className="relative box-border caret-transparent block h-4 w-4 md:h-5 md:w-5">
                <span className="absolute bg-blue-200 box-border caret-transparent block h-4 w-4 rounded-[50%] md:h-5 md:w-5"></span>
              </span>
              <p className="text-base box-border caret-transparent leading-[21.6px] md:text-lg md:leading-[24.3px]">
                Get in touch
              </p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
