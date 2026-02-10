import { FAQItem } from "@/sections/FAQSection/components/FAQItem";

export const FAQList = () => {
  return (
    <div className="static box-content caret-black shrink max-w-none min-h-0 min-w-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:max-w-[600px] md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
      <div className="static [align-items:normal] box-content caret-black gap-x-[normal] block flex-row h-auto justify-normal max-w-none gap-y-[normal] w-auto md:relative md:content-center md:items-center md:aspect-auto md:box-border md:caret-transparent md:gap-x-4 md:flex md:flex-col md:h-min md:justify-center md:max-w-full md:overscroll-x-auto md:overscroll-y-auto md:gap-y-4 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
        <FAQItem
          question="How quickly will we see results?"
          answer="Most clients see increased engagement within the first 2 weeks, with significant growth typically happening by month 2. We focus on building sustainable momentum rather than quick spikes that don't last."
          iconUrl="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-20.svg"
        />
        <FAQItem
          question="What platforms do you manage?"
          answer="We handle Instagram, TikTok, Facebook, LinkedIn, and Twitter. We recommend focusing on 2-3 platforms where your audience is most active rather than spreading thin across everything."
          iconUrl="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-20.svg"
        />
        <FAQItem
          question="Do you work with our industry?"
          answer="We've worked with beauty, fashion, food, tech, wellness, and professional services. Our approach adapts to any industry - what matters is understanding your audience and goals."
          iconUrl="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-20.svg"
        />
        <FAQItem
          question="What if we want to cancel?"
          answer="No problem. We work month-to-month with 30 days notice. No long-term contracts or cancellation fees. We're confident you'll want to stay, but we don't believe in trapping anyone."
          iconUrl="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-20.svg"
        />
        <FAQItem
          question="How involved do we need to be?"
          answer="You stay as involved as you want. Some clients prefer weekly check-ins, others are happy with monthly reviews. We handle the day-to-day so you can focus on running your business."
          iconUrl="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-20.svg"
        />
      </div>
    </div>
  );
};
