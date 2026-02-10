export const VideoSection = () => {
  return (
    <section className="box-border caret-transparent w-full px-0 md:px-6">
      <div className="bg-white box-border caret-transparent gap-x-8 flex flex-col max-w-[1680px] gap-y-8 w-full m-auto px-5 py-[72px] md:px-6">
        <div className="box-border caret-transparent gap-x-4 grid grid-cols-[repeat(6,1fr)] gap-y-4 w-full md:gap-x-6 md:grid-cols-[repeat(12,1fr)] md:gap-y-6">
          <div className="self-start box-border caret-transparent col-end-[span_6] col-start-1 md:col-end-[span_4] md:col-start-8">
            <div className="box-border caret-transparent gap-x-8 flex flex-col gap-y-8">
              <a
                href="/technology"
                className="items-center box-border caret-transparent gap-x-2 flex gap-y-2 text-center w-fit pt-2 pb-[9px] rounded-[32px]"
              >
                <span className="relative box-border caret-transparent block h-4 w-4 md:h-5 md:w-5">
                  <span className="absolute bg-blue-200 box-border caret-transparent block h-4 w-4 rounded-[50%] md:h-5 md:w-5"></span>
                </span>
                <p className="text-base font-semibold box-border caret-transparent leading-[21.6px] md:text-lg md:leading-[24.3px]">
                  See how Tyrmac is made
                </p>
              </a>
            </div>
          </div>
        </div>
        <div className="box-border caret-transparent gap-x-4 grid grid-cols-[repeat(6,1fr)] gap-y-4 w-full md:gap-x-6 md:grid-cols-[repeat(12,1fr)] md:gap-y-6">
          <div className="self-start box-border caret-transparent col-end-[span_6] col-start-1 md:col-end-[span_12]">
            <div className="relative aspect-[4_/_5] box-border caret-transparent h-full w-full md:aspect-video">
              <div className="absolute box-border caret-transparent inset-0">
                <video
                  src="/video-section.mp4"
                  loop
                  playsInline
                  muted
                  autoPlay
                  preload="auto"
                  className="absolute box-border caret-transparent h-full w-full object-cover pointer-events-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
