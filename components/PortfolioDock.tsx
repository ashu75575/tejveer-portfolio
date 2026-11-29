import { FloatingDock } from "@/components/ui/floating-dock";
import {
  IconHome,
  IconTerminal2,
  IconBriefcase,
  IconSchool,
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
} from "@tabler/icons-react";
import { PERSONAL } from "@/data/portfolio";

export const DEFAULT_DOCK_ITEMS = [
  {
    title: "Home",
    icon: (
      <IconHome className="h-full w-full text-neutral-400 dark:text-neutral-300" />
    ),
    href: "#top",
  },
  {
    title: "Projects",
    icon: (
      <IconTerminal2 className="h-full w-full text-neutral-400 dark:text-neutral-300" />
    ),
    href: "#projects",
  },
  {
    title: "Experience",
    icon: (
      <IconBriefcase className="h-full w-full text-neutral-400 dark:text-neutral-300" />
    ),
    href: "#experience",
  },
  {
    title: "Education",
    icon: (
      <IconSchool className="h-full w-full text-neutral-400 dark:text-neutral-300" />
    ),
    href: "#education",
  },
  {
    title: "GitHub",
    icon: (
      <IconBrandGithub className="h-full w-full text-neutral-400 dark:text-neutral-300" />
    ),
    href: PERSONAL.github,
  },
  {
    title: "LinkedIn",
    icon: (
      <IconBrandLinkedin className="h-full w-full text-neutral-400 dark:text-neutral-300" />
    ),
    href: PERSONAL.linkedin,
  },
  {
    title: "Email",
    icon: (
      <IconMail className="h-full w-full text-neutral-400 dark:text-neutral-300" />
    ),
    href: `mailto:${PERSONAL.email}`,
  },
];

export function PortfolioDock({
  items = DEFAULT_DOCK_ITEMS,
}: {
  items?: typeof DEFAULT_DOCK_ITEMS;
}) {
  return (
    <div className="fixed bottom-6 inset-x-0 z-50 pointer-events-none flex justify-center">
      <div className="pointer-events-auto">
        <FloatingDock
          items={items}
          desktopClassName="shadow-2xl border border-neutral-700/60 !bg-[#1c1d22]/95 backdrop-blur-2xl ring-1 ring-white/10"
          mobileClassName="fixed bottom-6 right-6 pointer-events-auto shadow-2xl"
        />
      </div>
    </div>
  );
}
