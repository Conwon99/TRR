export const TechnologySection = () => {
  return (
    <section className="box-border caret-transparent w-full px-0 md:px-6">
      <div className="bg-white box-border caret-transparent max-w-[1680px] w-full m-auto px-5 py-8 md:px-6 md:py-[72px]">
        <div className="box-border caret-transparent gap-x-4 grid grid-cols-[repeat(6,1fr)] gap-y-4 w-full md:gap-x-6 md:grid-cols-[repeat(12,1fr)] md:gap-y-6">
          <div className="self-start box-border caret-transparent col-end-[span_6] col-start-1 md:col-end-[span_8]">
            <div className="box-border caret-transparent gap-x-8 flex flex-col gap-y-8">
              <figure className="box-border caret-transparent">
                <blockquote className="text-xl box-border caret-transparent tracking-[0.2px] leading-7 md:text-2xl md:tracking-[-0.24px] md:leading-[29.76px]">
                  <div className="text-xl box-border caret-transparent tracking-[0.2px] leading-7 md:text-2xl md:tracking-[-0.24px] md:leading-[29.76px]">
                    <p className="text-xl box-border caret-transparent tracking-[0.2px] leading-7 md:text-2xl md:tracking-[-0.24px] md:leading-[29.76px]">
                      Our{" "}
                      <a
                        href="/technology"
                        className="text-stone-500 text-xl font-semibold box-border caret-transparent tracking-[0.2px] leading-7 md:text-2xl md:tracking-[-0.24px] md:leading-[29.76px]"
                      >
                        bonding technology
                      </a>
                      is patented and makes Tyrmac possible: we use the full
                      tyre — including wire — so nothing is wasted. We&apos;re
                      pursuing HAPAS certification and working with Strathclyde
                      University and Transport Scotland to prove and scale the
                      solution. Ready to make every road part of the fix.
                    </p>
                  </div>
                </blockquote>
              </figure>
              <a
                href="/technology"
                className="items-center box-border caret-transparent gap-x-2 flex gap-y-2 text-center w-fit pt-2 pb-[9px] rounded-[32px]"
              >
                <span className="relative box-border caret-transparent block h-4 w-4 md:h-5 md:w-5">
                  <span className="absolute bg-blue-200 box-border caret-transparent block h-4 w-4 rounded-[50%] md:h-5 md:w-5"></span>
                </span>
                <p className="text-base font-semibold box-border caret-transparent leading-[21.6px] md:text-lg md:leading-[24.3px]">
                  Read more about our technology
                </p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
