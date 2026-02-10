export type CaseStudyContentProps = {
  badge: string;
  title: string;
  highlightedWord: string;
  description: string;
  metric1Value: string;
  metric1Unit: string;
  metric1Label: string;
  metric1Subtitle: string;
  metric1OverflowClass?: string;
  metric2Value: string;
  metric2Unit: string;
  metric2Label: string;
  metric2Subtitle: string;
};

export const CaseStudyContent = (props: CaseStudyContentProps) => {
  return (
    <div className="relative content-start items-start box-border caret-transparent gap-x-8 flex basis-auto flex-col grow-0 shrink-0 h-min justify-center gap-y-8 w-full md:basis-0 md:grow-[1.5] md:w-px">
      <div className="box-content caret-black block md:aspect-auto md:box-border md:caret-transparent md:contents md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
        <div className="static box-content caret-black shrink min-h-0 min-w-0 md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
          <div className="static [align-items:normal] bg-transparent box-content caret-black gap-x-[normal] block h-auto justify-normal gap-y-[normal] w-auto p-0 rounded-none md:relative md:content-center md:items-center md:aspect-auto md:bg-black/0 md:box-border md:caret-transparent md:gap-x-1.5 md:flex md:h-min md:justify-center md:overscroll-x-auto md:overscroll-y-auto md:gap-y-1.5 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-min md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:px-3 md:py-1.5 md:scroll-m-0 md:scroll-p-[auto] md:rounded-lg">
            <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 text-wrap md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:text-nowrap md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
              <p className="text-base font-normal box-content caret-black tracking-[normal] leading-[normal] min-h-0 min-w-0 text-wrap font-times md:text-lg md:font-medium md:aspect-auto md:box-border md:caret-transparent md:tracking-[-0.72px] md:leading-[27px] md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:text-nowrap md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:font-inter">
                {props.badge}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative content-center items-center box-border caret-transparent gap-x-12 flex flex-col shrink-0 h-min justify-center gap-y-12 w-full">
        <div className="relative content-start items-start box-border caret-transparent gap-x-6 flex flex-col shrink-0 h-min justify-center gap-y-6 w-full">
          <div className="box-content caret-black block md:aspect-auto md:box-border md:caret-transparent md:contents md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
            <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 w-auto break-normal md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
              <h2 className="text-2xl font-bold box-content caret-black tracking-[normal] leading-[normal] min-h-0 min-w-0 text-start break-normal font-times md:text-[64px] md:font-medium md:aspect-auto md:box-border md:caret-transparent md:tracking-[-3.84px] md:leading-[70.4px] md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-left md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:font-inter">
                {props.title}{" "}
                <span className="not-italic box-content caret-black tracking-[normal] break-normal font-times md:italic md:aspect-auto md:box-border md:caret-transparent md:tracking-[-5.12px] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:font-source_serif_4">
                  {props.highlightedWord}
                </span>
              </h2>
            </div>
          </div>
          <div className="relative box-border caret-transparent flex flex-col shrink-0 justify-start max-w-none break-words w-full md:max-w-[517px]">
            <p className="text-black/50 text-lg font-medium box-border caret-transparent tracking-[-0.9px] leading-[27px] break-words text-left font-inter md:text-xl md:tracking-[-1px] md:leading-[30px]">
              {props.description}
            </p>
          </div>
        </div>
        <div className="relative content-center items-center box-border caret-transparent gap-x-2.5 flex shrink-0 h-min justify-center gap-y-2.5 w-full">
          <div className="relative content-center items-center box-border caret-transparent gap-x-1.5 flex basis-0 flex-col grow shrink-0 h-min justify-center gap-y-1.5 w-px overflow-hidden">
            <div className="relative box-border caret-transparent shrink-0 w-full">
              <div className="text-[56px] font-medium items-center box-border caret-transparent gap-x-0 flex tracking-[-3.92px] gap-y-0 font-inter">
                <span className="box-border caret-transparent block">
                  {props.metric1Value}
                </span>
                <span className="box-border caret-transparent block">
                  {props.metric1Unit}
                </span>
              </div>
            </div>
            <div
              className={`relative content-center items-center box-border caret-transparent gap-x-2.5 flex shrink-0 h-min justify-center gap-y-2.5 w-full ${props.metric1OverflowClass || ""}`}
            >
              <div className="relative box-border caret-transparent flex flex-col shrink-0 content-center items-center gap-x-0.5 basis-0 grow h-min justify-center gap-y-0.5 w-px overflow-hidden">
                <div className="relative box-border caret-transparent flex flex-col shrink-0 justify-start max-w-none break-words w-full md:max-w-[517px]">
                  <h3 className="text-[28px] font-medium box-border caret-transparent tracking-[-1.4px] leading-[39.2px] break-words text-left font-inter">
                    {props.metric1Label}
                  </h3>
                </div>
                <div className="relative box-border caret-transparent flex flex-col shrink-0 justify-start max-w-none break-words w-full md:max-w-[517px]">
                  <p className="text-black/50 text-lg font-medium box-border caret-transparent tracking-[-0.72px] leading-[27px] break-words text-left font-inter">
                    {props.metric1Subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative content-center items-center box-border caret-transparent gap-x-1.5 flex basis-0 flex-col grow shrink-0 h-min justify-center gap-y-1.5 w-px overflow-hidden">
            <div className="relative box-border caret-transparent shrink-0 w-full">
              <div className="text-[56px] font-medium items-center box-border caret-transparent gap-x-0 flex tracking-[-3.92px] gap-y-0 font-inter">
                <span className="box-border caret-transparent block">
                  {props.metric2Value}
                </span>
                <span className="box-border caret-transparent block">
                  {props.metric2Unit}
                </span>
              </div>
            </div>
            <div className="relative content-center items-center box-border caret-transparent gap-x-0.5 flex flex-col shrink-0 h-min justify-center gap-y-0.5 w-full overflow-hidden">
              <div className="relative box-border caret-transparent flex flex-col shrink-0 justify-start max-w-none break-words w-full md:max-w-[517px]">
                <h3 className="text-[28px] font-medium box-border caret-transparent tracking-[-1.4px] leading-[39.2px] break-words text-left font-inter">
                  {props.metric2Label}
                </h3>
              </div>
              <div className="relative box-border caret-transparent flex flex-col shrink-0 justify-start max-w-none break-words w-full md:max-w-[517px]">
                <p className="text-black/50 text-lg font-medium box-border caret-transparent tracking-[-0.72px] leading-[27px] break-words text-left font-inter">
                  {props.metric2Subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
