"use client";

import { useState } from "react";

const DEALER_TYPES = [
  {
    name: "New/Franchise",
    headline:
      "Run the showroom, the service drive and the factory scorecard together.",
    points: [
      "New and used mix tracked per brand with allocation, in-transit and dealer trades",
      "Factory incentives and stair-step goals watched against your daily pace",
      "Warranty claims prepared cleanly, with rejection risk flagged first",
      "Fixed ops absorption shown next to variable gross, every day",
    ],
    engines: ["ForgeDesk", "ForgeService", "ForgeFinance", "ForgeStock"],
    win: "Service retention and equity alerts at the repair order.",
  },
  {
    name: "Used/Independent",
    headline:
      "Buy right, price daily and turn faster than the lot down the road.",
    points: [
      "Appraisal and auction buy lists with a maximum bid on each unit",
      "Daily repricing against live local comps, with aging alerts",
      "Recon pipeline with vendor time-in-stage and bottleneck alerts",
      "Listings, photos and social posts generated the day a car goes frontline",
    ],
    engines: ["ForgeStock", "ForgeLead", "ForgeReach", "ForgeVoice"],
    win: "Fewer days in stock, less floorplan cost.",
  },
  {
    name: "Buy here pay here",
    headline:
      "Sell the car and service the loan without a collections department.",
    points: [
      "Payment schedules, reminders by text and voice, and promise-to-pay tracking",
      "Delinquency prediction to focus calls before an account rolls",
      "Recovery workflow with notices and compliance records at each step",
      "Portfolio reporting: balances, roll rates, charge-offs and collections yield",
    ],
    engines: ["ForgeFinance", "ForgeVoice", "ForgeBooks", "ForgeGuard"],
    win: "Collections that start early and stay polite.",
  },
  {
    name: "Dealer groups",
    headline:
      "One view across every rooftop, with each store still run locally.",
    points: [
      "Consolidated dashboards and rooftop-to-rooftop benchmarking",
      "Inventory transfers between stores with lot-level tracking",
      "Shared phone and chat team routed by store and department",
      "Consolidated books with store-level close checklists",
    ],
    engines: ["ForgeIQ", "ForgeBooks", "ForgeStock", "ForgeLead"],
    win: "The top store’s habits copied across the group.",
  },
  {
    name: "EV and specialty",
    headline:
      "Sell a different kind of vehicle with a different kind of answer.",
    points: [
      "Battery health and range captured in appraisal and pricing",
      "Incentive and charging questions answered correctly in chat and voice",
      "Service planning for EV-specific maintenance and software updates",
      "Listings that lead with the facts EV shoppers ask about first",
    ],
    engines: ["ForgeStock", "ForgeChat", "ForgeService", "ForgeReach"],
    win: "Shoppers get real answers on the first message.",
  },
];

export default function DealerTypesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const dealer = DEALER_TYPES[activeIndex];

  return (
    <section
      id="who"
      className="relative overflow-hidden bg-white px-6 py-24 text-[#111113] md:px-12 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgba(180,16,29,0.06),transparent_38%)]" />
      <div className="relative mx-auto max-w-[1240px]">
        <header className="mb-10 max-w-3xl">
          <p className="mb-4 font-grotesk text-[10px] uppercase tracking-[0.28em] text-[#B4101D]">
            Every kind of dealer
          </p>
          <h2 className="font-bebas text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.98] tracking-[0.02em]">
            One platform for new, used and everything between.
          </h2>
          <p className="mt-5 max-w-2xl font-grotesk text-base leading-7 text-[#52525b]">
            A franchise store, an independent lot, a buy-here-pay-here operation
            and a twelve-rooftop group all run on the same core. What changes is
            which engines lead.
          </p>
        </header>

        <div
          role="tablist"
          aria-label="Dealer type"
          className="relative z-10 mb-5 flex gap-2 overflow-x-auto pb-2"
        >
          {DEALER_TYPES.map((type, index) => (
            <button
              key={type.name}
              id={`dealer-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              aria-controls="dealer-panel"
              onClick={() => setActiveIndex(index)}
              className={`pointer-events-auto shrink-0 cursor-pointer rounded border px-4 py-3 font-grotesk text-xs transition ${
                activeIndex === index
                  ? "border-[#B4101D] bg-[#B4101D] text-white"
                  : "border-black/10 bg-white text-[#52525b] hover:border-[#B4101D]/45 hover:text-[#111113]"
              }`}
            >
              {type.name}
            </button>
          ))}
        </div>

        <div
          id="dealer-panel"
          role="tabpanel"
          aria-labelledby={`dealer-tab-${activeIndex}`}
          className="grid gap-8 rounded-2xl border border-black/10 bg-white p-6 shadow-[0_18px_60px_rgba(17,17,19,0.06)] md:grid-cols-[1.4fr_0.8fr] md:p-10"
        >
          <div>
            <h3 className="max-w-2xl font-bebas text-3xl leading-tight tracking-wide md:text-4xl">
              {dealer.headline}
            </h3>
            <ul className="mt-6 grid gap-4">
              {dealer.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 font-grotesk text-sm leading-6 text-[#44444b]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#B4101D]"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <aside className="flex flex-col justify-center border-t border-black/10 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <p className="font-grotesk text-[10px] uppercase tracking-[0.22em] text-[#71717a]">
              Engines that lead
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {dealer.engines.map((engine) => (
                <span
                  key={engine}
                  className="rounded-full border border-[#B4101D]/25 bg-[#B4101D]/[0.06] px-3 py-2 font-grotesk text-xs text-[#8f101b]"
                >
                  {engine}
                </span>
              ))}
            </div>
            <div className="mt-7 border-l-2 border-[#B4101D] pl-4">
              <p className="font-grotesk text-[10px] uppercase tracking-[0.2em] text-[#B4101D]">
                First win
              </p>
              <p className="mt-2 font-grotesk text-sm leading-6 text-[#44444b]">
                {dealer.win}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
