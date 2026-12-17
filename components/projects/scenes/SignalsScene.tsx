import gsap from "gsap";
import type { SceneDef } from "./types";

type Call = "Bullish" | "Bearish" | "Neutral";

// An example day: the model's calls, then how each one did 7 days later against SPY
const SIGNALS: {
  ticker: string;
  call: Call;
  score: number;
  conf: number;
  hit?: boolean;
}[] = [
  { ticker: "NVDA", call: "Bullish", score: 8, conf: 0.71, hit: true },
  { ticker: "ASML", call: "Bullish", score: 7, conf: 0.64, hit: false },
  { ticker: "SAP", call: "Neutral", score: 5, conf: 0.52 },
  { ticker: "TSLA", call: "Bearish", score: 3, conf: 0.61, hit: true },
  { ticker: "MSFT", call: "Bullish", score: 6, conf: 0.58, hit: true },
];

// Held-out window of the walk-forward evaluation: 7-day hit rate in excess of SPY
const TRACK = [
  { name: "Momentum rule", rate: 53.8, accent: false },
  { name: "Ensemble", rate: 53.8, accent: false },
  { name: "LLM, prompt v2", rate: 47.3, accent: true },
];
const LO = 40;
const HI = 60;
const pos = (v: number) => ((v - LO) / (HI - LO)) * 100;

const TONE: Record<Call, string> = {
  Bullish: "text-ok bg-ok/12 ring-ok/35",
  Bearish: "text-alert bg-alert/12 ring-alert/35",
  Neutral: "text-muted bg-paper/5 ring-contour/30",
};
const BAR: Record<Call, string> = {
  Bullish: "bg-ok",
  Bearish: "bg-alert",
  Neutral: "bg-contour/70",
};

function View() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-contour/15 px-5 py-3 text-xs text-muted">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-ok motion-safe:animate-pulse" />
          Daily run, 25 tickers
        </span>
        <span className="font-mono">
          cost <span className="sg-cost text-paper">$0.004</span>
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col px-5 py-3">
        <div className="grid grid-cols-[3.4rem_5.2rem_1fr_2.2rem_1.4rem] items-center gap-x-3 pb-2 text-[10px] uppercase tracking-[0.08em] text-muted/70">
          <span>Ticker</span>
          <span>Signal</span>
          <span>Score</span>
          <span className="text-right">Conf.</span>
          <span className="text-right">7d</span>
        </div>
        <ul className="flex max-h-72 flex-1 flex-col justify-evenly gap-1">
          {SIGNALS.map((s) => (
            <li
              key={s.ticker}
              className="sg-row grid grid-cols-[3.4rem_5.2rem_1fr_2.2rem_1.4rem] items-center gap-x-3 text-sm"
            >
              <span className="font-mono text-paper">{s.ticker}</span>
              <span
                className={`w-fit rounded-full px-2 py-0.5 text-[11px] ring-1 ${TONE[s.call]}`}
              >
                {s.call}
              </span>
              <span className="flex items-center gap-2">
                <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-paper/8">
                  <span
                    className={`sg-bar absolute inset-y-0 left-0 rounded-full ${BAR[s.call]}`}
                    style={{ width: `${s.score * 10}%` }}
                  />
                </span>
                <span className="sg-score w-4 text-right font-mono text-xs text-paper/80">
                  {s.score}
                </span>
              </span>
              <span className="text-right font-mono text-xs text-muted">
                {s.conf.toFixed(2)}
              </span>
              <span
                className={`sg-hit text-right font-mono text-xs ${
                  s.hit === undefined
                    ? "text-muted/60"
                    : s.hit
                      ? "text-ok"
                      : "text-alert"
                }`}
              >
                {s.hit === undefined ? "–" : s.hit ? "✓" : "✗"}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="sg-track border-t border-contour/15 px-5 py-4">
        <div className="flex items-baseline justify-between text-xs">
          <span className="text-muted">
            7-day hit rate vs SPY, held-out window
          </span>
          <span className="sg-verdict text-signal">honest result</span>
        </div>
        <div className="relative mt-3 space-y-2">
          {/* 50% is what a coin flip gets */}
          <span
            className="sg-chance absolute -bottom-1 -top-1 z-10 w-px origin-top bg-paper/50"
            style={{
              left: `calc(6.5rem + (100% - 6.5rem - 2.75rem) * ${pos(50) / 100})`,
            }}
          />
          {TRACK.map((t) => (
            <div
              key={t.name}
              className="grid grid-cols-[6.5rem_1fr_2.75rem] items-center text-xs"
            >
              <span className={t.accent ? "text-paper" : "text-muted"}>
                {t.name}
              </span>
              <span className="relative h-2 overflow-hidden rounded-full bg-paper/6">
                <span
                  className={`sg-rate absolute inset-y-0 left-0 rounded-full ${
                    t.accent ? "bg-signal" : "bg-contour/70"
                  }`}
                  style={{ width: `${pos(t.rate)}%` }}
                />
              </span>
              <span className="text-right font-mono text-paper/80">
                {t.rate.toFixed(1)}%
              </span>
            </div>
          ))}
        </div>
        <p className="sg-note mt-3 text-[11px] leading-snug text-muted">
          The LLM doesn&apos;t beat a free momentum rule yet, and the dashboard
          says so.
        </p>
      </div>
    </div>
  );
}

function build(el: Element) {
  const q = gsap.utils.selector(el);
  const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
  // The markup holds the final numbers (for no-JS and reduced motion); the scene counts up to them
  const cost = { v: 0 };
  const costEl = q(".sg-cost")[0];
  if (costEl) costEl.textContent = "$0.000";

  // The run starts: rows arrive as each ticker is scored
  tl.from(q(".sg-row"), {
    autoAlpha: 0,
    x: -12,
    duration: 0.45,
    stagger: 0.12,
  })
    .from(
      q(".sg-bar"),
      {
        scaleX: 0,
        transformOrigin: "0% 50%",
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
      },
      0.15,
    )
    .from(
      q(".sg-score"),
      {
        textContent: 0,
        snap: { textContent: 1 },
        duration: 0.6,
        stagger: 0.12,
      },
      0.15,
    )
    .fromTo(
      cost,
      { v: 0 },
      {
        v: 0.004,
        duration: 1,
        ease: "none",
        onUpdate: () => {
          if (costEl) costEl.textContent = `$${cost.v.toFixed(3)}`;
        },
      },
      0,
    );

  // A week later each call is checked against the market
  tl.from(
    q(".sg-hit"),
    {
      autoAlpha: 0,
      scale: 0.3,
      duration: 0.35,
      stagger: 0.08,
      ease: "back.out(3)",
    },
    "+=0.15",
  );

  // Then the track record: every strategy against the same baseline
  tl.from(q(".sg-track"), { autoAlpha: 0, y: 14, duration: 0.45 }, "+=0.1")
    .from(
      q(".sg-rate"),
      {
        scaleX: 0,
        transformOrigin: "0% 50%",
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.inOut",
      },
      "<0.15",
    )
    .from(q(".sg-chance"), { scaleY: 0, duration: 0.4 }, ">-0.2")
    .from(q(".sg-verdict, .sg-note"), { autoAlpha: 0, y: 6, duration: 0.4 });

  return tl;
}

export const signalsScene: SceneDef = { View, build };
