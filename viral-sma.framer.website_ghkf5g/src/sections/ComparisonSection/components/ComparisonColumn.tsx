export type ComparisonColumnProps = {
  title: string;
  titleVariant?: string;
  hasLogo?: boolean;
  logoUrl?: string;
  iconUrl: string;
  items: Array<{
    text: string;
    textVariant?: string;
  }>;
};

export const ComparisonColumn = (props: ComparisonColumnProps) => {
  return (
    <div className="relative content-center items-center box-border caret-transparent gap-x-8 flex basis-auto flex-col grow-0 shrink-0 h-min justify-center gap-y-8 w-full overflow-hidden md:basis-0 md:grow md:w-px">
      <div
        className={
          props.hasLogo
            ? "relative box-border caret-transparent flex shrink-0 content-center items-center gap-x-2 h-min justify-center gap-y-2 w-min"
            : "relative box-border caret-transparent flex flex-col shrink-0 justify-start text-nowrap"
        }
      >
        {props.hasLogo && (
          <div className="relative bg-black box-border caret-transparent shrink-0 h-8 w-8 rounded-[10px]">
            <div className="absolute aspect-[1.02_/_1] box-border caret-transparent invert-[1] shrink-0 translate-x-[-50.0%] translate-y-[-50.0%] w-4 left-2/4 top-2/4">
              <div className="absolute box-border caret-transparent inset-0">
                <img
                  sizes="16px"
                  src={props.logoUrl}
                  alt=""
                  className="aspect-[auto_626_/_623] box-border caret-transparent h-full object-cover w-full"
                />
              </div>
            </div>
          </div>
        )}
        <div className="relative box-border caret-transparent flex flex-col shrink-0 justify-start text-nowrap">
          {props.hasLogo ? (
            <h1 className="text-[32px] font-medium box-border caret-transparent tracking-[-1.92px] leading-[35.2px] text-nowrap font-inter">
              {props.title}
            </h1>
          ) : (
            <h3 className="text-black/20 text-[32px] font-medium box-border caret-transparent tracking-[-1.6px] leading-[38.4px] text-nowrap font-inter">
              {props.title}
            </h3>
          )}
        </div>
      </div>
      <ul className="relative content-start items-start bg-orange-50 box-border caret-transparent gap-x-5 flex flex-col shrink-0 h-min justify-start list-none gap-y-5 w-full overflow-hidden p-6 rounded-2xl md:p-8">
        {props.items.map((item, index) => (
          <div
            key={index}
            className="box-content caret-black block md:aspect-auto md:box-border md:caret-transparent md:contents md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
          >
            <li className="static box-content caret-black shrink min-h-0 min-w-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
              <div className="static [align-items:normal] box-content caret-black gap-x-[normal] block h-auto justify-normal gap-y-[normal] w-auto md:relative md:content-center md:items-center md:aspect-auto md:box-border md:caret-transparent md:gap-x-3 md:flex md:h-min md:justify-start md:overscroll-x-auto md:overscroll-y-auto md:gap-y-3 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                <div
                  name="check-circle-fill"
                  className="static box-content caret-black shrink min-h-0 min-w-0 w-auto md:relative md:aspect-square md:box-border md:caret-transparent md:shrink-0 md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-5 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                >
                  <div className="[align-items:normal] box-content caret-black block h-auto justify-normal max-h-none max-w-none w-auto md:items-center md:aspect-auto md:box-border md:caret-transparent md:flex md:h-full md:justify-center md:max-h-full md:max-w-full md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                    <img
                      src={props.iconUrl}
                      alt="Icon"
                      className="box-content caret-black h-auto align-middle w-auto md:aspect-auto md:box-border md:caret-transparent md:h-full md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                    />
                  </div>
                </div>
                <div className="static box-content caret-black block basis-auto flex-row grow-0 shrink justify-normal min-h-0 min-w-0 w-auto break-normal md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:basis-0 md:flex-col md:grow md:shrink-0 md:justify-start md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-px md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                  <p
                    className={`text-base font-normal box-content caret-black tracking-[normal] leading-[normal] min-h-0 min-w-0 break-normal font-times md:text-lg md:font-medium md:aspect-auto md:box-border md:caret-transparent md:tracking-[-0.72px] md:leading-[27px] md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:font-inter ${item.textVariant || ""}`}
                  >
                    {item.text}
                  </p>
                </div>
              </div>
            </li>
          </div>
        ))}
      </ul>
    </div>
  );
};
