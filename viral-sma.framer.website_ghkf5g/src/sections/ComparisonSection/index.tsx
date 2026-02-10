import { ComparisonColumn } from "@/sections/ComparisonSection/components/ComparisonColumn";

export const ComparisonSection = () => {
  return (
    <section className="relative content-center items-center box-border caret-transparent gap-x-16 flex flex-col shrink-0 h-min justify-start max-w-[1200px] gap-y-16 w-full z-[1] overflow-hidden px-6 py-20 md:px-16">
      <div className="relative content-center items-center box-border caret-transparent gap-x-16 flex flex-col shrink-0 h-min justify-center gap-y-16 w-full">
        <div className="relative content-center items-center box-border caret-transparent gap-x-8 flex flex-col shrink-0 h-min justify-center gap-y-8 w-full">
          <div className="box-content caret-black block md:aspect-auto md:box-border md:caret-transparent md:contents md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
            <div className="static box-content caret-black shrink min-h-0 min-w-0 md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
              <div className="static [align-items:normal] bg-transparent box-content caret-black gap-x-[normal] block h-auto justify-normal gap-y-[normal] w-auto p-0 rounded-none md:relative md:content-center md:items-center md:aspect-auto md:bg-black/0 md:box-border md:caret-transparent md:gap-x-1.5 md:flex md:h-min md:justify-center md:overscroll-x-auto md:overscroll-y-auto md:gap-y-1.5 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-min md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:px-3 md:py-1.5 md:scroll-m-0 md:scroll-p-[auto] md:rounded-lg">
                <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 text-wrap md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:text-nowrap md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                  <p className="text-base font-normal box-content caret-black tracking-[normal] leading-[normal] min-h-0 min-w-0 text-wrap font-times md:text-lg md:font-medium md:aspect-auto md:box-border md:caret-transparent md:tracking-[-0.72px] md:leading-[27px] md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:text-nowrap md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:font-inter">
                    The difference
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative content-center items-center box-border caret-transparent gap-x-8 flex flex-col shrink-0 h-min justify-center gap-y-8 w-full">
            <div className="box-content caret-black block md:aspect-auto md:box-border md:caret-transparent md:contents md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
              <div className="static box-content caret-black block flex-row shrink justify-normal max-w-none min-h-0 min-w-0 w-auto break-normal md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:max-w-[639px] md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                <h2 className="text-2xl font-bold box-content caret-black tracking-[normal] leading-[normal] min-h-0 min-w-0 text-start break-normal font-times md:text-[70px] md:font-medium md:aspect-auto md:box-border md:caret-transparent md:tracking-[-4.2px] md:leading-[70px] md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-center md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:font-inter">
                  Why choose Viral over{" "}
                  <span className="not-italic box-content caret-black tracking-[normal] break-normal font-times md:italic md:aspect-auto md:box-border md:caret-transparent md:tracking-[-5.6px] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:font-source_serif_4">
                    everyone
                  </span>
                  else?
                </h2>
              </div>
            </div>
          </div>
        </div>
        <div className="relative content-end items-end box-border caret-transparent gap-x-12 flex flex-col shrink-0 h-min justify-center max-w-[850px] gap-y-12 w-full md:flex-row">
          <ComparisonColumn
            title="Other Agencies"
            iconUrl="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-18.svg"
            items={[
              { text: "Generic content templates" },
              { text: "Monthly reporting only" },
              { text: "Separate teams for different platforms" },
              { text: "Long-term contracts required" },
              { text: "One-size-fits-all approach" },
            ]}
          />
          <ComparisonColumn
            title="viral"
            hasLogo={true}
            logoUrl="https://c.animaapp.com/mlghhf8cWrELCD/assets/4.avif"
            iconUrl="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-19.svg"
            items={[
              { text: "Custom content for your brand" },
              { text: "Real-time performance tracking" },
              { text: "Integrated cross-platform strategy" },
              { text: "Flexible month-to-month options" },
              { text: "Tailored to your specific goals" },
            ]}
          />
        </div>
        <div className="relative content-center items-center box-border caret-transparent gap-x-6 flex flex-col shrink-0 h-min justify-start max-w-[600px] gap-y-6 w-full">
          <div className="relative box-border caret-transparent flex flex-col shrink-0 justify-start max-w-[351px] break-words w-full">
            <p className="text-black/50 text-sm font-medium box-border caret-transparent tracking-[-0.56px] leading-[21px] break-words text-center font-inter">
              Brands we’ve helped grow on social.
            </p>
          </div>
          <div className="relative box-border caret-transparent shrink-0 h-[27px] w-full">
            <section className="[mask-image:linear-gradient(to_right,rgba(0,0,0,0)_0%,rgb(0,0,0)_12.5%,rgb(0,0,0)_87.5%,rgba(0,0,0,0)_100%)] items-center box-border caret-transparent flex h-full justify-items-center list-none max-h-full max-w-full w-full overflow-hidden">
              <ul className="relative items-center box-border caret-transparent gap-x-12 flex h-full justify-items-center max-h-full max-w-full gap-y-12 translate-x-[-5.417px] w-full pl-0 md:translate-x-[-2.50085px]">
                <li className="box-border caret-transparent">
                  <div className="relative box-border caret-transparent shrink-0 h-[18px] w-[159px]">
                    <div className="box-border caret-transparent h-full w-full">
                      <img
                        src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-12.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-full w-full"
                      />
                    </div>
                  </div>
                </li>
                <li className="box-border caret-transparent">
                  <div className="relative box-border caret-transparent shrink-0 h-5 w-[87px]">
                    <div className="box-border caret-transparent h-full w-full">
                      <img
                        src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-10.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-full w-full"
                      />
                    </div>
                  </div>
                </li>
                <li className="box-border caret-transparent">
                  <div className="relative box-border caret-transparent shrink-0 h-5 w-20">
                    <div className="box-border caret-transparent h-full w-full">
                      <img
                        src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-11.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-full w-full"
                      />
                    </div>
                  </div>
                </li>
                <li className="box-border caret-transparent">
                  <div className="relative box-border caret-transparent shrink-0 h-[22px] w-[84px]">
                    <div className="box-border caret-transparent h-full w-full">
                      <img
                        src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-9.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-full w-full"
                      />
                    </div>
                  </div>
                </li>
                <li className="box-border caret-transparent">
                  <div className="relative box-border caret-transparent shrink-0 h-[18px] w-[159px]">
                    <div className="box-border caret-transparent h-full w-full">
                      <img
                        src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-12.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-full w-full"
                      />
                    </div>
                  </div>
                </li>
                <li className="box-border caret-transparent">
                  <div className="relative box-border caret-transparent shrink-0 h-5 w-[87px]">
                    <div className="box-border caret-transparent h-full w-full">
                      <img
                        src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-10.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-full w-full"
                      />
                    </div>
                  </div>
                </li>
                <li className="box-border caret-transparent">
                  <div className="relative box-border caret-transparent shrink-0 h-5 w-20">
                    <div className="box-border caret-transparent h-full w-full">
                      <img
                        src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-11.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-full w-full"
                      />
                    </div>
                  </div>
                </li>
                <li className="box-border caret-transparent">
                  <div className="relative box-border caret-transparent shrink-0 h-[22px] w-[84px]">
                    <div className="box-border caret-transparent h-full w-full">
                      <img
                        src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-9.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-full w-full"
                      />
                    </div>
                  </div>
                </li>
                <li className="box-border caret-transparent">
                  <div className="relative box-border caret-transparent shrink-0 h-[18px] w-[159px]">
                    <div className="box-border caret-transparent h-full w-full">
                      <img
                        src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-12.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-full w-full"
                      />
                    </div>
                  </div>
                </li>
                <li className="box-border caret-transparent">
                  <div className="relative box-border caret-transparent shrink-0 h-5 w-[87px]">
                    <div className="box-border caret-transparent h-full w-full">
                      <img
                        src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-10.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-full w-full"
                      />
                    </div>
                  </div>
                </li>
                <li className="box-border caret-transparent">
                  <div className="relative box-border caret-transparent shrink-0 h-5 w-20">
                    <div className="box-border caret-transparent h-full w-full">
                      <img
                        src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-11.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-full w-full"
                      />
                    </div>
                  </div>
                </li>
                <li className="box-border caret-transparent">
                  <div className="relative box-border caret-transparent shrink-0 h-[22px] w-[84px]">
                    <div className="box-border caret-transparent h-full w-full">
                      <img
                        src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-9.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-full w-full"
                      />
                    </div>
                  </div>
                </li>
                <li className="box-content caret-black min-h-0 min-w-0 md:aspect-auto md:box-border md:caret-transparent md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                  <div className="static box-content caret-black shrink h-auto w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:h-[18px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[159px] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                    <div className="box-content caret-black h-auto w-auto md:aspect-auto md:box-border md:caret-transparent md:h-full md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                      <img
                        src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-12.svg"
                        alt="Icon"
                        className="box-content caret-black h-auto align-middle w-auto md:aspect-auto md:box-border md:caret-transparent md:h-full md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                      />
                    </div>
                  </div>
                </li>
                <li className="box-content caret-black min-h-0 min-w-0 md:aspect-auto md:box-border md:caret-transparent md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                  <div className="static box-content caret-black shrink h-auto w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:h-5 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[87px] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                    <div className="box-content caret-black h-auto w-auto md:aspect-auto md:box-border md:caret-transparent md:h-full md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                      <img
                        src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-10.svg"
                        alt="Icon"
                        className="box-content caret-black h-auto align-middle w-auto md:aspect-auto md:box-border md:caret-transparent md:h-full md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                      />
                    </div>
                  </div>
                </li>
                <li className="box-content caret-black min-h-0 min-w-0 md:aspect-auto md:box-border md:caret-transparent md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                  <div className="static box-content caret-black shrink h-auto w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:h-5 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-20 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                    <div className="box-content caret-black h-auto w-auto md:aspect-auto md:box-border md:caret-transparent md:h-full md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                      <img
                        src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-11.svg"
                        alt="Icon"
                        className="box-content caret-black h-auto align-middle w-auto md:aspect-auto md:box-border md:caret-transparent md:h-full md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                      />
                    </div>
                  </div>
                </li>
                <li className="box-content caret-black min-h-0 min-w-0 md:aspect-auto md:box-border md:caret-transparent md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                  <div className="static box-content caret-black shrink h-auto w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:h-[22px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[84px] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                    <div className="box-content caret-black h-auto w-auto md:aspect-auto md:box-border md:caret-transparent md:h-full md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                      <img
                        src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-9.svg"
                        alt="Icon"
                        className="box-content caret-black h-auto align-middle w-auto md:aspect-auto md:box-border md:caret-transparent md:h-full md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                      />
                    </div>
                  </div>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
};
