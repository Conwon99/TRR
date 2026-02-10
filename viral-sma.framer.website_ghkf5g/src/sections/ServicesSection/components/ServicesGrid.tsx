import { ServiceCard } from "@/sections/ServicesSection/components/ServiceCard";

export const ServicesGrid = () => {
  return (
    <div className="relative box-border caret-transparent gap-x-8 grid shrink-0 auto-rows-min grid-cols-[repeat(1,minmax(200px,1fr))] grid-rows-[repeat(1,min-content)] h-min justify-center gap-y-8 w-full md:grid-cols-[repeat(3,minmax(200px,1fr))]">
      <ServiceCard
        videoUrl="https://framerusercontent.com/assets/SCuqi0qyfpukKLtZm0jURfE.mp4"
        videoVariant="left-[45px] right-[46px]"
        title="Content Creation"
        description="Short-form video, UGC, reels, and visuals designed to stop the scroll and spark engagement."
      />
      <ServiceCard
        videoUrl="https://framerusercontent.com/assets/64ZMhO5aQtuzPw6cPEGQKIEos.mp4"
        videoVariant="translate-x-[-50.0%] w-[245px] left-2/4"
        title="Social Management"
        description="We handle your content calendar, posting, and day-to-day management of your socials."
      />
      <ServiceCard
        videoUrl="https://framerusercontent.com/assets/u0e0HQVXrB8r4Av9RYEjAmZ7rw.mp4"
        videoVariant="translate-x-[-50.0%] w-[245px] left-2/4"
        title="Paid Media"
        description="We build and manage targeted ad campaigns that turn attention into results and help you scale."
      />
    </div>
  );
};
