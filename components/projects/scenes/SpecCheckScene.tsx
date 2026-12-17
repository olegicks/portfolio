import gsap from "gsap";
import type { SceneDef } from "./types";

// The agent's tool calls for one requirement, as they stream in
const LOG = [
  { tool: "search_datasheet", arg: '"VDDIO supply range"', out: "3 hits" },
  { tool: "get_page", arg: "14", out: "1.2k tokens" },
  { tool: "submit_finding", arg: "REQ-02, 3.0–3.6 V, p.14", out: "schema ok" },
];

type Status = "PASS" | "FAIL" | "UNCLEAR";

const REQS: { id: string; text: string; found: string; status: Status }[] = [
  { id: "REQ-01", text: "Temp −40 … +125 °C", found: "p.9", status: "PASS" },
  { id: "REQ-02", text: "VDDIO 3.0 … 3.6 V", found: "p.14", status: "PASS" },
  { id: "REQ-03", text: "CAN FD ≥ 4", found: "3, p.31", status: "FAIL" },
  { id: "REQ-04", text: "SRAM ≥ 512 KB", found: "varies", status: "UNCLEAR" },
  { id: "REQ-05", text: "AEC-Q100 Grade 1", found: "p.2", status: "PASS" },
];

const TONE: Record<Status, string> = {
  PASS: "text-ok bg-ok/12 ring-ok/40",
  FAIL: "text-alert bg-alert/12 ring-alert/40",
  UNCLEAR: "text-signal bg-signal/12 ring-signal/40",
};

function View() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-contour/15 px-5 py-3 text-xs text-muted">
        <span className="font-mono">SC-MCU-100.pdf</span>
        <span>LLM finds, Python decides</span>
      </div>

      {/* Agent timeline */}
      <div className="space-y-1 px-5 pt-3 font-mono text-[clamp(9.5px,2.4vw,12px)] lg:text-[clamp(10px,0.9vw,12px)]">
        {LOG.map((l) => (
          <p key={l.tool} className="sc-log flex items-baseline gap-2">
            <span className="text-contour/60">›</span>
            <span className="sc-type min-w-0 truncate text-paper/85">
              <span className="text-signal">{l.tool}</span>({l.arg})
            </span>
            <span className="sc-out ml-auto shrink-0 text-muted">{l.out}</span>
          </p>
        ))}
      </div>

      {/* The quote the finding cites, checked against its page */}
      <div className="sc-quote relative mx-5 mt-3 rounded-lg bg-night/60 px-4 py-3 ring-1 ring-contour/20">
        <div className="flex items-center justify-between text-[11px] text-muted">
          <span>page 14, electrical characteristics</span>
          <span className="sc-verified flex items-center gap-1 text-ok">
            <span aria-hidden="true">✓</span> quote verified
          </span>
        </div>
        <p className="mt-1.5 text-[13px] leading-snug text-paper/80">
          “I/O supply voltage{" "}
          <span className="relative">
            <span className="sc-mark absolute -inset-x-0.5 inset-y-0 rounded-sm bg-signal/25" />
            <span className="relative">VDDIO: 3.0 V to 3.6 V</span>
          </span>
          , all GPIO banks.”
        </p>
      </div>

      {/* Verdicts from the rule engine */}
      <ul className="flex max-h-60 min-h-0 flex-1 flex-col justify-evenly gap-1 px-5 py-3">
        {REQS.map((r) => (
          <li
            key={r.id}
            className="sc-req grid grid-cols-[3.6rem_1fr_auto_4.6rem] items-center gap-x-3 text-[13px]"
          >
            <span className="font-mono text-[11px] text-muted">{r.id}</span>
            <span className="truncate text-paper/85">{r.text}</span>
            <span className="font-mono text-[11px] text-muted">{r.found}</span>
            <span
              className={`sc-stamp justify-self-end rounded-full px-2 py-0.5 font-mono text-[10.5px] ring-1 ${TONE[r.status]}`}
            >
              {r.status}
            </span>
          </li>
        ))}
      </ul>

      <div className="sc-summary mt-auto flex flex-wrap gap-2 border-t border-contour/15 px-5 py-3 text-xs">
        <span className="rounded-full bg-ok/15 px-2.5 py-1 text-ok">
          3 pass
        </span>
        <span className="rounded-full bg-alert/15 px-2.5 py-1 text-alert">
          1 fail
        </span>
        <span className="rounded-full bg-signal/15 px-2.5 py-1 text-signal">
          1 for human review
        </span>
      </div>
    </div>
  );
}

function build(el: Element) {
  const q = gsap.utils.selector(el);
  const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

  // Each tool call types out, then its result comes back
  q(".sc-log").forEach((line, i) => {
    const type = line.querySelector(".sc-type");
    const out = line.querySelector(".sc-out");
    tl.from(line, { autoAlpha: 0, duration: 0.1 }, i === 0 ? 0 : ">")
      .fromTo(
        type,
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 0.55, ease: "steps(22)" },
        "<",
      )
      .from(out, { autoAlpha: 0, x: -6, duration: 0.25 }, ">0.05");
  });

  // The cited quote is matched against its page
  tl.from(q(".sc-quote"), { autoAlpha: 0, y: 10, duration: 0.4 }, "+=0.1")
    .from(
      q(".sc-mark"),
      {
        scaleX: 0,
        transformOrigin: "0% 50%",
        duration: 0.5,
        ease: "power3.inOut",
      },
      ">-0.05",
    )
    .from(
      q(".sc-verified"),
      { autoAlpha: 0, scale: 0.6, duration: 0.35, ease: "back.out(3)" },
      ">-0.1",
    );

  // The rule engine stamps a verdict on every requirement
  tl.from(
    q(".sc-req"),
    { autoAlpha: 0, y: 8, duration: 0.3, stagger: 0.07 },
    "+=0.1",
  )
    .from(
      q(".sc-stamp"),
      {
        autoAlpha: 0,
        scale: 1.8,
        duration: 0.35,
        stagger: 0.12,
        ease: "back.out(2.2)",
      },
      ">-0.1",
    )
    .from(q(".sc-summary > *"), {
      autoAlpha: 0,
      y: 8,
      duration: 0.3,
      stagger: 0.08,
    });

  return tl;
}

export const speccheckScene: SceneDef = { View, build };
