"use client";

import { useRef, type PointerEvent } from "react";
import { useReveal } from "@/components/motion/useReveal";
import { moreProjects } from "./data";

// A soft light follows the cursor across the card (CSS only, no re-render)
function spotlight(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function MoreProjects() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section
      id="more-work"
      ref={root}
      aria-labelledby="more-work-title"
      className="px-pad pt-[clamp(4rem,12vh,8rem)]"
    >
      <div className="mx-auto max-w-[1400px]">
        <h3 id="more-work-title" className="reveal-item text-sm text-signal">
          Also built
        </h3>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {moreProjects.map((p) => (
            <li key={p.slug} className="reveal-item">
              <article
                onPointerMove={spotlight}
                className="spotlight group relative flex h-full flex-col overflow-hidden rounded-2xl border border-contour/20 bg-panel/70 p-6 backdrop-blur-sm lite-solid transition-colors duration-500 hover:border-contour/45 md:p-8"
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="text-sm text-muted">{p.kind}</p>
                    <h4 className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight tracking-[-0.02em]">
                      {p.title}
                    </h4>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-display text-xl font-semibold text-signal">
                      {p.fact.value}
                    </p>
                    <p className="text-xs text-muted">{p.fact.label}</p>
                  </div>
                </div>
                <p className="mt-4 max-w-[52ch] leading-relaxed text-paper/75">
                  {p.summary}
                </p>
                <ul
                  className="mt-5 flex flex-wrap gap-1.5"
                  aria-label="Technologies"
                >
                  {p.stack.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-contour/20 px-2.5 py-0.5 text-xs text-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex gap-6 pt-6 text-sm">
                  <a
                    className="link-underline"
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live demo
                    <span className="sr-only"> of {p.title}</span>
                  </a>
                  <a
                    className="link-underline text-muted hover:text-paper"
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Source
                    <span className="sr-only"> of {p.title}</span>
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
