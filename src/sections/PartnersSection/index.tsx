import { PartnerCarousel } from "@/sections/PartnersSection/components/PartnerCarousel";

export const PartnersSection = () => {
  return (
    <section className="box-border caret-transparent w-full px-0 md:px-6">
      <div className="bg-white box-border caret-transparent max-w-[1680px] w-full m-auto px-5 py-8 md:px-6 md:py-12">
        <div className="box-border caret-transparent gap-x-4 grid grid-cols-[repeat(6,1fr)] gap-y-4 w-full mb-12 md:gap-x-6 md:grid-cols-[repeat(12,1fr)] md:gap-y-6 md:mb-32">
          <div className="self-start box-border caret-transparent col-end-[span_6] col-start-1 md:col-end-[span_5] md:col-start-2">
            <h1 className="text-[22px] box-border caret-transparent tracking-[0.22px] leading-[30.8px] md:text-[32px] md:tracking-[-0.32px] md:leading-[39.68px]">
              Backed by Scotland&apos;s net zero mission
            </h1>
          </div>
          <div className="self-start box-border caret-transparent col-end-[span_6] col-start-1 md:col-end-[span_5] md:col-start-7">
            <div className="text-stone-600 text-base box-border caret-transparent leading-[23.04px] pt-2 md:leading-6 md:pt-0">
              <div className="box-border caret-transparent leading-[23.04px] md:leading-6">
                <p className="box-border caret-transparent leading-[23.04px] md:leading-6">
                  We work with the Scottish National Investment Bank,
                  Strathclyde University and Transport Scotland to prove,
                  certify and scale Tyrmac for roads and infrastructure.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="items-center box-border caret-transparent gap-x-4 flex gap-y-4">
          <button
            aria-label="Previous slide"
            className="relative items-center bg-blue-100 caret-transparent gap-x-2 flex h-8 justify-center gap-y-2 text-center w-8 p-0 rounded-[32px]"
          >
            <img
              src="https://c.animaapp.com/mldqw0m5w9aM04/assets/icon-5.svg"
              alt="Icon"
              className="box-border caret-transparent h-3.5 w-3.5"
            />
          </button>
          <button
            aria-label="Next slide"
            className="relative items-center bg-blue-100 caret-transparent gap-x-2 flex h-8 justify-center gap-y-2 text-center w-8 p-0 rounded-[32px]"
          >
            <img
              src="https://c.animaapp.com/mldqw0m5w9aM04/assets/icon-6.svg"
              alt="Icon"
              className="box-border caret-transparent h-3.5 w-3.5"
            />
          </button>
        </div>
        <PartnerCarousel />
      </div>
    </section>
  );
};
