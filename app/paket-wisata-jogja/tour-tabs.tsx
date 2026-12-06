"use client";

import { type KeyboardEvent, type ReactNode, useRef, useState } from "react";
import CustomTour from "./custom-tour";

const tabs = ["Family Tour", "Community Tour", "Custom Tour"];

export default function TourTabs({ children }: { children: ReactNode }) {
  const [selectedTab, setSelectedTab] = useState<number | null>(null);
  const activeTab = selectedTab ?? 0;
  const tabList = useRef<HTMLDivElement>(null);

  function selectTab(index: number) {
    if (index !== activeTab) setSelectedTab(index);
  }

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextTab: number;
    switch (event.key) {
      case "ArrowRight":
        nextTab = (index + 1) % tabs.length;
        break;
      case "ArrowLeft":
        nextTab = (index + tabs.length - 1) % tabs.length;
        break;
      case "Home":
        nextTab = 0;
        break;
      case "End":
        nextTab = tabs.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    selectTab(nextTab);
    tabList.current?.querySelectorAll("button")[nextTab]?.focus();
  }

  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-[1264px] px-5 pt-8 sm:px-8">
        <div
          ref={tabList}
          role="tablist"
          aria-label="Jenis paket wisata"
          className="relative isolate grid grid-cols-3 gap-(--tab-gap) rounded-2xl border border-ocean-line bg-white p-1 [--tab-gap:0.25rem] sm:max-w-xl sm:[--tab-gap:0.5rem]"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-1 -z-10">
            <div
              className="h-full w-[calc((100%-2*var(--tab-gap))/3)] rounded-xl bg-ocean motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out"
              style={{ transform: `translateX(calc(${activeTab} * (100% + var(--tab-gap))))` }}
            />
          </div>
          {tabs.map((tab, index) => (
            <button
              key={tab}
              id={`tour-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={activeTab === index}
              aria-controls={`tour-panel-${index}`}
              tabIndex={activeTab === index ? 0 : -1}
              onClick={() => selectTab(index)}
              onKeyDown={(event) => handleTabKey(event, index)}
              className="min-h-12 cursor-pointer rounded-xl px-1 py-2 text-xs font-semibold text-ocean-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean aria-selected:text-white aria-[selected=false]:hover:bg-ocean-line/50 motion-safe:transition-colors motion-safe:duration-200 sm:px-3 sm:text-sm"
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab}
          id={`tour-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`tour-tab-${index}`}
          tabIndex={0}
          hidden={activeTab !== index}
          className={selectedTab === index ? "motion-safe:animate-tour-panel" : undefined}
        >
          {index === 0 && children}
          {index === 1 && (
            <div className="mx-auto max-w-[1264px] px-5 py-10 sm:px-8">
              <h2 className="text-3xl/tight font-bold text-ocean-ink lg:text-4xl/tight">
                Paket Wisata Rombongan ke Jogja
              </h2>
              <p className="mt-3 max-w-2xl text-base/relaxed text-slate-700">
                Kami sedang menyiapkan paket wisata ke Jogja untuk study tour sekolah, liburan komunitas, dan perjalanan bersama rekan kantor.
              </p>
            </div>
          )}
          {index === 2 && <CustomTour active={activeTab === index} />}
        </div>
      ))}
    </div>
  );
}
