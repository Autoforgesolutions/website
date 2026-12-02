"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ENGINES } from "@/components/EnginesOverviewSection";

const DAY_EVENTS = [
  [
    0.2,
    "ForgeChat",
    9,
    "A shopper asks about a used RAV4 on the website at 12:14 am. Answered in 9 seconds, test drive booked for 5:30 pm.",
  ],
  [
    1.5,
    "ForgeLead",
    14,
    "Fourteen overnight leads scored. Three flagged hot and queued for first call at 8:15.",
  ],
  [
    2,
    "ForgeBooks",
    41,
    "Bank feeds reconciled and 41 deals posted to the ledger. Two variances flagged for review.",
  ],
  [
    5.5,
    "ForgeStock",
    23,
    "Overnight market scan reprices 23 used units against live local comps. Six held for manager approval.",
  ],
  [
    6.75,
    "ForgeService",
    11,
    "Tomorrow’s service lane balanced to match tech skills. Parts pre-staged for 11 repair orders.",
  ],
  [
    7.5,
    "ForgeStock",
    9,
    "Auction run list built: nine units under their maximum bid, ranked by expected gross and local demand.",
  ],
  [
    8,
    "ForgeIQ",
    5,
    "Morning briefing sent to the GM: month pace, five actions, three risks.",
  ],
  [
    8.67,
    "ForgeVoice",
    31,
    "Thirty-one inbound calls answered in the opening rush. Twelve service and six sales appointments booked.",
  ],
  [
    9.5,
    "ForgeReach",
    1,
    "Social post for today’s deliveries drafted from delivery photos and waiting for approval.",
  ],
  [
    10.25,
    "ForgeService",
    47,
    "Predictive model flags 47 customer vehicles likely due for brake service within 30 days. Outreach started.",
  ],
  [
    11,
    "ForgeFinance",
    5,
    "One credit application sent to five lenders. Two approvals back in four minutes with the best structure ranked.",
  ],
  [
    12.5,
    "ForgeStock",
    12,
    "Eight high-interest units staged to the front row. Four aged units queued for wholesale.",
  ],
  [
    13.33,
    "ForgeGuard",
    3,
    "Deal jacket audit finds three missing documents on yesterday’s deals. Tasks created for the right people.",
  ],
  [
    14.17,
    "ForgeDesk",
    1,
    "Three o’clock appointment prepared: vehicle pulled, trade pre-appraised, payment options ready.",
  ],
  [
    15.5,
    "ForgeFinance",
    22,
    "Loan portfolio: 22 payment reminders sent and four promise-to-pay dates logged.",
  ],
  [
    16.75,
    "ForgeReach",
    1,
    "Ad budget shifted from display to search after the cost-per-sale gap widened.",
  ],
  [
    18,
    "ForgeBooks",
    14,
    "Commission statements calculated for 14 reps. Two chargebacks applied.",
  ],
  [
    19.75,
    "ForgeVoice",
    5,
    "After hours: missed-call text-back recovers five callers and books two appointments.",
  ],
  [
    21,
    "ForgeIQ",
    1,
    "Tomorrow’s forecast ready: nine sales appointments, 61 service orders, three deliveries.",
  ],
  [
    23.5,
    "ForgeLead",
    1,
    "Web leads keep arriving. Each is answered in under a minute while the store is closed.",
  ],
];

function formatClock(hour) {
  const wholeHours = Math.floor(hour);
  const minutes = Math.floor((hour - wholeHours) * 60);
  const period = wholeHours >= 12 ? "PM" : "AM";
  return `${wholeHours % 12 || 12}:${String(minutes).padStart(2, "0")} ${period}`;
}

export function DayWithStore() {
  const [hour, setHour] = useState(11);
  const [playing, setPlaying] = useState(false);
  const events = DAY_EVENTS.filter(([time]) => time <= hour);
  const taskCount = events.reduce((total, [, , count]) => total + count, 0);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setTimeout(() => {
      if (hour >= 23.9) {
        setHour(24);
        setPlaying(false);
      } else {
        setHour(Math.min(24, hour + 0.1));
      }
    }, 70);
    return () => window.clearTimeout(timer);
  }, [hour, playing]);

  const handlePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (hour >= 23.9) setHour(0);
    setPlaying(true);
  };

  return (
    <section
      id="day"
      className="bg-[#f7f7f8] px-6 py-24 text-[#111113] md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading
          eyebrow="A day with Auto Forge"
          title="What happens while you run the store."
          description="Drag the clock, or press play. This is an illustrative day at a mid-size dealership. It shows the kind of work each engine takes off your team. It is not a record from a real store."
          light
        />
        <div className="grid gap-6 rounded-2xl border border-black/10 bg-white p-5 shadow-[0_16px_50px_rgba(17,17,19,0.05)] md:grid-cols-[minmax(260px,0.75fr)_1.25fr] md:p-8">
          <div className="flex flex-col">
            <p
              aria-live="polite"
              className="font-bebas text-5xl text-[#111113] md:text-6xl"
            >
              {formatClock(hour)}
            </p>
            <p className="mt-2 font-grotesk text-xs text-[#71717a]">
              <strong className="mr-2 text-[#B4101D]">{taskCount}</strong>
              tasks handled so far, in this example
            </p>
            <input
              type="range"
              min="0"
              max="24"
              step="0.05"
              value={hour}
              onChange={(event) => {
                setPlaying(false);
                setHour(Number(event.target.value));
              }}
              aria-label="Time of day"
              className="mt-8 w-full accent-[#B4101D]"
            />
            <div className="mt-2 flex justify-between font-grotesk text-[9px] uppercase tracking-wider text-[#71717a]">
              <span>12 am</span>
              <span>6 am</span>
              <span>12 pm</span>
              <span>6 pm</span>
              <span>12 am</span>
            </div>
            <button
              type="button"
              onClick={handlePlay}
              aria-pressed={playing}
              className="mt-6 w-fit rounded border border-black/15 px-4 py-2.5 font-grotesk text-xs text-[#3f3f46] transition hover:border-[#B4101D] hover:text-[#111113]"
            >
              {playing ? "Pause" : "Play the day"}
            </button>
          </div>
          <ol
            aria-live="polite"
            className="forge-inner-scroll max-h-[440px] divide-y divide-black/[0.08] overflow-y-auto pr-6"
          >
            {events.length ? (
              events
                .slice(-7)
                .reverse()
                .map(([time, engine, , description]) => (
                  <li
                    key={`${time}-${engine}`}
                    className="grid min-w-0 sm:grid-cols-[68px_112px_minmax(0,1fr)] gap-3 py-4 first:pt-1"
                  >
                    <time className="font-grotesk text-[10px] text-[#71717a]">
                      {formatClock(time)}
                    </time>
                    <strong className="font-grotesk text-[10px] text-[#B4101D]">
                      {engine}
                    </strong>
                    <span className="min-w-0 break-words font-grotesk text-xs leading-5 text-[#3f3f46]">
                      {description}
                    </span>
                  </li>
                ))
            ) : (
              <li className="py-6 font-grotesk text-xs text-[#71717a]">
                The store is quiet. Slide forward to see what Auto Forge handles
                through the day.
              </li>
            )}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function CapabilitiesIndex() {
  const [query, setQuery] = useState("");
  const [selectedEngine, setSelectedEngine] = useState("all");
  const capabilities = useMemo(
    () =>
      ENGINES.flatMap((engine) =>
        engine.features.map((feature) => ({ engine, feature })),
      ),
    [],
  );
  const filtered = capabilities.filter(({ engine, feature }) => {
    const matchesEngine =
      selectedEngine === "all" || engine.name === selectedEngine;
    const normalizedQuery = query.trim().toLowerCase();
    return (
      matchesEngine &&
      (!normalizedQuery ||
        `${feature} ${engine.name} ${engine.role}`
          .toLowerCase()
          .includes(normalizedQuery))
    );
  });

  return (
    <section
      id="index"
      className="bg-[#050507] px-6 py-24 text-white md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading
          eyebrow="Everything a dealership runs on"
          title="If it keeps the doors open, it is on this list."
          description={
            'Search the full capability list, or filter it by engine. Try "lender", "recall", "photos" or "payroll".'
          }
        />
        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="sr-only" htmlFor="capability-search">
              Search capabilities
            </label>
            <input
              id="capability-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search capabilities"
              autoComplete="off"
              className="min-w-[220px] flex-1 rounded border border-white/15 bg-black/30 px-4 py-3 font-grotesk text-sm text-white outline-none placeholder:text-white/35 focus:border-[#B4101D]"
            />
            <span
              aria-live="polite"
              className="font-grotesk text-[10px] text-white/40"
            >
              {filtered.length} of {capabilities.length} capabilities
            </span>
          </div>
          <div
            role="group"
            aria-label="Filter by engine"
            className="my-4 flex gap-2 overflow-x-auto pb-2"
          >
            {["all", ...ENGINES.map((engine) => engine.name)].map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={selectedEngine === name}
                onClick={() => setSelectedEngine(name)}
                className={`shrink-0 rounded-full border px-3 py-2 font-grotesk text-[10px] transition ${
                  selectedEngine === name
                    ? "border-[#B4101D]/70 bg-[#B4101D]/15 text-white"
                    : "border-white/10 text-white/50 hover:text-white"
                }`}
              >
                {name === "all" ? "All engines" : name}
              </button>
            ))}
          </div>
          <ul className="forge-inner-scroll max-h-[480px] divide-y divide-white/[0.07] overflow-y-auto pr-6">
            {filtered.length ? (
              filtered.map(({ engine, feature }) => (
                <li
                  key={`${engine.name}-${feature}`}
                  className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                >
                  <span className="font-grotesk text-xs leading-5 text-white/70">
                    {feature}
                  </span>
                  <em className="shrink-0 not-italic font-grotesk text-[10px] text-[#d3545d]">
                    {engine.name}
                  </em>
                </li>
              ))
            ) : (
              <li className="py-8 text-center font-grotesk text-xs text-white/45">
                Nothing matches. Try a word like lender, recall, photos or
                payroll.
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}

const ROI_INPUTS = [
  {
    id: "units",
    label: "Vehicles sold per month",
    min: 20,
    max: 1000,
    step: 10,
    value: 120,
    format: (value) => value.toLocaleString(),
  },
  {
    id: "leads",
    label: "Internet leads per month",
    min: 100,
    max: 4000,
    step: 50,
    value: 900,
    format: (value) => value.toLocaleString(),
  },
  {
    id: "late",
    label: "Leads answered late or never",
    min: 5,
    max: 70,
    step: 1,
    value: 25,
    format: (value) => `${value}%`,
  },
  {
    id: "gross",
    label: "Average gross per vehicle",
    min: 1000,
    max: 6000,
    step: 100,
    value: 3100,
    format: (value) => formatMoney(value),
  },
  {
    id: "cost",
    label: "Average used vehicle cost",
    min: 8000,
    max: 45000,
    step: 500,
    value: 21000,
    format: (value) => formatMoney(value),
  },
  {
    id: "days",
    label: "Average days in stock",
    min: 20,
    max: 120,
    step: 1,
    value: 55,
    format: (value) => `${value} days`,
  },
  {
    id: "ros",
    label: "Repair orders per month",
    min: 100,
    max: 4000,
    step: 50,
    value: 900,
    format: (value) => value.toLocaleString(),
  },
  {
    id: "roval",
    label: "Average repair order value",
    min: 150,
    max: 700,
    step: 10,
    value: 310,
    format: (value) => formatMoney(value),
  },
  {
    id: "rec",
    label: "Late leads Auto Forge answers fast",
    min: 30,
    max: 100,
    step: 5,
    value: 80,
    format: (value) => `${value}%`,
    assumption: true,
  },
  {
    id: "gap",
    label: "Close-rate gain on those leads (points)",
    min: 2,
    max: 12,
    step: 1,
    value: 6,
    format: (value) => `${value} pts`,
    assumption: true,
  },
  {
    id: "dcut",
    label: "Days-in-stock reduction",
    min: 5,
    max: 30,
    step: 1,
    value: 12,
    format: (value) => `${value}%`,
    assumption: true,
  },
  {
    id: "svc",
    label: "Extra repair orders from prediction",
    min: 1,
    max: 10,
    step: 1,
    value: 3,
    format: (value) => `${value}%`,
    assumption: true,
  },
  {
    id: "dec",
    label: "Declined work recovered",
    min: 1,
    max: 10,
    step: 1,
    value: 4,
    format: (value) => `${value}%`,
    assumption: true,
  },
  {
    id: "fni",
    label: "F&I lift per vehicle",
    min: 50,
    max: 400,
    step: 10,
    value: 150,
    format: (value) => formatMoney(value),
    assumption: true,
  },
];

function formatMoney(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatCompactMoney(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(value);
}

export function ROIEstimator() {
  const [values, setValues] = useState(() =>
    Object.fromEntries(ROI_INPUTS.map((input) => [input.id, input.value])),
  );
  const updateValue = (id, value) =>
    setValues((current) => ({ ...current, [id]: Number(value) }));
  const estimates = [
    {
      name: "Faster lead response",
      engines: "ForgeVoice, ForgeChat, ForgeLead",
      amount:
        values.leads *
        (values.late / 100) *
        (values.rec / 100) *
        (values.gap / 100) *
        values.gross *
        12,
    },
    {
      name: "Less inventory carry cost",
      engines: "ForgeStock",
      amount:
        (values.units *
          12 *
          values.cost *
          0.0775 *
          (values.days * (values.dcut / 100))) /
        365,
    },
    {
      name: "Service demand predicted",
      engines: "ForgeService",
      amount: values.ros * 12 * (values.svc / 100) * values.roval,
    },
    {
      name: "Declined work recovered",
      engines: "ForgeService",
      amount: values.ros * 12 * values.roval * (values.dec / 100),
    },
    {
      name: "F&I menu lift",
      engines: "ForgeFinance",
      amount: values.units * 12 * values.fni,
    },
  ];
  const total = estimates.reduce((sum, item) => sum + item.amount, 0);
  const maximum = Math.max(...estimates.map((item) => item.amount), 1);

  return (
    <section
      id="roi"
      className="bg-[#080809] px-6 py-24 text-white md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading
          eyebrow="What it could be worth"
          title="Put your own numbers in."
          description="This is a planning model, not a promise. Set the first group to match your store. The second group holds our assumptions, and you can change every one."
        />
        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 md:p-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {[
              ["Your store", ROI_INPUTS.filter((input) => !input.assumption)],
              ["Assumptions", ROI_INPUTS.filter((input) => input.assumption)],
            ].map(([groupName, inputs]) => (
              <div key={groupName}>
                <h3 className="mb-5 font-bebas text-2xl tracking-wide">
                  {groupName}
                </h3>
                <div className="grid gap-5">
                  {inputs.map((input) => (
                    <label key={input.id} className="block">
                      <span className="mb-2 flex items-center justify-between gap-4 font-grotesk text-xs text-white/65">
                        {input.label}
                        <output className="shrink-0 text-[#e35d66]">
                          {input.format(values[input.id])}
                        </output>
                      </span>
                      <input
                        type="range"
                        min={input.min}
                        max={input.max}
                        step={input.step}
                        value={values[input.id]}
                        onChange={(event) =>
                          updateValue(input.id, event.target.value)
                        }
                        className="w-full accent-[#B4101D]"
                      />
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-xl border border-white/10 bg-black/25 p-5 md:p-7">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-5">
              <span className="font-grotesk text-xs text-white/55">
                Estimated added gross and savings per year
              </span>
              <strong
                aria-live="polite"
                className="font-bebas text-4xl text-white md:text-5xl"
              >
                {formatMoney(total)}
              </strong>
            </div>
            <ul className="mt-5 grid gap-5">
              {estimates.map((estimate) => (
                <li
                  key={estimate.name}
                  className="grid gap-2 sm:grid-cols-[minmax(140px,0.8fr)_2fr_auto] sm:items-center"
                >
                  <span className="font-grotesk text-xs text-white/70">
                    {estimate.name}
                    <em className="mt-1 block not-italic text-[9px] text-white/35">
                      {estimate.engines}
                    </em>
                  </span>
                  <span className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
                    <i
                      className="block h-full rounded-full bg-[#B4101D] transition-[width] duration-300"
                      style={{ width: `${(estimate.amount / maximum) * 100}%` }}
                    />
                  </span>
                  <strong className="text-right font-grotesk text-xs text-white/80">
                    {formatCompactMoney(estimate.amount)}
                  </strong>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-5 font-grotesk text-[10px] leading-5 text-white/40">
            Each line multiplies your inputs by the assumptions beside them.
            Inventory savings use a 7.75% floorplan rate. Results depend on your
            store, your market and how much you turn on. This is an estimate for
            planning, not a guarantee.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ThreeMovesSection() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 70%", "end 70%"],
  });
  const timelineProgress = useTransform(
    scrollYProgress,
    [0, 0.9],
    ["0%", "100%"],
  );
  const steps = [
    {
      title: "Connect",
      description:
        "Link your DMS, CRM, website, phone system, inventory feeds and lender portals. We confirm each connection for your systems during onboarding, read your existing data first, and write back only where you allow it.",
      icon: "01",
    },
    {
      title: "Set the rules",
      description:
        "Your approval ladder, price floors, calling hours, lender priorities and voice become the limits every engine works inside. Each starts in suggest-only mode, so your team sees the work before it runs.",
      icon: "02",
    },
    {
      title: "Turn up the autopilot",
      description:
        "Engines go live one at a time. As trust builds, you raise each one from suggesting to asking first to acting inside its limits. ForgeIQ shows what changed, by source, rep and day.",
      icon: "03",
    },
  ];

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#050507] px-6 py-20 text-white md:px-12 md:py-24"
    >
      <ProcessNetworkBackground reduceMotion={reduceMotion} />
      <div className="relative mx-auto max-w-[1240px]">
        <div className="max-w-[680px]">
          <p className="mb-4 font-grotesk text-[10px] uppercase tracking-[0.28em] text-[#d3545d]">
            How it goes live
          </p>
          <h2 className="max-w-[650px] font-bebas text-[clamp(2.6rem,6vw,4.2rem)] leading-[0.98] tracking-[0.02em] text-white">
            Three moves from signed to running.
          </h2>
          <p className="mt-5 max-w-[670px] font-grotesk text-sm leading-6 text-white/55 md:text-base md:leading-7">
            Your team keeps the tools it knows. Auto Forge works underneath and
            does the work nobody has time for.
          </p>
        </div>

        <div className="relative mt-10 md:mt-12">
          <div
            aria-hidden="true"
            className="absolute bottom-12 left-[21px] top-12 w-px bg-white/10 md:bottom-14 md:left-[23px]"
          >
            <motion.div
              className="w-full origin-top bg-gradient-to-b from-[#ff6b1a] via-[#d3545d] to-[#ff6b1a]"
              style={{ height: reduceMotion ? "100%" : timelineProgress }}
            />
          </div>
          <div className="grid gap-7 md:gap-9">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.55,
                  delay: reduceMotion ? 0 : index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative grid min-h-[142px] grid-cols-[44px_minmax(0,1fr)] items-center gap-x-5 gap-y-4 md:min-h-[156px] md:grid-cols-[48px_minmax(0,1fr)_182px] md:gap-x-8"
              >
                <motion.span
                  initial={reduceMotion ? false : { scale: 0.7 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                    delay: reduceMotion ? 0 : index * 0.12 + 0.12,
                    type: "spring",
                    stiffness: 220,
                    damping: 18,
                  }}
                  className="relative z-[1] grid h-11 w-11 place-items-center rounded-full border border-[#ff6b1a] bg-[#08090b] font-grotesk text-base font-semibold text-[#ff6b1a] shadow-[0_0_22px_rgba(255,107,26,0.18)] md:h-12 md:w-12"
                >
                  {index + 1}
                </motion.span>
                <div className="min-w-0 py-4">
                  <h3 className="font-grotesk text-xl font-semibold tracking-tight text-white md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[620px] font-grotesk text-xs leading-5 text-white/55 md:text-[13px] md:leading-[1.65]">
                    {step.description}
                  </p>
                </div>
                <div className="col-start-2 h-[126px] w-full max-w-[220px] overflow-hidden border border-white/[0.09] bg-white/[0.018] md:col-start-auto md:h-[126px] md:w-[182px]">
                  <ProcessStepIllustration
                    index={index}
                    reduceMotion={reduceMotion}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessStepIllustration({ index, reduceMotion }) {
  const transition = (delay = 0) => ({
    duration: reduceMotion ? 0 : 0.65,
    delay: reduceMotion ? 0 : delay,
    repeat: reduceMotion ? 0 : Infinity,
    repeatType: "reverse",
    ease: "easeInOut",
  });

  if (index === 0) {
    return (
      <svg viewBox="0 0 182 126" className="h-full w-full" aria-hidden="true">
        {[20, 52, 84].map((y, item) => (
          <motion.rect
            key={y}
            x="16"
            y={y}
            width="30"
            height="19"
            fill="#0b0d10"
            stroke="#9299a4"
            strokeWidth="1.2"
            initial={reduceMotion ? false : { opacity: 0.45 }}
            animate={{ opacity: 1 }}
            transition={transition(item * 0.12)}
          />
        ))}
        {[30, 62, 94].map((y, item) => (
          <motion.path
            key={y}
            d={`M46 ${y} C68 ${y}, 74 63, 107 63`}
            fill="none"
            stroke="#ff6b1a"
            strokeWidth="1.2"
            strokeDasharray="3 5"
            initial={reduceMotion ? false : { pathLength: 0, opacity: 0.2 }}
            animate={{ pathLength: 1, opacity: 0.9 }}
            transition={transition(item * 0.15)}
          />
        ))}
        <motion.circle
          cx="128"
          cy="63"
          r="21"
          fill="rgba(255,107,26,0.06)"
          stroke="#ff6b1a"
          strokeWidth="1.4"
          initial={reduceMotion ? false : { scale: 0.88 }}
          animate={{ scale: 1 }}
          transition={transition(0.35)}
        />
        <motion.path
          d="m128 51 3.2 8.8 8.8 3.2-8.8 3.2-3.2 8.8-3.2-8.8-8.8-3.2 8.8-3.2z"
          fill="#ff6b1a"
          initial={reduceMotion ? false : { rotate: -18 }}
          animate={{ rotate: 18 }}
          transition={{ ...transition(0.2), duration: reduceMotion ? 0 : 1.4 }}
          style={{ transformOrigin: "128px 63px" }}
        />
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg viewBox="0 0 182 126" className="h-full w-full" aria-hidden="true">
        {[
          { points: "91,17 125,36 125,75 91,94 57,75 57,36" },
          { points: "91,32 111,43 111,67 91,78 71,67 71,43" },
        ].map(({ points }, item) => (
          <motion.polygon
            key={points}
            points={points}
            fill="none"
            stroke="#ff6b1a"
            strokeWidth="1.6"
            initial={reduceMotion ? false : { opacity: 0.35, scale: 0.94 }}
            animate={{ opacity: 0.95, scale: 1 }}
            transition={transition(item * 0.15)}
            style={{ transformOrigin: "91px 56px" }}
          />
        ))}
        <motion.path
          d="m91 47 3.2 7 7 2.5-7 2.5-3.2 7-2.5-7-7-2.5 7-2.5z"
          fill="#ff6b1a"
          initial={reduceMotion ? false : { scale: 0.75 }}
          animate={{ scale: 1.15 }}
          transition={{ ...transition(0.25), duration: reduceMotion ? 0 : 0.9 }}
          style={{ transformOrigin: "91px 56px" }}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 182 126" className="h-full w-full" aria-hidden="true">
      <path d="M22 100.5h138" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
      {[28, 56, 84, 112, 140].map((x, item) => (
        <motion.rect
          key={x}
          x={x}
          y={100 - (item + 2) * 11}
          width="18"
          height={(item + 2) * 11}
          rx="1.5"
          fill="#ff6b1a"
          initial={reduceMotion ? false : { scaleY: 0 }}
          animate={{ scaleY: [0.78, 1] }}
          transition={{
            ...transition(item * 0.09),
            duration: reduceMotion ? 0 : 0.7,
          }}
          style={{ transformOrigin: `${x + 9}px 100px` }}
        />
      ))}
    </svg>
  );
}

function ProcessNetworkBackground({ reduceMotion }) {
  const points = [
    [6, 28],
    [18, 19],
    [31, 33],
    [42, 13],
    [54, 25],
    [70, 18],
    [82, 34],
    [94, 21],
    [11, 61],
    [24, 53],
    [37, 70],
    [49, 56],
    [63, 75],
    [76, 57],
    [90, 69],
    [7, 88],
    [22, 78],
    [35, 92],
    [57, 86],
    [72, 96],
    [86, 84],
    [97, 91],
  ];
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-45"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_36%,rgba(180,16,29,0.08),transparent_42%),radial-gradient(ellipse_at_80%_70%,rgba(255,107,26,0.035),transparent_38%)]" />
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        {points.slice(0, -1).map(([x, y], index) => {
          const [nextX, nextY] = points[index + 1];
          if (index % 2 !== 0) return null;
          return (
            <motion.line
              key={`line-${index}`}
              x1={x}
              y1={y}
              x2={nextX}
              y2={nextY}
              stroke="rgba(115,135,160,0.18)"
              strokeWidth="0.12"
              initial={reduceMotion ? false : { opacity: 0.15 }}
              animate={{ opacity: [0.12, 0.48, 0.12] }}
              transition={{
                duration: reduceMotion ? 0 : 4 + (index % 4),
                delay: index * 0.12,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          );
        })}
        {points.map(([cx, cy], index) => (
          <motion.circle
            key={`point-${index}`}
            cx={cx}
            cy={cy}
            r={index % 4 === 0 ? 0.22 : 0.13}
            fill={index % 4 === 0 ? "#ff6b1a" : "#7f8da0"}
            initial={reduceMotion ? false : { opacity: 0.25 }}
            animate={{ opacity: [0.12, 0.7, 0.12] }}
            transition={{
              duration: reduceMotion ? 0 : 3 + (index % 5),
              delay: index * 0.1,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>
    </div>
  );
}

const CONNECTORS = [
  "DMS",
  "CRM",
  "Phone system",
  "Website and VDPs",
  "Inventory feeds",
  "Lender portals",
  "Auction platforms",
  "OEM programs",
  "Accounting",
  "Payroll",
  "Telematics",
  "E-signature",
];

export function SystemStrip() {
  return (
    <div
      aria-label="Systems Auto Forge connects to"
      className="overflow-hidden border-y border-white/[0.08] bg-[#080809] py-5"
    >
      <div className="flex w-max animate-[marquee_35s_linear_infinite] gap-10 [animation-direction:reverse] hover:[animation-play-state:paused]">
        {[0, 1, 2, 3].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy > 0}
            className="flex items-center gap-10"
          >
            {CONNECTORS.map((connector) => (
              <span
                key={`${copy}-${connector}`}
                className="whitespace-nowrap font-grotesk text-[10px] uppercase tracking-[0.2em] text-white/40"
              >
                <i className="mr-3 inline-block h-1.5 w-1.5 rounded-full bg-[#B4101D]" />
                {connector}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function TrustSection() {
  const cards = [
    [
      "Four autonomy levels",
      "Off, suggest, ask first, or act within limits.",
      "Set the level for each engine separately. Turn the whole system down with one switch.",
    ],
    [
      "Your limits",
      "Price floors, spend caps and calling hours.",
      "Anything outside a limit goes to the right person, with a summary of what the customer wants.",
    ],
    [
      "Every action logged",
      "See what it did, and why.",
      "Each AI action records its reason and what it touched, and can be reversed where the action allows it.",
    ],
    [
      "Built around dealer rules",
      "Consent, disclosure and credit checks.",
      "Calls and texts follow consent and calling-hour rules, the AI says it is an AI, and credit and identity steps run on every deal. We design for these requirements and help you document them.",
    ],
  ];
  return (
    <section
      id="trust"
      className="bg-[#f7f7f8] px-6 py-24 text-[#111113] md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading
          eyebrow="You stay in control"
          title="Powerful, and on a leash you hold."
          description="A dealership handles credit, identity and money all day. The AI works only inside limits you set, and a person can take over at any moment."
          light
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {cards.map(([label, title, description]) => (
            <article
              key={label}
              className="rounded-xl border border-black/10 bg-white p-6 shadow-[0_12px_35px_rgba(17,17,19,0.04)] transition-colors hover:border-[#B4101D]/35"
            >
              <span className="font-grotesk text-[9px] uppercase tracking-[0.2em] text-[#B4101D]">
                {label}
              </span>
              <h3 className="mt-3 font-bebas text-2xl tracking-wide">
                {title}
              </h3>
              <p className="mt-2 font-grotesk text-xs leading-5 text-[#62626b]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const DEALER_TYPES = [
  "Franchise new",
  "Independent used",
  "Buy here pay here",
  "Dealer group",
  "EV or specialty",
];

const DEMO_FOCUS = [
  "Leads, calls and chat",
  "Inventory and pricing",
  "Service lane",
  "F&I, lenders and loans",
  "Marketing and SEO",
  "Accounting and back office",
  "The whole store",
];

export function DemoRequestSection() {
  const [values, setValues] = useState({
    name: "",
    dealership: "",
    email: "",
    type: DEALER_TYPES[0],
    focus: DEMO_FOCUS[0],
  });
  const [error, setError] = useState("");
  const [request, setRequest] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  const updateValue = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const prepareRequest = (event) => {
    event.preventDefault();
    if (
      !values.name.trim() ||
      !values.dealership.trim() ||
      !/^\S+@\S+\.\S+$/.test(values.email.trim())
    ) {
      setError("Enter your name, dealership or group, and a valid work email.");
      setRequest("");
      return;
    }

    setError("");
    setCopyStatus("");
    setRequest(
      [
        "Auto Forge demo request",
        `Name: ${values.name.trim()}`,
        `Dealership or group: ${values.dealership.trim()}`,
        `Work email: ${values.email.trim()}`,
        `Type of dealer: ${values.type}`,
        `First area of focus: ${values.focus}`,
      ].join("\n"),
    );
  };

  const copyRequest = async () => {
    try {
      await navigator.clipboard.writeText(request);
      setCopyStatus(
        "Copied. Paste your request into an email to chance@autoforgesolutions.com.",
      );
    } catch {
      setCopyStatus(
        "Clipboard access is unavailable. Select and copy the request above, then email chance@autoforgesolutions.com.",
      );
    }
  };

  return (
    <section
      id="lead-request"
      className="bg-[#050507] px-6 py-24 text-white md:px-12 md:py-32"
    >
      <div className="mx-auto grid max-w-[1240px] gap-10 rounded-2xl border border-white/10 bg-white/[0.025] p-6 md:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="mb-4 font-grotesk text-[10px] uppercase tracking-[0.28em] text-[#c33a44]">
            Get started
          </p>
          <h2 className="font-bebas text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.98]">
            Ready to <span className="text-[#d3545d]">forge</span> a better
            dealership?
          </h2>
          <p className="mt-5 font-grotesk text-sm leading-6 text-white/55">
            Tell us about your store. We will show you the engines that fit it
            first and what each would change for you.
          </p>
          <p className="mt-8 font-grotesk text-xs text-white/45">
            Email{" "}
            <a
              className="text-white/75 underline decoration-white/20 underline-offset-4"
              href="mailto:chance@autoforgesolutions.com"
            >
              chance@autoforgesolutions.com
            </a>
          </p>
        </div>

        <form onSubmit={prepareRequest} noValidate className="grid gap-4">
          <label className="grid gap-2 font-grotesk text-xs text-white/65">
            Your name
            <input
              name="name"
              autoComplete="name"
              value={values.name}
              onChange={updateValue}
              className="rounded border border-white/15 bg-black/25 px-3 py-3 text-white outline-none focus:border-[#B4101D]"
            />
          </label>
          <label className="grid gap-2 font-grotesk text-xs text-white/65">
            Dealership or group
            <input
              name="dealership"
              autoComplete="organization"
              value={values.dealership}
              onChange={updateValue}
              className="rounded border border-white/15 bg-black/25 px-3 py-3 text-white outline-none focus:border-[#B4101D]"
            />
          </label>
          <label className="grid gap-2 font-grotesk text-xs text-white/65">
            Work email
            <input
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={updateValue}
              className="rounded border border-white/15 bg-black/25 px-3 py-3 text-white outline-none focus:border-[#B4101D]"
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 font-grotesk text-xs text-white/65">
              Type of dealer
              <select
                name="type"
                value={values.type}
                onChange={updateValue}
                className="rounded border border-white/15 bg-[#101014] px-3 py-3 text-white outline-none focus:border-[#B4101D]"
              >
                {DEALER_TYPES.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 font-grotesk text-xs text-white/65">
              Where do you want help first?
              <select
                name="focus"
                value={values.focus}
                onChange={updateValue}
                className="rounded border border-white/15 bg-[#101014] px-3 py-3 text-white outline-none focus:border-[#B4101D]"
              >
                {DEMO_FOCUS.map((focus) => (
                  <option key={focus}>{focus}</option>
                ))}
              </select>
            </label>
          </div>
          <p
            role="alert"
            className="min-h-4 font-grotesk text-xs text-[#ff858c]"
          >
            {error}
          </p>
          <button
            type="submit"
            className="w-fit rounded bg-[#B4101D] px-5 py-3 font-grotesk text-[10px] font-bold uppercase tracking-wider text-white transition hover:bg-[#d11a2a]"
          >
            Prepare my request →
          </button>
          {request && (
            <div className="mt-2 grid gap-3 rounded-xl border border-white/10 bg-black/25 p-4">
              <p className="font-grotesk text-xs leading-5 text-white/55">
                Your request is ready. Copy it and send it to the email address
                above. Nothing has been sent from this page.
              </p>
              <label className="grid gap-2 font-grotesk text-xs text-white/65">
                Request
                <textarea
                  readOnly
                  rows={7}
                  value={request}
                  className="resize-y rounded border border-white/15 bg-black/30 px-3 py-3 font-mono text-xs leading-5 text-white/80 outline-none"
                />
              </label>
              <button
                type="button"
                onClick={copyRequest}
                className="w-fit rounded border border-white/20 px-4 py-2.5 font-grotesk text-xs text-white/70 transition hover:border-white/40 hover:text-white"
              >
                Copy request
              </button>
              <p
                role="status"
                aria-live="polite"
                className="min-h-4 font-grotesk text-[10px] text-white/50"
              >
                {copyStatus}
              </p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <header className="mb-9 max-w-3xl">
      <p
        className={`mb-4 font-grotesk text-[10px] uppercase tracking-[0.28em] ${light ? "text-[#B4101D]" : "text-[#c33a44]"}`}
      >
        {eyebrow}
      </p>
      <h2 className="font-bebas text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.98] tracking-[0.02em]">
        {title}
      </h2>
      <p
        className={`mt-5 max-w-2xl font-grotesk text-base leading-7 ${light ? "text-[#52525b]" : "text-white/55"}`}
      >
        {description}
      </p>
    </header>
  );
}
