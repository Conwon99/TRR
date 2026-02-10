export const MobileMenuButton = () => {
  return (
    <button
      title="Open menu"
      className="relative bg-transparent caret-transparent block h-6 min-h-[auto] min-w-[auto] text-center w-6 p-0 md:hidden md:min-h-0 md:min-w-0"
    >
      <span className="absolute box-border caret-transparent block inset-0">
        <span className="absolute bg-white box-border caret-transparent block h-1.5 w-1.5 m-auto rounded-[50%] top-0.5 inset-x-0"></span>
        <span className="absolute bg-white box-border caret-transparent block h-1.5 w-1.5 m-auto rounded-[50%] bottom-0.5 inset-x-0"></span>
      </span>
      <span className="absolute box-border caret-transparent block scale-0 inset-0 md:transform-none">
        <span className="absolute bg-white box-border caret-transparent block h-px rotate-45 w-[18px] m-auto inset-0 md:transform-none"></span>
        <span className="absolute bg-white box-border caret-transparent block h-px -rotate-45 w-[18px] m-auto inset-0 md:transform-none"></span>
      </span>
    </button>
  );
};
