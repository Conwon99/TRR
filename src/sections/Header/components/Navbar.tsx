import { Logo } from "@/components/Logo";
import { DesktopNav } from "@/sections/Header/components/DesktopNav";
import { MobileMenuButton } from "@/sections/Header/components/MobileMenuButton";

export const Navbar = () => {
  return (
    <div className="relative text-white box-border caret-transparent max-w-[1680px] w-full z-10 m-auto px-5 inset-x-0 md:px-6 md:inset-x-auto">
      <div className="box-border caret-transparent gap-x-4 grid grid-cols-[repeat(6,1fr)] gap-y-0 w-full py-5 md:gap-x-6 md:grid-cols-[repeat(12,1fr)] md:py-6">
        <div className="items-center self-start box-border caret-transparent flex col-end-[span_6] col-start-1 justify-between md:col-end-[span_10] md:col-start-2">
          <Logo />
          <DesktopNav />
          <MobileMenuButton />
        </div>
        <div className="items-center self-start box-border caret-transparent flex col-end-[span_6] col-start-1 justify-between md:col-end-[span_10] md:col-start-2">
          <nav className="text-stone-600 box-border caret-transparent block min-h-[auto] min-w-[auto] w-full overflow-hidden md:hidden md:min-h-0 md:min-w-0"></nav>
        </div>
      </div>
    </div>
  );
};
