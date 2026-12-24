'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Lock,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { InstallAppModal } from '@/components/InstallAppModal';
import { InteractiveSimulator } from '@/components/InteractiveSimulator';
import { LedgerLogo } from '@/components/LedgerLogo';
import { RailsCarousel } from '@/components/RailsCarousel';

const APP_URL = 'https://ledger-zw.pages.dev/';
const WEBSMITH_URL = 'https://websmith-studio.vercel.app/';

const COMPARISONS = [
  {
    num: '01',
    problem: 'The $300/mo accountant tax',
    old: 'Paying someone to type paper receipts into Excel once a month — long after the money is gone.',
    ledger: 'Real-time books every day for $20/month.',
  },
  {
    num: '02',
    problem: 'Multi-currency guesswork',
    old: 'Juggling USD cash, ZiG, EcoCash, and InnBucks across shifting rates with constant cash-up errors.',
    ledger: 'Morning rate lock preserves every day exactly.',
  },
  {
    num: '03',
    problem: 'Unbankable records',
    old: 'Loans and supplier credit rejected because records sit in WhatsApp threads and receipt books.',
    ledger: 'Clean P&L PDFs separating verified digital money from cash.',
  },
  {
    num: '04',
    problem: 'Profit that disappears',
    old: 'A busy counter all day, staff handling money, and no clear answer on net margin at 6 PM.',
    ledger: 'One tap separates Real Profit from actual cash on hand.',
  },
];

const CAPABILITIES = [
  {
    num: '01',
    title: '10-second entry & SMS paste',
    body: 'Paste EcoCash or InnBucks confirmation SMS messages to auto-fill amount, sender, and reference code. Duplicate pastes are blocked automatically.',
  },
  {
    num: '02',
    title: 'Automated multi-currency balance',
    body: 'USD Cash, ZiG, EcoCash, InnBucks, and Swipe stay separated in real time while reporting one clean USD figure.',
  },
  {
    num: '03',
    title: 'The 6 PM WhatsApp brief',
    body: 'One tap formats an owner-ready summary: Real Profit, drawer cash vs. digital money, and overdue customer balances.',
  },
  {
    num: '04',
    title: 'Polite 1-tap debtor nudges',
    body: 'Send pre-filled WhatsApp payment reminders with exact USD and ZiG equivalents and the original due date.',
  },
  {
    num: '05',
    title: 'Immutable daily close',
    body: 'Close each day to lock entries against silent edits or deletes. Any later correction requires a logged reason.',
  },
  {
    num: '06',
    title: 'Offline-first & role locked',
    body: 'Keep recording sales through data or ZESA cuts. Staff use Cashier Mode; only your Owner Password unlocks profit and PDFs.',
  },
];

const USE_CASES = [
  {
    area: 'Msasa / Graniteside',
    name: 'Auto workshops',
    image: '/images/auto-workshop.jpg',
    alt: 'Modern auto repair workshop bay in Harare',
    body: 'Parts bought on supplier credit, fleet service deposits, and multi-currency labor tracked without slowing down the bay.',
    metric: '$1,480',
    metricLabel: 'avg. weekly parts tracked',
  },
  {
    area: 'Avondale / CBD',
    name: 'Boutiques & salons',
    image: '/images/boutique-salon.jpg',
    alt: 'Minimalist modern retail boutique and salon interior',
    body: 'Owners check staff sales remotely at 6 PM, lock closed days, and end unexplained drawer discrepancies.',
    metric: '10 sec',
    metricLabel: 'daily cash-up',
  },
  {
    area: 'Borrowdale / Chitungwiza',
    name: 'Solar & hardware',
    image: '/images/solar-hardware.jpg',
    alt: 'Modern solar and hardware supply showroom',
    body: 'Large deposits, balances owing, and EcoCash reference codes verified before stock leaves the warehouse.',
    metric: '100%',
    metricLabel: 'duplicate SMS blocked',
  },
];

export default function MarketingPage() {
  const [installOpen, setInstallOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#09090B]">
      <InstallAppModal open={installOpen} onClose={() => setInstallOpen(false)} />

      {/* NAV — Refractive Liquid Glass */}
      <header className="glass-nav sticky top-0 z-40">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <LedgerLogo size={28} />
            <span className="font-display text-base font-bold tracking-tight">Ledger</span>
          </a>

          <nav className="hidden items-center gap-8 text-[13px] font-medium text-zinc-500 md:flex">
            <a href="#problem" className="transition hover:text-zinc-950">Why</a>
            <a href="#demo" className="transition hover:text-zinc-950">Demo</a>
            <a href="#features" className="transition hover:text-zinc-950">Features</a>
            <a href="#pricing" className="transition hover:text-zinc-950">Pricing</a>
          </nav>

          <button
            type="button"
            onClick={() => setInstallOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800"
          >
            Open App
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="border-b border-zinc-200 bg-white">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:py-14">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7"
            >
              <p className="glass-pill mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                Pocket Accountant · Zimbabwe SMEs
              </p>

              <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-zinc-950 sm:text-5xl lg:text-[58px]">
                Know your exact daily profit before you lock your shop.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-[17px]">
                Ledger turns daily USD, ZiG, EcoCash, and InnBucks sales into plain-English profit summaries and bank-ready records in 10 seconds a day. No accounting jargon required.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setInstallOpen(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
                >
                  Start 14-day free trial
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#demo"
                  className="glass-btn inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-zinc-900"
                >
                  Try interactive demo
                </a>
              </div>

              <p className="mt-6 text-xs text-zinc-500">
                Built for Harare workshops, retail boutiques, hardware stores, and salons. No card needed.
              </p>
            </motion.div>

            {/* Realistic Phone Silhouette (true ~9:19.5 mobile aspect ratio) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="flex justify-center lg:col-span-5"
            >
              <div className="relative flex w-[250px] flex-col rounded-[42px] bg-zinc-950 p-[9px] shadow-[0_28px_60px_-22px_rgba(9,9,11,0.34),0_0_0_1px_rgba(255,255,255,0.08)_inset]">
                {/* Physical side buttons */}
                <span className="pointer-events-none absolute -left-[3px] top-[90px] h-6 w-[3px] rounded-l-sm bg-zinc-700" />
                <span className="pointer-events-none absolute -left-[3px] top-[128px] h-10 w-[3px] rounded-l-sm bg-zinc-700" />
                <span className="pointer-events-none absolute -left-[3px] top-[178px] h-10 w-[3px] rounded-l-sm bg-zinc-700" />
                <span className="pointer-events-none absolute -right-[3px] top-[138px] h-14 w-[3px] rounded-r-sm bg-zinc-700" />

                {/* Actual ~9:19.5 viewport screen (fits comfortably above the fold) */}
                <div className="relative flex h-[496px] w-full flex-col overflow-hidden rounded-[34px] bg-[#E7ECF1]">
                  {/* Dynamic Island + Status Bar */}
                  <div className="relative flex items-center justify-between px-5 pb-1 pt-2.5 text-[9px] font-semibold text-zinc-900">
                    <span className="tabular-nums">18:00</span>
                    <div className="absolute left-1/2 top-2 h-[18px] w-[70px] -translate-x-1/2 rounded-full bg-zinc-950" />
                    <div className="flex items-center gap-1">
                      <span className="flex items-end gap-[1.5px]">
                        <span className="h-[3px] w-[2px] rounded-xs bg-zinc-900" />
                        <span className="h-[5px] w-[2px] rounded-xs bg-zinc-900" />
                        <span className="h-[7px] w-[2px] rounded-xs bg-zinc-900" />
                        <span className="h-[9px] w-[2px] rounded-xs bg-zinc-900" />
                      </span>
                      <span className="ml-0.5 inline-flex h-[8px] w-[15px] items-center rounded-[2px] border border-zinc-900 p-[1px]">
                        <span className="h-full w-4/5 rounded-[1px] bg-zinc-900" />
                      </span>
                    </div>
                  </div>

                  {/* Actual Ledger Mobile App UI */}
                  <div className="flex flex-1 flex-col gap-2 overflow-hidden px-3 pb-1.5 pt-1.5">
                    {/* App Header */}
                    <div className="flex items-center justify-between rounded-2xl bg-[#E7ECF1] px-2.5 py-1.5 shadow-[4px_4px_10px_rgba(163,177,198,0.65),-4px_-4px_10px_rgba(255,255,255,0.9)]">
                      <div className="flex items-center gap-1.5">
                        <LedgerLogo size={20} />
                        <div>
                          <p className="font-display text-[10px] font-bold leading-tight text-zinc-950">Ledger</p>
                          <p className="text-[8px] text-zinc-500">Msasa Auto Fix</p>
                        </div>
                      </div>
                      <span className="rounded-full border border-emerald-300 bg-emerald-50 px-1.5 py-0.5 text-[8px] font-semibold text-emerald-800">
                        Online
                      </span>
                    </div>

                    {/* Morning Rate Lock Bar */}
                    <div className="flex items-center justify-between rounded-xl bg-[#E7ECF1] px-2.5 py-1 text-[8.5px] text-zinc-700 shadow-[inset_2px_2px_5px_rgba(163,177,198,0.55),inset_-2px_-2px_5px_rgba(255,255,255,0.85)]">
                      <span className="flex items-center gap-1 font-medium">
                        <Lock className="h-2.5 w-2.5 text-emerald-700" />
                        1 USD = <strong className="tabular-nums text-zinc-950">26.50 ZiG</strong>
                      </span>
                      <span className="font-semibold text-zinc-500">Locked</span>
                    </div>

                    {/* Card 1: Today's Real Profit */}
                    <div className="rounded-2xl bg-[#E7ECF1] p-2.5 shadow-[4px_4px_10px_rgba(163,177,198,0.65),-4px_-4px_10px_rgba(255,255,255,0.9)]">
                      <div className="flex items-center justify-between text-[8.5px] font-medium text-zinc-500">
                        <span>Today&apos;s Real Profit</span>
                        <TrendingUp className="h-2.5 w-2.5 text-emerald-700" />
                      </div>
                      <p className="font-display mt-1 text-[21px] font-bold leading-none tabular-nums text-zinc-950">
                        $235.00
                      </p>
                      <p className="mt-0.5 text-[8.5px] text-zinc-500">
                        Sales $310.00 − Costs $75.00
                      </p>
                    </div>

                    {/* Card 2: Where Your Money Is */}
                    <div className="rounded-2xl bg-[#E7ECF1] p-2.5 shadow-[4px_4px_10px_rgba(163,177,198,0.65),-4px_-4px_10px_rgba(255,255,255,0.9)]">
                      <div className="flex items-center justify-between text-[8.5px] font-medium text-zinc-500">
                        <span>Where Your Money Is</span>
                        <span className="font-bold tabular-nums text-zinc-950">$485.00</span>
                      </div>
                      <div className="mt-1.5 space-y-1 text-[9px] tabular-nums">
                        <div className="flex justify-between">
                          <span className="text-zinc-600">USD Cash</span>
                          <strong className="text-zinc-950">$355.00</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-600">EcoCash (Verified)</span>
                          <strong className="text-emerald-700">$85.00</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-600">ZiG eq.</span>
                          <strong className="text-zinc-950">$45.00</strong>
                        </div>
                      </div>
                    </div>

                    {/* Card 3: Who Owes You */}
                    <div className="flex items-center justify-between rounded-2xl bg-[#E7ECF1] px-2.5 py-2 shadow-[4px_4px_10px_rgba(163,177,198,0.65),-4px_-4px_10px_rgba(255,255,255,0.9)]">
                      <div>
                        <p className="text-[8.5px] font-medium text-zinc-500">Who Owes You</p>
                        <p className="font-display text-sm font-bold tabular-nums text-amber-700">$150.00</p>
                      </div>
                      <span className="rounded-md bg-zinc-950 px-2 py-1 text-[8.5px] font-semibold text-white">
                        Nudge
                      </span>
                    </div>

                    {/* Card 4: Health Flag */}
                    <div className="rounded-2xl border border-emerald-300/70 bg-emerald-50 px-2.5 py-2">
                      <p className="flex items-center gap-1 text-[8px] font-bold uppercase tracking-wider text-emerald-800">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                        Healthy Day
                      </p>
                      <p className="mt-0.5 text-[8.5px] text-emerald-900">
                        You kept 76c per $1 of sales.
                      </p>
                    </div>
                  </div>

                  {/* Fixed Bottom App Nav */}
                  <div className="border-t border-white/60 bg-[#E7ECF1]/95 px-3 pb-1.5 pt-1.5 shadow-[0_-4px_12px_rgba(163,177,198,0.4)]">
                    <div className="grid grid-cols-3 text-center text-[8px] font-semibold">
                      <span className="text-zinc-950">Home</span>
                      <span className="text-zinc-400">Add Entry</span>
                      <span className="text-zinc-400">Monthly Pack</span>
                    </div>
                    <div className="mx-auto mt-2 h-1 w-20 rounded-full bg-zinc-900/80" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SUPPORTED PAYMENT RAILS CAROUSEL */}
        <RailsCarousel />

        {/* PROBLEM VS LEDGER — Hairline grid, zero clutter */}
        <section id="problem" className="border-b border-zinc-200 bg-[#FAFAFA] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-14 max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                Why it exists
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-4xl">
                Traditional bookkeeping breaks on Zimbabwean cash flow.
              </h2>
            </div>

            <div className="divide-y divide-zinc-200 border-y border-zinc-200">
              {COMPARISONS.map((row) => (
                <div
                  key={row.num}
                  className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <span className="font-mono text-xs text-zinc-400 md:col-span-1">{row.num}</span>
                  <h3 className="font-display text-lg font-bold text-zinc-950 md:col-span-3">
                    {row.problem}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-500 md:col-span-4">{row.old}</p>
                  <p className="flex items-start gap-2 text-sm font-semibold text-zinc-950 md:col-span-4">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{row.ledger}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE DEMO */}
        <section id="demo" className="border-b border-zinc-200 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-12 max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                Interactive demo
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-4xl">
                Try Ledger in 30 seconds.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Test the deterministic SMS parser, move the USD and ZiG sliders, and inspect the live 6 PM WhatsApp brief.
              </p>
            </div>

            <InteractiveSimulator />
          </div>
        </section>

        {/* FEATURES — Crisp 3x2 hairline grid */}
        <section id="features" className="border-b border-zinc-200 bg-[#FAFAFA] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-14 max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                Capabilities
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-4xl">
                Quietly serious accounting. Zero jargon.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 md:grid-cols-3">
              {CAPABILITIES.map((c) => (
                <div key={c.num} className="bg-white p-7">
                  <span className="font-mono text-[11px] text-zinc-400">{c.num}</span>
                  <h3 className="font-display mt-3 text-base font-bold text-zinc-950">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* USE CASES */}
        <section className="border-b border-zinc-200 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-14 max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                Who it&apos;s for
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-4xl">
                Built around real Harare counters.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {USE_CASES.map((u) => (
                <div
                  key={u.name}
                  className="group relative flex min-h-[430px] flex-col justify-end overflow-hidden rounded-[26px] border border-zinc-200 bg-zinc-100 p-3 shadow-[0_14px_34px_-20px_rgba(9,9,11,0.35)]"
                >
                  <img
                    src={u.image}
                    alt={u.alt}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent" />

                  <div className="glass-overlay relative z-10 flex flex-col rounded-[20px] p-5">
                    <span className="relative z-10 text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-900/80">
                      {u.area}
                    </span>
                    <h3 className="font-display relative z-10 mt-1.5 text-xl font-bold text-zinc-950">{u.name}</h3>
                    <p className="relative z-10 mt-2 text-xs font-medium leading-relaxed text-zinc-900/90">{u.body}</p>
                    <div className="relative z-10 mt-4 flex items-baseline gap-2 border-t border-zinc-950/15 pt-3">
                      <span className="font-display text-xl font-bold tabular-nums text-zinc-950">
                        {u.metric}
                      </span>
                      <span className="text-[11px] font-semibold text-zinc-800">{u.metricLabel}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BANK-READY — Single deliberate monochrome anchor block */}
        <section className="bg-zinc-950 py-20 text-white sm:py-24">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-400">
                Bank-ready records
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
                Why lenders reject receipt books and trust Ledger.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
                When you apply for working capital or supplier credit, officers want deposits that reconcile — not month-end guesses.
              </p>
            </div>

            <div className="divide-y divide-zinc-800 border-y border-zinc-800 lg:col-span-6">
              {[
                {
                  icon: Lock,
                  title: 'Locked, timestamped daily closes',
                  body: 'No silent edits or deleted entries. Corrections require a logged audit reason.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Verified digital vs. cash split',
                  body: 'Separates EcoCash and InnBucks reference-verified inflows from self-reported cash.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-4 py-6">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <div>
                      <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                      <p className="mt-1 text-sm text-zinc-400">{item.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <div className="mb-14 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                Pricing
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-4xl">
                Simple, local, transparent.
              </h2>
              <p className="mt-3 text-sm text-zinc-600">
                Pay via EcoCash, Paynow, or USD Cash. Start with a free 14-day pilot.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="neu-card flex flex-col rounded-2xl p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">
                  14-Day Free Pilot
                </p>
                <p className="font-display mt-4 text-5xl font-bold tabular-nums tracking-tight text-zinc-950">
                  $0
                </p>
                <p className="mt-2 text-sm text-zinc-600">
                  Full access, guided setup, zero card required.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-zinc-700">
                  {[
                    'USD, ZiG, EcoCash & InnBucks tracking',
                    'Instant EcoCash / InnBucks SMS parser',
                    'WhatsApp or in-person onboarding',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-600" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setInstallOpen(true)}
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-950 bg-white py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-100"
                >
                  Start free pilot
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-col rounded-2xl border border-zinc-950 bg-zinc-950 p-8 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-400">
                  SME Monthly
                </p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-display text-5xl font-bold tabular-nums tracking-tight">
                    $20
                  </span>
                  <span className="text-sm text-zinc-400">/ month</span>
                </div>
                <p className="mt-2 text-sm text-zinc-400">
                  Billed via EcoCash, Paynow, or USD Cash.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-zinc-200">
                  {[
                    'Unlimited daily transactions & staff entries',
                    'Morning rate lock & duplicate SMS blocking',
                    '6 PM WhatsApp briefs & debtor nudges',
                    'Bank-ready Monthly P&L & audit PDF',
                    'Offline-first PWA for any phone',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-400" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setInstallOpen(true)}
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-white py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
                >
                  Open &amp; install Ledger
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="mt-8 text-center text-xs text-zinc-500">
              No app store needed — install straight from Chrome (Android) or Safari (iPhone) at{' '}
              <button
                type="button"
                onClick={() => setInstallOpen(true)}
                className="font-semibold text-zinc-900 underline underline-offset-2"
              >
                ledger-zw.pages.dev
              </button>
              .
            </p>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-zinc-200 bg-[#FAFAFA] py-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <LedgerLogo size={26} />
              <span className="font-display text-sm font-bold tracking-tight">Ledger</span>
              <span className="text-xs text-zinc-400">·</span>
              <span className="text-xs text-zinc-500">
                Crafted by{' '}
                <a
                  href={WEBSMITH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-zinc-900 underline underline-offset-2 hover:text-emerald-700"
                >
                  Websmith Studio
                </a>
              </span>
            </div>

            <div className="flex flex-wrap gap-6 text-xs font-medium text-zinc-500">
              <button
                type="button"
                onClick={() => setInstallOpen(true)}
                className="hover:text-zinc-950"
              >
                Open App
              </button>
              <a href={`${APP_URL}privacy`} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-950">
                Privacy &amp; Terms
              </a>
              <a href="#demo" className="hover:text-zinc-950">Demo</a>
              <a href="#pricing" className="hover:text-zinc-950">Pricing</a>
            </div>
          </div>

          <p className="mt-6 max-w-3xl text-[11px] leading-relaxed text-zinc-400">
            Ledger automates daily bookkeeping, cash-up, and management reporting for Zimbabwean SMEs. It does not replace a registered public accountant, certified auditor, or ZIMRA-accredited fiscal device for statutory ZIMRA TaRMS or FDMS tax filings.
          </p>
        </div>
      </footer>
    </div>
  );
}
