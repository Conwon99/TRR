export type FooterColumnProps = {
  variant: string;
  title: string;
  items: Array<{
    label: string;
    href?: string;
    ariaLabel?: string;
    isButton?: boolean;
  }>;
};

export const FooterColumn = (props: FooterColumnProps) => {
  return (
    <div
      className={`self-start box-border caret-transparent col-end-[span_2] col-start-1 mt-8 md:col-end-[span_1] md:mt-0 ${props.variant}`}
    >
      <div className="box-border caret-transparent gap-x-2 flex flex-col gap-y-2">
        <p className="text-orange-400 text-base font-semibold box-border caret-transparent leading-[23.04px] md:leading-6">
          {props.title}
        </p>
        <ul className="box-border caret-transparent gap-x-2 flex flex-col list-none gap-y-2 pl-0">
          {props.items.map((item, index) => (
            <li key={index} className="box-border caret-transparent">
              {item.isButton ? (
                <button className="bg-transparent caret-transparent block text-center p-0">
                  <p className="text-base box-border caret-transparent leading-[23.04px] md:leading-6">
                    {item.label}
                  </p>
                </button>
              ) : (
                <a
                  aria-label={item.ariaLabel}
                  href={item.href}
                  className="box-border caret-transparent block"
                >
                  <p className="text-base box-border caret-transparent leading-[23.04px] md:leading-6">
                    {item.label}
                  </p>
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
