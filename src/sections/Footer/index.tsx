import { NewsletterForm } from "@/sections/Footer/components/NewsletterForm";
import { FooterColumn } from "@/sections/Footer/components/FooterColumn";
import { FooterContact } from "@/sections/Footer/components/FooterContact";

export const Footer = () => {
  return (
    <footer className="text-white bg-stone-600 box-border caret-transparent w-full px-0 md:px-6">
      <div className="text-stone-100 box-border caret-transparent max-w-[1680px] w-full m-auto px-5 py-12 md:px-6">
        <div className="box-border caret-transparent gap-x-4 grid grid-cols-[repeat(6,1fr)] gap-y-4 w-full md:gap-x-6 md:grid-cols-[repeat(12,1fr)] md:gap-y-6">
          <NewsletterForm />
          <FooterColumn
            variant="md:col-start-9"
            title="Company"
            items={[
              { label: "About", href: "/about", ariaLabel: "About" },
              { label: "Privacy", href: "/privacy", ariaLabel: "Privacy" },
            ]}
          />
          <FooterColumn
            variant="md:col-start-10"
            title="Product & tech"
            items={[
              { label: "Tyrmac", href: "/product", ariaLabel: "Tyrmac" },
              { label: "Technology", href: "/technology", ariaLabel: "Technology" },
              { label: "Resources", href: "/resources", ariaLabel: "Resources" },
            ]}
          />
          <FooterContact />
          <div className="self-end box-border caret-transparent col-end-[span_5] col-start-1 mt-[72px] md:col-end-[span_3] md:col-start-9 md:mt-0">
            <div className="box-border caret-transparent mt-4">
              <span className="text-xs box-border caret-transparent tracking-[0.24px] leading-[16.8px] opacity-60 md:tracking-[0.12px]">
                © 2026 Tyre Rubber Roads. All rights reserved.
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
