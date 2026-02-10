export const CarouselControls = () => {
  return (
    <nav className="items-center box-border caret-transparent gap-x-[normal] inline-flex justify-between gap-y-[normal] w-full px-0 py-4 rounded-bl rounded-br rounded-tl rounded-tr md:gap-x-6 md:justify-normal md:gap-y-6 md:w-auto md:px-4">
      <div className="items-center box-border caret-transparent flex">
        <div className="relative box-border caret-transparent h-8 w-8">
          <p className="absolute text-stone-700 text-lg items-center bg-white box-border caret-transparent flex justify-center tracking-[-0.18px] leading-[18px] text-center rounded-[50%] inset-0.5 md:text-xl md:tracking-[-0.2px] md:leading-5">
            1
          </p>
          <div className="absolute box-border caret-transparent h-full w-full left-0 top-0">
            <div className="absolute box-border caret-transparent h-full rotate-[46.80001903745203deg] w-full border-orange-400 rounded-[50%] border-2 border-solid left-0 top-0 md:rotate-[85.49999825572196deg]"></div>
            <div className="absolute box-border caret-transparent hidden h-full w-full border-orange-400 rounded-[50%] border-2 border-solid left-0 top-0"></div>
          </div>
        </div>
        <p className="text-stone-700 text-lg items-center box-border caret-transparent flex h-8 justify-center tracking-[-0.18px] leading-[25.2px] opacity-20 w-8 md:text-xl md:tracking-[-0.2px] md:leading-7">
          /
        </p>
        <p className="text-stone-700 text-lg items-center box-border caret-transparent flex h-8 justify-center tracking-[-0.18px] leading-[25.2px] opacity-20 w-8 md:text-xl md:tracking-[-0.2px] md:leading-7">
          3
        </p>
      </div>
      <div className="items-center box-border caret-transparent gap-x-4 flex gap-y-4">
        <div className="items-center box-border caret-transparent gap-x-4 flex gap-y-4">
          <button
            aria-label="Go to previous slide"
            className="relative items-center bg-blue-100 caret-transparent gap-x-2 flex h-8 justify-center gap-y-2 text-center w-8 p-0 rounded-[32px]"
          >
            <img
              src="https://c.animaapp.com/mldqw0m5w9aM04/assets/icon-5.svg"
              alt="Icon"
              className="box-border caret-transparent h-3.5 w-3.5"
            />
          </button>
          <button
            aria-label="Go to next slide"
            className="relative items-center bg-blue-100 caret-transparent gap-x-2 flex h-8 justify-center gap-y-2 text-center w-8 p-0 rounded-[32px]"
          >
            <img
              src="https://c.animaapp.com/mldqw0m5w9aM04/assets/icon-6.svg"
              alt="Icon"
              className="box-border caret-transparent h-3.5 w-3.5"
            />
          </button>
        </div>
      </div>
    </nav>
  );
};
