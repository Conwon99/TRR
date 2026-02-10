export const ProblemResultsBlock = () => {
  return (
    <div className="bg-stone-700 w-full rounded-none px-5 py-12 md:px-8 md:py-16 lg:px-12">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-12 md:flex-row md:items-center md:gap-16">
        {/* Left column: label, headline, description, KPIs */}
        <div className="flex flex-col gap-6 md:gap-8 md:flex-1 md:max-w-[55%]">
          <p className="text-stone-400 text-sm font-medium tracking-wide uppercase md:text-base">
            The problem we solve
          </p>
          <h2 className="text-white text-2xl font-bold leading-tight md:text-4xl lg:text-5xl md:tracking-tight">
            75 million tyres. One{" "}
            <span className="italic font-semibold">solution</span>.
          </h2>
          <p className="text-stone-400 text-base leading-relaxed max-w-[517px] md:text-lg">
            Around 75 million tyres are discarded every year. Too many are
            burned or shipped abroad with no real recycling — with serious
            environmental and health impacts. We turn that waste into roads.
          </p>
          <div className="flex flex-wrap gap-8 md:gap-12">
            <div className="flex flex-col gap-1">
              <p className="text-white text-4xl font-semibold tracking-tight md:text-5xl">
                75M
              </p>
              <p className="text-white text-lg font-medium">Tyres per year</p>
              <p className="text-stone-500 text-sm">Discarded in the UK</p>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-white text-4xl font-semibold tracking-tight md:text-5xl">
                100%
              </p>
              <p className="text-white text-lg font-medium">Upcycled</p>
              <p className="text-stone-500 text-sm">With Tyremac®</p>
            </div>
          </div>
        </div>
        {/* Right column: video with border and overlay */}
        <div className="flex-shrink-0 w-full md:w-[45%] md:max-w-[480px] min-h-[280px] md:min-h-[320px]">
          <div className="relative w-full overflow-hidden rounded-xl border border-stone-500/50 bg-stone-600 min-h-[280px] md:min-h-[320px]" style={{ aspectRatio: "3/4" }}>
            <video
              src="/video-section.mp4"
              loop
              playsInline
              muted
              autoPlay
              preload="auto"
              className="absolute left-0 top-0 h-full w-full object-cover object-center"
              style={{ minHeight: "100%", minWidth: "100%" }}
              aria-label="Tyremac process"
            />
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent pointer-events-none" />
            <p className="absolute bottom-6 left-0 right-0 z-10 text-center text-xl font-semibold text-white drop-shadow-md md:text-2xl pointer-events-none">
              Tyremac®
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
