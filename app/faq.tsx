"use client";

import { useId, useState } from "react";

type FaqEntry = {
  id?: string;
  question: string;
  answer: string;
};

function FaqItem({ id, question, answer }: FaqEntry) {
  const [expanded, setExpanded] = useState(false);
  const answerId = useId();

  return (
    <div id={id} className="scroll-mt-28 rounded-2xl border border-ocean-line bg-white shadow-sm shadow-ocean-ink/5">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={answerId}
        onClick={() => setExpanded((current) => !current)}
        className="group flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean sm:px-5"
      >
        {question}
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0 text-ocean group-aria-expanded:rotate-180 motion-safe:transition-transform motion-safe:duration-250">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div
        id={answerId}
        inert={!expanded}
        className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-250 motion-safe:ease-in-out ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="px-4 pb-4 text-sm/relaxed whitespace-pre-line text-slate-700 sm:px-5 sm:text-base/relaxed">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function Faq({ id, heading, questions }: { id: string; heading: string; questions: FaqEntry[] }) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-28 bg-slate-50 px-5 py-12 text-ocean-ink sm:px-8 lg:py-18">
      <div className="mx-auto max-w-[1200px] lg:grid lg:grid-cols-[1fr_2fr] lg:gap-12">
        <h2 id={headingId} className="mb-6 text-3xl/tight font-bold sm:text-4xl/tight lg:mb-0">
          {heading}
        </h2>
        <div className="space-y-3">
          {questions.map((item) => (
            <FaqItem key={item.id ?? item.question} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
