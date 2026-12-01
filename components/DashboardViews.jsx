"use client";

import { useMemo, useState } from "react";
import { INVENTORY } from "@/components/InventoryLotSection";
import LoginLotBackground, { LOT_MAP_LEGENDS } from "@/components/LoginLotBackground";

const CHART_COLORS = {
  red: "#B4101D",
  orange: "#ff6b1a",
  blue: "#4fc3f7",
  green: "#3ddc97",
  gold: "#ffb020",
  purple: "#8fa8ff",
  muted: "#98a1b0",
};

const PANELS = {
  command: {
    intro: "Good morning. Here is the store at a glance.",
    description: "Wednesday, November 11. Day 11 of 30. The briefing below was prepared by ForgeIQ at 6:00 am.",
  },
  lot: {
    intro: "Your lot, live.",
    description: "Every vehicle is placed by rooftop, row and stall. Filter the lot or select a vehicle to see its record.",
  },
  leads: {
    intro: "Leads and sales.",
    description: "ForgeLead captures and scores every inquiry. ForgeDesk prepares the appointment and deal.",
  },
  inbox: {
    intro: "Calls and chat.",
    description: "ForgeVoice and ForgeChat answer, book and hand off. Your team sees each conversation transcript.",
  },
  service: {
    intro: "Service and parts.",
    description: "ForgeService fills the lane before the week starts and predicts what each customer vehicle will need.",
  },
  finance: {
    intro: "Finance and lenders.",
    description: "One application, many lenders. ForgeFinance ranks decisions, follows contracts and runs the in-house portfolio.",
  },
  marketing: {
    intro: "Marketing and reputation.",
    description: "ForgeReach directs spend toward what sells cars and keeps you visible in search and AI answers.",
  },
  books: {
    intro: "Accounting and books.",
    description: "A live view of deal posting, payables, floorplan and reconciliations, with approvals kept in your hands.",
  },
  compliance: {
    intro: "Compliance and security.",
    description: "ForgeGuard watches the paperwork, consent, recalls and access, and holds every engine to your rules.",
  },
  ask: {
    intro: "Ask Forge.",
    description: "Plain-English questions answered from the numbers behind your store, with the source shown.",
  },
  autopilot: {
    intro: "Autopilot controls.",
    description: "Set how much each engine can do. Actions outside your limits stay with your team.",
  },
};

const ACTIONS = {
  command: [
    ["Wholesale aged units", "Frees floorplan and stops carrying cost on the oldest frontline vehicles.", "Review lot"],
    ["Review units over market", "Check local comps and approve a price change for selected vehicles.", "Review prices"],
    ["Call customers due for service", "ForgeVoice has prepared an opted-in customer list and call summary.", "Review calls"],
    ["Clear lender stipulations", "Three deals need pay stubs or proof of residence.", "Review deals"],
    ["Approve this week’s social posts", "Two delivery photos and two used-car spotlights are ready.", "Review posts"],
  ],
  service: [
    ["Reorder 12 brake pad sets", "Below forecasted demand for next week.", "Order parts"],
    ["Review 3 warranty claims", "Two need labor operation codes; one needs a photo.", "Review claims"],
    ["Confirm tomorrow’s special orders", "Two customers are waiting for confirmation.", "Review orders"],
  ],
  finance: [
    ["Follow up on three funding stipulations", "Customer messages are drafted for manager review.", "Review funding"],
    ["Review curtailments due in 14 days", "Three units are four days from curtailment.", "Review units"],
    ["Check six payment-plan requests", "Draft terms are within your policy limits.", "Review plans"],
  ],
  marketing: [
    ["Approve today’s delivery photo", "Copy and image are ready for a final check.", "Review post"],
    ["Reply to two new five-star reviews", "Responses are drafted in your store’s voice.", "Review replies"],
    ["Review this week’s search budget shift", "A proposed change moves spend from marketplaces to paid search.", "Review budget"],
  ],
  books: [
    ["Approve four vendor bills", "$18,420 total; matched against purchase orders.", "Review bills"],
    ["Resolve one bank-feed variance", "A $1,240 difference is waiting for reconciliation.", "Review variance"],
    ["Post two deals after document check", "Both jackets are ready for controller approval.", "Review deals"],
  ],
  compliance: [
    ["Complete four deal-jacket items", "Each item is assigned to its department owner.", "Review jackets"],
    ["Review two policy exceptions", "Both need a manager decision before the next action.", "Review exceptions"],
    ["Confirm quarterly access review", "Four admin accounts are ready for verification.", "Review access"],
  ],
};

const CONVERSATIONS = [
  {
    channel: "Web chat",
    customer: "Website shopper",
    time: "12:14 am",
    status: "Appointment booked",
    messages: [
      ["Customer", "Is the white RAV4 still available? Stock A-2087?"],
      ["Forge AI", "Yes, the 2025 RAV4 XLE in white is on the lot today. It has 14,200 miles and is listed at $29,950. Would you like a test drive?"],
      ["Customer", "Can you do 5:30 tomorrow?"],
      ["Forge AI", "5:30 pm tomorrow is open. I have you down for a test drive with Andre. I will text you a reminder and directions."],
      ["System", "Appointment created in ForgeDesk. Lead scored 88."],
    ],
  },
  {
    channel: "Inbound call",
    customer: "Existing customer, brake noise",
    time: "8:21 am",
    status: "Repair order booked",
    messages: [
      ["Customer", "Hi, my brakes are squealing when I stop."],
      ["Forge AI", "I am the dealership’s AI assistant. I can book a brake inspection. Do you prefer this morning or after work?"],
      ["Customer", "After work, around 5."],
      ["Forge AI", "I can hold 4:45 tomorrow with a loaner available. Shall I book it?"],
      ["System", "Repair order created. Parts check: pads in stock. Reminder text scheduled."],
    ],
  },
  {
    channel: "SMS",
    customer: "Lead asking for a lower price",
    time: "9:02 am",
    status: "Needs a person",
    messages: [
      ["Customer", "Will you take $24,000 on the Explorer?"],
      ["Forge AI", "I cannot negotiate price over text, but I can have a manager call you within minutes. Is now a good time?"],
      ["System", "Escalated by rule: price below approved range. Summary sent to Andre."],
    ],
  },
  {
    channel: "Inbound call",
    customer: "Spanish-speaking caller",
    time: "9:40 am",
    status: "Appointment booked",
    messages: [
      ["Customer", "Buenos días. Necesito cambiar el aceite de mi Corolla."],
      ["Forge AI", "Con gusto. Soy el asistente de inteligencia artificial del concesionario. ¿Le sirve mañana a las 9?"],
      ["Customer", "Sí, perfecto."],
      ["System", "Repair order created. Confirmation sent in Spanish."],
    ],
  },
  {
    channel: "Missed call text-back",
    customer: "Unknown number",
    time: "11:11 am",
    status: "Recovered",
    messages: [
      ["System", "Missed call at 11:09 am while all lines were busy."],
      ["Forge AI", "Sorry we missed your call to Harbor City. This is the dealership’s AI assistant. Can I help with sales or service?"],
      ["Customer", "Service. Need a tire rotation."],
      ["Forge AI", "I can book Friday at 8 am. Reply YES to confirm."],
      ["Customer", "YES"],
    ],
  },
];

const LEAD_SOURCES = [
  ["Own website and chat", 612, "14.2%", "$38"],
  ["Marketplaces", 704, "9.1%", "$446"],
  ["OEM program", 246, "12.0%", "$310"],
  ["Social ads", 72, "6.0%", "$362"],
  ["Walk-ins and up log", 158, "31.0%", "$0"],
  ["Phone calls", 48, "28.0%", "—"],
];

const LEAD_QUEUE = [
  ["Marcus R.", "2026 RAV4 XLE", 96, "Test drive 2:30 today", "Car pulled, trade pre-appraised"],
  ["Elena T.", "Used Telluride", 91, "Coming Saturday", "Waiting on pay stub"],
  ["Dwayne M.", "F-150 Lariat", 88, "Wants payment range", "Payment options ready"],
  ["Priya K.", "Equity offer on 2021 CR-V", 84, "Replied to text", "Offer drafted, needs your OK"],
  ["Tom S.", "Outback Premium", 79, "Viewed 6 times in 2 days", "Chat started, no phone yet"],
];

const SERVICE_BAYS = [
  ["Bay 1", "Brakes and tires", 92],
  ["Bay 2", "General repair", 100],
  ["Bay 3", "Diagnostics", 78],
  ["Bay 4", "Express lane", 96],
  ["Bay 5", "Hybrid and EV", 64],
  ["Bay 6", "Warranty", 88],
  ["Detail", "Delivery prep", 70],
];

const PREDICTIVE_SERVICE = [
  ["2021 Camry, 61,400 mi", "Front brake pads", 86, "$412"],
  ["2019 F-150, 88,200 mi", "Transmission service", 79, "$389"],
  ["2022 RAV4 Hybrid, 38,000 mi", "Cabin filter, brake fluid", 74, "$265"],
  ["2018 Outback, 96,500 mi", "Water pump, timing belt check", 71, "$1,180"],
  ["2020 Elantra, 52,000 mi", "Battery replacement", 68, "$240"],
  ["2023 Ioniq 5, 22,500 mi", "Tire rotation, software update", 64, "$160"],
];

const LENDERS = [
  ["Lakeview Credit Union", "74%", "1.1 days", "5.9%"],
  ["Summit Auto Finance", "68%", "2.0 days", "7.2%"],
  ["Pioneer Bank", "61%", "1.6 days", "6.4%"],
  ["Coastal Capital", "57%", "0.9 days", "8.1%"],
  ["Northgate Lending", "49%", "3.4 days", "9.7%"],
];

const CHANNELS = [
  ["Search (organic)", "$0", 138, "$0", "#3ddc97"],
  ["Search (paid)", "$9,800", 94, "$104", "#4fc3f7"],
  ["Marketplaces", "$21,400", 48, "$446", "#ffb020"],
  ["Social ads", "$7,600", 21, "$362", "#e879f9"],
  ["Email and SMS", "$1,900", 36, "$53", "#8fa8ff"],
  ["Direct and referral", "$0", 29, "$0", "#c4cad4"],
];

const CHART_DATA = {
  command: {
    actual: [1010, 985, 1040, 1120, 1175, 1230, 1260, 1215, 1180, 1160, 1130, 1168],
    goal: Array(12).fill(1200),
    labels: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
  },
  leads: {
    actual: [112, 124, 132, 145, 156, 162, 174, 181, 190, 204, 218, 234],
    goal: [100, 110, 125, 130, 140, 155, 160, 174, 185, 190, 205, 220],
    labels: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
  },
  service: {
    actual: [68, 72, 76, 80, 78, 84, 88, 85, 91, 94, 92, 98],
    goal: Array(12).fill(90),
    labels: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
  },
  finance: {
    actual: [68, 69, 70, 71, 72, 74, 73, 76, 75, 77, 78, 79],
    goal: Array(12).fill(75),
    labels: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
  },
  marketing: {
    actual: [72, 75, 79, 83, 87, 91, 89, 93, 95, 98, 102, 108],
    goal: [70, 72, 74, 76, 78, 80, 82, 84, 86, 88, 90, 92],
    labels: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
  },
  books: {
    actual: [91, 92, 94, 93, 95, 96, 95, 97, 98, 97, 99, 99],
    goal: Array(12).fill(98),
    labels: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
  },
  compliance: {
    actual: [93, 94, 95, 94, 96, 96, 97, 96, 98, 97, 98, 97.6],
    goal: Array(12).fill(98),
    labels: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
  },
};

function Panel({ title, children, action }) {
  return (
    <section className="min-w-0 rounded-xl border border-white/[0.09] bg-[#0a0b0e]/90">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3.5 md:px-5">
        <h3 className="font-grotesk text-xs font-semibold tracking-wide text-white/85">{title}</h3>
        {action}
      </header>
      <div className="p-4 md:p-5">{children}</div>
    </section>
  );
}

function MetricCard({ label, value, note, color = CHART_COLORS.red, points = [18, 24, 21, 33, 30, 42, 48, 45] }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const coords = points
    .map((point, index) => {
      const x = (index / (points.length - 1)) * 100;
      const y = 30 - ((point - min) / (max - min || 1)) * 25;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <article className="relative min-w-0 overflow-hidden rounded-xl border border-white/[0.09] bg-[#0a0b0e] p-4">
      <p className="font-grotesk text-[10px] leading-4 text-white/45">{label}</p>
      <strong className="mt-2 block font-bebas text-[clamp(1.7rem,2.4vw,2.25rem)] leading-none text-white">{value}</strong>
      <p className="mt-2 pr-12 font-grotesk text-[9px] leading-4 text-white/40">{note}</p>
      <svg viewBox="0 0 100 34" preserveAspectRatio="none" aria-hidden="true" className="absolute bottom-3 right-3 h-8 w-[72px] opacity-80">
        <polyline points={coords} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
    </article>
  );
}

function TrendChart({ viewId, title, labels: customLabels, unit = "$", scale = 1 }) {
  const base = CHART_DATA[viewId] ?? CHART_DATA.command;
  const [period, setPeriod] = useState("12 months");
  const [showGoal, setShowGoal] = useState(true);
  const [activePoint, setActivePoint] = useState(null);
  const periods = {
    "30 days": 4,
    "90 days": 6,
    "12 months": 12,
  };
  const count = periods[period];
  const actual = base.actual.slice(-count).map((value) => value * scale);
  const goal = base.goal.slice(-count).map((value) => value * scale);
  const xLabels = customLabels ?? base.labels.slice(-count);
  const allValues = showGoal ? [...actual, ...goal] : actual;
  const max = Math.max(...allValues) * 1.12;
  const min = Math.min(0, Math.min(...allValues) * 0.88);
  const width = 720;
  const height = 220;
  const x = (index) => (index / (actual.length - 1)) * width;
  const y = (value) => height - 12 - ((value - min) / (max - min || 1)) * (height - 24);
  const pointsFor = (values) => values.map((value, index) => `${x(index)},${y(value)}`).join(" ");
  const labelsCount = xLabels.length;
  const active = activePoint === null ? null : actual[activePoint];

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-bebas text-2xl text-white">{active === null ? `${unit}${actual.at(-1).toLocaleString("en-US")}` : `${unit}${active.toLocaleString("en-US")}`}</p>
          <p className="font-grotesk text-[9px] text-white/40">{activePoint === null ? "Current period · Sample dealership data" : `${xLabels[activePoint]} · Actual / pace`}</p>
        </div>
        <div role="group" aria-label="Chart period" className="flex rounded-lg border border-white/10 bg-black/20 p-1">
          {Object.keys(periods).map((item) => (
            <button key={item} type="button" aria-pressed={period === item} onClick={() => { setPeriod(item); setActivePoint(null); }} className={`rounded px-2.5 py-1.5 font-grotesk text-[9px] ${period === item ? "bg-white/10 text-white" : "text-white/40 hover:text-white/70"}`}>
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="relative">
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${title} chart`} className="h-[210px] w-full overflow-visible">
          {[0, 1, 2, 3, 4].map((step) => {
            const gy = 8 + (step / 4) * (height - 20);
            return <line key={step} x1="0" x2={width} y1={gy} y2={gy} stroke="rgba(255,255,255,0.07)" strokeDasharray={step === 4 ? "0" : "3 5"} />;
          })}
          <polygon points={`0,${height} ${pointsFor(actual)} ${width},${height}`} fill={CHART_COLORS.red} opacity="0.11" />
          {showGoal && <polyline points={pointsFor(goal)} fill="none" stroke={CHART_COLORS.muted} strokeWidth="2" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />}
          <polyline points={pointsFor(actual)} fill="none" stroke={CHART_COLORS.orange} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          {actual.map((value, index) => (
            <g key={`${xLabels[index]}-${index}`} onMouseEnter={() => setActivePoint(index)} onMouseLeave={() => setActivePoint(null)} onClick={() => setActivePoint(index)} className="cursor-crosshair">
              <circle cx={x(index)} cy={y(value)} r={activePoint === index ? 6 : 3.5} fill={CHART_COLORS.orange} stroke="#0a0b0e" strokeWidth="2" />
              <rect x={x(index) - width / (labelsCount * 2)} y="0" width={width / labelsCount} height={height} fill="transparent" />
            </g>
          ))}
        </svg>
        <div className="mt-1 flex justify-between font-grotesk text-[9px] text-white/35">
          {xLabels.filter((_, index) => labelsCount <= 6 || index % 2 === 0 || index === labelsCount - 1).map((label, index) => <span key={`${label}-${index}`}>{label}</span>)}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-4 font-grotesk text-[9px] text-white/50">
        <button type="button" onClick={() => setActivePoint(null)} className="inline-flex items-center gap-2 text-left"><i className="h-2 w-2 rounded-full bg-[#ff6b1a]" />Actual and pace</button>
        <button type="button" aria-pressed={showGoal} onClick={() => setShowGoal((current) => !current)} className={`inline-flex items-center gap-2 text-left ${showGoal ? "" : "opacity-40"}`}><i className="h-2 w-2 rounded-full bg-[#98a1b0]" />Goal (toggle)</button>
      </div>
    </div>
  );
}

function BarList({ rows, suffix = "", maxValue, onSelect, selected }) {
  const max = maxValue ?? Math.max(...rows.map((row) => row.value));
  return (
    <ul className="grid gap-4">
      {rows.map((row) => (
        <li key={row.label}>
          <button type="button" onClick={() => onSelect?.(row.label)} aria-pressed={selected === row.label} className="group w-full text-left">
            <span className="mb-1.5 flex items-center justify-between gap-3 font-grotesk text-[10px] text-white/55">
              <span>{row.label}{row.detail && <em className="ml-2 not-italic text-[9px] text-white/30">{row.detail}</em>}</span>
              <b className="shrink-0 font-medium text-white/70">{row.display ?? `${row.value}${suffix}`}</b>
            </span>
            <span className="block h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
              <i className="block h-full rounded-full transition-[width,filter] duration-300 group-hover:brightness-125" style={{ width: `${Math.max(2, (row.value / max) * 100)}%`, background: row.color ?? CHART_COLORS.red }} />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function DonutChart({ parts, center, subtitle }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const total = parts.reduce((sum, part) => sum + part.value, 0) || 1;
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const active = parts[activeIndex] ?? null;

  return (
    <div className="grid items-center gap-4 sm:grid-cols-[145px_1fr]">
      <svg viewBox="0 0 100 100" role="img" aria-label={`${subtitle}: ${center}`} className="mx-auto w-36">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="13" />
        {parts.map((part, index) => {
          const length = (part.value / total) * circumference;
          const offset = (parts.slice(0, index).reduce((sum, item) => sum + item.value, 0) / total) * circumference;
          return (
            <circle key={part.label} role="button" tabIndex="0" onClick={() => setActiveIndex(index)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setActiveIndex(index); }} cx="50" cy="50" r={radius} fill="none" stroke={part.color} strokeWidth={activeIndex === index ? 16 : 13} strokeDasharray={`${Math.max(0, length - 1.5)} ${circumference - length + 1.5}`} strokeDashoffset={-offset} transform="rotate(-90 50 50)" className="cursor-pointer transition-all" />
          );
        })}
        <text x="50" y="48" textAnchor="middle" fill="white" fontSize="13" fontFamily="Bebas Neue, sans-serif">{active?.display ?? center}</text>
        <text x="50" y="61" textAnchor="middle" fill="rgba(255,255,255,.45)" fontSize="5.5" fontFamily="Space Grotesk, sans-serif">{active?.label ?? subtitle}</text>
      </svg>
      <ul className="grid gap-2">
        {parts.map((part, index) => (
          <li key={part.label}>
            <button type="button" onClick={() => setActiveIndex(index)} aria-pressed={activeIndex === index} className="flex w-full items-center justify-between gap-3 text-left font-grotesk text-[9px] text-white/55">
              <span className="flex items-center gap-2"><i className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: part.color }} />{part.label}</span>
              <b className="text-white/75">{part.display ?? part.value}</b>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DataTable({ columns, rows, onRowClick, selectedRow }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[480px] border-collapse text-left font-grotesk text-[10px]">
        <thead><tr className="border-b border-white/[0.08] text-[9px] uppercase tracking-wider text-white/35">{columns.map((column) => <th key={column} className="px-2 py-2.5 font-medium">{column}</th>)}</tr></thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.id ?? row[0] ?? index} onClick={() => onRowClick?.(row, index)} className={`border-b border-white/[0.05] text-white/65 last:border-0 ${onRowClick ? "cursor-pointer hover:bg-white/[0.035]" : ""} ${selectedRow === index ? "bg-white/[0.04]" : ""}`}>
              {row.map((cell, cellIndex) => <td key={cellIndex} className="px-2 py-3 align-top">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Gauge({ value, label, color = CHART_COLORS.green }) {
  const radius = 31;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="grid justify-items-center gap-2 text-center">
      <svg viewBox="0 0 80 80" className="h-16 w-16" role="img" aria-label={`${label}: ${value}%`}>
        <circle cx="40" cy="40" r={radius} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="7" />
        <circle cx="40" cy="40" r={radius} fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" strokeDasharray={`${(value / 100) * circumference} ${circumference}`} transform="rotate(-90 40 40)" />
        <text x="40" y="45" textAnchor="middle" fill="white" fontSize="14" fontFamily="Bebas Neue, sans-serif">{value}%</text>
      </svg>
      <span className="max-w-[100px] font-grotesk text-[9px] leading-4 text-white/50">{label}</span>
    </div>
  );
}

function ActionList({ viewId, completed, onAction }) {
  const rows = ACTIONS[viewId] ?? ACTIONS.command;
  return (
    <ul className="divide-y divide-white/[0.07]">
      {rows.map(([title, detail, action], index) => (
        <li key={title} className="flex flex-wrap items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0">
          <div className="min-w-0 flex-1">
            <p className={`font-grotesk text-[10px] font-medium ${completed[`${viewId}-${index}`] ? "text-white/35 line-through" : "text-white/80"}`}>{title}</p>
            <p className="mt-1 font-grotesk text-[9px] leading-4 text-white/40">{detail}</p>
          </div>
          <button type="button" onClick={() => onAction(`${viewId}-${index}`)} disabled={completed[`${viewId}-${index}`]} className="shrink-0 rounded-md border border-white/15 px-3 py-2 font-grotesk text-[9px] text-white/65 transition hover:border-[#B4101D]/70 hover:text-white disabled:cursor-default disabled:border-emerald-500/25 disabled:text-emerald-300/70">
            {completed[`${viewId}-${index}`] ? "Done" : action}
          </button>
        </li>
      ))}
    </ul>
  );
}

function SampleNote() {
  return <p className="mt-6 border-t border-white/[0.06] pt-4 font-grotesk text-[9px] leading-4 text-white/30">Sample data for a fictional dealer group. Live accounts show your own numbers.</p>;
}

export default function DashboardViews({ viewId, rooftop, summary }) {
  const [period, setPeriod] = useState("Month to date");
  const [completedActions, setCompletedActions] = useState({});
  const [selectedSource, setSelectedSource] = useState("");
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);
  const [vehicleQuery, setVehicleQuery] = useState("");
  const [lotMode, setLotMode] = useState("age");
  const [lotFilter, setLotFilter] = useState("all");
  const [conversationIndex, setConversationIndex] = useState(0);
  const [takenOver, setTakenOver] = useState({});
  const [askInput, setAskInput] = useState("");
  const [askResult, setAskResult] = useState(null);
  const [autonomy, setAutonomy] = useState({});
  const [autopilotPaused, setAutopilotPaused] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const roofIndex = rooftop === "Harbor City Motors" ? 0 : rooftop === "Harbor City Pre-Owned" ? 1 : rooftop === "Harbor City Value Auto" ? 2 : -1;
  const vehicles = useMemo(
    () => INVENTORY.filter((vehicle) => roofIndex < 0 || vehicle.rooftop === roofIndex),
    [roofIndex],
  );
  const displayedVehicles = useMemo(() => {
    const query = vehicleQuery.trim().toLowerCase();
    return vehicles.filter((vehicle) => {
      if (lotFilter === "new" && vehicle.condition !== "New") return false;
      if (lotFilter === "used" && vehicle.condition === "New") return false;
      if (lotFilter === "aged" && vehicle.age <= 60) return false;
      if (lotFilter === "recon" && vehicle.status !== "recon") return false;
      if (lotFilter === "over" && vehicle.marketDifference <= 3) return false;
      return !query || `${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.stock} ${vehicle.vin}`.toLowerCase().includes(query);
    });
  }, [lotFilter, vehicleQuery, vehicles]);
  const displayedVehicleIds = useMemo(
    () => displayedVehicles.map((vehicle) => vehicle.index),
    [displayedVehicles],
  );
  const selectedVehicle = displayedVehicles.find((vehicle) => vehicle.index === selectedVehicleId) ?? displayedVehicles[0];
  const header = {
    ...(PANELS[viewId] ?? PANELS.command),
    intro: summary?.intro ?? PANELS[viewId]?.intro ?? PANELS.command.intro,
  };
  const doneAction = (key) => {
    setCompletedActions((current) => ({ ...current, [key]: true }));
    setStatusMessage("Action updated in this demo.");
  };

  const getAskAnswer = (question) => {
    const query = question.toLowerCase();
    if (/wholesale|aged|stale|days in stock/.test(query)) {
      const aged = vehicles.filter((vehicle) => vehicle.age > 90 && vehicle.status !== "sold").length;
      return ["Wholesale or reprice these first.", `There are ${aged} sample vehicles over 90 days old. Review local demand, carrying cost and reconditioning before choosing the next step.`, [["Vehicles over 90 days", String(aged)], ["Interest assumption", "7.75% annual"], ["Source", "ForgeStock · lot inventory"]], "lot"];
    }
    if (/lead|source|marketing|best|sale/.test(query)) {
      return ["Your website and search bring the best buyers.", "In this sample, website leads close at 14.2% and marketplaces at 9.1%. Compare each channel's cost per sale before shifting spend.", [["Own website and chat", "14.2% · $38 / sale"], ["OEM program", "12.0% · $310 / sale"], ["Marketplaces", "9.1% · $446 / sale"]], "leads"];
    }
    if (/month|pace|goal|forecast|gross/.test(query)) {
      return ["You are pacing slightly under goal.", "Projected gross is about $1.17M against a $1.2M goal, and 194 units against 200. These figures are illustrative sample data.", [["Gross MTD", "$429K"], ["Projected gross", "$1.17M"], ["Goal", "$1.20M"]], "command"];
    }
    if (/interest|floorplan|carry/.test(query)) {
      return ["Floorplan is a daily cost worth watching.", "The sample uses a 7.75% annual floorplan rate. Check aged units and current payoff balances before acting.", [["Vehicles on lot", String(vehicles.length)], ["Average days in stock", "56"], ["Rate assumption", "7.75%"]], "lot"];
    }
    if (/service|repair|brake|maintenance/.test(query)) {
      return ["Service has room and a ready list.", "The sample lane runs at 88% utilization. Predicted maintenance is an opportunity to contact opted-in customers; each repair still requires customer approval.", [["Repair orders today", "61"], ["Lane utilization", "88%"], ["Predicted work", "$48K estimated"]], "service"];
    }
    if (/lender|loan|finance|fund|contract/.test(query)) {
      return ["Lakeview Credit Union leads on approvals and speed.", "The fictional lender sample approves 74% of applications and funds in 1.1 days. Match the customer and deal to lender guidelines.", [["Lakeview Credit Union", "74% · 1.1 days"], ["Pioneer Bank", "61% · 1.6 days"], ["Summit Auto Finance", "68% · 2.0 days"]], "finance"];
    }
    if (/call|chat|phone|answer|ai/.test(query)) {
      return ["Every inbound call was answered in this sample.", "The demo shows 396 calls, chats and texts handled today, 31 appointments booked and 31 conversations handed to staff.", [["Handled today", "396"], ["Booked by AI", "31"], ["Handed to staff", "31"]], "inbox"];
    }
    return ["I can answer questions about your store.", "Try aged inventory, lead sources, monthly pace, floorplan interest, service demand, lenders and loans, or calls and chat.", [["Data", "Sample dealership data"], ["Source", "ForgeIQ"]], null];
  };
  const ask = (question) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    setAskResult({ question: trimmed, answer: getAskAnswer(trimmed) });
    setAskInput("");
  };

  const renderCommand = () => (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <MetricCard label="Gross profit, month to date" value="$429K" note="Pace $1.17M vs goal $1.20M" color={CHART_COLORS.orange} points={[12, 16, 15, 23, 24, 29, 34, 39]} />
        <MetricCard label="Units sold, month to date" value="71" note="Pace 194 vs goal 200" color={CHART_COLORS.blue} points={[8, 10, 9, 14, 17, 18, 19, 21]} />
        <MetricCard label="Fixed ops gross, month to date" value="$198K" note="Pace $540K · +4% vs last month" color={CHART_COLORS.green} points={[12, 13, 16, 15, 18, 20, 23, 26]} />
        <MetricCard label="Floorplan interest per day" value="$3,248" note={`${vehicles.length} vehicles on the lot`} color={CHART_COLORS.gold} points={[8, 9, 8, 11, 10, 13, 12, 14]} />
        <MetricCard label="Average days in stock" value="56" note="28 units over 60 days · $612K cost" color="#ff5a5a" points={[22, 21, 19, 20, 18, 17, 16, 15]} />
        <MetricCard label="Handled by AI today" value="396" note="Calls, chats and texts · 31 handed to staff" color={CHART_COLORS.purple} points={[7, 9, 12, 13, 17, 18, 20, 23]} />
      </div>
      <div className="mt-4 grid gap-4 2xl:grid-cols-[minmax(0,1.55fr)_minmax(350px,0.85fr)]">
        <Panel title="Gross profit by month" action={<span className="rounded-full border border-white/10 px-2.5 py-1 font-grotesk text-[8px] text-white/40">November is a pace, not a final</span>}>
          <TrendChart viewId="command" title="Gross profit by month against goal" />
          <div className="mt-7 border-t border-white/[0.07] pt-4">
            <h4 className="mb-4 font-grotesk text-[10px] text-white/65">Where this month’s gross comes from, so far</h4>
            <BarList rows={[["New vehicles", 74, CHART_COLORS.blue], ["Used vehicles", 98, CHART_COLORS.gold], ["Finance and insurance", 58, CHART_COLORS.green], ["Service", 132, CHART_COLORS.orange], ["Parts", 52, CHART_COLORS.purple], ["Body shop", 14, "#c4cad4"]].map(([label, value, color]) => ({ label, value, display: `$${value}K`, color }))} />
          </div>
        </Panel>
        <Panel title="Your five actions today">
          <p className="mb-3 font-grotesk text-[9px] leading-4 text-white/40">Ranked by dollar impact. Nothing runs until you approve it, unless you have set that engine to autopilot.</p>
          <ActionList viewId="command" completed={completedActions} onAction={doneAction} />
          <p aria-live="polite" className="mt-3 min-h-3 font-grotesk text-[9px] text-emerald-300/75">{statusMessage}</p>
        </Panel>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Panel title="Rooftops">
          <DataTable columns={["Rooftop", "On lot", "Avg days", "Over 60", "Units MTD", "Gross / unit"]} rows={[
            ["Harbor City Motors", "125", "48", "18", "28", "$3,400"],
            ["Harbor City Pre-Owned", "150", "56", "32", "32", "$3,050"],
            ["Harbor City Value Auto", "55", "72", "11", "11", "$2,700"],
          ]} onRowClick={(_, index) => setStatusMessage(`Rooftop ${index + 1} selected. Use the rooftop selector above to filter the dashboard.`)} />
        </Panel>
        <Panel title="Appointments, next 7 days" action={<span className="font-grotesk text-[9px] text-white/35">Select a day</span>}>
          <BarList rows={[["Wed", 9, CHART_COLORS.blue], ["Thu", 11, CHART_COLORS.blue], ["Fri", 8, CHART_COLORS.blue], ["Sat", 13, CHART_COLORS.orange], ["Sun", 12, CHART_COLORS.blue], ["Mon", 10, CHART_COLORS.blue], ["Tue", 6, CHART_COLORS.blue]].map(([label, value, color]) => ({ label, value, display: `${value * 2} appointments`, color }))} onSelect={setStatusMessage} selected={statusMessage} />
          <p className="mt-4 font-grotesk text-[9px] leading-4 text-white/35">Saturday is the busiest day. ForgeVoice is confirming each appointment by text the day before.</p>
        </Panel>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Panel title="Department scorecard">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <Gauge value={97} label="Leads answered in 1 minute" />
            <Gauge value={71} label="Appointments that show" color={CHART_COLORS.blue} />
            <Gauge value={84} label="Recon done on time" color={CHART_COLORS.gold} />
            <Gauge value={88} label="Service lane utilization" color={CHART_COLORS.orange} />
            <Gauge value={91} label="Contracts funded in 7 days" />
            <Gauge value={76} label="Fixed ops absorption" color={CHART_COLORS.purple} />
          </div>
        </Panel>
        <Panel title="Watch list">
          <ul className="divide-y divide-white/[0.06]">
            {[
              ["Margin leak", "Three deals this week closed below the approval ladder. Reviewed by ForgeGuard.", "#ff5a5a"],
              ["Lead source", "Marketplace leads are up 22% but close at half the site rate.", CHART_COLORS.gold],
              ["Recon", "Body shop is two days behind on 11 vehicles.", CHART_COLORS.gold],
              ["Reputation", "Rating is 4.7 from 38 new reviews. Two replies await approval.", CHART_COLORS.green],
            ].map(([label, description, color]) => <li key={label} className="flex gap-3 py-3 first:pt-0"><i className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: color }} /><div><b className="font-grotesk text-[10px] text-white/75">{label}</b><p className="mt-1 font-grotesk text-[9px] leading-4 text-white/40">{description}</p></div></li>)}
          </ul>
        </Panel>
      </div>
      <SampleNote />
    </>
  );

  const renderLot = () => {
    const selected = selectedVehicle;
    const filters = [["all", "All"], ["new", "New"], ["used", "Used"], ["aged", "Over 60 days"], ["recon", "In recon"], ["over", "Over market"]];
    return (
      <>
        <div className="grid gap-3 sm:grid-cols-3">
          <MetricCard label="Vehicles on selected rooftop(s)" value={displayedVehicles.length.toLocaleString()} note={`${vehicles.filter((vehicle) => vehicle.status === "recon").length} in recon`} />
          <MetricCard label="Average days in stock" value="56" note="28 units over 60 days" color={CHART_COLORS.gold} />
          <MetricCard label="Daily floorplan carrying cost" value="$3,248" note="Illustrative 7.75% annual rate" color={CHART_COLORS.orange} />
        </div>
        <div className="mt-4 grid gap-4 2xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.7fr)]">
          <Panel title="Live 3D lot map" action={<button type="button" onClick={() => { setLotMode("age"); setLotFilter("all"); setVehicleQuery(""); }} className="font-grotesk text-[9px] text-white/45 hover:text-white">Reset view</button>}>
            <p className="mb-4 font-grotesk text-[9px] leading-4 text-white/40">Select any vehicle to open its record. This interactive lot view uses sample inventory.</p>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div role="group" aria-label="Color vehicles by" className="flex flex-wrap gap-1 rounded-lg border border-white/10 p-1">
                {[["age", "Days in stock"], ["status", "Status"], ["price", "Price vs market"]].map(([id, label]) => <button key={id} type="button" aria-pressed={lotMode === id} onClick={() => setLotMode(id)} className={`rounded px-2.5 py-1.5 font-grotesk text-[9px] ${lotMode === id ? "bg-white/10 text-white" : "text-white/40 hover:text-white/70"}`}>{label}</button>)}
              </div>
              <label className="sr-only" htmlFor="lot-search">Find a vehicle</label>
              <input id="lot-search" type="search" value={vehicleQuery} onChange={(event) => setVehicleQuery(event.target.value)} placeholder="Stock, VIN, make or model" className="min-w-[180px] rounded-md border border-white/10 bg-black/20 px-3 py-2 font-grotesk text-[9px] text-white outline-none placeholder:text-white/30 focus:border-[#B4101D]/60" />
            </div>
            <div role="group" aria-label="Filter inventory" className="mb-4 flex gap-1.5 overflow-x-auto pb-1">
              {filters.map(([id, label]) => <button key={id} type="button" aria-pressed={lotFilter === id} onClick={() => setLotFilter(id)} className={`shrink-0 rounded-full border px-3 py-1.5 font-grotesk text-[9px] ${lotFilter === id ? "border-[#B4101D]/60 bg-[#B4101D]/10 text-white" : "border-white/10 text-white/45 hover:text-white"}`}>{label}</button>)}
            </div>
            <div className="relative mb-3 h-[250px] overflow-hidden rounded-lg border border-white/[0.07] bg-[#080a0d] sm:h-[320px]">
              <LoginLotBackground
                interactive
                mode={lotMode}
                visibleVehicleIds={displayedVehicleIds}
                selectedVehicleId={selected?.index}
                onSelect={(vehicle) => setSelectedVehicleId(vehicle.index)}
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-3 font-grotesk text-[8px] text-white/40">{LOT_MAP_LEGENDS[lotMode].map(([label, color]) => <span key={label} className="inline-flex items-center gap-1.5"><i className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />{label}</span>)}</div>
          </Panel>
          <div className="grid content-start gap-4">
            <Panel title="Vehicle record">
              {selected ? <div className="grid gap-4"><div><p className="font-bebas text-2xl text-white">{selected.year} {selected.make} {selected.model}</p><p className="mt-1 font-grotesk text-[9px] text-white/40">{selected.stock} · {selected.condition} · {selected.color}</p></div><dl className="grid grid-cols-2 gap-3">{[["Price", `$${selected.price.toLocaleString()}`], ["Days in stock", String(selected.age)], ["Mileage", selected.miles.toLocaleString()], ["Status", selected.status], ["Market difference", `${selected.marketDifference > 0 ? "+" : ""}${selected.marketDifference}%`], ["VIN", selected.vin]].map(([label, value]) => <div key={label} className="rounded-md border border-white/[0.06] bg-white/[0.02] p-3"><dt className="font-grotesk text-[8px] text-white/35">{label}</dt><dd className="mt-1 break-all font-grotesk text-[10px] text-white/80">{value}</dd></div>)}</dl><button type="button" onClick={() => setStatusMessage(`Record for ${selected.stock} opened in this sample demo.`)} className="w-fit rounded-md border border-white/15 px-3 py-2 font-grotesk text-[9px] text-white/65 hover:text-white">Open full record</button></div> : <p className="font-grotesk text-[10px] text-white/40">Choose a vehicle from the map.</p>}
            </Panel>
            <Panel title="Suggested next steps"><ActionList viewId="command" completed={completedActions} onAction={doneAction} /></Panel>
          </div>
        </div>
        <SampleNote />
      </>
    );
  };

  const renderLeads = () => (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Median first response" value="47 sec" note="Goal: under 60 seconds" color={CHART_COLORS.green} />
        <MetricCard label="Lead to appointment" value="22.4%" note="+3.1 points since ForgeLead" color={CHART_COLORS.blue} />
        <MetricCard label="Appointments that show" value="71%" note="Text reminders and confirmation calls" color={CHART_COLORS.gold} />
        <MetricCard label="Marketing cost per sale" value="$111" note="Down $34 from last quarter" color={CHART_COLORS.green} />
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Panel title="This month’s lead funnel">
          <BarList rows={[["Leads received", 1840, CHART_COLORS.blue], ["Contacted in 5 minutes", 1760, CHART_COLORS.blue], ["Appointments set", 412, CHART_COLORS.purple], ["Showed", 293, CHART_COLORS.gold], ["Sold", 190, CHART_COLORS.green]].map(([label, value, color]) => ({ label, value, color, display: value.toLocaleString() }))} />
        </Panel>
        <Panel title="Lead source performance">
          <DataTable columns={["Source", "Leads", "Close rate", "Cost / sale"]} rows={LEAD_SOURCES.map((row) => [...row.slice(0, 1), row[1].toLocaleString(), row[2], row[3]])} onRowClick={(row) => setSelectedSource(row[0])} selectedRow={LEAD_SOURCES.findIndex((row) => row[0] === selectedSource)} />
          <p className="mt-4 font-grotesk text-[9px] leading-4 text-white/40">{selectedSource ? `${selectedSource} selected · use source cost and close rate when comparing campaign changes.` : "Your own website closes about one and a half times as often as marketplaces. ForgeReach is moving budget toward search."}</p>
        </Panel>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Panel title="Hottest leads right now">
          <DataTable columns={["Customer / vehicle", "Intent", "Next step", "Status"]} rows={LEAD_QUEUE.map(([name, vehicle, score, next, detail]) => [`${name} · ${vehicle}`, `${score}/100`, next, detail])} onRowClick={(row) => setStatusMessage(`Lead opened: ${row[0]}`)} />
          <p aria-live="polite" className="mt-3 min-h-3 font-grotesk text-[9px] text-emerald-300/70">{statusMessage}</p>
        </Panel>
        <Panel title="Rep leaderboard">
          <DataTable columns={["Rep", "Units", "Response", "Follow-up kept"]} rows={[["Andre P.", "14", "41 sec", "96%"], ["Hannah G.", "12", "52 sec", "94%"], ["Luis B.", "11", "1 min 8 sec", "88%"], ["Grace W.", "9", "49 sec", "91%"], ["Kevin L.", "7", "2 min 31 sec", "72%"]]} />
          <p className="mt-4 font-grotesk text-[9px] leading-4 text-white/40">Coaching note for Kevin: slow first responses on marketplace leads. ForgeDesk drafted a plan.</p>
        </Panel>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Panel title="Lead-to-sale trend"><TrendChart viewId="leads" title="Lead conversion trend" unit="" /></Panel>
        <Panel title="Today’s appointments"><DataTable columns={["Time", "Customer", "Vehicle", "Prep"]} rows={[["10:00", "Omar H.", "2025 Tacoma TRD", "Ready"], ["11:30", "Jenna S.", "CPO Accord Touring", "Trade appraised"], ["1:00", "Victor D.", "2026 Camry SE", "Keys on board"], ["2:30", "Marcus R.", "2026 RAV4 XLE", "Car in detail"], ["4:00", "Nia B.", "Explorer Limited", "Needs credit app"]]} onRowClick={(row) => setStatusMessage(`Appointment selected: ${row[1]} · ${row[2]}`)} /><p aria-live="polite" className="mt-3 min-h-3 font-grotesk text-[9px] text-emerald-300/70">{statusMessage}</p></Panel>
      </div>
      <SampleNote />
    </>
  );

  const renderInbox = () => {
    const conversation = CONVERSATIONS[conversationIndex];
    const taken = Boolean(takenOver[conversationIndex]);
    return (
      <>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          <MetricCard label="Calls answered" value="212" note="100% of inbound · 0 on hold" color={CHART_COLORS.green} />
          <MetricCard label="Average answer time" value="2 sec" note="Human team average: 38 sec" color={CHART_COLORS.blue} />
          <MetricCard label="Appointments booked by AI" value="31" note="Today · sales and service" color={CHART_COLORS.purple} />
          <MetricCard label="After-hours share" value="27%" note="Calls and chats outside store hours" color={CHART_COLORS.gold} />
          <MetricCard label="Handed to staff" value="31" note="With a written summary each time" color={CHART_COLORS.orange} />
        </div>
        <div className="mt-4 grid min-h-[480px] gap-4 xl:grid-cols-[minmax(260px,0.75fr)_minmax(0,1.5fr)]">
          <Panel title="Conversations" action={<span className="font-grotesk text-[8px] text-white/35">6 sample threads</span>}>
            <div role="listbox" aria-label="Conversations" className="grid gap-1">
              {CONVERSATIONS.map((item, index) => <button key={item.customer} type="button" role="option" aria-selected={conversationIndex === index} onClick={() => setConversationIndex(index)} className={`rounded-lg border p-3 text-left transition ${conversationIndex === index ? "border-[#B4101D]/35 bg-[#B4101D]/[0.08]" : "border-transparent hover:bg-white/[0.035]"}`}><span className="flex items-center justify-between gap-2"><b className="font-grotesk text-[9px] text-[#d3545d]">{item.channel}</b><time className="font-grotesk text-[8px] text-white/35">{item.time}</time></span><strong className="mt-2 block font-grotesk text-[10px] font-medium text-white/80">{item.customer}</strong><span className="mt-1 block font-grotesk text-[8px] text-white/40">{item.status}</span></button>)}
            </div>
          </Panel>
          <Panel title={conversation.customer} action={<span className="rounded-full border border-emerald-400/20 px-2.5 py-1 font-grotesk text-[8px] text-emerald-300/70">{conversation.status}</span>}>
            <div className="mb-4 flex items-center justify-between border-b border-white/[0.07] pb-3"><span className="font-grotesk text-[9px] text-white/40">{conversation.channel} · {conversation.time}</span><span className="font-grotesk text-[8px] text-white/35">AI disclosed · consent verified</span></div>
            <ol aria-live="polite" className="forge-inner-scroll grid max-h-[360px] gap-3 overflow-y-auto pr-6">{conversation.messages.map(([sender, message], index) => <li key={`${sender}-${index}`} className={`max-w-[88%] rounded-lg border px-3 py-2.5 font-grotesk text-[10px] leading-5 ${sender === "Customer" ? "border-white/[0.08] bg-white/[0.035] text-white/70" : sender === "System" ? "mx-auto border-transparent bg-transparent text-center text-[8px] text-white/35" : "ml-auto border-[#B4101D]/20 bg-[#B4101D]/[0.08] text-white/75"}`}><small className="mb-1 block text-[8px] text-white/35">{sender}</small>{message}</li>)}
              {taken && <li className="mx-auto rounded border border-amber-400/15 px-3 py-2 font-grotesk text-center text-[8px] text-amber-200/65">You took over. Auto Forge stopped replying in this conversation.</li>}
            </ol>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4"><button type="button" disabled={taken} onClick={() => setTakenOver((current) => ({ ...current, [conversationIndex]: true }))} className="rounded-md border border-white/15 px-3 py-2 font-grotesk text-[9px] text-white/65 hover:border-[#B4101D]/60 hover:text-white disabled:text-emerald-300/60">{taken ? "You are handling this" : "Take over conversation"}</button><span className="max-w-sm font-grotesk text-[8px] leading-4 text-white/35">Transcript and recording are kept for your records.</span></div>
          </Panel>
        </div>
        <Panel title="Conversation volume by hour"><TrendChart viewId="inbox" title="Conversation volume" unit="" /></Panel>
        <SampleNote />
      </>
    );
  };

  const renderService = () => (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <MetricCard label="Repair orders today" value="61" note="9 booked by AI overnight" color={CHART_COLORS.green} />
        <MetricCard label="Lane utilization" value="88%" note="Target 90%" color={CHART_COLORS.gold} />
        <MetricCard label="Hours sold per repair order" value="2.4" note="+0.2 vs last month" color={CHART_COLORS.blue} />
        <MetricCard label="Declined work follow-up" value="$18.4K" note="Open now · 3 touchpoints each" color={CHART_COLORS.orange} />
        <MetricCard label="Customers who return" value="61%" note="Service retention · 12 months" color={CHART_COLORS.purple} />
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(300px,0.8fr)]">
        <Panel title="Predictive maintenance" action={<span className="rounded-full border border-white/10 px-2 py-1 font-grotesk text-[8px] text-white/40">118 customers this week</span>}>
          <DataTable columns={["Vehicle", "Likely need", "Chance in 30 days", "Est. repair", "Action"]} rows={PREDICTIVE_SERVICE.map(([vehicle, need, chance, estimate], index) => [vehicle, need, <span key={`chance-${vehicle}`} className="inline-flex items-center gap-2"><i className="h-1.5 w-12 overflow-hidden rounded bg-white/10"><i className="block h-full rounded bg-[#B4101D]" style={{ width: `${chance}%` }} /></i>{chance}%</span>, estimate, <button key={`contact-${vehicle}`} type="button" onClick={() => doneAction(`service-contact-${index}`)} className="rounded border border-white/15 px-2 py-1 font-grotesk text-[8px] text-white/60">{completedActions[`service-contact-${index}`] ? "Queued" : "Contact"}</button>])} />
          <p className="mt-4 font-grotesk text-[9px] leading-4 text-white/35">Built from mileage, service history, VIN-level data and, where owners allow it, connected-vehicle signals. Customers approve every repair.</p>
        </Panel>
        <Panel title="Bay load today">
          <BarList rows={SERVICE_BAYS.map(([label, detail, value]) => ({ label, detail, value, display: `${value}%`, color: value > 95 ? "#ff5a5a" : value > 85 ? CHART_COLORS.gold : CHART_COLORS.green }))} suffix="%" maxValue={100} />
        </Panel>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Panel title="Appointments by hour"><BarList rows={["7:00", "8:00", "9:00", "10:00", "11:00", "12:00", "1:00", "2:00", "3:00", "4:00"].map((label, index) => ({ label, value: [3, 5, 6, 6, 5, 4, 5, 6, 5, 3][index], display: `${[3, 5, 6, 6, 5, 4, 5, 6, 5, 3][index]} appointments`, color: index === 2 || index === 3 ? CHART_COLORS.gold : CHART_COLORS.blue }))} /><p className="mt-4 font-grotesk text-[9px] leading-4 text-white/35">The 9:00 and 10:00 hours are full. ForgeVoice now offers 1:00 or 2:00 first.</p></Panel>
        <Panel title="Capacity and service trend"><TrendChart viewId="service" title="Service lane utilization" unit="" /></Panel>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2"><Panel title="Parts and warranty"><ActionList viewId="service" completed={completedActions} onAction={doneAction} /></Panel><Panel title="Turn a repair order into a sale"><p className="mb-3 font-grotesk text-[9px] leading-4 text-white/40">At write-up, ForgeService checks the vehicle against book value and loan balance.</p><ActionList viewId="service" completed={completedActions} onAction={doneAction} /></Panel></div>
      <SampleNote />
    </>
  );

  const renderFinance = () => (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5"><MetricCard label="F&I gross per vehicle" value="$1,840" note="+$150 with menu selling" color={CHART_COLORS.green} /><MetricCard label="Product penetration" value="62%" note="Service contract, GAP, tire and wheel" color={CHART_COLORS.blue} /><MetricCard label="Contracts in transit" value="$1.46M" note="49 contracts · 3 over 14 days" color={CHART_COLORS.gold} /><MetricCard label="Average days to fund" value="2.1" note="Target: 3 days" color={CHART_COLORS.green} /><MetricCard label="Portfolio past due 30+ days" value="9.0%" note="Buy here pay here accounts" color="#ff5a5a" /></div>
      <div className="mt-4 grid gap-4 2xl:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.75fr)]">
        <Panel title="Live credit applications"><DataTable columns={["Customer", "Vehicle", "Lakeview", "Summit", "Pioneer", "Coastal", "Northgate"]} rows={[["Marcus R.", "2026 RAV4 XLE", "Approved", "Approved", "Counter", "Pending", "Declined"], ["Elena T.", "Used Telluride SX", "Approved", "Pending", "Pending", "Approved", "Pending"], ["Dwayne M.", "F-150 Lariat", "Stips", "Approved", "Approved", "Declined", "Pending"]]} /><p className="mt-4 font-grotesk text-[9px] leading-4 text-white/35">Applications go only to lenders that fit the deal, in your priority order. Adverse action notices are created when needed.</p></Panel>
        <Panel title="Contracts in transit by age"><DonutChart center="49" subtitle="contracts" parts={[["0 to 3 days", 27, CHART_COLORS.green], ["4 to 7 days", 13, CHART_COLORS.blue], ["8 to 14 days", 6, CHART_COLORS.gold], ["Over 14 days", 3, "#ff5a5a"]].map(([label, value, color]) => ({ label, value, color }))} /></Panel>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2"><Panel title="Lender scorecard"><DataTable columns={["Lender", "Approval rate", "Days to fund", "Average buy rate"]} rows={LENDERS} /><p className="mt-3 font-grotesk text-[9px] text-white/35">Lender names are fictional. Scores update with every decision.</p></Panel><Panel title="F&I menu performance"><BarList rows={[["Service contract", 41, CHART_COLORS.green], ["GAP", 33, CHART_COLORS.blue], ["Tire and wheel", 22, CHART_COLORS.gold], ["Appearance", 14, CHART_COLORS.purple], ["Key replacement", 18, "#c4cad4"]].map(([label, value, color]) => ({ label, value, display: `${value}%`, color }))} maxValue={100} /></Panel></div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2"><Panel title="In-house loan portfolio"><DonutChart center="$5.8M" subtitle="balance" parts={[["Current", 76, CHART_COLORS.green], ["1 to 29 days", 15, CHART_COLORS.blue], ["30 to 59 days", 5, CHART_COLORS.gold], ["60+ days", 4, "#ff5a5a"]].map(([label, value, color]) => ({ label, value, display: `${value}%`, color }))} /></Panel><Panel title="Funding checklist"><ActionList viewId="finance" completed={completedActions} onAction={doneAction} /></Panel></div>
      <SampleNote />
    </>
  );

  const renderMarketing = () => (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5"><MetricCard label="Website visitors, 30 days" value="48,200" note="+11% vs prior period" color={CHART_COLORS.blue} /><MetricCard label="Cars sold from marketing" value="366" note="Tracked from click or call to deal" color={CHART_COLORS.green} /><MetricCard label="Marketing cost per sale" value="$111" note="Goal: under $150" color={CHART_COLORS.gold} /><MetricCard label="Google rating" value="4.7" note="38 new reviews this month" color={CHART_COLORS.orange} /><MetricCard label="Seen in AI answers" value="41%" note="Share of local questions that name you" color={CHART_COLORS.purple} /></div>
      <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(300px,0.7fr)]"><Panel title="Return by channel"><DataTable columns={["Channel", "Spend, 30 days", "Sales", "Cost per sale"]} rows={CHANNELS.map(([channel, spend, sales, cost]) => [channel, spend, sales, cost])} onRowClick={(row) => setSelectedSource(row[0])} /><p className="mt-4 font-grotesk text-[9px] leading-4 text-white/40">{selectedSource ? `${selectedSource} selected for campaign review.` : "Marketplace spend was cut by $3,200 this week and moved to paid search, where the sample cost per sale is $104."}</p></Panel><Panel title="Vehicle page coverage"><DonutChart center="72%" subtitle="complete" parts={[["Complete: 40+ photos, description, price", 236, CHART_COLORS.green], ["Missing description", 58, CHART_COLORS.gold], ["Few photos", 36, "#ff5a5a"]].map(([label, value, color]) => ({ label, value, color }))} /></Panel></div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2"><Panel title="Marketing performance trend"><TrendChart viewId="marketing" title="Marketing performance" unit="" /></Panel><Panel title="Search and AI visibility"><BarList rows={[["Map pack ranking for “used cars near me”", 3, CHART_COLORS.green], ["Pages with vehicle structured data", 96, CHART_COLORS.blue], ["Assistant crawlers can read the site", 100, CHART_COLORS.purple], ["Directory listings consistent", 88, CHART_COLORS.gold]].map(([label, value, color]) => ({ label, value, display: String(value), color }))} maxValue={100} /></Panel></div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2"><Panel title="Social calendar, this week"><DataTable columns={["Day", "Draft", "Format", "Action"]} rows={[["Today", "Delivery photo: a new Tacoma owner", "Reel", completedActions["marketing-0"] ? "Approved" : "Approve"], ["Thu", "Used SUV spotlight: 2022 Telluride", "Photo set", completedActions["marketing-1"] ? "Approved" : "Approve"], ["Fri", "Service tip: why brakes squeal", "Video", "Approve"], ["Sat", "Weekend sales event with real offers", "Story", "Approve"], ["Sun", "Local school fundraiser", "Photo", "Approve"]]} onRowClick={(_, index) => doneAction(`marketing-${index}`)} /></Panel><Panel title="Reviews"><ActionList viewId="marketing" completed={completedActions} onAction={doneAction} /></Panel></div>
      <SampleNote />
    </>
  );

  const renderBooks = () => (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5"><MetricCard label="Deals posted today" value="41" note="2 variances flagged for review" color={CHART_COLORS.green} /><MetricCard label="Bills awaiting approval" value="$18,420" note="12 bills across 4 departments" color={CHART_COLORS.gold} /><MetricCard label="Reconciliations complete" value="8 / 9" note="One bank feed open" color={CHART_COLORS.blue} /><MetricCard label="Commission statements" value="14" note="Ready for review" color={CHART_COLORS.purple} /><MetricCard label="Floorplan balance" value="$8.42M" note="330 units · 7.75% sample rate" color={CHART_COLORS.orange} /></div>
      <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(300px,0.7fr)]"><Panel title="Gross and cash flow"><TrendChart viewId="books" title="Cash and gross flow" /></Panel><Panel title="Payables by department"><BarList rows={[["Sales", 42, CHART_COLORS.blue], ["Service", 68, CHART_COLORS.green], ["Parts", 54, CHART_COLORS.gold], ["Facilities", 24, CHART_COLORS.purple], ["Marketing", 18, CHART_COLORS.orange]].map(([label, value, color]) => ({ label, value, display: `$${value}K`, color }))} /></Panel></div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2"><Panel title="Bills awaiting approval"><DataTable columns={["Vendor", "Department", "Amount", "Due", "Status"]} rows={[["Metro Parts Supply", "Parts", "$6,420", "Today", "Matched"], ["Northside Utilities", "Facilities", "$3,180", "Dec 4", "Review"], ["Digital Reach Media", "Marketing", "$4,800", "Dec 5", "Matched"], ["Fleet Clean Services", "Service", "$2,140", "Dec 6", "Review"]]} onRowClick={(row, index) => doneAction(`books-bill-${index}`)} /><p className="mt-3 font-grotesk text-[9px] text-emerald-300/70">{statusMessage}</p></Panel><Panel title="Accounting checklist"><ActionList viewId="books" completed={completedActions} onAction={doneAction} /></Panel></div>
      <SampleNote />
    </>
  );

  const renderCompliance = () => (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5"><MetricCard label="Deal jackets complete" value="97.6%" note="3 deals missing items" color={CHART_COLORS.gold} /><MetricCard label="Contacts with consent" value="100%" note="Texts, calls and email checked every time" color={CHART_COLORS.green} /><MetricCard label="Open recalls on lot" value="6" note="Stop-sale holds applied automatically" color="#ff5a5a" /><MetricCard label="People with admin access" value="4" note="Last review: 12 days ago" color={CHART_COLORS.blue} /><MetricCard label="AI actions this week" value="2,184" note="Logged and reversible where possible" color={CHART_COLORS.purple} /></div>
      <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)]"><Panel title="Deal jacket audit" action={<span className="rounded-full border border-white/10 px-2 py-1 font-grotesk text-[8px] text-white/40">Audit run 6:10 am</span>}><DataTable columns={["Deal", "Customer", "Missing", "Owner"]} rows={[["22814", "Dwayne M.", "Signature on buyer’s order", "F&I"], ["22809", "Elena T.", "Odometer statement", "Sales"], ["22806", "Jenna S.", "Proof of insurance", "F&I"], ["22801", "Victor D.", "OFAC check not recorded", "Controller"]]} onRowClick={(row) => setStatusMessage(`Audit item selected: deal ${row[0]}`)} /><p className="mt-3 font-grotesk text-[9px] text-emerald-300/70">{statusMessage}</p></Panel><Panel title="Compliance score trend"><TrendChart viewId="compliance" title="Deal jacket completion" unit="" /></Panel></div>
      <div className="mt-4 grid gap-4 xl:grid-cols-3"><Panel title="Consent and calling rules"><ul className="grid gap-3">{["Texts only with recorded consent", "Calls only 8 am to 9 pm local time", "Do-not-call list checked on every dial", "AI discloses itself at the start of every call and chat", "Recording notices in two-party consent states"].map((rule) => <li key={rule} className="flex gap-2.5 font-grotesk text-[9px] leading-4 text-white/55"><i className="mt-0.5 grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border border-emerald-400/30 text-[8px] text-emerald-300">✓</i>{rule}</li>)}</ul></Panel><Panel title="Access"><DataTable columns={["Role", "People", "Sign-in"]} rows={[["Owner and GM", "2", "MFA"], ["Managers", "7", "MFA"], ["Sales and BDC", "24", "SSO"], ["Service", "19", "SSO"], ["Vendors", "3", "Limited"]]} /></Panel><Panel title="Recent audit log"><ul className="divide-y divide-white/[0.06]">{[["10:42", "Andre P.", "Approved discount of $400 on deal 22816"], ["10:31", "Forge AI", "Repriced 6 used units within limit"], ["10:12", "Controller", "Approved 4 bills"], ["9:58", "Forge AI", "Sent 22 payment reminders"], ["9:40", "GM", "Changed lender priority"]].map(([time, actor, action]) => <li key={time} className="grid grid-cols-[36px_58px_1fr] gap-2 py-3 font-grotesk text-[8px] leading-4"><time className="text-white/30">{time}</time><b className="text-white/55">{actor}</b><span className="text-white/45">{action}</span></li>)}</ul></Panel></div>
      <SampleNote />
    </>
  );

  const renderAsk = () => {
    const prompts = ["Which cars should I wholesale?", "Where do my best leads come from?", "How is the month pacing?", "What is floorplan costing me?", "Which service customers are due?", "Which lender should I use?"];
    return (
      <>
        <div className="grid gap-3 sm:grid-cols-3"><MetricCard label="Store data" value="Connected" note="Fictional 3-rooftop sample" color={CHART_COLORS.green} /><MetricCard label="Engines" value="10" note="One shared operating picture" color={CHART_COLORS.blue} /><MetricCard label="Morning briefing" value="6:00 am" note="Updated daily in this demo" color={CHART_COLORS.purple} /></div>
        <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(300px,0.7fr)]">
          <Panel title="Ask about your store">
            <p className="mb-4 font-grotesk text-[9px] leading-4 text-white/40">Answers use illustrative data and show the suggested source view. No request is sent to an AI service.</p>
            <div className="mb-4 flex flex-wrap gap-2">{prompts.map((prompt) => <button key={prompt} type="button" onClick={() => ask(prompt)} className="rounded-full border border-white/10 px-3 py-2 font-grotesk text-[8px] text-white/50 transition hover:border-[#B4101D]/50 hover:text-white">{prompt}</button>)}</div>
            <form onSubmit={(event) => { event.preventDefault(); ask(askInput); }} className="flex gap-2">
              <label htmlFor="ask-forge-query" className="sr-only">Ask Forge a question</label>
              <input id="ask-forge-query" value={askInput} onChange={(event) => setAskInput(event.target.value)} placeholder="Ask a question about the dealership..." className="min-w-0 flex-1 rounded-md border border-white/10 bg-black/25 px-3 py-3 font-grotesk text-[10px] text-white outline-none placeholder:text-white/30 focus:border-[#B4101D]/60" />
              <button type="submit" className="rounded-md bg-[#B4101D] px-4 font-grotesk text-[9px] font-bold text-white hover:bg-[#d11a2a]">Ask</button>
            </form>
            {askResult && <article className="mt-5 rounded-lg border border-white/[0.08] bg-white/[0.02] p-4"><p className="font-grotesk text-[8px] text-white/30">YOU · {askResult.question}</p><h4 className="mt-4 font-grotesk text-xs font-semibold text-white/85">{askResult.answer[0]}</h4><p className="mt-2 font-grotesk text-[10px] leading-5 text-white/55">{askResult.answer[1]}</p><DataTable columns={askResult.answer[2][0].length === 3 ? ["Measure", "Sample"] : ["Measure", "Value"]} rows={askResult.answer[2]} /><div className="mt-3 flex items-center justify-between gap-3 font-grotesk text-[8px] text-white/35"><span>Source: {askResult.answer[2].at(-1)[1]}</span>{askResult.answer[3] && <a href={`#app-${askResult.answer[3]}`} className="text-[#e35d66] no-underline hover:underline">Open related view →</a>}</div></article>}
          </Panel>
          <Panel title="Example questions"><ul className="divide-y divide-white/[0.06]">{prompts.map((prompt) => <li key={prompt}><button type="button" onClick={() => ask(prompt)} className="flex w-full items-center justify-between gap-3 py-3 text-left font-grotesk text-[9px] text-white/55 hover:text-white"><span>{prompt}</span><span className="text-[#d3545d]">→</span></button></li>)}</ul><p className="mt-4 font-grotesk text-[8px] leading-4 text-white/30">On a live account, answers can reference your own vehicle, customer and deal records with permission controls.</p></Panel>
        </div>
        <SampleNote />
      </>
    );
  };

  const renderAutopilot = () => {
    const engines = ["ForgeIQ", "ForgeLead", "ForgeVoice", "ForgeChat", "ForgeStock", "ForgeDesk", "ForgeFinance", "ForgeService", "ForgeReach", "ForgeBooks", "ForgeGuard"];
    const levels = ["Off", "Suggest", "Ask first", "Act within limits"];
    return (
      <>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"><MetricCard label="Current level" value={autopilotPaused ? "Paused" : "Suggest"} note="Default for new engines" color={CHART_COLORS.gold} /><MetricCard label="Approval limits" value="Active" note="Price, spend and calling hours" color={CHART_COLORS.green} /><MetricCard label="AI actions today" value="396" note="31 handed to staff" color={CHART_COLORS.blue} /><MetricCard label="System switch" value={autopilotPaused ? "Off" : "On"} note="Pause the demo actions anytime" color={autopilotPaused ? "#ff5a5a" : CHART_COLORS.green} /></div>
        <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.6fr)]">
          <Panel title="Autonomy by engine" action={<span className="font-grotesk text-[8px] text-white/35">Each engine has its own setting</span>}>
            <ul className="divide-y divide-white/[0.06]">{engines.map((engine, index) => { const level = autopilotPaused ? "Off" : autonomy[engine] ?? (index === 0 ? "Suggest" : "Off"); return <li key={engine} className="grid gap-3 py-3.5 sm:grid-cols-[120px_1fr] sm:items-center"><div><b className="font-grotesk text-[10px] text-white/75">{engine}</b><p className="mt-1 font-grotesk text-[8px] text-white/35">{level}</p></div><div role="group" aria-label={`${engine} autonomy level`} className="grid grid-cols-2 gap-1 rounded-lg border border-white/[0.07] bg-black/20 p-1 sm:grid-cols-4">{levels.map((option) => <button key={option} type="button" disabled={autopilotPaused} aria-pressed={level === option} onClick={() => setAutonomy((current) => ({ ...current, [engine]: option }))} className={`rounded px-2 py-2 font-grotesk text-[8px] transition ${level === option ? "bg-[#B4101D]/25 text-white" : "text-white/40 hover:text-white/75"} disabled:cursor-not-allowed disabled:opacity-40`}>{option}</button>)}</div></li>; })}</ul>
          </Panel>
          <div className="grid content-start gap-4"><Panel title="Global system switch"><p className="font-grotesk text-[9px] leading-5 text-white/45">Pause all demo automation immediately. Each engine keeps its saved setting and can be resumed here.</p><button type="button" aria-pressed={autopilotPaused} onClick={() => { setAutopilotPaused((paused) => !paused); setStatusMessage(autopilotPaused ? "Demo autopilot resumed." : "All demo automation paused."); }} className={`mt-4 w-full rounded-md border px-4 py-3 font-grotesk text-[9px] font-bold uppercase tracking-wider ${autopilotPaused ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200" : "border-red-400/30 bg-red-500/10 text-red-200"}`}>{autopilotPaused ? "Resume demo engines" : "Pause all engines"}</button><p aria-live="polite" className="mt-3 min-h-3 font-grotesk text-[9px] text-white/45">{statusMessage}</p></Panel><Panel title="Guardrails"><ul className="grid gap-3">{["Price floors and maximum discounts", "Spend caps and campaign approvals", "Calling hours and consent checks", "Credit and identity checks", "Manager approval for exceptions", "Every action logged with its reason"].map((guard) => <li key={guard} className="flex gap-2 font-grotesk text-[9px] text-white/55"><i className="text-emerald-300">✓</i>{guard}</li>)}</ul></Panel><Panel title="Recent control changes"><ul className="divide-y divide-white/[0.06]">{[["10:42", "GM", "Reviewed price guardrail"], ["10:31", "ForgeStock", "Suggested six used-vehicle price changes"], ["9:58", "Controller", "Approved bill review workflow"]].map(([time, actor, detail]) => <li key={time} className="grid grid-cols-[38px_55px_1fr] gap-2 py-3 font-grotesk text-[8px] text-white/45"><span>{time}</span><b>{actor}</b><span>{detail}</span></li>)}</ul></Panel></div>
        </div>
        <SampleNote />
      </>
    );
  };

  const renderGeneric = () => {
    const title = header.intro.replace(/\.$/, "");
    const summary = {
      title,
      chart: viewId === "books" ? "Cash and gross flow" : "Performance trend",
      panels: ["Department performance", "Work queue", "Recent activity"],
    };
    return (
      <>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{["Gross profit, month to date", "Units sold, month to date", "Open tasks", "Handled by AI today"].map((label, index) => <MetricCard key={label} label={label} value={["$428K", "71", "18", "396"][index]} note={["Pace $1.17M vs goal $1.20M", "Pace 194 vs goal 200", "Across your selected rooftop", "31 handed to staff"][index]} color={[CHART_COLORS.orange, CHART_COLORS.blue, CHART_COLORS.gold, CHART_COLORS.purple][index]} />)}</div>
        <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(300px,0.7fr)]"><Panel title={summary.chart}><TrendChart viewId={viewId} title={summary.chart} /></Panel><Panel title="Priority actions"><ActionList viewId={viewId} completed={completedActions} onAction={doneAction} /></Panel></div>
        <div className="mt-4 grid gap-4 xl:grid-cols-2"><Panel title={summary.panels[0]}><BarList rows={[["New vehicles", 74, CHART_COLORS.blue], ["Used vehicles", 98, CHART_COLORS.gold], ["Finance and insurance", 58, CHART_COLORS.green], ["Service", 132, CHART_COLORS.orange]].map(([label, value, color]) => ({ label, value, display: `$${value}K`, color }))} /></Panel><Panel title={summary.panels[1]}><DataTable columns={["Task", "Owner", "Priority", "Status"]} rows={[["Review aged inventory", "Sales manager", "High", "Needs review"], ["Complete deal jackets", "F&I", "Medium", "In progress"], ["Approve campaign copy", "Marketing", "Low", "Ready"]]} onRowClick={(row) => setStatusMessage(`${row[0]} selected.`)} /><p aria-live="polite" className="mt-3 min-h-3 font-grotesk text-[9px] text-white/45">{statusMessage}</p></Panel></div>
        <SampleNote />
      </>
    );
  };

  let content;
  switch (viewId) {
    case "command": content = renderCommand(); break;
    case "lot": content = renderLot(); break;
    case "leads": content = renderLeads(); break;
    case "inbox": content = renderInbox(); break;
    case "service": content = renderService(); break;
    case "finance": content = renderFinance(); break;
    case "marketing": content = renderMarketing(); break;
    case "books": content = renderBooks(); break;
    case "compliance": content = renderCompliance(); break;
    case "ask": content = renderAsk(); break;
    case "autopilot": content = renderAutopilot(); break;
    default: content = renderGeneric();
  }

  return (
    <div className="mx-auto max-w-[1640px] p-4 md:p-6 xl:p-8">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-bebas text-3xl tracking-wide text-white md:text-4xl">{header.intro}</h2>
          <p className="mt-2 max-w-3xl font-grotesk text-[10px] leading-5 text-white/40">{header.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {["Today", "Week to date", "Month to date"].map((item) => <button key={item} type="button" aria-pressed={period === item} onClick={() => setPeriod(item)} className={`rounded-md border px-3 py-2 font-grotesk text-[8px] ${period === item ? "border-[#B4101D]/45 bg-[#B4101D]/10 text-white" : "border-white/10 text-white/40 hover:text-white"}`}>{item}</button>)}
        </div>
      </div>
      {content}
      <p className="mt-2 font-grotesk text-[8px] text-white/25">Viewing: {period} · {rooftop} · All dashboard data is illustrative sample data.</p>
    </div>
  );
}
