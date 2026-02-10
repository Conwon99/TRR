import { Header } from "@/sections/Header";
import { Main } from "@/components/Main";
import { Footer } from "@/sections/Footer";
import { MobileMenu } from "@/components/MobileMenu";
import { CookieBanner } from "@/components/CookieBanner";

export const App = () => {
  return (
    <body className="relative text-neutral-900 text-lg not-italic normal-nums font-medium accent-auto bg-stone-100 box-border caret-transparent block tracking-[normal] leading-[18px] list-outside list-disc pointer-events-auto text-start indent-[0px] normal-case visible w-full overflow-auto border-separate font-manrope">
      <div className="box-border caret-transparent">
        <Header />
        <Main />
        <Footer />
        <MobileMenu />
        <CookieBanner />
      </div>
      <div className="box-border caret-transparent"></div>
    </body>
  );
};
