export type NavItemProps = {
  label: string;
  type: "button" | "link";
  href?: string;
  showIcon?: boolean;
  iconSrc?: string;
  iconAlt?: string;
};

export const NavItem = (props: NavItemProps) => {
  return (
    <li className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
      {props.type === "button" ? (
        <button className="relative items-center bg-transparent caret-transparent gap-x-1.5 flex gap-y-1.5 text-center px-3 py-2 hover:bg-stone-50 transition-colors rounded-[24px]">
          <span className="bg-neutral-900 box-border caret-transparent block h-2 min-h-0 min-w-0 w-2 rounded-[50%] md:min-h-[auto] md:min-w-[auto]"></span>
          <span className="text-xs font-semibold box-border caret-transparent block tracking-[0.24px] leading-[16.8px] min-h-0 min-w-0 md:tracking-[0.12px] md:min-h-[auto] md:min-w-[auto]">
            {props.label}
          </span>
          {props.showIcon && (
            <span className="items-center box-border caret-transparent flex justify-center min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
              <img
                src={
                  props.iconSrc ||
                  "https://c.animaapp.com/mldqw0m5w9aM04/assets/icon-3.svg"
                }
                alt={props.iconAlt || "Icon"}
                className="box-border caret-transparent w-2 h-2"
              />
            </span>
          )}
        </button>
      ) : (
        <a
          href={props.href}
          className="relative items-center box-border caret-transparent gap-x-1.5 flex gap-y-1.5 px-3 py-2 hover:bg-stone-50 transition-colors rounded-[24px]"
        >
          <span className="bg-neutral-900 box-border caret-transparent block h-2 min-h-0 min-w-0 w-2 rounded-[50%] md:min-h-[auto] md:min-w-[auto]"></span>
          <span className="text-xs font-semibold box-border caret-transparent block tracking-[0.24px] leading-[16.8px] min-h-0 min-w-0 md:tracking-[0.12px] md:min-h-[auto] md:min-w-[auto]">
            {props.label}
          </span>
        </a>
      )}
    </li>
  );
};
