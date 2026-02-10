export type NewsCardProps = {
  href: string;
  imageUrl: string;
  imageAlt: string;
  title: string;
  date: string;
  tags: string[];
};

export const NewsCard = (props: NewsCardProps) => {
  return (
    <a
      href={props.href}
      className="self-start bg-white box-border caret-transparent flex flex-col col-start-[span_6] h-full md:col-start-[span_3]"
    >
      <div className="relative box-border caret-transparent shrink-0">
        <div className="relative aspect-[1.77_/_1] box-border caret-transparent w-full overflow-hidden">
          <img
            alt={props.imageAlt}
            sizes="(max-width: 768px) 100vw, ((min-width: 769px) and (max-width: 1024px)) 50vw, 25vw"
            src={props.imageUrl}
            className="absolute text-transparent box-border h-full object-cover w-full inset-0"
          />
        </div>
        <div className="absolute bg-stone-700 box-border caret-transparent opacity-20 inset-0"></div>
      </div>
      <div className="box-border caret-transparent flex flex-col grow justify-between p-6">
        <div className="box-border caret-transparent">
          <p className="text-base box-border caret-transparent leading-[21.6px] mb-2 md:text-lg md:leading-[24.3px]">
            {props.title}
          </p>
          <time className="text-stone-600 text-xs box-border caret-transparent block tracking-[0.24px] leading-[16.8px] mb-4 md:tracking-[0.12px]">
            Posted on {props.date}
          </time>
        </div>
        <div className="box-border caret-transparent gap-x-2 flex flex-wrap gap-y-2">
          {props.tags.map((tag, index) => (
            <div
              key={index}
              className="text-xs items-center bg-stone-100 box-border caret-transparent gap-x-1 flex tracking-[0.24px] leading-[16.8px] gap-y-1 pl-2 pr-1 py-1 rounded-[32px] md:tracking-[0.12px]"
            >
              {tag}
              <div className="bg-white box-border caret-transparent h-5 tracking-[0.24px] w-5 rounded-[50%] md:tracking-[0.12px]"></div>
            </div>
          ))}
        </div>
      </div>
    </a>
  );
};
