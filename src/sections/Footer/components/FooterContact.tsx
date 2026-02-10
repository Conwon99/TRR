export const FooterContact = () => {
  return (
    <div className="self-start box-border caret-transparent gap-x-12 flex flex-col col-end-[span_6] col-start-1 h-full justify-between gap-y-12 mt-[72px] md:col-end-[span_4] md:col-start-2 md:mt-0">
      <div className="box-border caret-transparent gap-x-8 flex flex-col gap-y-8"></div>
      <a
        href="mailto:hello@tyrerubberroads.com"
        className="box-border caret-transparent block"
      >
        <span className="text-xl box-border caret-transparent tracking-[0.2px] leading-7 md:tracking-[-0.2px] md:leading-6">
          hello@tyrerubberroads.com
        </span>
      </a>
    </div>
  );
};
