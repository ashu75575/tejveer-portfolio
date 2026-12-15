"use client";

import {
  FloatingDock,
  type FloatingDockItem,
} from "@/components/ui/floating-dock";
import {
  IconHome,
  IconTerminal2,
  IconBriefcase,
  IconSchool,
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
  IconFileDownload,
  IconSun,
  IconMoon,
} from "@tabler/icons-react";
import { PERSONAL } from "@/data/portfolio";
import { useColorScheme } from "@/hooks/use-color-scheme";

const iconClass = "h-full w-full text-neutral-600 dark:text-neutral-300";

export const DEFAULT_DOCK_ITEMS: FloatingDockItem[] = [
  {
    title: "Home",
    icon: <IconHome className={iconClass} />,
    href: "#top",
  },
  {
    title: "Projects",
    icon: <IconTerminal2 className={iconClass} />,
    href: "#projects",
  },
  {
    title: "Experience",
    icon: <IconBriefcase className={iconClass} />,
    href: "#experience",
  },
  {
    title: "Education",
    icon: <IconSchool className={iconClass} />,
    href: "#education",
  },
  {
    title: "GitHub",
    icon: <IconBrandGithub className={iconClass} />,
    href: PERSONAL.github,
  },
  {
    title: "LinkedIn",
    icon: <IconBrandLinkedin className={iconClass} />,
    href: PERSONAL.linkedin,
  },
  {
    title: "Email",
    icon: <IconMail className={iconClass} />,
    href: `mailto:${PERSONAL.email}`,
  },
  {
    title: "Resume",
    ariaLabel: "Download Resume",
    icon: <IconFileDownload className={iconClass} />,
    href: PERSONAL.resumeUrl,
    download: "Tejveer-Singh-Resume.pdf",
  },
];

export function PortfolioDock({
  items = DEFAULT_DOCK_ITEMS,
}: {
  items?: FloatingDockItem[];
}) {
  const { toggle } = useColorScheme();

  const themeToggleItem: FloatingDockItem = {
    title: "Toggle Theme",
    ariaLabel: "Toggle color theme",
    onClick: toggle,
    icon: (
      <>
        <IconSun
          className={`hidden dark:block h-full w-full text-amber-400`}
        />
        <IconMoon
          className={`block dark:hidden h-full w-full text-neutral-700`}
        />
      </>
    ),
  };

  const dockItems = [...items, themeToggleItem];

  return (
    <div className="fixed bottom-6 inset-x-0 z-50 pointer-events-none flex justify-center">
      <div className="pointer-events-auto">
        <FloatingDock
          items={dockItems}
          desktopClassName="shadow-xl border border-neutral-200/80 !bg-white/90 backdrop-blur-2xl ring-1 ring-black/5 dark:shadow-2xl dark:border-neutral-700/60 dark:!bg-[#1c1d22]/95 dark:ring-white/10"
          mobileClassName="fixed bottom-6 right-6 pointer-events-auto shadow-2xl"
        />
      </div>
    </div>
  );
}
