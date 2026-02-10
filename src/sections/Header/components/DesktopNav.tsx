import { NavItem } from "@/sections/Header/components/NavItem";

export const DesktopNav = () => {
  return (
    <nav className="text-neutral-900 items-center bg-white box-border caret-transparent hidden min-h-0 min-w-0 px-1 rounded-[32px] md:flex md:min-h-[auto] md:min-w-[auto]">
      <ul className="items-start box-border caret-transparent flex list-none min-h-0 min-w-0 pl-0 md:min-h-[auto] md:min-w-[auto]">
        <NavItem
          label="Technology"
          type="button"
          showIcon={true}
          iconSrc="https://c.animaapp.com/mldqw0m5w9aM04/assets/icon-3.svg"
          iconAlt="Icon"
        />
        <NavItem
          label="Products"
          type="button"
          showIcon={true}
          iconSrc="https://c.animaapp.com/mldqw0m5w9aM04/assets/icon-3.svg"
          iconAlt="Icon"
        />
        <NavItem
          label="About"
          type="button"
          showIcon={true}
          iconSrc="https://c.animaapp.com/mldqw0m5w9aM04/assets/icon-3.svg"
          iconAlt="Icon"
        />
        <NavItem
          label="Resources"
          type="button"
          showIcon={true}
          iconSrc="https://c.animaapp.com/mldqw0m5w9aM04/assets/icon-3.svg"
          iconAlt="Icon"
        />
      </ul>
    </nav>
  );
};
