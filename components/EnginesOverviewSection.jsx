"use client";

import { useState } from "react";
import OrbitalEngineGraph from "@/components/OrbitalEngineGraph";

export const ENGINES = [
  {
    name: "ForgeIQ",
    tag: "The brain at the center",
    role: "Analytics, forecasting and command center",
    description:
      "Every engine feeds one live picture of the store. ForgeIQ turns it into a daily plan, a forecast and answers in plain English.",
    features: [
      "Owner command center with live gross, units, fixed ops and cash",
      "Month-end pacing and revenue forecast before the month closes",
      "Daily briefing: the five actions worth your time today",
      "Ask Forge: plain-language questions answered from your own data",
      "Multi-rooftop views and store-to-store benchmarking",
      "Department scorecards for sales, service, finance and marketing",
      "Anomaly alerts for margin leaks, stalled deals and unusual discounts",
      "Role-based views for GM, managers, F&I, service and controller",
    ],
    handles: ["KPIs", "Forecasts", "Briefings", "Benchmarks"],
    guard: "Every number links back to the deals, calls and orders behind it.",
  },
  {
    name: "ForgeLead",
    tag: "Capture, score and own every lead",
    role: "Lead capture and CRM",
    description:
      "One customer record across sales, service and finance. Every lead is captured, scored on intent and routed to the right person within a minute, day or night.",
    features: [
      "Captures leads from your site, marketplaces, OEM programs, social, phone and walk-ins",
      "Scores intent from behavior, vehicle fit, credit readiness and trade equity",
      "Routes by rep skill, availability and past results, with your rules on top",
      "Speed-to-lead under one minute, 24 hours a day",
      "Merges duplicates and links households, vehicles and service history",
      "Walk-in up log with who-is-next rotation and visit outcomes",
      "Equity mining, lease-end and loan-maturity pipelines built automatically",
      "Lead source ROI down to cost per sale",
    ],
    handles: ["CRM", "BDC", "Up log", "Lead scoring"],
    guard: "You own the routing rules, and every reassignment is logged.",
  },
  {
    name: "ForgeVoice",
    tag: "An AI phone team that never misses a call",
    role: "AI phone agent, inbound and outbound",
    description:
      "Answers every call to sales, service and parts, books the appointment, and calls customers back when it matters. Hard cases go to your people with a full summary.",
    features: [
      "Answers inbound sales, service and parts calls, including after hours and overflow",
      "Books sales appointments and service repair orders into your calendars",
      "Missed-call text-back recovers callers within seconds",
      "Outbound calls for new leads, no-shows, service reminders and recall notices",
      "Warm transfer to the right person with a written summary of the call",
      "English and Spanish conversations with live sentiment tracking",
      "Every call recorded, transcribed and scored for coaching",
      "Consent, calling hours and AI disclosure enforced on every call",
    ],
    handles: ["Inbound", "Outbound", "After hours", "Call coaching"],
    guard:
      "The agent says it is an AI, honors do-not-call lists and escalates on your triggers.",
  },
  {
    name: "ForgeChat",
    tag: "One inbox, answered in seconds",
    role: "Website chat, SMS, email and social messaging",
    description:
      "A website chat bot that knows your live inventory, hours and pricing rules, plus SMS, email and social messages in a single shared inbox.",
    features: [
      "Website chat trained on your live inventory, hours, offers and policies",
      "SMS, email, social direct messages and marketplace messages in one inbox",
      "Answers availability, payment ranges, trade questions and directions",
      "Starts credit applications and pre-qualification inside the conversation",
      "Schedules test drives and service visits without a form",
      "Sends personal video walk-arounds by text",
      "Human takeover with the full thread, one click away",
      "Review requests after delivery and service",
    ],
    handles: ["Web chat", "SMS", "Social DMs", "Email"],
    guard: "Pricing and trade answers stay inside the floors and ranges you set.",
  },
  {
    name: "ForgeStock",
    tag: "Know every vehicle, where it is, what it should cost",
    role: "Inventory, appraisal, lot and recon",
    description:
      "From the auction lane to the front row. ForgeStock buys smarter, prices daily against the market, tracks every VIN on a live lot map and keeps recon moving.",
    features: [
      "Daily market-based pricing with the reasoning shown for every change",
      "Appraisal in minutes: VIN decode, condition, trade offer and recon estimate",
      "Auction and wholesale buy lists with a maximum bid per unit",
      "Live digital lot map: where every VIN is parked and who has the keys",
      "Aging alerts and wholesale triggers before floorplan cost piles up",
      "Recon workflow with vendor tracking, time-in-stage and bottleneck alerts",
      "Photos, 360 spins and written listings generated and syndicated everywhere",
      "Stocking guide by segment and days supply, plus new-car allocation and in-transit tracking",
    ],
    handles: ["Pricing", "Appraisal", "Lot map", "Recon", "Syndication"],
    guard: "Price changes above your limit wait for a manager.",
  },
  {
    name: "ForgeDesk",
    tag: "Faster deals, cleaner process",
    role: "Sales process and digital retailing",
    description:
      "Customers can start a deal online and finish it in the store, or the reverse. Your team gets the desk tools, the prep and the coaching to close well.",
    features: [
      "Online payment calculator, trade value and credit pre-qualification",
      "Digital deal with e-sign, deposits and home delivery scheduling",
      "Desk tool to structure deals and compare lender and product options",
      "Appointment prep: car pulled, keys ready, trade pre-appraised",
      "Delivery scheduling with a pre-delivery inspection checklist",
      "Rep scorecards for response time, follow-up compliance and close rate",
      "Conversation and call analysis for coaching",
      "Pay plan and commission visibility for every rep",
    ],
    handles: ["Digital retail", "Desk tool", "Appointments", "Delivery", "Coaching"],
    guard:
      "Discount and pricing authority follow the approval ladder you define.",
  },
  {
    name: "ForgeFinance",
    tag: "Lenders, loans and F&I in one place",
    role: "F&I, lender and loan management",
    description:
      "One credit application goes to the right lenders, decisions come back ranked, and contracts get funded fast. In-house loans get servicing and collections that run themselves.",
    features: [
      "One application routed to multiple lenders by your rules",
      "Decisions, counters and stipulations tracked through to funding",
      "Contracts-in-transit follow-up with aging alerts",
      "Menu selling with product suggestions for each customer",
      "Reserve, participation and chargeback tracking",
      "Lender scorecards: approval rate, speed, buy rate and days to fund",
      "In-house and buy-here-pay-here loan servicing with schedules and reminders",
      "Collections workflow with promise-to-pay, delinquency prediction and recovery",
      "Floorplan lender management: curtailments, payoffs and audits",
    ],
    handles: ["Lender network", "Menu", "CIT", "Loan servicing", "Floorplan"],
    guard:
      "Adverse action notices, disclosures and OFAC checks run on every deal.",
  },
  {
    name: "ForgeService",
    tag: "Fill the lane, predict the repair",
    role: "Service, parts and predictive maintenance",
    description:
      "Fixed ops is where dealers make steady money. ForgeService predicts what each customer vehicle needs, books it, and keeps techs and parts lined up.",
    features: [
      "Predicts maintenance and failures from VIN, mileage, history and connected-vehicle data",
      "Online and voice scheduling matched to tech skill, bay and parts availability",
      "Digital inspections with photos and video, and text-to-approve estimates",
      "Declined-work follow-up on a timed schedule",
      "Loaner, shuttle and drop-off management",
      "Tech dispatch and flagged-versus-clocked productivity",
      "Parts forecasting, auto-reorder, special orders and core returns",
      "Warranty claim preparation with rejection risk flagged before submission",
      "Equity alerts at write-up that turn a repair order into a sales lead",
    ],
    handles: ["Predictive", "Scheduling", "Inspections", "Parts", "Warranty"],
    guard: "Customers approve every repair; nothing is added silently.",
  },
  {
    name: "ForgeReach",
    tag: "Be found first, then be chosen",
    role: "Marketing, SEO and social",
    description:
      "Search, ads, social, email and reputation run from the same inventory and the same sales data, so spend follows what actually sells cars.",
    features: [
      "Website and vehicle-page SEO, local SEO and Google Business Profile management",
      "Visibility in AI-assistant answers, tracked and improved",
      "Search and social ads built from live inventory and shifted by cost per sale",
      "Autonomous social calendar: vehicle spotlights, deliveries, reels and community posts",
      "Email and SMS campaigns for equity, lease-end, service and dormant leads",
      "Review requests, replies and rating tracking",
      "Call tracking and attribution all the way to the sold deal",
      "Landing pages and offers published in minutes",
    ],
    handles: ["SEO", "Ads", "Social", "Email", "Reputation"],
    guard: "Posts and ad changes can require your approval before they go live.",
  },
  {
    name: "ForgeBooks",
    tag: "The back office on autopilot",
    role: "Accounting and back office",
    description:
      "Deals post themselves, bills get coded, accounts reconcile and the month closes on a checklist. Commissions and payroll files are ready before anyone asks.",
    features: [
      "Deals post with cost of sale, holdbacks and incentives",
      "Bills captured from email and scans, coded and queued for approval",
      "Bank, floorplan, contracts-in-transit, inventory and parts reconciliations",
      "Month-end close checklist and financial statement preparation",
      "Commissions, spiffs and technician pay calculated per plan",
      "Payroll file preparation for your payroll provider",
      "Sales tax, title and registration tracking",
      "Cash and floorplan-line forecast",
    ],
    handles: ["Deal posting", "AP", "Reconciliation", "Commissions", "Close"],
    guard:
      "Every posting keeps an audit trail, and nothing is paid without approval.",
  },
  {
    name: "ForgeGuard",
    tag: "Compliance and control built in",
    role: "Compliance, security and AI controls",
    description:
      "Dealerships handle credit, identity and money all day. ForgeGuard keeps the paperwork complete, the contacts consented and the AI inside the lines you drew.",
    features: [
      "Deal jacket audit finds missing documents the same day",
      "Red Flags, OFAC and identity checks recorded on every deal",
      "Consent tracking for texts, calls and email, plus call-recording rules",
      "Advertising review for price and offer disclosures",
      "Open recall and stop-sale checks on inventory",
      "Role-based access, SSO, multi-factor sign-in and full audit logs",
      "Safeguards program support: access reviews, data retention and incident logs",
      "Autopilot controls: approval limits, floors and escalation rules per engine",
    ],
    handles: ["Audit", "Consent", "Access", "AI controls"],
    guard: "Nothing runs on autopilot until you set the limits.",
  },
];

export default function EnginesOverviewSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeEngine = ENGINES[activeIndex];

  return (
    <section
      id="engines"
      className="relative overflow-hidden bg-[#050507] px-6 py-24 text-white md:px-12 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(180,16,29,0.12),transparent_42%)]" />
      <div className="relative mx-auto max-w-[1240px]">
        <header className="mb-10 max-w-3xl">
          <p className="mb-4 font-grotesk text-[10px] uppercase tracking-[0.28em] text-[#c33a44]">
            The ecosystem
          </p>
          <h2 className="font-bebas text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.98] tracking-[0.02em]">
            One brain. Ten engines.
          </h2>
          <p className="mt-5 max-w-2xl font-grotesk text-base leading-7 text-white/55">
            Each engine does a job a dealership already pays people to do. All
            ten share a single picture of every customer, every vehicle and
            every dollar. Select an engine to see what it does.
          </p>
        </header>

        <div
          role="tablist"
          aria-label="Select a platform engine"
          className="mb-6 flex gap-2 overflow-x-auto pb-2"
        >
          {ENGINES.map((engine, index) => (
            <button
              key={engine.name}
              id={`engine-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              aria-controls="engine-panel"
              onClick={() => setActiveIndex(index)}
              className={`shrink-0 rounded border px-4 py-2.5 font-grotesk text-xs transition-colors ${
                activeIndex === index
                  ? "border-[#B4101D]/70 bg-[#B4101D]/15 text-white"
                  : "border-white/10 bg-white/[0.02] text-white/55 hover:border-white/25 hover:text-white"
              }`}
            >
              {engine.name}
            </button>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start lg:gap-[clamp(20px,4vw,56px)]">
          <OrbitalEngineGraph
            engines={ENGINES}
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
          />

          <article
            id="engine-panel"
            role="tabpanel"
            aria-labelledby={`engine-tab-${activeIndex}`}
            className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 md:p-9"
          >
            <p className="font-grotesk text-[10px] uppercase tracking-[0.22em] text-[#d3545d]">
              {activeEngine.role}
            </p>
            <h3 className="mt-2 font-bebas text-4xl tracking-wide md:text-5xl">
              {activeEngine.name}
            </h3>
            <p className="mt-2 font-grotesk text-xs uppercase tracking-[0.15em] text-white/40">
              {activeEngine.tag}
            </p>
            <p className="mt-5 max-w-2xl font-grotesk text-sm leading-6 text-white/60">
              {activeEngine.description}
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {activeEngine.features.map((feature) => (
                <li
                  key={feature}
                  className="flex gap-3 font-grotesk text-xs leading-5 text-white/65"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#B4101D]"
                  />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {activeEngine.handles.map((handle) => (
                <span
                  key={handle}
                  className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 font-grotesk text-[10px] text-white/55"
                >
                  {handle}
                </span>
              ))}
            </div>
            <div className="mt-6 rounded-lg border-l-2 border-[#B4101D] bg-[#B4101D]/[0.06] px-4 py-3 font-grotesk text-xs leading-5 text-white/60">
              <strong className="mr-2 text-white">You stay in control</strong>
              {activeEngine.guard}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
