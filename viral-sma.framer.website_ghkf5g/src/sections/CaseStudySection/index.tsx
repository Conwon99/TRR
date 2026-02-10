import { CaseStudyContent } from "@/sections/CaseStudySection/components/CaseStudyContent";
import { CaseStudyVideo } from "@/sections/CaseStudySection/components/CaseStudyVideo";

export type CaseStudySectionProps = {
  badge: string;
  title: string;
  highlightedWord: string;
  description: string;
  metric1Value: string;
  metric1Unit: string;
  metric1Label: string;
  metric1Subtitle: string;
  metric2Value: string;
  metric2Unit: string;
  metric2Label: string;
  metric2Subtitle: string;
  videoSrc: string;
  imageSrc: string;
  imageAlt: string;
  imageSizes?: string;
  videoContainerVariant: string;
  containerVariant?: string;
  layout: "content-first" | "video-first";
};

export const CaseStudySection = (props: CaseStudySectionProps) => {
  return (
    <section className="relative content-center items-center box-border caret-transparent gap-x-16 flex flex-col shrink-0 h-min justify-start max-w-[1200px] gap-y-16 w-full z-[1] overflow-hidden px-6 py-20 md:px-16">
      <div className="relative content-center items-center box-border caret-transparent gap-x-16 flex flex-col shrink-0 h-min justify-center gap-y-16 w-full md:flex-row">
        {props.layout === "content-first" ? (
          <>
            <CaseStudyContent
              badge={props.badge}
              title={props.title}
              highlightedWord={props.highlightedWord}
              description={props.description}
              metric1Value={props.metric1Value}
              metric1Unit={props.metric1Unit}
              metric1Label={props.metric1Label}
              metric1Subtitle={props.metric1Subtitle}
              metric2Value={props.metric2Value}
              metric2Unit={props.metric2Unit}
              metric2Label={props.metric2Label}
              metric2Subtitle={props.metric2Subtitle}
            />
            <CaseStudyVideo
              videoSrc={props.videoSrc}
              imageSrc={props.imageSrc}
              imageAlt={props.imageAlt}
              imageSizes={props.imageSizes}
              videoContainerVariant={props.videoContainerVariant}
              containerVariant={props.containerVariant}
            />
          </>
        ) : (
          <>
            <CaseStudyVideo
              videoSrc={props.videoSrc}
              imageSrc={props.imageSrc}
              imageAlt={props.imageAlt}
              imageSizes={props.imageSizes}
              containerVariant={props.containerVariant}
              videoContainerVariant={props.videoContainerVariant}
            />
            <CaseStudyContent
              badge={props.badge}
              title={props.title}
              highlightedWord={props.highlightedWord}
              description={props.description}
              metric1Value={props.metric1Value}
              metric1Unit={props.metric1Unit}
              metric1Label={props.metric1Label}
              metric1Subtitle={props.metric1Subtitle}
              metric2Value={props.metric2Value}
              metric2Unit={props.metric2Unit}
              metric2Label={props.metric2Label}
              metric2Subtitle={props.metric2Subtitle}
            />
          </>
        )}
      </div>
    </section>
  );
};
