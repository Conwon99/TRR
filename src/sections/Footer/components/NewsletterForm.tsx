export const NewsletterForm = () => {
  return (
    <div className="self-start box-border caret-transparent col-end-[span_6] col-start-1 mb-10 md:col-end-[span_5] md:col-start-2 md:mb-12">
      <form
        aria-label="Newsletter form"
        className="box-border caret-transparent"
      >
        <div className="box-border caret-transparent gap-x-2 flex flex-wrap justify-between gap-y-2 mb-12">
          <h2 className="text-stone-200 text-base font-semibold box-border caret-transparent leading-[21.6px] md:text-lg md:leading-[24.3px]">
            Get updates on Tyrmac and tyre recycling
          </h2>
        </div>
        <input
          type="hidden"
          name="isNewsletterSubscribed"
          value="true"
          className="bg-transparent box-border caret-transparent hidden p-0"
        />
        <input
          type="email"
          placeholder="Your email address"
          name="email"
          value=""
          className="text-stone-200 text-xl bg-transparent border-b-stone-100 border-l-stone-200 border-r-stone-200 border-t-stone-200 box-border caret-transparent leading-[26.4px] w-full pt-0 pb-4 px-0 border-t-0 border-x-0 border-b"
        />
        <button
          type="submit"
          className="text-neutral-900 items-center bg-stone-100 caret-transparent gap-x-2 flex gap-y-2 text-center w-fit mt-4 pl-3 pr-4 pt-2 pb-[9px] rounded-[32px]"
        >
          <span className="relative box-border caret-transparent block h-4 w-4 md:h-5 md:w-5">
            <span className="absolute bg-blue-200 box-border caret-transparent block h-4 w-4 rounded-[50%] md:h-5 md:w-5"></span>
          </span>
          <p className="text-base font-semibold box-border caret-transparent leading-[21.6px] md:text-lg md:leading-[24.3px]">
            Subscribe
          </p>
        </button>
      </form>
    </div>
  );
};
