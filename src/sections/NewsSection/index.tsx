import { NewsCard } from "@/sections/NewsSection/components/NewsCard";

export const NewsSection = () => {
  return (
    <section className="box-border caret-transparent w-full px-0 md:px-6">
      <div className="box-border caret-transparent max-w-[1680px] w-full m-auto px-5 md:px-6">
        <div className="items-center box-border caret-transparent gap-x-8 flex gap-y-8">
          <h2 className="text-[22px] box-border caret-transparent tracking-[0.22px] leading-[22px] md:text-[32px] md:tracking-[-0.32px] md:leading-8">
            Updates
          </h2>
          <a
            href="/resources"
            className="items-center bg-white box-border caret-transparent gap-x-2 flex gap-y-2 text-center w-fit pl-3 pr-4 pt-2 pb-[9px] rounded-[32px]"
          >
            <span className="relative box-border caret-transparent block h-4 w-4 md:h-5 md:w-5">
              <span className="absolute bg-blue-200 box-border caret-transparent block h-4 w-4 rounded-[50%] md:h-5 md:w-5"></span>
            </span>
            <p className="text-base font-semibold box-border caret-transparent leading-[21.6px] md:text-lg md:leading-[24.3px]">
              Read all
            </p>
          </a>
        </div>
        <div className="box-border caret-transparent gap-x-4 grid grid-cols-[repeat(6,1fr)] gap-y-4 w-full py-8 md:gap-x-6 md:grid-cols-[repeat(12,1fr)] md:gap-y-6 md:py-12">
          <NewsCard
            href="/resources/hapas"
            imageUrl="https://c.animaapp.com/mldqw0m5w9aM04/assets/25.png"
            imageAlt=""
            title="Pursuing HAPAS certification for Tyrmac"
            date="2026"
            tags={["Certification", "Tyrmac"]}
          />
          <NewsCard
            href="/resources/strathclyde"
            imageUrl="https://c.animaapp.com/mldqw0m5w9aM04/assets/22.jpg"
            imageAlt="Research"
            title="Working with Strathclyde University on testing and validation"
            date="2026"
            tags={["Partnerships", "Research"]}
          />
          <NewsCard
            href="/resources/transport-scotland"
            imageUrl="https://c.animaapp.com/mldqw0m5w9aM04/assets/24.png"
            imageAlt="Infrastructure"
            title="Transport Scotland and net zero infrastructure"
            date="2026"
            tags={["Infrastructure", "Net Zero"]}
          />
          <NewsCard
            href="/resources/upcycling"
            imageUrl="https://c.animaapp.com/mldqw0m5w9aM04/assets/19.png"
            imageAlt="Tyres to roads"
            title="100% upcycling: tyres into roads, not waste"
            date="2026"
            tags={["Environment", "Tyrmac"]}
          />
        </div>
      </div>
    </section>
  );
};
