export const ContentSection = () => {
  return (
    <section className="box-border caret-transparent w-full px-0 md:px-6">
      <div className="box-border caret-transparent max-w-[1680px] w-full m-auto px-5 py-8 md:px-6 md:py-[72px]">
        <div className="box-border caret-transparent gap-x-4 grid grid-cols-[repeat(6,1fr)] gap-y-4 w-full md:gap-x-6 md:grid-cols-[repeat(12,1fr)] md:gap-y-6">
          <div className="self-start box-border caret-transparent col-end-[span_6] col-start-1 md:col-end-[span_8]">
            <div className="box-border caret-transparent gap-x-8 flex flex-col gap-y-8">
              <figure className="box-border caret-transparent">
                <blockquote className="text-[22px] box-border caret-transparent tracking-[0.22px] leading-[30.8px] md:text-[32px] md:tracking-[-0.32px] md:leading-[39.68px]">
                  <div className="text-[22px] box-border caret-transparent tracking-[0.22px] leading-[30.8px] md:text-[32px] md:tracking-[-0.32px] md:leading-[39.68px]">
                    <p className="text-[22px] box-border caret-transparent tracking-[0.22px] leading-[30.8px] md:text-[32px] md:tracking-[-0.32px] md:leading-[39.68px]">
                      Our product{" "}
                      <a
                        href="/product"
                        className="text-stone-500 text-[22px] font-semibold box-border caret-transparent tracking-[0.22px] leading-[30.8px] md:text-[32px] md:tracking-[-0.32px] md:leading-[39.68px]"
                      >
                        Tyremac®
                      </a>{" "}
                      combines end-of-life tyres, tarmac and our patented
                      bonding agent into one durable surface — climate resistant,
                      virtually impossible to damage, and instantly repairable if
                      it ever is.
                    </p>
                  </div>
                </blockquote>
              </figure>
            </div>
          </div>
          <div className="self-start box-border caret-transparent col-end-[span_6] col-start-1 md:col-end-[span_3] md:col-start-10">
            <div className="text-base box-border caret-transparent leading-[23.04px] md:leading-6">
              <div className="box-border caret-transparent leading-[23.04px] md:leading-6">
                <p className="box-border caret-transparent leading-[23.04px] md:leading-6">
                  Millions of tyres are discarded every year. Many are burned or
                  dumped — with devastating environmental and health impacts.
                  We use the full tyre, including the wire others strip out,
                  and turn it into roads that last. Less waste, better surfaces,
                  and a clear path to net zero.{" "}
                  <span className="font-semibold text-stone-700">
                    Let&apos;s work together and cure this.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
