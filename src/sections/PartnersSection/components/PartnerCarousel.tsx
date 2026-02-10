const PARTNERS = [
  { name: "Scottish National Investment Bank", description: "Net zero investment" },
  { name: "Strathclyde University", description: "Testing & validation" },
  { name: "Transport Scotland", description: "Infrastructure & roads" },
];

export const PartnerCarousel = () => {
  return (
    <div className="relative box-border caret-transparent overflow-x-hidden overflow-y-auto">
      <ul className="box-border caret-transparent flex list-none gap-6 pl-0 flex-wrap">
        {PARTNERS.map((partner, index) => (
          <li
            key={index}
            className="bg-stone-100 box-border caret-transparent flex basis-full shrink-0 justify-center py-8 px-6 rounded-lg md:basis-[calc(33.333%_-_16px)]"
          >
            <div className="text-center">
              <p className="text-stone-800 font-semibold text-lg md:text-xl">
                {partner.name}
              </p>
              <p className="text-stone-600 text-sm mt-1">{partner.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
