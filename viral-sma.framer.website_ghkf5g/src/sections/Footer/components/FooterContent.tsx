import { FooterBrand } from "@/sections/Footer/components/FooterBrand";
import { FooterColumn } from "@/sections/Footer/components/FooterColumn";

export const FooterContent = () => {
  return (
    <div className="static box-content caret-black gap-x-[normal] block shrink auto-rows-auto grid-cols-none grid-rows-none h-auto justify-normal min-h-0 min-w-0 gap-y-[normal] w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:gap-x-6 md:grid md:shrink-0 md:auto-rows-min md:grid-cols-[repeat(6,minmax(1px,1fr))] md:grid-rows-[repeat(1,min-content)] md:h-min md:justify-center md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:gap-y-12 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
      <FooterBrand />
      <div className="static self-auto box-content caret-black gap-x-[normal] block shrink auto-rows-auto col-start-auto grid-cols-none grid-rows-none h-auto justify-normal justify-self-auto min-h-0 min-w-0 gap-y-[normal] w-auto md:relative md:self-start md:aspect-auto md:box-border md:caret-transparent md:gap-x-6 md:grid md:shrink-0 md:auto-rows-min md:col-start-[span_4] md:grid-cols-[repeat(3,minmax(1px,1fr))] md:grid-rows-[repeat(1,min-content)] md:h-min md:justify-center md:justify-self-start md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:gap-y-6 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
        <FooterColumn
          title="Navigate"
          links={[
            { text: "Home", href: "./" },
            { text: "About", href: "./about" },
            { text: "Case Studies", href: "./case-studies" },
            { text: "Blog", href: "./blog" },
          ]}
          variant="auto-rows-auto grid-cols-none grid-rows-none md:grid md:auto-rows-[minmax(0px,1fr)] md:grid-cols-[repeat(1,minmax(50px,1fr))] md:grid-rows-[repeat(2,minmax(0px,1fr))] md:justify-center"
        />
        <FooterColumn
          title="Connect"
          links={[
            { text: "Book a call", href: "./book-a-call" },
            { text: "Instagram", href: "https://instagram.com/" },
            { text: "LinkedIn", href: "https://linkedin.com/" },
            { text: "Twitter", href: "https://twitter.com/" },
          ]}
        />
        <FooterColumn
          title="Legal"
          links={[
            { text: "Privacy Policy", href: "./privacy-policy" },
            { text: "Terms of Service", href: "./terms-of-service" },
            { text: "Contact", href: "mailto://hello@viral.coowbase.co" },
            { text: "404", href: "./404" },
          ]}
        />
      </div>
    </div>
  );
};
