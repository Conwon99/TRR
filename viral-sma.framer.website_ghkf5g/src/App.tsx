import { Navbar } from "@/sections/Navbar";
import { Hero } from "@/sections/Hero";
import { BrandsSection } from "@/sections/BrandsSection";
import { ServicesSection } from "@/sections/ServicesSection";
import { MissionSection } from "@/sections/MissionSection";
import { CaseStudySection } from "@/sections/CaseStudySection";
import { ProcessSection } from "@/sections/ProcessSection";
import { TestimonialSection } from "@/sections/TestimonialSection";
import { ComparisonSection } from "@/sections/ComparisonSection";
import { TeamSection } from "@/sections/TeamSection";
import { FAQSection } from "@/sections/FAQSection";
import { CTASection } from "@/sections/CTASection";
import { Footer } from "@/sections/Footer";

export const App = () => {
  return (
    <body className="text-black text-xs not-italic normal-nums font-normal accent-auto bg-stone-200 box-border caret-transparent block tracking-[normal] leading-[normal] list-outside list-disc pointer-events-auto text-start indent-[0px] normal-case visible border-separate font-sans_serif">
      <div className="box-border caret-transparent">
        <div className="relative content-center items-center bg-stone-200 box-border caret-transparent gap-x-0 flex flex-col h-min justify-start min-h-[1000px] gap-y-0 overflow-hidden">
          <Navbar />
          <div className="relative content-center items-center bg-stone-200 box-border caret-transparent gap-x-0 contents flex-col h-min justify-start min-h-[1000px] gap-y-0 overflow-hidden">
            <div className="relative box-border caret-transparent shrink-0 z-10"></div>
            <Hero />
            <BrandsSection />
            <ServicesSection />
            <div className="box-content caret-black block md:aspect-auto md:box-border md:caret-transparent md:contents md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
              <MissionSection />
            </div>
            <CaseStudySection
              badge="Client results"
              title="Scaling a beauty brand with"
              highlightedWord="reels"
              description="Beauty brand Glowhaus came to us with great products but low engagement. We developed a UGC-driven content strategy focused on short-form video, optimized for Reels."
              metric1Value="9"
              metric1Unit="K"
              metric1Label="Reel Views"
              metric1Subtitle="In the first 30 days"
              metric2Value="12"
              metric2Unit="%"
              metric2Label="Engagement"
              metric2Subtitle="Compared to previous month"
              videoSrc="https://framerusercontent.com/assets/FaxcwHWdhZxkAcLltQoQxhlJciw.mp4"
              imageSrc="https://c.animaapp.com/mlghhf8cWrELCD/assets/13.png"
              imageAlt=""
              imageSizes="calc(max((min(100vw, 1200px) - 192px) / 2.5, 1px) * 0.39)"
              videoContainerVariant="bottom-[-81px] inset-x-0"
              layout="content-first"
            />
            <CaseStudySection
              badge="Client results"
              title="Growing a clothing brand with"
              highlightedWord="video"
              description="Theo came to us ahead of a new collection launch, looking to grow their reach and build anticipation. We combined UGC with light influencer seeding and short-form video."
              metric1Value="1"
              metric1Unit="K"
              metric1Label="Followers"
              metric1Subtitle="In six weeks"
              metric2Value="8"
              metric2Unit="%"
              metric2Label="Engagement"
              metric2Subtitle="Compared to previous month"
              videoSrc="https://framerusercontent.com/assets/EnIr8BLCc5cHl97sMAoX13URc.mp4"
              imageSrc="https://c.animaapp.com/mlghhf8cWrELCD/assets/3.svg"
              imageAlt=""
              videoContainerVariant="bottom-[-202px] left-0 -right-px top-0 md:right-0 md:-bottom-20"
              containerVariant="order-1 md:order-none"
              layout="video-first"
            />
            <div className="box-content caret-black block md:aspect-auto md:box-border md:caret-transparent md:contents md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
              <ProcessSection />
            </div>
            <div className="box-content caret-black block md:aspect-auto md:box-border md:caret-transparent md:contents md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
              <TestimonialSection />
            </div>
            <ComparisonSection />
            <TeamSection />
            <div className="box-content caret-black block md:aspect-auto md:box-border md:caret-transparent md:contents md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
              <FAQSection />
            </div>
            <div className="box-content caret-black block md:aspect-auto md:box-border md:caret-transparent md:contents md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
              <CTASection />
            </div>
            <div className="relative box-border caret-transparent shrink-0">
              <div className="box-border caret-transparent"></div>
            </div>
          </div>
          <div className="box-border caret-transparent"></div>
          <div className="relative box-border caret-transparent grow h-0 w-0 bg-[position:0px_0px]"></div>
          <div className="fixed bottom-[calc(100%_+_70px_-_min(100%,100%))] box-border caret-transparent shrink-0 order-[1002] z-[1] right-5">
            <a
              href="https://buy.hxmzaehsan.com/viral?utm_source=framer"
              className="relative text-blue-700 content-center items-center bg-black box-border caret-transparent gap-x-0 flex h-min justify-center gap-y-0 w-min overflow-hidden px-4 py-2 rounded-[50px] hover:text-blue-800 hover:bg-neutral-900 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-blue-700 hover:rounded-[50px] hover:border-0 hover:border-none"
            >
              <div className="relative box-border caret-transparent flex blur-0 flex-col shrink-0 justify-start text-nowrap hover:text-blue-700 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-blue-700 hover:rounded-none hover:border-0 hover:border-none">
                <p className="text-white text-sm font-medium box-border caret-transparent tracking-[-0.56px] leading-[21px] text-nowrap font-inter hover:text-neutral-100 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:rounded-none hover:border-0 hover:border-none hover:border-white">
                  Buy Template
                </p>
              </div>
            </a>
          </div>
          <div className="relative box-border caret-transparent shrink-0 order-[1003] w-full">
            <div className="box-content caret-black block md:aspect-auto md:box-border md:caret-transparent md:contents md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
              <Footer />
            </div>
          </div>
        </div>
        <div className="box-border caret-transparent"></div>
      </div>
      <div className="fixed box-border caret-transparent flex justify-end pointer-events-none w-full z-[2147483647] p-5 bottom-0">
        <a
          href="https://www.framer.com/"
          title="Create a free website with Framer, the website builder loved by startups, designers and agencies."
          className="relative text-blue-700 box-border caret-transparent gap-x-2.5 block h-[38px] pointer-events-auto gap-y-2.5 w-[140px] hover:text-blue-800 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-blue-700 hover:rounded-none hover:border-0 hover:border-none"
        >
          <div className="absolute bg-white shadow-[rgba(0,0,0,0.17)_0px_0.602187px_1.56569px_-1.5px,rgba(0,0,0,0.14)_0px_2.28853px_5.95019px_-3px,rgba(0,0,0,0.02)_0px_10px_26px_-4.5px] box-border caret-transparent shrink-0 overflow-hidden rounded-[10px] inset-px hover:text-blue-700 hover:bg-neutral-100 hover:shadow-[rgba(0,0,0,0.17)_0px_0.602187px_1.56569px_-1.5px,rgba(0,0,0,0.14)_0px_2.28853px_5.95019px_-3px,rgba(0,0,0,0.02)_0px_10px_26px_-4.5px] hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-blue-700 hover:rounded-[10px] hover:border-0 hover:border-none"></div>
          <div className="absolute content-center items-center box-border caret-transparent gap-x-2.5 flex shrink-0 h-min justify-start gap-y-2.5 translate-x-[-50.0%] translate-y-[-50.0%] w-min left-2/4 top-2/4 hover:text-blue-700 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-blue-700 hover:rounded-none hover:border-0 hover:border-none">
            <div className="relative box-border caret-transparent shrink-0 h-4 w-3 hover:text-blue-700 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-blue-700 hover:rounded-none hover:border-0 hover:border-none">
              <div className="[mask-image:url(data:image/svg+xml,<svg%20display=\%22block\%22%20role=\%22presentation\%22%20viewBox=\%220%200%2012%2020\%22%20xmlns=\%22http://www.w3.org/2000/svg\%22><path%20d=\%22M%200%200%20L%2012%200%20L%2012%206%20L%206%206%20Z%20M%200%206%20L%206%206%20L%2012%2012%20L%206%2012%20L%206%2018%20L%200%2012%20Z\%22%20fill=\%22var%28--1bd4d3i,%20rgb%280,%200,%200)] absolute aspect-[0.6_/_1] bg-black box-border caret-transparent shrink-0 [mask-clip:border-box,border-box] [mask-composite:add,add] [mask-mode:match-source,match-source] [mask-origin:border-box,border-box] [mask-repeat:no-repeat,no-repeat] [mask-size:auto,auto] translate-x-[-50.0%] w-3 [mask-position:50%,50%] left-2/4 -top-0.5 hover:text-blue-700 hover:bg-neutral-900 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-blue-700 hover:rounded-none hover:border-0 hover:border-none"></div>
            </div>
            <p className="absolute box-border caret-transparent scale-[0.001] hover:text-blue-700 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-blue-700 hover:rounded-none hover:border-0 hover:border-none">
              Create a free website with Framer, the website builder loved by
              startups, designers and agencies.
            </p>
            <div className="[mask-image:url(data:image/svg+xml,<svg%20display=\%22block\%22%20role=\%22presentation\%22%20viewBox=\%220%200%2097%2010\%22%20xmlns=\%22http://www.w3.org/2000/svg\%22><path%20d=\%22M%2091.736%209.781%20L%2091.736%202.818%20L%2093.316%202.818%20L%2093.316%203.98%20L%2093.374%203.98%20C%2093.501%203.577%2093.714%203.269%2094.014%203.053%20C%2094.328%202.833%2094.704%202.72%2095.087%202.729%20C%2095.185%202.729%2095.287%202.733%2095.392%202.742%20C%2095.498%202.75%2095.587%202.759%2095.659%202.767%20L%2095.659%204.253%20C%2095.552%204.23%2095.444%204.215%2095.335%204.209%20C%2095.188%204.192%2095.039%204.184%2094.891%204.184%20C%2094.603%204.184%2094.343%204.247%2094.11%204.374%20C%2093.882%204.497%2093.702%204.674%2093.57%204.907%20C%2093.434%205.16%2093.366%205.445%2093.374%205.732%20L%2093.374%209.782%20L%2091.736%209.782%20Z%20M%2087.286%209.927%20C%2086.588%209.927%2085.985%209.779%2085.477%209.483%20C%2084.969%209.183%2084.577%208.761%2084.303%208.22%20C%2084.032%207.678%2083.897%207.048%2083.897%206.328%20C%2083.897%205.618%2084.032%204.988%2084.303%204.443%20C%2084.56%203.917%2084.96%203.475%2085.458%203.167%20C%2085.953%202.858%2086.531%202.704%2087.191%202.704%20C%2087.64%202.704%2088.059%202.78%2088.448%202.932%20C%2088.841%203.08%2089.186%203.305%2089.482%203.605%20C%2089.779%203.901%2090.009%204.272%2090.174%204.715%20C%2090.344%205.155%2090.428%205.67%2090.428%206.258%20L%2090.428%206.748%20L%2084.627%206.748%20L%2084.627%205.629%20L%2089.609%205.629%20L%2088.86%205.946%20C%2088.868%205.594%2088.801%205.243%2088.664%204.918%20C%2088.549%204.641%2088.355%204.404%2088.105%204.238%20C%2087.86%204.074%2087.559%203.991%2087.204%203.991%20C%2086.852%203.991%2086.55%204.074%2086.296%204.239%20C%2086.042%204.404%2085.847%204.629%2085.712%204.912%20C%2085.576%205.213%2085.509%205.54%2085.515%205.87%20L%2085.515%206.62%20C%2085.515%207.047%2085.587%207.413%2085.731%207.717%20C%2085.879%208.017%2086.089%208.248%2086.359%208.409%20C%2086.63%208.566%2086.948%208.644%2087.312%208.644%20C%2087.562%208.644%2087.786%208.608%2087.984%208.536%20C%2088.177%208.467%2088.353%208.356%2088.499%208.212%20C%2088.642%208.072%2088.749%207.906%2088.816%207.711%20L%2090.326%207.921%20C%2090.228%208.313%2090.032%208.673%2089.756%208.968%20C%2089.476%209.268%2089.125%209.503%2088.702%209.672%20C%2088.282%209.842%2087.811%209.926%2087.286%209.926%20Z%20M%2072.643%209.781%20L%2072.643%202.818%20L%2074.191%202.818%20L%2074.235%204.443%20L%2074.115%204.443%20C%2074.225%204.041%2074.385%203.713%2074.597%203.459%20C%2074.798%203.212%2075.055%203.016%2075.347%202.888%20C%2075.63%202.761%2075.928%202.698%2076.241%202.698%20C%2076.753%202.698%2077.177%202.854%2077.511%203.167%20C%2077.849%203.48%2078.074%203.922%2078.184%204.494%20L%2077.987%204.494%20C%2078.066%204.132%2078.232%203.795%2078.469%203.51%20C%2078.691%203.248%2078.972%203.041%2079.289%202.907%20C%2079.615%202.766%2079.968%202.695%2080.323%202.697%20C%2080.746%202.697%2081.127%202.79%2081.465%202.977%20C%2081.808%203.159%2082.077%203.429%2082.272%203.789%20C%2082.47%204.149%2082.57%204.591%2082.57%205.116%20L%2082.57%209.781%20L%2080.939%209.781%20L%2080.939%205.363%20C%2080.939%204.923%2080.818%204.602%2080.577%204.398%20C%2080.333%204.19%2080.021%204.08%2079.701%204.088%20C%2079.434%204.088%2079.204%204.145%2079.009%204.258%20C%2078.816%204.371%2078.66%204.536%2078.559%204.735%20C%2078.449%204.953%2078.394%205.195%2078.399%205.439%20L%2078.399%209.781%20L%2076.813%209.781%20L%2076.813%205.287%20C%2076.813%204.923%2076.698%204.633%2076.47%204.417%20C%2076.246%204.197%2075.958%204.087%2075.606%204.087%20C%2075.366%204.087%2075.143%204.145%2074.94%204.259%20C%2074.737%204.374%2074.569%204.543%2074.458%204.748%20C%2074.339%204.963%2074.28%205.23%2074.28%205.548%20L%2074.28%209.781%20L%2072.642%209.781%20Z%20M%2067.291%209.915%20C%2066.724%209.915%2066.221%209.771%2065.781%209.483%20C%2065.344%209.191%2065%208.776%2064.746%208.239%20C%2064.496%207.701%2064.371%207.059%2064.371%206.309%20C%2064.371%205.552%2064.498%204.904%2064.752%204.367%20C%2065.01%203.829%2065.359%203.419%2065.799%203.135%20C%2066.244%202.851%2066.763%202.703%2067.291%202.71%20C%2067.668%202.71%2067.987%202.771%2068.25%202.894%20C%2068.516%203.013%2068.736%203.164%2068.91%203.351%20C%2069.083%203.533%2069.22%203.719%2069.322%203.91%20L%2069.38%203.91%20L%2069.38%202.818%20L%2070.998%202.818%20L%2070.998%209.781%20L%2069.38%209.781%20L%2069.38%208.696%20L%2069.322%208.696%20C%2069.211%208.908%2069.07%209.102%2068.903%209.273%20C%2068.726%209.46%2068.503%209.614%2068.237%209.737%20C%2067.938%209.863%2067.615%209.923%2067.291%209.915%20Z%20M%2067.723%208.563%20C%2068.078%208.563%2068.383%208.469%2068.637%208.283%20C%2068.901%208.079%2069.101%207.804%2069.215%207.49%20C%2069.35%207.147%2069.418%206.751%2069.418%206.303%20C%2069.418%205.85%2069.35%205.456%2069.214%205.123%20C%2069.103%204.811%2068.902%204.539%2068.637%204.341%20C%2068.387%204.155%2068.083%204.062%2067.723%204.062%20C%2067.363%204.062%2067.058%204.155%2066.809%204.342%20C%2066.559%204.528%2066.369%204.788%2066.237%205.122%20C%2066.107%205.456%2066.041%205.85%2066.041%206.302%20C%2066.041%206.752%2066.106%207.145%2066.237%207.483%20C%2066.369%207.822%2066.559%208.086%2066.809%208.277%20C%2067.063%208.467%2067.367%208.563%2067.723%208.563%20Z%20M%2059.909%209.781%20L%2059.909%202.818%20L%2061.489%202.818%20L%2061.489%203.98%20L%2061.546%203.98%20C%2061.673%203.577%2061.887%203.269%2062.188%203.053%20C%2062.488%202.837%2062.846%202.729%2063.26%202.729%20C%2063.358%202.729%2063.46%202.733%2063.565%202.742%20C%2063.671%202.75%2063.76%202.759%2063.832%202.767%20L%2063.832%204.253%20C%2063.725%204.23%2063.617%204.215%2063.508%204.209%20C%2063.361%204.192%2063.212%204.184%2063.064%204.184%20C%2062.776%204.184%2062.516%204.247%2062.283%204.374%20C%2062.054%204.497%2061.875%204.674%2061.743%204.907%20C%2061.607%205.16%2061.539%205.445%2061.546%205.732%20L%2061.546%209.782%20L%2059.909%209.782%20Z%20M%2052.647%209.781%20L%2052.647%200.323%20L%2058.804%200.323%20L%2058.804%201.758%20L%2054.336%201.758%20L%2054.336%204.513%20L%2058.411%204.513%20L%2058.411%205.928%20L%2054.336%205.928%20L%2054.336%209.781%20Z%20M%2043.265%205.744%20L%2043.265%209.781%20L%2041.628%209.781%20L%2041.628%202.818%20L%2043.195%202.818%20L%2043.215%204.551%20L%2043.024%204.551%20C%2043.223%203.946%2043.517%203.489%2043.906%203.18%20C%2044.296%202.867%2044.78%202.71%2045.36%202.71%20C%2045.842%202.71%2046.263%202.814%2046.623%203.021%20C%2046.987%203.228%2047.268%203.531%2047.467%203.929%20C%2047.67%204.322%2047.772%204.805%2047.772%205.376%20L%2047.772%209.781%20L%2046.141%209.781%20L%2046.141%205.63%20C%2046.141%205.147%2046.018%204.775%2045.773%204.513%20C%2045.531%204.246%2045.195%204.113%2044.763%204.113%20C%2044.475%204.113%2044.217%204.176%2043.989%204.303%20C%2043.762%204.429%2043.576%204.619%2043.456%204.849%20C%2043.329%205.09%2043.266%205.389%2043.266%205.744%20Z%20M%2038.353%209.781%20L%2038.353%202.818%20L%2039.99%202.818%20L%2039.99%209.781%20L%2038.352%209.781%20Z%20M%2039.171%201.815%20C%2038.919%201.821%2038.675%201.728%2038.491%201.555%20C%2038.31%201.389%2038.208%201.153%2038.212%200.907%20C%2038.208%200.663%2038.31%200.43%2038.492%200.267%20C%2038.674%200.091%2038.918%20-0.005%2039.171%200%20C%2039.438%200%2039.664%200.088%2039.851%200.266%20C%2040.041%200.44%2040.136%200.653%2040.136%200.907%20C%2040.136%201.161%2040.041%201.377%2039.85%201.555%20C%2039.667%201.728%2039.423%201.821%2039.171%201.815%20Z%20M%2030.741%209.927%20C%2030.043%209.927%2029.44%209.779%2028.932%209.483%20C%2028.426%209.185%2028.018%208.746%2027.758%208.22%20C%2027.488%207.678%2027.352%207.048%2027.352%206.328%20C%2027.352%205.618%2027.487%204.988%2027.758%204.443%20C%2028.015%203.917%2028.415%203.475%2028.913%203.167%20C%2029.408%202.858%2029.986%202.704%2030.646%202.704%20C%2031.095%202.704%2031.514%202.78%2031.903%202.932%20C%2032.293%203.079%2032.646%203.308%2032.938%203.605%20C%2033.234%203.901%2033.464%204.272%2033.629%204.715%20C%2033.799%205.155%2033.883%205.67%2033.883%206.258%20L%2033.883%206.748%20L%2028.083%206.748%20L%2028.083%205.629%20L%2033.066%205.629%20L%2032.316%205.946%20C%2032.316%205.553%2032.251%205.21%2032.12%204.918%20C%2032.005%204.641%2031.811%204.404%2031.561%204.238%20C%2031.316%204.074%2031.015%203.991%2030.66%203.991%20C%2030.34%203.983%2030.024%204.069%2029.752%204.239%20C%2029.498%204.404%2029.303%204.629%2029.168%204.912%20C%2029.032%205.213%2028.965%205.54%2028.971%205.87%20L%2028.971%206.62%20C%2028.971%207.047%2029.043%207.413%2029.187%207.717%20C%2029.335%208.017%2029.545%208.248%2029.816%208.409%20C%2030.086%208.566%2030.404%208.644%2030.768%208.644%20C%2031.018%208.644%2031.242%208.608%2031.441%208.536%20C%2031.634%208.467%2031.809%208.356%2031.955%208.212%20C%2032.099%208.072%2032.205%207.906%2032.272%207.711%20L%2033.782%207.921%20C%2033.684%208.313%2033.488%208.673%2033.212%208.968%20C%2032.932%209.268%2032.581%209.503%2032.158%209.672%20C%2031.707%209.847%2031.226%209.934%2030.742%209.926%20Z%20M%2022.312%209.915%20C%2021.777%209.924%2021.251%209.774%2020.801%209.483%20C%2020.361%209.191%2020.016%208.776%2019.766%208.239%20C%2019.516%207.701%2019.392%207.059%2019.392%206.309%20C%2019.392%205.552%2019.519%204.904%2019.772%204.367%20C%2020.027%203.829%2020.374%203.419%2020.814%203.135%20C%2021.254%202.852%2021.751%202.71%2022.305%202.71%20C%2022.682%202.71%2023.001%202.771%2023.264%202.894%20C%2023.53%203.013%2023.748%203.164%2023.918%203.351%20C%2024.091%203.533%2024.228%203.721%2024.33%203.916%20L%2024.381%203.916%20L%2024.381%200.323%20L%2026.019%200.323%20L%2026.019%209.781%20L%2024.413%209.781%20L%2024.413%208.689%20L%2024.343%208.689%20C%2024.233%208.904%2024.091%209.101%2023.923%209.273%20C%2023.734%209.468%2023.51%209.626%2023.263%209.737%20C%2023.001%209.855%2022.684%209.915%2022.312%209.915%20Z%20M%2022.737%208.563%20C%2023.092%208.563%2023.397%208.469%2023.651%208.283%20C%2023.915%208.079%2024.115%207.804%2024.229%207.49%20C%2024.364%207.147%2024.432%206.751%2024.432%206.303%20C%2024.432%205.85%2024.364%205.456%2024.229%205.123%20C%2024.118%204.811%2023.917%204.539%2023.651%204.341%20C%2023.385%204.151%2023.064%204.053%2022.737%204.062%20C%2022.41%204.053%2022.089%204.152%2021.823%204.342%20C%2021.573%204.528%2021.383%204.79%2021.252%205.128%20C%2021.118%205.505%2021.054%205.903%2021.062%206.303%20C%2021.062%206.751%2021.127%207.145%2021.258%207.483%20C%2021.389%207.822%2021.58%208.086%2021.829%208.277%20C%2022.079%208.467%2022.381%208.563%2022.737%208.563%20Z%20M%2014.352%209.915%20C%2013.817%209.924%2013.291%209.774%2012.841%209.483%20C%2012.405%209.191%2012.061%208.776%2011.806%208.239%20C%2011.556%207.701%2011.432%207.059%2011.432%206.309%20C%2011.432%205.552%2011.559%204.904%2011.812%204.367%20C%2012.071%203.829%2012.42%203.419%2012.86%203.135%20C%2013.3%202.852%2013.797%202.71%2014.352%202.71%20C%2014.728%202.71%2015.048%202.771%2015.31%202.894%20C%2015.577%203.013%2015.797%203.164%2015.97%203.351%20C%2016.144%203.533%2016.281%203.719%2016.383%203.91%20L%2016.44%203.91%20L%2016.44%202.818%20L%2018.059%202.818%20L%2018.059%209.781%20L%2016.44%209.781%20L%2016.44%208.696%20L%2016.383%208.696%20C%2016.272%208.908%2016.131%209.102%2015.964%209.273%20C%2015.786%209.46%2015.564%209.614%2015.298%209.737%20C%2014.999%209.863%2014.676%209.923%2014.352%209.915%20Z%20M%2014.783%208.563%20C%2015.139%208.563%2015.443%208.469%2015.697%208.283%20C%2015.951%208.093%2016.144%207.828%2016.275%207.49%20C%2016.41%207.147%2016.478%206.751%2016.478%206.303%20C%2016.478%205.85%2016.41%205.456%2016.275%205.123%20C%2016.164%204.811%2015.963%204.539%2015.697%204.341%20C%2015.447%204.155%2015.143%204.062%2014.783%204.062%20C%2014.423%204.062%2014.119%204.155%2013.869%204.342%20C%2013.608%204.543%2013.41%204.813%2013.298%205.122%20C%2013.167%205.456%2013.101%205.85%2013.101%206.302%20C%2013.101%206.752%2013.167%207.145%2013.298%207.483%20C%2013.429%207.822%2013.62%208.086%2013.869%208.277%20C%2014.123%208.467%2014.428%208.563%2014.783%208.563%20Z%20M%200%209.781%20L%200%200.323%20L%202.507%200.323%20L%204.322%205.236%20C%204.382%205.418%204.452%205.646%204.532%205.922%20C%204.612%206.197%204.695%206.493%204.779%206.811%20C%204.864%207.124%204.942%207.428%205.014%207.725%20C%205.09%208.017%205.154%208.273%205.204%208.493%20L%204.843%208.493%20C%205.045%207.633%205.267%206.778%205.509%205.928%20C%205.589%205.648%205.662%205.418%205.725%205.236%20L%207.509%200.323%20L%2010.023%200.323%20L%2010.023%209.781%20L%208.347%209.781%20L%208.347%204.989%20C%208.35%204.443%208.358%203.897%208.372%203.351%20L%208.398%202.38%20C%208.406%202.054%208.412%201.743%208.417%201.447%20L%208.563%201.447%20C%208.473%201.773%208.379%202.107%208.277%202.45%20L%207.979%203.446%20C%207.886%203.764%207.795%204.056%207.706%204.322%20C%207.636%204.546%207.561%204.768%207.483%204.989%20L%205.719%209.781%20L%204.303%209.781%20L%202.513%204.989%20L%202.291%204.329%20C%202.198%204.04%202.107%203.75%202.018%203.459%20L%201.713%202.469%20C%201.613%202.129%201.514%201.788%201.415%201.447%20L%201.593%201.447%20C%201.597%201.73%201.603%202.035%201.612%202.361%20C%201.62%202.682%201.627%203.006%201.631%203.332%20C%201.639%203.654%201.646%203.958%201.65%204.246%20C%201.658%204.534%201.663%204.781%201.663%204.989%20L%201.663%209.781%20Z\%22%20fill=\%22var%28--1bd4d3i,%20rgb%280,%200,%200)] relative aspect-[9.7_/_1] bg-black box-border caret-transparent shrink-0 [mask-clip:border-box,border-box] [mask-composite:add,add] [mask-mode:match-source,match-source] [mask-origin:border-box,border-box] [mask-repeat:no-repeat,no-repeat] [mask-size:auto,auto] w-[97px] [mask-position:50%,50%] hover:text-blue-700 hover:bg-neutral-900 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-blue-700 hover:rounded-none hover:border-0 hover:border-none"></div>
          </div>
          <div className="[mask-image:linear-gradient(rgba(0,0,0,0)_65%,rgb(0,0,0)_100%)] absolute shadow-[rgb(0,0,0)_0px_0px_0px_1px_inset] box-border caret-transparent shrink-0 opacity-[0.06] pointer-events-none rounded-[11px] inset-0 hover:text-blue-700 hover:bg-transparent hover:shadow-[rgb(0,0,0)_0px_0px_0px_1px_inset] hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-blue-700 hover:rounded-[11px] hover:border-0 hover:border-none"></div>
          <div className="absolute shadow-[rgb(0,0,0)_0px_0px_0px_1px_inset] box-border caret-transparent shrink-0 opacity-[0.04] pointer-events-none rounded-[11px] inset-0 hover:text-blue-700 hover:bg-transparent hover:shadow-[rgb(0,0,0)_0px_0px_0px_1px_inset] hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-blue-700 hover:rounded-[11px] hover:border-0 hover:border-none"></div>
        </a>
      </div>
      <div className="absolute box-border caret-transparent h-0 w-0 z-0 overflow-hidden left-0 bottom-0">
        <img
          src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-24.svg"
          alt="Icon"
          className="box-border caret-transparent"
        />
        <img
          src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-25.svg"
          alt="Icon"
          className="box-border caret-transparent"
        />
        <img
          src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-26.svg"
          alt="Icon"
          className="box-border caret-transparent"
        />
        <img
          src="https://c.animaapp.com/mlghhf8cWrELCD/assets/icon-27.svg"
          alt="Icon"
          className="box-border caret-transparent"
        />
      </div>
      <iframe
        src="https://framer.com/edit?framerSiteId=821f451621e70be1bf6511fd12251718fa68df90002230d5f0ba28ee3728455d&source=viral-sma.framer.website&features=%7B%22editorBarDisableFrameAncestorsSecurity%22%3Afalse%2C%22onPageLocalizationSupport%22%3Afalse%2C%22onPageMoveTool%22%3Afalse%7D&loadStart=1770720865934"
        className="fixed box-border caret-transparent hidden h-[1000px] w-screen z-[2147483647] left-0 top-0"
      ></iframe>
    </body>
  );
};
