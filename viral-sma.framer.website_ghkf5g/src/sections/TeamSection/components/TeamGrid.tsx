import { TeamCard } from "@/sections/TeamSection/components/TeamCard";

export const TeamGrid = () => {
  return (
    <div className="relative content-center items-center box-border caret-transparent gap-x-6 flex flex-col shrink-0 h-min justify-center gap-y-6 w-full md:flex-row">
      <TeamCard
        name="Sofia Little"
        role="Creative Lead"
        imageUrl="https://c.animaapp.com/mlghhf8cWrELCD/assets/15.png"
        imageAlt="Portrait of a person in a pink sweater against a light background"
      />
      <TeamCard
        name="James Cohen"
        role="Founder & CEO"
        imageUrl="https://c.animaapp.com/mlghhf8cWrELCD/assets/16.png"
        imageAlt="Portrait of a person in dark clothing speaking on a phone"
      />
      <TeamCard
        name="Maya Rodriguez"
        role="Growth Specialist"
        imageUrl="https://c.animaapp.com/mlghhf8cWrELCD/assets/14.png"
        imageAlt="Portrait of a laughing person with curly hair wearing a white shirt"
      />
    </div>
  );
};
