"use client";

import { useEffect, useState } from "react";

type Side = "yes" | "no";
type Step = 1 | 2 | 3;

const demoMarkets = [
  {
    id: "btc",
    category: "Crypto",
    question: "Will Bitcoin close above $150K before end of Q3?",
    yes: 67,
    volume: "$8.9M",
  },
  {
    id: "fed",
    category: "Economy",
    question: "Will the Fed cut rates at the next FOMC meeting?",
    yes: 56,
    volume: "$5.2M",
  },
  {
    id: "gpt",
    category: "Tech",
    question: "Will OpenAI announce GPT-6 before September?",
    yes: 48,
    volume: "$3.7M",
  },
];

function StepIndicator({ step }: { step: Step }) {
  const steps = [
    { n: 1, label: "Pick a market" },
    { n: 2, label: "Place your trade" },
    { n: 3, label: "Track & win" },
  ];
  return (
    <div className="mx-auto mb-10 flex max-w-2xl items-center justify-between">
      {steps.map((s, i) => {
        const active = step === s.n;
        const done = step > s.n;
        return (
          <div key={s.n} className="flex flex-1 items-center last:flex-none">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm font-medium transition-all ${
                  done
                    ? "border-success bg-success/20 text-success"
                    : active
                    ? "border-accent-blue bg-accent-blue/20 text-accent-blue glow-blue"
                    : "border-border text-muted"
                }`}
              >
                {done ? (
                  <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none">
                    <path
                      d="M3 8l3 3 7-7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  s.n
                )}
              </div>
              <span
                className={`hidden text-sm transition-colors sm:block ${
                  active || done ? "text-foreground" : "text-muted"
                }`}
              >
                {s.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="mx-4 h-px flex-1 bg-border">
                <div
                  className="h-full bg-linear-to-r from-accent-blue to-accent-purple transition-all duration-500"
                  style={{ width: done ? "100%" : "0%" }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function MarketPicker({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div>
      <div className="mb-5 text-center">
        <h3 className="text-xl font-medium">Choose a market</h3>
        <p className="mt-1 text-sm text-muted">Tap any market below to see what trading looks like.</p>
      </div>
      <div className="grid gap-3">
        {demoMarkets.map((m) => {
          const isSelected = selectedId === m.id;
          return (
            <button
              key={m.id}
              onClick={() => onSelect(m.id)}
              className={`group flex items-center justify-between gap-4 rounded-xl border bg-surface/40 p-4 text-left transition ${
                isSelected
                  ? "border-accent-blue/60 bg-accent-blue/5 glow-blue"
                  : "border-border hover:border-border-strong hover:bg-surface"
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="mb-1.5 flex items-center gap-2">
                  <span className="rounded-full border border-border-strong bg-background/60 px-2 py-0.5 text-xs text-muted">
                    {m.category}
                  </span>
                  <span className="font-mono text-xs text-muted">{m.volume}</span>
                </div>
                <p className="text-sm font-medium text-foreground">{m.question}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <div className="font-mono text-lg font-semibold text-accent-blue">{m.yes}¢</div>
                <div className="text-[10px] uppercase tracking-wider text-muted">YES</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TradePanel({
  marketId,
  side,
  setSide,
  amount,
  setAmount,
}: {
  marketId: string;
  side: Side;
  setSide: (s: Side) => void;
  amount: number;
  setAmount: (n: number) => void;
}) {
  const market = demoMarkets.find((m) => m.id === marketId)!;
  const price = side === "yes" ? market.yes : 100 - market.yes;
  const shares = Math.floor((amount / price) * 100);
  const potentialPayout = shares;
  const potentialProfit = potentialPayout - amount;

  return (
    <div>
      <div className="mb-5 text-center">
        <h3 className="text-xl font-medium">Place your trade</h3>
        <p className="mt-1 text-sm text-muted">Buy YES or NO. Pick how much. We&apos;ll show the payout.</p>
      </div>

      <div className="gradient-border rounded-2xl bg-surface/40 p-5 backdrop-blur">
        <div className="mb-4 flex items-center justify-between">
          <span className="rounded-full border border-border-strong bg-background/60 px-2.5 py-0.5 text-xs text-muted">
            {market.category}
          </span>
          <span className="font-mono text-xs text-muted">{market.volume}</span>
        </div>
        <p className="mb-5 text-sm font-medium leading-snug">{market.question}</p>

        <div className="mb-5 grid grid-cols-2 gap-3">
          <button
            onClick={() => setSide("yes")}
            className={`rounded-xl border p-4 text-left transition ${
              side === "yes"
                ? "border-success/60 bg-success/15 glow-blue"
                : "border-border bg-background/40 hover:border-border-strong"
            }`}
          >
            <div className="text-xs uppercase tracking-wider text-success/80">Yes</div>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-2xl font-semibold text-success">{market.yes}</span>
              <span className="text-sm text-success/70">¢</span>
            </div>
          </button>
          <button
            onClick={() => setSide("no")}
            className={`rounded-xl border p-4 text-left transition ${
              side === "no"
                ? "border-danger/60 bg-danger/15"
                : "border-border bg-background/40 hover:border-border-strong"
            }`}
          >
            <div className="text-xs uppercase tracking-wider text-danger/80">No</div>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-2xl font-semibold text-danger">{100 - market.yes}</span>
              <span className="text-sm text-danger/70">¢</span>
            </div>
          </button>
        </div>

        <div className="mb-5">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-muted">Amount</span>
            <span className="font-mono text-foreground">${amount}</span>
          </div>
          <input
            type="range"
            min="5"
            max="500"
            step="5"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="demo-slider w-full"
            style={{ backgroundSize: `${((amount - 5) / 495) * 100}% 100%` }}
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[10, 25, 50, 100, 250].map((v) => (
              <button
                key={v}
                onClick={() => setAmount(v)}
                className={`rounded-md border px-2.5 py-1 text-xs transition ${
                  amount === v
                    ? "border-accent-blue/50 bg-accent-blue/10 text-accent-blue"
                    : "border-border text-muted hover:border-border-strong hover:text-foreground"
                }`}
              >
                ${v}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2 rounded-xl border border-border bg-background/40 p-4 font-mono text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted">Shares</span>
            <span>{shares.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted">If {side.toUpperCase()} wins</span>
            <span className="text-success">+${potentialProfit.toFixed(0)}</span>
          </div>
          <div className="flex items-center justify-between border-t border-border pt-2">
            <span className="text-muted">Total payout</span>
            <span className="text-base font-semibold text-foreground">
              ${potentialPayout.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PositionPanel({
  marketId,
  side,
  amount,
}: {
  marketId: string;
  side: Side;
  amount: number;
}) {
  const market = demoMarkets.find((m) => m.id === marketId)!;
  const entryPrice = side === "yes" ? market.yes : 100 - market.yes;
  const [livePrice, setLivePrice] = useState(entryPrice);

  useEffect(() => {
    setLivePrice(entryPrice);
    const id = setInterval(() => {
      setLivePrice((p) => {
        const delta = (Math.random() - 0.4) * 2;
        return Math.max(2, Math.min(98, p + delta));
      });
    }, 800);
    return () => clearInterval(id);
  }, [entryPrice, marketId, side]);

  const shares = Math.floor((amount / entryPrice) * 100);
  const currentValue = (shares * livePrice) / 100;
  const pnl = currentValue - amount;
  const pnlPct = (pnl / amount) * 100;
  const isUp = pnl >= 0;

  return (
    <div>
      <div className="mb-5 text-center">
        <h3 className="text-xl font-medium">Track your position</h3>
        <p className="mt-1 text-sm text-muted">
          Watch the market move in real time. Sell early or hold for the full payout.
        </p>
      </div>

      <div className="gradient-border rounded-2xl bg-surface/40 p-5 backdrop-blur">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-success" />
            <span className="text-xs font-medium uppercase tracking-wider text-success">Open</span>
          </div>
          <span className="font-mono text-xs text-muted">{market.category}</span>
        </div>

        <p className="mb-5 text-sm font-medium leading-snug">{market.question}</p>

        <div className="mb-5 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-border bg-background/40 p-3">
            <div className="text-[10px] uppercase tracking-wider text-muted">Side</div>
            <div
              className={`mt-1 text-sm font-semibold ${
                side === "yes" ? "text-success" : "text-danger"
              }`}
            >
              {side.toUpperCase()}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-background/40 p-3">
            <div className="text-[10px] uppercase tracking-wider text-muted">Entry</div>
            <div className="mt-1 font-mono text-sm font-semibold">{entryPrice}¢</div>
          </div>
          <div className="rounded-xl border border-border bg-background/40 p-3">
            <div className="text-[10px] uppercase tracking-wider text-muted">Live</div>
            <div className="mt-1 font-mono text-sm font-semibold text-accent-blue">
              {livePrice.toFixed(0)}¢
            </div>
          </div>
        </div>

        <div className="mb-5 rounded-xl border border-border bg-background/40 p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-muted">Current value</div>
              <div className="font-mono text-2xl font-semibold">${currentValue.toFixed(2)}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-muted">P&amp;L</div>
              <div
                className={`flex items-center gap-1 font-mono text-lg font-semibold ${
                  isUp ? "text-success" : "text-danger"
                }`}
              >
                <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none">
                  <path
                    d={isUp ? "M6 2v8m0-8l-3 3m3-3l3 3" : "M6 10V2m0 8l-3-3m3 3l3-3"}
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {isUp ? "+" : ""}
                ${pnl.toFixed(2)} ({pnlPct.toFixed(1)}%)
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button className="flex-1 rounded-lg border border-accent-blue/40 bg-accent-blue/10 px-3 py-2.5 text-sm font-medium text-accent-blue transition hover:bg-accent-blue/20">
            Sell now (${currentValue.toFixed(2)})
          </button>
          <button className="flex-1 rounded-lg border border-border bg-background/40 px-3 py-2.5 text-sm font-medium text-muted transition hover:border-border-strong hover:text-foreground">
            Hold to settle
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Demo() {
  const [step, setStep] = useState<Step>(1);
  const [marketId, setMarketId] = useState("btc");
  const [side, setSide] = useState<Side>("yes");
  const [amount, setAmount] = useState(50);

  const handleSelect = (id: string) => {
    setMarketId(id);
  };

  const next = () => setStep((s) => (s === 3 ? 3 : ((s + 1) as Step)));
  const back = () => setStep((s) => (s === 1 ? 1 : ((s - 1) as Step)));
  const reset = () => {
    setStep(1);
    setMarketId("btc");
    setSide("yes");
    setAmount(50);
  };

  return (
    <section id="demo" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-125 w-200 -translate-x-1/2 -translate-y-1/2 radial-glow-blue blur-3xl opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-cyan">
            Try it live
          </div>
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
            See exactly how a trade works
          </h2>
          <p className="mt-4 text-muted">
            No sign-up. Walk through a real prediction flow — pick a market, set your size, and
            watch your position move.
          </p>
        </div>

        <div className="gradient-border mx-auto max-w-3xl rounded-3xl bg-surface/30 p-6 backdrop-blur-xl md:p-10">
          <StepIndicator step={step} />

          <div className="min-h-[460px]">
            {step === 1 && <MarketPicker selectedId={marketId} onSelect={handleSelect} />}
            {step === 2 && (
              <TradePanel
                marketId={marketId}
                side={side}
                setSide={setSide}
                amount={amount}
                setAmount={setAmount}
              />
            )}
            {step === 3 && <PositionPanel marketId={marketId} side={side} amount={amount} />}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-border pt-6">
            <button
              onClick={step === 3 ? reset : back}
              disabled={step === 1}
              className={`text-sm transition ${
                step === 1
                  ? "cursor-not-allowed text-muted/40"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {step === 3 ? "↺ Start over" : "← Back"}
            </button>

            <div className="flex items-center gap-2">
              {[1, 2, 3].map((n) => (
                <span
                  key={n}
                  className={`h-1.5 rounded-full transition-all ${
                    step === n
                      ? "w-6 bg-accent-blue"
                      : step > n
                      ? "w-1.5 bg-success"
                      : "w-1.5 bg-border-strong"
                  }`}
                />
              ))}
            </div>

            {step < 3 ? (
              <button
                onClick={next}
                className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-accent-blue to-accent-purple px-5 py-2 text-sm font-medium text-white transition hover:opacity-90"
              >
                {step === 1 ? "Continue" : "Place trade"}
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
                  <path
                    d="M3 8h10m0 0L9 4m4 4l-4 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            ) : (
              <a
                href="#cta"
                className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-accent-blue to-accent-purple px-5 py-2 text-sm font-medium text-white transition hover:opacity-90"
              >
                Trade for real
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
                  <path
                    d="M3 8h10m0 0L9 4m4 4l-4 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            )}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-muted">
          Demo uses simulated prices. No real money is at stake.
        </p>
      </div>
    </section>
  );
}
