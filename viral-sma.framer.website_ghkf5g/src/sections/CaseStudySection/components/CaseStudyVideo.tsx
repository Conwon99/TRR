export type CaseStudyVideoProps = {
  videoSrc: string;
  imageSrc: string;
  imageAlt?: string;
  imageSizes?: string;
  containerVariant?: string;
  videoContainerVariant?: string;
  imageVariant?: string;
};

export const CaseStudyVideo = (props: CaseStudyVideoProps) => {
  return (
    <div
      className={`relative content-center items-center self-auto aspect-[1.26667_/_1] bg-orange-50 box-border caret-transparent gap-x-0 flex basis-auto flex-col grow-0 shrink-0 justify-center gap-y-0 w-full overflow-hidden p-8 rounded-2xl md:self-stretch md:aspect-auto md:basis-0 md:grow md:w-px after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-xs after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[normal] after:list-outside after:list-disc after:pointer-events-none after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:w-full after:border-orange-50 after:rounded-2xl after:border-separate after:border-8 after:border-solid after:left-0 after:top-0 after:font-sans_serif ${props.containerVariant || ""}`}
    >
      <div
        className={`absolute box-border caret-transparent brightness-95 shrink-0 z-0 top-0 ${props.videoContainerVariant || ""}`}
      >
        <video
          src={props.videoSrc}
          loop
          preload="auto"
          muted
          playsInline
          autoPlay
          className="bg-transparent box-border caret-transparent h-full object-cover w-full rounded-[34px]"
        />
      </div>
      <div className="[mask-image:linear-gradient(rgba(0,0,0,0)_0%,rgb(0,0,0)_50%)] absolute backdrop-blur-md box-border caret-transparent shrink-0 h-[10%] pointer-events-none z-[1] overflow-hidden rounded-2xl bottom-2 inset-x-2 md:h-[27%]"></div>
      <div className="box-content caret-black block md:aspect-auto md:box-border md:caret-transparent md:contents md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
        <div className="static box-content caret-black shrink transform-none w-auto z-auto left-auto top-auto md:absolute md:aspect-[1.7875_/_1] md:box-border md:caret-transparent md:shrink-0 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:translate-x-[-50.0%] md:translate-y-[-50.0%] md:w-[39%] md:z-[1] md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:left-2/4 md:top-2/4">
          <div className="static box-content caret-black inset-auto md:absolute md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:inset-0">
            <img
              sizes={props.imageSizes}
              src={props.imageSrc}
              alt={props.imageAlt || ""}
              className={`box-content caret-black h-auto object-fill align-middle w-auto md:box-border md:caret-transparent md:h-full md:object-contain md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] ${props.imageVariant || ""}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
