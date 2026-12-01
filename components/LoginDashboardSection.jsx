"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import LoginLotBackground from "@/components/LoginLotBackground";
import DashboardViews from "@/components/DashboardViews";

const VIEWS = [
  ["command", "Command center", "ForgeIQ"],
  ["lot", "Lot and inventory", "ForgeStock"],
  ["leads", "Leads and sales", "ForgeLead"],
  ["inbox", "Calls and chat", "ForgeVoice"],
  ["service", "Service and parts", "ForgeService"],
  ["finance", "Finance and lenders", "ForgeFinance"],
  ["marketing", "Marketing", "ForgeReach"],
  ["books", "Accounting", "ForgeBooks"],
  ["compliance", "Compliance", "ForgeGuard"],
  ["ask", "Ask Forge", "ForgeIQ"],
  ["autopilot", "Autopilot controls", "ForgeGuard"],
];

const ROLE_HOME = {
  gm: "command",
  controller: "books",
  service: "service",
  bdc: "inbox",
  fi: "finance",
};

const ROLE_LABELS = {
  gm: "General manager",
  controller: "Controller",
  service: "Service director",
  bdc: "BDC manager",
  fi: "F&I director",
};

const VIEW_SUMMARIES = {
  command: {
    intro: "Good morning. Here is the store at a glance.",
    metrics: [
      ["Gross profit, month to date", "$428K", "Pace $1.17M vs goal $1.20M"],
      ["Units sold, month to date", "71", "Pace 194 vs goal 200"],
      ["Fixed ops gross, month to date", "$198K", "+4% vs last month"],
      ["Floorplan interest per day", "$3,248", "330 units on the lot"],
      ["Average days in stock", "56", "28 units over 60 days"],
      ["Handled by AI today", "396", "31 handed to staff"],
    ],
    panel: "Your five actions today",
    detail:
      "Wholesale aged units, review vehicles sitting over market, call customers due for service, clear lender stipulations, and approve this week’s social posts.",
  },
  lot: {
    intro: "Every vehicle, rooftop, row and next action.",
    metrics: [
      ["Unsold vehicles", "330", "Across three rooftops"],
      ["Average days in stock", "56", "28 over 60 days"],
      ["In recon", "35", "Six past target"],
      ["Floorplan interest per day", "$3,248", "7.75% annual rate"],
    ],
    panel: "Inventory actions",
    detail:
      "Filter and review aged, recon, new, used and over-market units. The public lot map includes the interactive vehicle filters and inventory search.",
  },
  leads: {
    intro: "Every inquiry captured, scored and owned.",
    metrics: [
      ["New leads today", "84", "14 marked hot"],
      ["Answered in one minute", "97%", "Target 95%"],
      ["Appointments set", "26", "18 sales, 8 service"],
      ["Lead-to-sale conversion", "12.8%", "+2.1 pts"],
    ],
    panel: "Lead follow-up queue",
    detail:
      "Hot leads are routed to available sales representatives. Follow-up tasks include customer intent, vehicle of interest and the recommended next step.",
  },
  inbox: {
    intro: "Calls and conversations, in one shared inbox.",
    metrics: [
      ["Calls answered", "31", "Opening rush"],
      ["Messages waiting", "8", "Three need a person"],
      ["Appointments booked", "18", "Today"],
      ["Average response", "42 sec", "Across channels"],
    ],
    panel: "Recent conversation",
    detail:
      "A shopper asked about a used RAV4. ForgeChat answered in seconds, confirmed availability and booked a test drive. A manager can take over any conversation.",
  },
  service: {
    intro: "Fill the lane and keep every repair moving.",
    metrics: [
      ["Repair orders today", "61", "Nine more than forecast"],
      ["Predicted service needs", "47", "Brake service this month"],
      ["Lane utilization", "88%", "Target 85%"],
      ["Parts staged", "11", "For tomorrow’s schedule"],
    ],
    panel: "Service opportunities",
    detail:
      "Predictive outreach, declined-work follow-up, bay capacity and parts availability are brought together for the service team.",
  },
  finance: {
    intro: "Rank lender decisions and move contracts to funding.",
    metrics: [
      ["Applications today", "19", "Five lenders connected"],
      ["Approvals received", "14", "Average 4 minutes"],
      ["Contracts in transit", "7", "Three need follow-up"],
      ["F&I gross per unit", "$1,684", "+$150 model lift"],
    ],
    panel: "Funding follow-up",
    detail:
      "Stipulations, contract status, lender responses and payment reminders appear in a single workflow, with exceptions routed to the right person.",
  },
  marketing: {
    intro: "Connect spend, inventory and sold deals.",
    metrics: [
      ["Active campaigns", "18", "Across search and social"],
      ["Cost per sale", "$412", "Down 8% this month"],
      ["Posts awaiting review", "4", "Two delivery photos"],
      ["New reviews", "38", "4.7 average rating"],
    ],
    panel: "Marketing actions",
    detail:
      "Vehicle ads follow live inventory, campaign budgets are compared by cost per sale, and social content waits for your approval when required.",
  },
  books: {
    intro: "Reconcile the store and see what is ready to post.",
    metrics: [
      ["Deals posted today", "41", "Two variances flagged"],
      ["Bills awaiting approval", "12", "$18,420 total"],
      ["Reconciliations complete", "8 / 9", "One bank feed open"],
      ["Commission statements", "14", "Ready for review"],
    ],
    panel: "Accounting checklist",
    detail:
      "Deal posting, bills, floorplan, inventory and bank feeds retain an audit trail. Payments and postings still follow the approval rules you set.",
  },
  compliance: {
    intro: "Consent, disclosure and audit trails in one place.",
    metrics: [
      ["Open audit items", "3", "Assigned to managers"],
      ["Consent status", "Verified", "Calls and messages"],
      ["Deal jacket checks", "98%", "This month"],
      ["Policy exceptions", "2", "Both awaiting review"],
    ],
    panel: "Compliance watch list",
    detail:
      "Missing documents, calling consent, identity checks and advertising disclosures are flagged for a person to review.",
  },
  ask: {
    intro: "Ask Forge about your store in plain English.",
    metrics: [
      ["Store data", "Connected", "Sample dealership group"],
      ["Rooftops", "3", "Combined or individual views"],
      ["Engines", "10", "One shared operating picture"],
      ["Briefing", "6:00 am", "Updated daily"],
    ],
    panel: "Try a question",
    detail:
      "Which cars should I wholesale? · Where do my best leads come from? · How is the month pacing?",
  },
  autopilot: {
    intro: "Choose how much each engine does on its own.",
    metrics: [
      ["Current level", "Suggest", "Default for new engines"],
      ["Approval limits", "Active", "Price, spend and hours"],
      ["AI actions today", "396", "31 handed to staff"],
      ["System switch", "On", "Can be paused anytime"],
    ],
    panel: "Autopilot controls",
    detail:
      "Set each engine to off, suggest, ask first or act within limits. Calls and texts follow your consent rules, and out-of-policy actions require review.",
  },
};

function currentHash() {
  return window.location.hash.slice(1);
}

export default function LoginDashboardSection() {
  const [route, setRoute] = useState("");
  const [role, setRole] = useState("gm");
  const [email, setEmail] = useState("gm@harborcity.example");
  const [password, setPassword] = useState("demo-only");
  const [error, setError] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const [rooftop, setRooftop] = useState("All rooftops");
  const isDemoRoute = route === "login" || route.startsWith("app-");

  useEffect(() => {
    const updateRoute = () => setRoute(currentHash());
    updateRoute();
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);

  useEffect(() => {
    if (!isDemoRoute) return undefined;

    const root = document.documentElement;
    const body = document.body;
    const originalRootOverflow = root.style.overflow;
    const originalBodyOverflow = body.style.overflow;
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";

    return () => {
      root.style.overflow = originalRootOverflow;
      body.style.overflow = originalBodyOverflow;
    };
  }, [isDemoRoute]);

  const viewId = route.startsWith("app-") ? route.slice(4) : "";
  const activeView = VIEWS.find(([id]) => id === viewId) ?? VIEWS[0];
  const summary = VIEW_SUMMARIES[activeView[0]];
  const openApp = (view = ROLE_HOME[role]) => {
    window.location.hash = `app-${view}`;
  };
  const signIn = (event) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim()) || password.length < 4) {
      setError("Enter a valid email and a password with at least 4 characters.");
      return;
    }
    setError("");
    setSigningIn(true);
    window.setTimeout(() => {
      setSigningIn(false);
      openApp();
    }, 350);
  };

  if (route === "login") {
    return (
      <div data-lenis-prevent className="forge-inner-scroll fixed inset-0 z-[1200] grid min-h-dvh place-items-center overflow-y-auto bg-[#07080b] px-4 py-8 text-white">
        <LoginLotBackground />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(7,8,11,0.96)_0%,rgba(7,8,11,0.82)_38%,rgba(7,8,11,0.25)_72%,rgba(7,8,11,0.55)_100%)]" />
        <div className="relative z-[2] mx-auto flex w-full max-w-[1080px] flex-wrap items-center justify-between gap-10">
          <form
            onSubmit={signIn}
            className="grid w-full max-w-[440px] gap-5 rounded-2xl border border-white/15 bg-[rgba(10,12,17,0.88)] p-6 shadow-2xl backdrop-blur-[18px] md:p-9"
          >
            <a href="#hero" aria-label="Back to the Auto Forge website" className="flex items-center gap-3 no-underline">
              <span className="grid h-10 w-10 place-items-center rounded border border-[#B4101D]/40 font-bebas text-xl text-[#e35d66]">AF</span>
              <span className="font-bebas text-lg tracking-[0.12em]">AUTO FORGE<small className="mt-1 block font-grotesk text-[9px] tracking-[0.3em] text-white/40">LLC</small></span>
            </a>
            <div>
              <h1 className="font-bebas text-3xl tracking-wide">Sign in to your dealership</h1>
              <p className="mt-2 font-grotesk text-xs leading-5 text-white/50">
                This is a demo. Any valid email and password with at least 4 characters will work; all dashboard data is sample data.
              </p>
            </div>
            <label className="grid gap-2 font-grotesk text-xs text-white/65">
              Work email
              <input
                type="email"
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="rounded border border-white/15 bg-black/30 px-3 py-3 text-white outline-none focus:border-[#B4101D]"
              />
            </label>
            <label className="grid gap-2 font-grotesk text-xs text-white/65">
              Password
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="rounded border border-white/15 bg-black/30 px-3 py-3 text-white outline-none focus:border-[#B4101D]"
              />
            </label>
            <label className="grid gap-2 font-grotesk text-xs text-white/65">
              View the dashboard as
              <select
                value={role}
                onChange={(event) => setRole(event.target.value)}
                className="rounded border border-white/15 bg-[#101014] px-3 py-3 text-white outline-none focus:border-[#B4101D]"
              >
                {Object.entries(ROLE_LABELS).map(([id, label]) => (
                  <option key={id} value={id}>{label}</option>
                ))}
              </select>
            </label>
            <p aria-live="assertive" className="min-h-4 font-grotesk text-xs text-[#ff858c]">{error}</p>
            <button type="submit" disabled={signingIn} className="rounded bg-[#B4101D] px-4 py-3 font-grotesk text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#d11a2a] disabled:opacity-60">
              {signingIn ? "Signing in..." : "Sign in"}
            </button>
            <button
              type="button"
              onClick={() => setError("Single sign-on is configured per dealership on live accounts. Use the demo sign-in here.")}
              className="rounded border border-white/20 px-4 py-3 font-grotesk text-xs text-white/70 transition hover:border-white/40 hover:text-white"
            >
              Continue with single sign-on
            </button>
            <div className="flex items-center gap-3 font-grotesk text-[10px] text-white/35"><i className="h-px flex-1 bg-white/10" />or<i className="h-px flex-1 bg-white/10" /></div>
            <button type="button" onClick={() => openApp()} className="rounded border border-white/20 px-4 py-3 font-grotesk text-xs text-white/70 transition hover:border-[#B4101D]/70 hover:text-white">
              Skip sign-in and open the demo
            </button>
            <p className="font-grotesk text-[10px] leading-5 text-white/40">
              Dealer: Harbor City Auto Group, a fictional group of three rooftops.{" "}
              <a href="#hero" className="text-[#e35d66] underline">Back to the website</a>
            </p>
          </form>

          <ul className="flex flex-wrap gap-6 rounded-xl border border-white/10 bg-black/40 p-5 md:mt-auto">
            {[["330", "vehicles on a live 3D lot"], ["10", "engines, one dashboard"], ["11", "views to explore"]].map(([value, label]) => (
              <li key={value} className="grid gap-1">
                <b className="font-bebas text-3xl text-[#d3545d]">{value}</b>
                <span className="max-w-[14ch] font-grotesk text-[10px] text-white/50">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  if (route.startsWith("app-")) {
    return (
      <div data-lenis-prevent className="fixed inset-0 z-[1200] flex h-[100dvh] min-h-0 w-full overflow-hidden bg-[#050507] text-white">
        <aside className="hidden h-full w-[250px] shrink-0 flex-col border-r border-white/10 bg-[#09090b] p-4 lg:flex">
          <a href="#hero" className="mb-6 flex items-center gap-3 px-2 py-2 no-underline">
            <span className="grid h-9 w-9 place-items-center rounded border border-[#B4101D]/40 font-bebas text-[#e35d66]">AF</span>
            <span className="font-bebas tracking-wider">AUTO FORGE<small className="mt-1 block font-grotesk text-[9px] text-white/40">LLC</small></span>
          </a>
          <nav aria-label="Dashboard navigation" className="forge-inner-scroll min-h-0 flex-1 space-y-5 overflow-y-auto pr-2">
            {[
              ["Overview", VIEWS.slice(0, 1).concat(VIEWS.slice(9, 10))],
              ["Operate", VIEWS.slice(1, 6)],
              ["Grow and run", VIEWS.slice(6, 8)],
              ["Control", VIEWS.slice(8, 9).concat(VIEWS.slice(10))],
            ].map(([group, entries]) => (
              <div key={group}>
                <p className="mb-2 px-2 font-grotesk text-[9px] uppercase tracking-[0.2em] text-white/35">{group}</p>
                <div className="grid gap-1">
                  {entries.map(([id, label]) => (
                    <a key={id} href={`#app-${id}`} aria-current={viewId === id ? "page" : undefined} className={`rounded px-3 py-2.5 font-grotesk text-xs no-underline transition ${viewId === id ? "bg-[#B4101D]/15 text-white" : "text-white/50 hover:bg-white/[0.04] hover:text-white"}`}>
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </nav>
          <div className="mt-4 border-t border-white/10 pt-4">
            <p className="font-grotesk text-xs text-white/75">Harbor City Auto Group</p>
            <p className="mt-1 font-grotesk text-[10px] text-white/40">{ROLE_LABELS[role]}</p>
            <a href="#login" className="mt-3 inline-block font-grotesk text-xs text-[#e35d66] no-underline">Sign out</a>
          </div>
        </aside>

        <main id="dashboard-scroll" data-lenis-prevent className="forge-inner-scroll relative h-full min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain">
          <header className="sticky top-0 z-10 flex min-h-16 flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#080809]/90 px-5 py-3 backdrop-blur-xl md:px-8">
            <div>
              <h1 className="font-bebas text-xl tracking-wide">{activeView[1]}</h1>
              <span className="font-grotesk text-[9px] uppercase tracking-[0.16em] text-[#d3545d]">{activeView[2]}</span>
            </div>
            <div className="flex items-center gap-3">
              <label className="sr-only" htmlFor="demo-rooftop">Rooftop</label>
              <select id="demo-rooftop" value={rooftop} onChange={(event) => setRooftop(event.target.value)} className="rounded border border-white/15 bg-[#101014] px-3 py-2 font-grotesk text-[10px] text-white/70">
                {["All rooftops", "Harbor City Motors", "Harbor City Pre-Owned", "Harbor City Value Auto"].map((item) => <option key={item}>{item}</option>)}
              </select>
              <a href="#login" className="rounded border border-white/15 px-3 py-2 font-grotesk text-[10px] text-white/60 no-underline hover:text-white">Sign out</a>
            </div>
          </header>

          <DashboardViews viewId={activeView[0]} rooftop={rooftop} summary={summary} />
          <nav aria-label="Dashboard views" className="forge-inner-scroll sticky bottom-0 flex gap-2 overflow-x-auto border-t border-white/10 bg-[#080809]/95 p-3 lg:hidden">
            {VIEWS.map(([id, label]) => (
              <a key={id} href={`#app-${id}`} className={`shrink-0 rounded px-3 py-2 font-grotesk text-[10px] no-underline ${viewId === id ? "bg-[#B4101D]/20 text-white" : "text-white/50"}`}>{label}</a>
            ))}
          </nav>
        </main>
      </div>
    );
  }

  return null;
}

export function LoginShowcaseSection() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="inside" className="relative isolate overflow-hidden bg-[#f7f7f8] px-6 py-24 text-[#111113] md:px-12 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_46%,rgba(180,16,29,0.06),transparent_48%)]" />
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {[[8,18,17,28],[20,70,29,58],[38,12,47,22],[55,82,64,69],[75,22,83,34],[89,76,96,63]].map(([x1,y1,x2,y2], index) => (
            <motion.line key={index} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(70,80,95,0.18)" strokeWidth="0.12" initial={reduceMotion ? false : { opacity: 0.2 }} animate={{ opacity: [0.12, 0.5, 0.12] }} transition={{ duration: reduceMotion ? 0 : 4 + index, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }} />
          ))}
          {[[8,18],[17,28],[20,70],[29,58],[38,12],[47,22],[55,82],[64,69],[75,22],[83,34],[89,76],[96,63]].map(([cx,cy], index) => (
            <motion.circle key={index} cx={cx} cy={cy} r="0.2" fill={index % 3 === 0 ? "#ff6b1a" : "#8290a4"} initial={reduceMotion ? false : { opacity: 0.2 }} animate={{ opacity: [0.15, 0.8, 0.15] }} transition={{ duration: reduceMotion ? 0 : 2.8 + index % 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.22 }} />
          ))}
        </svg>
      </div>
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 font-grotesk text-[10px] uppercase tracking-[0.28em] text-[#B4101D]">Your dealership’s dashboard</p>
          <h2 className="max-w-[540px] font-bebas text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.98]">One login for the whole store.</h2>
          <p className="mt-5 font-grotesk text-sm leading-6 text-[#52525b]">
            Open the demo to see it. Sign in, then move through eleven views, orbit a live 3D map of the lot, ask a question in plain English and change what the AI is allowed to do on its own.
          </p>
          <ul className="mt-6 grid gap-3 font-grotesk text-xs leading-5 text-[#3f3f46]">
            {[
              "Command center with pacing, forecast and your five actions for today",
              "Lot map, aging, recon and front-row staging",
              "Leads, calls and chat with full transcripts and a take-over button",
              "Service prediction, lenders and loans, marketing and the books",
              "Compliance, audit log and autopilot limits for every engine",
            ].map((item) => <li key={item} className="flex gap-3"><i className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B4101D]" />{item}</li>)}
          </ul>
          <a href="#login" className="mt-7 inline-flex rounded bg-[#B4101D] px-5 py-3 font-grotesk text-[10px] font-bold uppercase tracking-wider text-white no-underline transition hover:bg-[#d11a2a]">
            Open the demo dashboard →
          </a>
          <p className="mt-4 font-grotesk text-[10px] text-[#71717a]">The demo uses sample data for a fictional dealer group. No account is needed.</p>
        </motion.div>
        <DashboardPreview reduceMotion={reduceMotion} />
      </div>
    </section>
  );
}

const PREVIEW_VIEWS = {
  Command: {
    metrics: [["Gross MTD", "$428K", "pace $1.17M"], ["Units MTD", "71", "pace 194"], ["Unsold", "318", "avg 48 days"], ["AI handled", "396", "31 to staff"]],
    title: "Gross profit · month to date",
    points: "12,74 52,66 88,68 128,55 164,59 204,43 244,37 284,40 324,24 364,20 404,8",
  },
  Lot: {
    metrics: [["Unsold", "318", "3 rooftops"], ["Avg. age", "48 days", "12 aged"], ["In recon", "31", "6 past target"], ["Over market", "66", "review pricing"]],
    title: "Live lot · age by vehicle",
    points: "12,70 52,58 88,62 128,43 164,50 204,34 244,39 284,26 324,33 364,16 404,20",
  },
  Leads: {
    metrics: [["New today", "84", "14 marked hot"], ["Answered", "97%", "under 1 min"], ["Appointments", "26", "18 sales"], ["Close rate", "12.8%", "+2.1 pts"]],
    title: "Leads · appointments set",
    points: "12,77 52,62 88,70 128,54 164,48 204,58 244,34 284,40 324,28 364,17 404,10",
  },
  Calls: {
    metrics: [["Calls", "31", "opening rush"], ["Messages", "8", "3 need a person"], ["Booked", "18", "today"], ["Response", "42 sec", "all channels"]],
    title: "Conversations · handled today",
    points: "12,69 52,74 88,51 128,60 164,38 204,45 244,25 284,35 324,18 364,26 404,8",
  },
  Service: {
    metrics: [["Repair orders", "61", "today"], ["Predicted", "47", "brake service"], ["Lane use", "88%", "target 85%"], ["Parts staged", "11", "for tomorrow"]],
    title: "Service · lane utilization",
    points: "12,76 52,70 88,55 128,61 164,43 204,49 244,31 284,37 324,22 364,29 404,12",
  },
  Finance: {
    metrics: [["Applications", "19", "five lenders"], ["Approvals", "14", "avg 4 min"], ["Contracts", "7", "3 need follow-up"], ["F&I gross", "$1,684", "+$150 model lift"]],
    title: "Finance · lender decisions",
    points: "12,73 52,67 88,72 128,49 164,55 204,40 244,46 284,27 324,31 364,18 404,10",
  },
  Books: {
    metrics: [["Deals posted", "41", "2 variances"], ["Bills", "12", "$18,420"], ["Reconciled", "8 / 9", "1 feed open"], ["Commissions", "14", "ready for review"]],
    title: "Books · daily close",
    points: "12,68 52,61 88,65 128,48 164,52 204,35 244,43 284,31 324,35 364,19 404,12",
  },
};

function DashboardPreview({ reduceMotion }) {
  const [activeView, setActiveView] = useState("Command");
  const selected = PREVIEW_VIEWS[activeView];
  const navigation = ["Command", "Lot", "Leads", "Calls", "Service", "Finance", "Books"];
  const lotColors = ["#32b98a", "#35b98c", "#e54a59", "#38b98d", "#38b98d", "#36b5d5", "#e54a59", "#32b98a", "#e3a728", "#34b98c", "#36b5d5", "#38b98d"];

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, x: 28, rotateY: -7 }}
      whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduceMotion ? 0 : 0.75, delay: reduceMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[680px] [perspective:1400px] lg:ml-auto"
    >
      <div className="relative rounded-md border border-white/15 bg-[#090b0e] p-2 shadow-[0_20px_90px_rgba(180,16,29,0.13)] [transform:rotateZ(-0.8deg)] sm:p-3">
        <div className="flex h-7 items-center gap-1.5 border-b border-white/[0.08] px-1 pb-2">
          <i className="h-1.5 w-1.5 rounded-full bg-[#ff6b1a]/80" />
          <i className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <i className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="ml-2 truncate font-mono text-[7px] tracking-wide text-white/40 sm:text-[8px]">Sample dashboard · Harbor City Auto Group</span>
        </div>
        <div className="grid min-h-[220px] grid-cols-[55px_minmax(0,1fr)] sm:min-h-[276px] sm:grid-cols-[72px_minmax(0,1fr)]">
          <nav aria-label="Dashboard preview" className="border-r border-white/[0.07] px-1.5 py-3 sm:px-2">
            <div className="grid gap-1">
              {navigation.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={activeView === item}
                  onClick={() => setActiveView(item)}
                  className={`truncate rounded-sm px-1.5 py-1.5 text-left font-mono text-[7px] transition-colors sm:px-2 sm:text-[8px] ${activeView === item ? "bg-[#B4101D]/30 text-[#ff9a54]" : "text-white/45 hover:bg-white/[0.05] hover:text-white/80"}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </nav>
          <div className="min-w-0 p-2 sm:p-3">
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {selected.metrics.map(([label, value, note]) => (
                <AnimatePresence mode="wait" key={`${activeView}-${label}`}>
                  <motion.div
                    key={`${activeView}-${label}`}
                    initial={reduceMotion ? false : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: reduceMotion ? 0 : 0.25 }}
                    className="min-w-0 border border-white/[0.09] bg-black/20 px-1.5 py-1.5 sm:px-2"
                  >
                    <small className="block truncate font-mono text-[6px] text-white/40 sm:text-[7px]">{label}</small>
                    <strong className="mt-0.5 block truncate font-bebas text-sm leading-none text-white sm:text-base">{value}</strong>
                    <span className="mt-1 block truncate font-mono text-[6px] text-emerald-400/80 sm:text-[7px]">{note}</span>
                  </motion.div>
                </AnimatePresence>
              ))}
            </div>
            <div className="mt-2 border border-white/[0.07] bg-black/15 px-1.5 pt-1.5 sm:mt-2.5 sm:px-2">
              <span className="font-mono text-[6px] text-white/40 sm:text-[7px]">{selected.title}</span>
              <svg viewBox="0 0 416 88" preserveAspectRatio="none" className="mt-1 h-[68px] w-full sm:h-[88px]" role="img" aria-label={`${activeView} activity trend`}>
                <defs>
                  <linearGradient id="preview-chart-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#ff6b1a" stopOpacity=".22" />
                    <stop offset="100%" stopColor="#ff6b1a" stopOpacity=".04" />
                  </linearGradient>
                </defs>
                {[22, 44, 66].map((y) => <line key={y} x1="0" y1={y} x2="416" y2={y} stroke="rgba(255,255,255,.06)" strokeWidth="1" />)}
                <AnimatePresence mode="wait">
                  <motion.path
                    key={activeView}
                    d={`M${selected.points} L404,88 L12,88 Z`}
                    fill="url(#preview-chart-fill)"
                    initial={reduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: reduceMotion ? 0 : 0.35 }}
                  />
                </AnimatePresence>
                <AnimatePresence mode="wait">
                  <motion.polyline
                    key={`${activeView}-line`}
                    points={selected.points}
                    fill="none"
                    stroke="#ff6b1a"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                    initial={reduceMotion ? false : { pathLength: 0, opacity: 0.4 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: reduceMotion ? 0 : 0.8, ease: "easeOut" }}
                  />
                </AnimatePresence>
              </svg>
            </div>
            <div className="mt-2 grid grid-cols-12 gap-[2px] sm:mt-2.5 sm:gap-[3px]" aria-label="Sample inventory lot visualization">
              {Array.from({ length: 48 }, (_, index) => (
                <motion.i
                  key={index}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.75 }}
                  animate={{ opacity: index % 11 === 0 ? 0.62 : 0.95, scale: 1 }}
                  transition={{ duration: reduceMotion ? 0 : 0.25, delay: reduceMotion ? 0 : 0.1 + (index % 12) * 0.025 }}
                  className="aspect-[1.65/1] rounded-[1px]"
                  style={{ backgroundColor: lotColors[(index * 7 + Math.floor(index / 5)) % lotColors.length] }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-[#B4101D]/[0.07] blur-3xl" />
    </motion.div>
  );
}
