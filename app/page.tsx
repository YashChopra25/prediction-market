import Link from "next/link";
import Demo from "./demo";

const liveMarkets = [
  {
    category: "Politics",
    question: "Will the next US election be decided by under 5 electoral votes?",
    yes: 34,
    volume: "$2.4M",
    traders: "12,481",
    trend: "up",
  },
  {
    category: "Crypto",
    question: "Will Bitcoin close above $150K before end of Q3?",
    yes: 67,
    volume: "$8.9M",
    traders: "29,102",
    trend: "up",
  },
  {
    category: "Sports",
    question: "Will Real Madrid win the Champions League this season?",
    yes: 22,
    volume: "$1.1M",
    traders: "7,344",
    trend: "down",
  },
  {
    category: "Tech",
    question: "Will OpenAI announce GPT-6 before September?",
    yes: 48,
    volume: "$3.7M",
    traders: "18,209",
    trend: "up",
  },
  {
    category: "Climate",
    question: "Will 2026 be the hottest year on record?",
    yes: 81,
    volume: "$960K",
    traders: "5,128",
    trend: "up",
  },
  {
    category: "Economy",
    question: "Will the Fed cut rates at the next FOMC meeting?",
    yes: 56,
    volume: "$5.2M",
    traders: "22,415",
    trend: "down",
  },
];

const tickerItems = [
  { name: "BTC > $150K", value: "67¢", change: "+4.2%" },
  { name: "FED Rate Cut", value: "56¢", change: "-1.8%" },
  { name: "GPT-6 by Q3", value: "48¢", change: "+2.1%" },
  { name: "Hottest Year 2026", value: "81¢", change: "+0.4%" },
  { name: "ETH ETF Approval", value: "73¢", change: "+6.7%" },
  { name: "World Cup: Brazil", value: "19¢", change: "-2.3%" },
  { name: "AI Regulation Bill", value: "42¢", change: "+1.1%" },
  { name: "SpaceX Mars Launch", value: "12¢", change: "+0.8%" },
];

const faqs = [
  {
    q: "What is a prediction market?",
    a: "A prediction market lets you trade shares in the outcome of real-world events. Each share pays out $1 if the outcome occurs and $0 if it doesn't — so the live price (between 0¢ and 100¢) reflects the crowd-sourced probability of that event.",
  },
  {
    q: "How do I make money?",
    a: "Buy shares of an outcome you think is mispriced. If the market later moves toward your view — or the event resolves in your favor — you sell or redeem for a profit. Your edge comes from insight, research, and timing.",
  },
  {
    q: "Is this legal and regulated?",
    a: "Oracle operates as a CFTC-regulated event contract exchange in eligible jurisdictions, with on-chain settlement for verifiable trades. Always check local availability before trading.",
  },
  {
    q: "How are outcomes resolved?",
    a: "Each market specifies its resolution source up front — official tallies, exchanges, scoreboards, or oracles. Disputes are handled by a transparent committee process with full audit logs.",
  },
  {
    q: "What fees do you charge?",
    a: "Zero deposit or withdrawal fees. We take a flat 1% on net winnings — only when you profit. Market makers earn rebates for providing liquidity.",
  },
  {
    q: "How is my deposit protected?",
    a: "All collateral is held 1:1 in segregated accounts and reflected on-chain. You can verify the reserve at any time with a single click from your dashboard.",
  },
];

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="relative h-8 w-8">
        <div className="absolute inset-0 rounded-lg bg-linear-to-br from-accent-blue to-accent-purple opacity-80 blur-md" />
        <div className="relative flex h-full w-full items-center justify-center rounded-lg bg-linear-to-br from-accent-blue to-accent-purple">
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="none">
            <path
              d="M3 17l4-4 4 4 7-7"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="18" cy="6" r="2" fill="currentColor" />
          </svg>
        </div>
      </div>
      <span className="text-lg font-semibold tracking-tight">Oracle</span>
    </div>
  );
}

function Sparkline({ trend }: { trend: "up" | "down" }) {
  const path =
    trend === "up"
      ? "M0 28 L12 24 L24 26 L36 18 L48 20 L60 14 L72 10 L84 12 L96 6 L108 8 L120 2"
      : "M0 6 L12 10 L24 8 L36 14 L48 12 L60 18 L72 22 L84 20 L96 24 L108 22 L120 28";
  const color = trend === "up" ? "#34d399" : "#f87171";
  return (
    <svg viewBox="0 0 120 32" className="h-8 w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`grad-${trend}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${path} L120 32 L0 32 Z`} fill={`url(#grad-${trend})`} />
      <path d={path} stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute -inset-8 radial-glow-blue blur-2xl" />
      <div className="absolute -inset-8 radial-glow-purple blur-2xl" />

      <div className="relative gradient-border rounded-2xl p-5 backdrop-blur-xl">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-success" />
            <span className="text-xs font-medium text-muted">LIVE MARKET</span>
          </div>
          <span className="font-mono text-xs text-muted">24h vol $8.9M</span>
        </div>

        <h3 className="mb-5 text-base font-medium leading-snug text-foreground">
          Will Bitcoin close above $150K before end of Q3?
        </h3>

        <div className="mb-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-success/30 bg-success/5 p-4">
            <div className="text-xs uppercase tracking-wider text-success/80">Yes</div>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-2xl font-semibold text-success">67</span>
              <span className="text-sm text-success/70">¢</span>
            </div>
            <div className="mt-1 text-xs text-success/60">+4.2% today</div>
          </div>
          <div className="rounded-xl border border-danger/20 bg-danger/5 p-4">
            <div className="text-xs uppercase tracking-wider text-danger/80">No</div>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-2xl font-semibold text-danger">33</span>
              <span className="text-sm text-danger/70">¢</span>
            </div>
            <div className="mt-1 text-xs text-danger/60">−4.2% today</div>
          </div>
        </div>

        <div className="mb-3 flex items-center justify-between text-xs text-muted">
          <span>30-day probability</span>
          <span className="font-mono">67%</span>
        </div>
        <div className="relative h-32 overflow-hidden rounded-lg bg-black/30">
          <svg viewBox="0 0 400 120" className="h-full w-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartGrad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#4f8bff" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#4f8bff" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="chartLine" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#4f8bff" />
                <stop offset="100%" stopColor="#9b5cff" />
              </linearGradient>
            </defs>
            {[20, 50, 80].map((y) => (
              <line
                key={y}
                x1="0"
                x2="400"
                y1={y}
                y2={y}
                stroke="rgba(255,255,255,0.04)"
                strokeDasharray="2 4"
              />
            ))}
            <path
              d="M0 90 L20 85 L40 88 L60 75 L80 78 L100 70 L120 65 L140 72 L160 58 L180 60 L200 50 L220 55 L240 42 L260 38 L280 45 L300 32 L320 35 L340 25 L360 28 L380 18 L400 22 L400 120 L0 120 Z"
              fill="url(#chartGrad)"
            />
            <path
              d="M0 90 L20 85 L40 88 L60 75 L80 78 L100 70 L120 65 L140 72 L160 58 L180 60 L200 50 L220 55 L240 42 L260 38 L280 45 L300 32 L320 35 L340 25 L360 28 L380 18 L400 22"
              stroke="url(#chartLine)"
              strokeWidth="2"
              fill="none"
            />
            <circle cx="400" cy="22" r="4" fill="#4f8bff" />
            <circle cx="400" cy="22" r="8" fill="#4f8bff" opacity="0.3" className="animate-pulse-glow" />
          </svg>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
          <div className="flex -space-x-2">
            {["#4f8bff", "#9b5cff", "#5ee9ff", "#34d399"].map((c, i) => (
              <div
                key={i}
                className="h-6 w-6 rounded-full border-2 border-surface"
                style={{ background: c }}
              />
            ))}
          </div>
          <span className="text-xs text-muted">29,102 traders</span>
        </div>
      </div>

      <div className="animate-float absolute -right-4 -top-6 hidden gradient-border rounded-xl bg-surface/90 px-3 py-2 backdrop-blur md:block">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-success" />
          <span className="font-mono text-xs">+$1,240 settled</span>
        </div>
      </div>

      <div
        className="animate-float absolute -bottom-4 -left-4 hidden gradient-border rounded-xl bg-surface/90 px-3 py-2 backdrop-blur md:block"
        style={{ animationDelay: "2s" }}
      >
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 12 12" className="h-3 w-3 text-accent-blue">
            <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <path d="M6 3 L6 6 L8 7" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>
          <span className="font-mono text-xs">12 markets resolving today</span>
        </div>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/60 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm text-muted md:flex">
          <a href="#markets" className="transition hover:text-foreground">
            Markets
          </a>
          <a href="#how" className="transition hover:text-foreground">
            How it works
          </a>
          <a href="#demo" className="transition hover:text-foreground">
            Demo
          </a>
          <a href="#trust" className="transition hover:text-foreground">
            Trust
          </a>
          <a href="#faq" className="transition hover:text-foreground">
            FAQ
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="#"
            className="hidden text-sm text-muted transition hover:text-foreground sm:block"
          >
            Sign in
          </Link>
          <Link
            href="#cta"
            className="rounded-full bg-linear-to-r from-accent-blue to-accent-purple px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
          >
            Start Predicting
          </Link>
        </div>
      </div>
    </header>
  );
}

function Ticker() {
  const items = [...tickerItems, ...tickerItems];
  return (
    <div className="relative overflow-hidden border-y border-border bg-surface/40 py-3">
      <div className="animate-ticker flex w-max gap-8 whitespace-nowrap">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2 text-sm">
            <span className="text-muted">{item.name}</span>
            <span className="font-mono font-medium">{item.value}</span>
            <span
              className={`font-mono text-xs ${
                item.change.startsWith("+") ? "text-success" : "text-danger"
              }`}
            >
              {item.change}
            </span>
            <span className="text-border">•</span>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-linear-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-linear-to-l from-background to-transparent" />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pb-24 pt-16 md:pt-24">
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-150 w-200 -translate-x-1/2 radial-glow-blue blur-3xl" />
      <div className="pointer-events-none absolute -top-20 right-0 h-100 w-100 radial-glow-purple blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-3 py-1 text-xs text-muted backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              Live markets • $42M settled this week
            </div>

            <h1 className="mb-6 text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              Predict the <span className="gradient-text">Future.</span>
              <br />
              Profit from <span className="gradient-text">Insight.</span>
            </h1>

            <p className="mb-8 max-w-xl text-lg leading-relaxed text-muted">
              Trade real-world outcomes — elections, crypto prices, sports, and global events.
              Buy and sell shares in what happens next, on a transparent on-chain market priced
              by the crowd.
            </p>

            <div className="mb-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#cta"
                className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-accent-blue to-accent-purple px-7 font-medium text-white transition glow-blue hover:glow-purple"
              >
                <span className="relative">Start Predicting</span>
                <svg
                  viewBox="0 0 16 16"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  fill="none"
                >
                  <path
                    d="M3 8h10m0 0L9 4m4 4l-4 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link
                href="#markets"
                className="inline-flex h-12 items-center justify-center rounded-full border border-border-strong bg-surface/40 px-7 font-medium text-foreground backdrop-blur transition hover:bg-surface"
              >
                Browse markets
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted">
              <div className="flex items-center gap-2">
                <svg viewBox="0 0 16 16" className="h-4 w-4 text-success" fill="none">
                  <path
                    d="M3 8l3 3 7-7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                No deposit fees
              </div>
              <div className="flex items-center gap-2">
                <svg viewBox="0 0 16 16" className="h-4 w-4 text-success" fill="none">
                  <path
                    d="M3 8l3 3 7-7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                On-chain settlement
              </div>
              <div className="flex items-center gap-2">
                <svg viewBox="0 0 16 16" className="h-4 w-4 text-success" fill="none">
                  <path
                    d="M3 8l3 3 7-7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                CFTC regulated
              </div>
            </div>
          </div>

          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { value: "$1.2B+", label: "Total volume traded" },
    { value: "480K", label: "Active traders" },
    { value: "98.7%", label: "Resolution accuracy" },
    { value: "12,400", label: "Markets resolved" },
  ];
  return (
    <section className="relative border-y border-border bg-surface/30">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-background px-6 py-10 text-center">
            <div className="gradient-text text-3xl font-semibold md:text-4xl">{s.value}</div>
            <div className="mt-2 text-sm text-muted">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "Choose a market",
      desc: "Browse thousands of live markets across politics, crypto, sports, tech, and culture. Every market shows real-time probability priced by traders worldwide.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 9h18M8 14h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      n: "02",
      title: "Place your prediction",
      desc: "Buy YES or NO shares at the current price. Hold until resolution or sell anytime as the market moves. Every share pays $1 if you're right.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path
            d="M12 4v16m-8-8h16"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      n: "03",
      title: "Earn rewards",
      desc: "When the event resolves, winning shares settle to $1 automatically and on-chain. Withdraw instantly with zero settlement fees.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path
            d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <section id="how" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-125 w-200 -translate-x-1/2 -translate-y-1/2 radial-glow-purple blur-3xl opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-blue">
            How it works
          </div>
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
            From insight to payout in three steps
          </h2>
          <p className="mt-4 text-muted">
            Open an account, take a position, and let the market settle. No complex derivatives, no
            hidden mechanics.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <div
              key={step.n}
              className="gradient-border group relative rounded-2xl bg-surface/40 p-8 backdrop-blur transition hover:bg-surface"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-accent-blue/20 to-accent-purple/20 text-accent-blue">
                  {step.icon}
                </div>
                <span className="font-mono text-sm text-muted">{step.n}</span>
              </div>
              <h3 className="mb-3 text-xl font-medium">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{step.desc}</p>
              {i < 2 && (
                <div className="pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 md:block">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 text-border-strong" fill="none">
                    <path
                      d="M6 12h12m0 0l-5-5m5 5l-5 5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LiveMarkets() {
  return (
    <section id="markets" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-purple">
              Live markets
            </div>
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              What the world is betting on
            </h2>
          </div>
          <Link
            href="#"
            className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-foreground"
          >
            View all markets
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none">
              <path
                d="M3 8h10m0 0L9 4m4 4l-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {liveMarkets.map((m) => (
            <div
              key={m.question}
              className="gradient-border group rounded-2xl bg-surface/40 p-5 backdrop-blur transition hover:bg-surface"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full border border-border-strong bg-background/60 px-2.5 py-0.5 text-xs text-muted">
                  {m.category}
                </span>
                <span className="font-mono text-xs text-muted">{m.volume}</span>
              </div>

              <h3 className="mb-5 text-sm font-medium leading-snug text-foreground line-clamp-2 min-h-10">
                {m.question}
              </h3>

              <Sparkline trend={m.trend as "up" | "down"} />

              <div className="mb-4 mt-3 flex items-center justify-between">
                <div className="flex items-baseline gap-1">
                  <span className="text-xs text-muted">YES</span>
                  <span className="text-2xl font-semibold text-foreground">{m.yes}</span>
                  <span className="text-sm text-muted">¢</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-xs text-muted">NO</span>
                  <span className="text-lg font-medium text-foreground/70">{100 - m.yes}</span>
                  <span className="text-sm text-muted">¢</span>
                </div>
              </div>

              <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-background">
                <div
                  className="h-full rounded-full bg-linear-to-r from-accent-blue to-accent-purple"
                  style={{ width: `${m.yes}%` }}
                />
              </div>

              <div className="flex gap-2">
                <button className="flex-1 rounded-lg border border-success/30 bg-success/10 px-3 py-2 text-sm font-medium text-success transition hover:bg-success/20">
                  Buy Yes
                </button>
                <button className="flex-1 rounded-lg border border-danger/20 bg-danger/5 px-3 py-2 text-sm font-medium text-danger/90 transition hover:bg-danger/15">
                  Buy No
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Trust() {
  const features = [
    {
      title: "On-chain settlement",
      desc: "Every trade and resolution is recorded on a public ledger. Verify reserves and outcomes yourself, anytime.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path
            d="M12 2L4 7v10l8 5 8-5V7l-8-5z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M12 12l8-5M12 12v10M12 12L4 7" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      title: "Real-time data feeds",
      desc: "Markets sourced from official tallies, top exchanges, and decentralized oracles — never opaque, never delayed.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      ),
    },
    {
      title: "Segregated reserves",
      desc: "User collateral is held 1:1 in isolated accounts, fully separated from operational funds. Audited monthly.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <rect x="4" y="10" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M8 10V7a4 4 0 018 0v3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      title: "Open dispute process",
      desc: "Every resolution has a public audit trail. Disputes go through a transparent committee — no black boxes.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path
            d="M12 3v18M3 12h18"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      ),
    },
  ];

  return (
    <section id="trust" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-cyan">
              Trust & transparency
            </div>
            <h2 className="mb-6 text-4xl font-semibold tracking-tight md:text-5xl">
              Built on proof,
              <br />
              not on promises.
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-muted">
              Every dollar, every position, every settlement — verifiable on-chain. We don&apos;t
              ask you to trust us. We let you check the math.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Proof of reserves", value: "$1.24B" },
                { label: "Last audit", value: "8 days ago" },
                { label: "Uptime (90d)", value: "99.99%" },
                { label: "Disputes resolved", value: "100%" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="gradient-border rounded-xl bg-surface/40 p-4 backdrop-blur"
                >
                  <div className="font-mono text-lg font-semibold text-foreground">{s.value}</div>
                  <div className="text-xs text-muted">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="gradient-border rounded-2xl bg-surface/40 p-6 backdrop-blur"
                style={{ marginTop: i % 2 === 1 ? "2rem" : "0" }}
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-accent-blue/20 to-accent-purple/20 text-accent-cyan">
                  {f.icon}
                </div>
                <h3 className="mb-2 text-base font-medium">{f.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-12 text-center">
          <div className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-blue">
            FAQ
          </div>
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Questions, answered.
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="gradient-border group rounded-2xl bg-surface/40 backdrop-blur"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-6 p-6 text-left">
                <span className="text-base font-medium md:text-lg">{f.q}</span>
                <span className="faq-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-strong text-muted transition-transform">
                  <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none">
                    <path
                      d="M8 3v10M3 8h10"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </summary>
              <div className="px-6 pb-6 text-sm leading-relaxed text-muted">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="cta" className="relative px-6 py-24 md:py-32">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-border-strong bg-surface px-8 py-16 text-center md:px-16 md:py-24">
        <div className="pointer-events-none absolute -left-20 -top-20 h-100 w-100 radial-glow-blue blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-100 w-100 radial-glow-purple blur-3xl" />
        <div className="pointer-events-none absolute inset-0 grid-pattern opacity-30" />

        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
            The future is a market. <span className="gradient-text">Trade it.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
            Sign up in under 60 seconds. Start with as little as $1. Withdraw whenever you want.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="#"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-linear-to-r from-accent-blue to-accent-purple px-8 font-medium text-white transition glow-blue hover:glow-purple"
            >
              Start Predicting
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none">
                <path
                  d="M3 8h10m0 0L9 4m4 4l-4 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link
              href="#markets"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border-strong px-8 font-medium text-foreground transition hover:bg-background/60"
            >
              Explore markets
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-surface/30">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted">
              The world&apos;s most transparent prediction market. Trade what happens next.
            </p>
          </div>
          {[
            {
              title: "Product",
              links: ["Markets", "Leaderboard", "API", "Mobile app"],
            },
            {
              title: "Company",
              links: ["About", "Careers", "Press", "Blog"],
            },
            {
              title: "Legal",
              links: ["Terms", "Privacy", "Compliance", "Disclosures"],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-sm font-medium">{col.title}</h4>
              <ul className="space-y-3 text-sm text-muted">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="transition hover:text-foreground">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted md:flex-row md:items-center">
          <div>© 2026 Oracle Markets, Inc. All rights reserved.</div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-success" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Ticker />
        <Stats />
        <HowItWorks />
        <Demo />
        <LiveMarkets />
        <Trust />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
