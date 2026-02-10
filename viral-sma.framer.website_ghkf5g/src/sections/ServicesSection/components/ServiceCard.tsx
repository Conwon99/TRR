export type ServiceCardProps = {
  videoUrl: string;
  videoVariant: string;
  title: string;
  description: string;
};

export const ServiceCard = (props: ServiceCardProps) => {
  return (
    <div className="relative content-center items-center self-start bg-orange-50 box-border caret-transparent gap-x-0 flex flex-col shrink-0 h-[450px] justify-end justify-self-start gap-y-0 w-full overflow-hidden p-8 rounded-2xl">
      <div
        className={`[mask-image:radial-gradient(50%_59%,rgb(0,0,0)_0%,rgb(0,0,0)_75%,rgba(0,0,0,0)_100%)] absolute aspect-[1.07692_/_1] box-border caret-transparent shrink-0 z-[1] top-6 ${props.videoVariant}`}
      >
        <video
          src={props.videoUrl}
          loop
          preload="auto"
          muted
          playsInline
          autoPlay
          className="bg-transparent box-border caret-transparent h-full object-cover w-full"
        />
      </div>
      <div className="relative content-start items-start box-border caret-transparent gap-x-2 flex flex-col shrink-0 h-min justify-center gap-y-2 w-full overflow-hidden">
        <div className="relative box-border caret-transparent flex flex-col shrink-0 justify-start max-w-none w-full md:max-w-[652px]">
          <h3 className="text-[28px] font-medium box-border caret-transparent tracking-[-1.4px] leading-[39.2px] font-inter">
            {props.title}
          </h3>
        </div>
        <div className="relative box-border caret-transparent flex flex-col shrink-0 justify-start max-w-none break-words w-full md:max-w-[476px]">
          <p className="text-black/50 text-lg font-medium box-border caret-transparent tracking-[-0.72px] leading-[27px] break-words font-inter">
            {props.description}
          </p>
        </div>
      </div>
    </div>
  );
};
