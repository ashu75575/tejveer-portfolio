/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { useOutsideClick } from "@/hooks/use-outside-click";

const emptySubscribe = () => () => {};

export interface ExpandableCardItem {
  description: string;
  title: string;
  src?: string;
  ctaText: string;
  ctaLink: string;
  content: React.ReactNode | (() => React.ReactNode);
}

export default function ExpandableCardDemo({
  cards = defaultCards,
}: {
  cards?: ExpandableCardItem[];
} = {}) {
  const [active, setActive] = useState<ExpandableCardItem | boolean | null>(
    null
  );
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActive(null);
      }
    }

    const isOpen = Boolean(active && typeof active === "object");
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;

    if (isOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      ScrollSmoother.get()?.paused(true);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (isOpen) {
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.overflow = prevBodyOverflow;
        ScrollSmoother.get()?.paused(false);
      }
    };
  }, [active]);

  useOutsideClick(ref, () => setActive(null));

  const modalBackdrop = (
    <AnimatePresence>
      {active && typeof active === "object" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs h-full w-full z-[90]"
        />
      )}
    </AnimatePresence>
  );

  const modalDialog = (
    <AnimatePresence>
      {active && typeof active === "object" ? (
        <div className="fixed inset-0 grid place-items-center z-[100] p-3 sm:p-6 overscroll-contain">
          <motion.div
            layoutId={`card-${active.title}-${id}`}
            ref={ref}
            className="w-full max-w-4xl lg:max-w-5xl max-h-[90dvh] flex flex-col bg-white border border-neutral-200 dark:bg-neutral-900 dark:border-neutral-800 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl"
          >
            {/* Top Header: Project Title, Tagline, CTA & Close */}
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200/80 dark:border-neutral-800 px-5 py-4 sm:px-7 sm:py-5 shrink-0">
              <div className="min-w-0">
                <motion.h3
                  layoutId={`title-${active.title}-${id}`}
                  className="font-bold text-neutral-900 dark:text-neutral-100 text-lg sm:text-2xl tracking-tight"
                >
                  {active.title}
                </motion.h3>
                <motion.p
                  layoutId={`description-${active.description}-${id}`}
                  className="text-neutral-500 dark:text-neutral-400 text-xs sm:text-sm mt-1"
                >
                  {active.description}
                </motion.p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <motion.a
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  href={active.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm rounded-full font-semibold bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white transition"
                >
                  {active.ctaText.toLowerCase().includes("github") && (
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                    </svg>
                  )}
                  <span>{active.ctaText}</span>
                </motion.a>

                <motion.button
                  key={`button-${active.title}-${id}`}
                  layout
                  type="button"
                  aria-label="Close modal"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{
                    opacity: 0,
                    transition: { duration: 0.05 },
                  }}
                  className="flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 text-neutral-800 border border-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:text-white dark:border-neutral-700 rounded-full h-9 w-9 transition"
                  onClick={() => setActive(null)}
                >
                  <CloseIcon />
                </motion.button>
              </div>
            </div>

            {/* Body: Picture on Left, Description & Tech Stack on Right */}
            <div className="flex-1 min-h-0 overflow-y-auto md:overflow-hidden grid grid-cols-1 md:grid-cols-12 gap-5 p-5 sm:p-7 overscroll-contain">
              {/* Left Column: Project Picture */}
              <motion.div
                layoutId={`image-${active.title}-${id}`}
                className="md:col-span-5 flex items-start"
              >
                {active.src ? (
                  <img
                    width={600}
                    height={380}
                    src={active.src}
                    alt={active.title}
                    className="w-full h-52 sm:h-64 md:h-auto md:max-h-[380px] rounded-xl sm:rounded-2xl object-cover object-center border border-neutral-200/80 dark:border-neutral-800 shadow-sm"
                  />
                ) : (
                  <div className="w-full h-52 sm:h-64 md:h-72 rounded-xl sm:rounded-2xl bg-gradient-to-br from-neutral-100 via-neutral-50 to-neutral-200/80 border border-neutral-200 dark:from-neutral-900 dark:via-neutral-800/90 dark:to-neutral-950 dark:border-neutral-800 flex flex-col items-center justify-center p-6 text-center select-none">
                    <div className="rounded-2xl bg-white/90 p-4 mb-3 border border-neutral-200/80 text-neutral-700 shadow-md dark:bg-neutral-800/90 dark:border-neutral-700/60 dark:text-neutral-300">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="32"
                        height="32"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" />
                        <path d="M9 4v16" />
                        <path d="M14 10l2 2l-2 2" />
                      </svg>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                      {active.title}
                    </span>
                    <span className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 max-w-sm line-clamp-2">
                      {active.description}
                    </span>
                  </div>
                )}
              </motion.div>

              {/* Right Column: Description / Highlights + Tech Stack */}
              <motion.div
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="md:col-span-7 md:max-h-[62vh] md:overflow-y-auto md:pr-2 text-neutral-700 dark:text-neutral-300 text-xs sm:text-sm flex flex-col items-start gap-4 [scrollbar-width:thin]"
              >
                {typeof active.content === "function"
                  ? active.content()
                  : active.content}
              </motion.div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );

  return (
    <>
      {mounted && typeof document !== "undefined" ? (
        createPortal(
          <>
            {modalBackdrop}
            {modalDialog}
          </>,
          document.body
        )
      ) : (
        <>
          {modalBackdrop}
          {modalDialog}
        </>
      )}
      <ul className="max-w-2xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 items-start gap-4">
        {cards.map((card) => (
          <motion.div
            layoutId={`card-${card.title}-${id}`}
            key={card.title}
            onClick={() => setActive(card)}
            className="p-3.5 sm:p-4 flex flex-col bg-neutral-50/80 border border-neutral-200/80 hover:border-neutral-300 hover:bg-white rounded-2xl cursor-pointer transition-all dark:bg-neutral-950/40 dark:border-neutral-800/80 dark:hover:border-neutral-700/80 dark:hover:bg-neutral-900/50"
          >
            <div className="flex gap-3.5 flex-col w-full">
              <motion.div layoutId={`image-${card.title}-${id}`}>
                {card.src ? (
                  <img
                    width={400}
                    height={250}
                    src={card.src}
                    alt={card.title}
                    className="h-48 sm:h-52 w-full rounded-xl object-cover object-center shadow-xs"
                  />
                ) : (
                  <div className="h-48 w-full rounded-xl bg-gradient-to-br from-neutral-100 via-neutral-50 to-neutral-200/70 border border-neutral-200/80 flex flex-col items-center justify-center p-5 text-center select-none shadow-inner dark:from-neutral-900 dark:via-neutral-850 dark:to-neutral-950 dark:border-neutral-800">
                    <div className="rounded-xl bg-white/90 p-3 mb-2.5 border border-neutral-200/80 text-neutral-600 shadow-xs dark:bg-neutral-800/80 dark:border-neutral-700/50 dark:text-neutral-400 dark:shadow-none">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" />
                        <path d="M9 4v16" />
                        <path d="M14 10l2 2l-2 2" />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base font-bold tracking-tight text-neutral-800 dark:text-neutral-200 line-clamp-1">
                      {card.title}
                    </span>
                    <span className="text-[11px] text-neutral-500 mt-1">
                      Click to expand
                    </span>
                  </div>
                )}
              </motion.div>
              <div className="flex justify-center items-start flex-col px-1">
                <motion.h3
                  layoutId={`title-${card.title}-${id}`}
                  className="font-semibold text-neutral-900 dark:text-neutral-100 text-left text-base"
                >
                  {card.title}
                </motion.h3>
                <motion.p
                  layoutId={`description-${card.description}-${id}`}
                  className="text-neutral-500 dark:text-neutral-400 text-left text-xs sm:text-sm line-clamp-2 mt-0.5"
                >
                  {card.description}
                </motion.p>
              </div>
            </div>
          </motion.div>
        ))}
      </ul>
    </>
  );
}

export { ExpandableCardDemo };

export const CloseIcon = () => {
  return (
    <motion.svg
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
        transition: {
          duration: 0.05,
        },
      }}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-neutral-800 dark:text-white"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M18 6l-12 12" />
      <path d="M6 6l12 12" />
    </motion.svg>
  );
};

export const cards: ExpandableCardItem[] = [
  {
    description: "Viral Video Hook Extraction & Distributed Rendering",
    title: "ClipForge AI",
    src: "/clipforge-poster.png",
    ctaText: "GitHub",
    ctaLink: "https://github.com/ashu75575/ai-video-generator-and-post-scheduler",
    content: () => (
      <p>
        ClipForge AI turns long videos into viral, captioned short clips and auto-publishes them across platforms.
      </p>
    ),
  },
  {
    description: "Spreadsheet to 2D/3D Data Visualizations & AI Insights",
    title: "Excel Analytics Platform",
    src: "/excel-analytics-poster.jpg",
    ctaText: "GitHub",
    ctaLink: "https://github.com/ashu75575/excel-analytic-platform",
    content: () => (
      <p>
        Turns complex, messy spreadsheets into interactive 2D/3D visualizations and conversational insights.
      </p>
    ),
  },
  {
    description: "Real-Time Legal Contract Risk Scanner & OCR Pipeline",
    title: "ClauseGuard",
    src: "/clauseguard-poster.jpg",
    ctaText: "GitHub",
    ctaLink: "https://github.com/ashu75575/ClauseGuard",
    content: () => (
      <p>
        Scans legal contracts in real-time to surface hidden risks, penalties, and unfavorable clauses.
      </p>
    ),
  },
];

const defaultCards = cards;
