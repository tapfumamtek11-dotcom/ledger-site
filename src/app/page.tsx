'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CarFront,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Lock,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  TrendingUp,
  Wallet,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { InteractiveSimulator } from '@/components/InteractiveSimulator';
import { LedgerLogo } from '@/components/LedgerLogo';

const APP_URL = 'https://ledger-zw.pages.dev/';

const PAIN_POINTS = [
  {
    title: 'The $300/mo Accountant Tax',
    pain: 'Most SMEs pay hundreds each month for someone to manually type paper receipts into Excel weeks later — long after the cash is gone.',
    fix: 'Ledger tracks every dollar automatically in real time for $15/month.',
  },
  {
    title: 'The Multi-Currency Nightmare',
    pain: 'Balancing USD cash, ZiG, EcoCash, and InnBucks across shifting daily rates guarantees costly cash-up errors.',
    fix: 'Lock the morning ZiG rate once. Ledger keeps every transaction exact forever.',
  },
  {
    title: 'Unbankable Records',
    pain: 'Microfinance and bank loans get rejected when your only "books" live inside WhatsApp threads and crumpled receipt books.',
    fix: 'Export clean, bank-ready Monthly P&L PDFs separating verified digital money from cash.',
  },
  {
    title: 'Where Did the Profit Go?',
    pain: 'Your counter looks busy all day, staff handle money, and at 6 PM you still don’t know your true net margin.',
    fix: 'One tap shows Real Profit, exact wallet balances, and who owes you — zero jargon.',
  },
];

const USE_CASES = [
  {
    icon: CarFront,
    title: 'The Auto Workshop',
    location: 'Msasa / Graniteside',
    summary:
      'Tracks spare parts bought on supplier credit, fleet service deposits, and multi-currency mechanics’ labor without slowing down the workshop bay.',
    stats: [
      { label: 'Weekly parts tracked', value: '$1,480' },
      { label: 'Fleet balances recovered', value: '3× faster' },
    ],
  },
  {
    icon: Store,
    title: 'Retail Boutique / Salon',
    location: 'Avondale / Harare CBD',
    summary:
      'Owner checks staff sales from home at 6 PM, locks closed days against silent edits, and stops mysterious drawer shortages.',
    stats: [
      { label: 'Daily cash-up time', value: '10 sec' },
      { label: 'Cash discrepancy', value: '$0' },
    ],
  },
  {
    icon: Wrench,
    title: 'Solar & Hardware Supplier',
    location: 'Borrowdale / Chitungwiza',
    summary:
      'Records big customer deposits, tracks remaining balances owing, and verifies EcoCash reference codes before releasing a single panel or bag of cement.',
    stats: [
      { label: 'Duplicate SMS blocked', value: '100%' },
      { label: 'Verified digital trail', value: 'Ref-locked' },
    ],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45 },
};

export default function MarketingPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-950">
      {/* STICKY NAV */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <LedgerLogo size={32} />
            <span className="text-lg font-extrabold tracking-tight">Ledger</span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-zinc-600 md:flex">
            <a href="#why" className="transition hover:text-zinc-950">Why Ledger</a>
            <a href="#simulator" className="transition hover:text-zinc-950">Interactive Demo</a>
            <a href="#features" className="transition hover:text-zinc-950">Features</a>
            <a href="#use-cases" className="transition hover:text-zinc-950">Use Cases</a>
            <a href="#pricing" className="transition hover:text-zinc-950">Pricing</a>
          </nav>

          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-bold text-white transition hover:bg-zinc-800 sm:text-sm"
          >
            Open App
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      <main>
        {/* SECTION 1: HERO */}
        <section className="bg-grid relative overflow-hidden border-b border-zinc-200">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-800 shadow-xs">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                The 6 PM Pocket Accountant for Zimbabwe&apos;s SMEs
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.06] tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
                Know your exact daily profit before you lock your shop.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                Stop losing cash to manual counting and messy receipt books. Ledger turns daily{' '}
                <strong className="text-zinc-900">USD, ZiG, EcoCash, and InnBucks</strong> sales into
                plain-English profit summaries and bank-ready records in{' '}
                <strong className="text-zinc-900">10 seconds a day</strong>. No accounting jargon required.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-950 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-zinc-950/15 transition hover:bg-zinc-800"
                >
                  Start 14-Day Free Trial
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#simulator"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-6 py-3.5 text-sm font-bold text-zinc-900 transition hover:border-zinc-950"
                >
                  Try Instant Interactive Demo
                </a>
              </div>

              <p className="mt-5 flex items-center gap-2 text-xs font-medium text-zinc-500">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                Built for Harare retail, auto workshops, hardware stores, and salons. Zero credit card needed.
              </p>
            </motion.div>

            {/* 3D Floating Mobile UI Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 26, rotateY: -6 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="flex justify-center lg:col-span-5"
              style={{ perspective: '1200px' }}
            >
              <div className="relative w-full max-w-[330px]">
                {/* Floating Bank-Ready Badge */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -right-3 -top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-[11px] font-bold text-emerald-800 shadow-lg"
                >
                  <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" />
                  Bank-Ready Report
                </motion.div>

                {/* Phone Frame */}
                <div className="rounded-[2.5rem] border-[6px] border-zinc-950 bg-zinc-950 p-1.5 shadow-2xl shadow-zinc-950/30">
                  <div className="overflow-hidden rounded-[2rem] bg-[#FAFAFA] p-4">
                    <div className="mx-auto mb-3 h-1.5 w-20 rounded-full bg-zinc-300" />

                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <LedgerLogo size={24} />
                        <div>
                          <p className="text-xs font-bold leading-none">6 PM Daily Standing</p>
                          <p className="text-[10px] text-zinc-500">Msasa Auto Fix · Today</p>
                        </div>
                      </div>
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                        Healthy
                      </span>
                    </div>

                    <div className="rounded-2xl bg-zinc-950 p-4 text-white">
                      <div className="flex items-center justify-between text-[10px] text-zinc-400">
                        <span className="uppercase tracking-wider">Today&apos;s Real Profit</span>
                        <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
                      </div>
                      <p className="mt-1 text-3xl font-extrabold tabular-nums">$235.00</p>
                      <p className="mt-0.5 text-[11px] text-zinc-400">
                        Sales $310.00 − Costs $75.00
                      </p>
                    </div>

                    <div className="mt-3 rounded-2xl border border-zinc-200 bg-white p-3.5">
                      <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                        <span>Where Your Money Is</span>
                        <Wallet className="h-3.5 w-3.5" />
                      </div>
                      <div className="space-y-1.5 text-xs tabular-nums">
                        <div className="flex justify-between">
                          <span className="text-zinc-600">USD Cash</span>
                          <strong className="text-zinc-950">$355.00</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-600">EcoCash (Verified)</span>
                          <strong className="text-emerald-700">$85.00</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-600">ZiG eq. (@ 26.5)</span>
                          <strong className="text-zinc-950">$45.00</strong>
                        </div>
                        <div className="flex justify-between border-t border-zinc-100 pt-1.5">
                          <span className="font-medium text-amber-700">Who Owes You</span>
                          <strong className="text-amber-700">$150.00</strong>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-semibold text-emerald-900">
                      <span className="inline-flex items-center gap-1.5">
                        <Lock className="h-3 w-3" />
                        Ready to lock today
                      </span>
                      <span className="text-emerald-700">Close →</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2: THE HARARE PAIN POINT */}
        <section id="why" className="border-b border-zinc-200 bg-white py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
                Why Traditional Accounting Fails You
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
                Built for how Zimbabwean shops actually handle money.
              </h2>
              <p className="mt-3 text-sm text-zinc-600 sm:text-base">
                Desktop spreadsheets were never built for power cuts, dual currencies, and EcoCash rushes.
              </p>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
              {PAIN_POINTS.map((item, idx) => (
                <motion.div
                  key={item.title}
                  {...fadeUp}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6"
                >
                  <div className="mb-3 flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-200 text-zinc-700">
                      <X className="h-3 w-3" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-zinc-950">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-600">{item.pain}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs font-semibold text-emerald-900">
                    <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item.fix}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE 30-SECOND SIMULATOR */}
        <section id="simulator" className="bg-grid border-b border-zinc-200 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div {...fadeUp} className="mx-auto mb-12 max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
                Interactive Product Demo
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
                Try Ledger in 30 seconds.
              </h2>
              <p className="mt-3 text-sm text-zinc-600 sm:text-base">
                Test the real SMS parser, slide your USD &amp; ZiG numbers, and generate a live 6 PM WhatsApp brief right here.
              </p>
            </motion.div>

            <InteractiveSimulator />
          </div>
        </section>

        {/* SECTION 4: DEEP-DIVE FEATURES */}
        <section id="features" className="border-b border-zinc-200 bg-white py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div {...fadeUp} className="mx-auto mb-12 max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
                Deep-Dive Features
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
                Everything that replaces exhausting bookkeeping.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
              <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 md:col-span-3">
                <Zap className="mb-3 h-5 w-5 text-emerald-600" />
                <h3 className="text-lg font-bold">10-Second Entry &amp; SMS Paste</h3>
                <p className="mt-2 text-sm text-zinc-600">
                  Large one-handed tap targets for busy counters. Paste EcoCash or InnBucks SMS messages to auto-fill amount, sender, and reference ID — duplicates are blocked automatically.
                </p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 font-mono text-[11px] font-semibold text-emerald-800">
                  <Sparkles className="h-3.5 w-3.5" />
                  Ref PP241103.1842.K01423 · Verified
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 md:col-span-3">
                <Clock className="mb-3 h-5 w-5 text-zinc-900" />
                <h3 className="text-lg font-bold">Automated Multi-Currency Balance</h3>
                <p className="mt-2 text-sm text-zinc-600">
                  Track USD Cash, ZiG, EcoCash, InnBucks, and Swipe side by side. Morning rate locks mean today&apos;s rate shift never rewrites last week&apos;s numbers.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] font-semibold">
                  {['USD Cash', 'ZiG', 'EcoCash', 'InnBucks', 'Swipe'].map((c) => (
                    <span key={c} className="rounded-full border border-zinc-300 bg-white px-2.5 py-1">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 md:col-span-2">
                <MessageCircle className="mb-3 h-5 w-5 text-emerald-600" />
                <h3 className="text-base font-bold">The 6 PM WhatsApp Brief</h3>
                <p className="mt-2 text-sm text-zinc-600">
                  One tap generates a clean end-of-day message showing Real Profit, cash drawer vs. digital money, and overdue debtors.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 md:col-span-2">
                <Smartphone className="mb-3 h-5 w-5 text-amber-600" />
                <h3 className="text-base font-bold">1-Tap Debtor Nudges</h3>
                <p className="mt-2 text-sm text-zinc-600">
                  Send polite, pre-filled WhatsApp payment reminders with the exact USD and ZiG amount owed and original due date.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 md:col-span-2">
                <FileText className="mb-3 h-5 w-5 text-zinc-900" />
                <h3 className="text-base font-bold">Bank-Ready PDF Exports</h3>
                <p className="mt-2 text-sm text-zinc-600">
                  Immutable daily closes produce crisp monochrome Profit &amp; Loss, channel split, and aging debtors PDFs for lenders.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: REAL-WORLD USE CASES */}
        <section id="use-cases" className="border-b border-zinc-200 bg-[#FAFAFA] py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div {...fadeUp} className="mx-auto mb-12 max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
                Who Is This For?
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
                Real Harare businesses running on Ledger.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {USE_CASES.map((uc) => {
                const Icon = uc.icon;
                return (
                  <motion.div
                    key={uc.title}
                    {...fadeUp}
                    className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-950 text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-600">
                        {uc.location}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-zinc-950">{uc.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">{uc.summary}</p>
                    <div className="mt-5 grid grid-cols-2 gap-2 border-t border-zinc-100 pt-4">
                      {uc.stats.map((st) => (
                        <div key={st.label}>
                          <p className="text-base font-extrabold tabular-nums text-zinc-950">{st.value}</p>
                          <p className="text-[11px] text-zinc-500">{st.label}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 6: HOW IT MAKES YOU BANK-READY */}
        <section className="bg-grid-dark bg-zinc-950 py-20 text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                  Trust &amp; Auditability
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Why banks reject receipt books and trust Ledger.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  When you apply for working capital or supplier credit, lenders want proof that matches your EcoCash and bank statements — not estimates scribbled at month-end.
                </p>
              </div>

              <div className="space-y-4 lg:col-span-6">
                {[
                  {
                    icon: Lock,
                    title: 'Locked, Timestamped Daily Audit Trails',
                    body: 'Once a day is closed, no entry can be silently edited or deleted. Corrections require a logged reason.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Verified Digital vs. Self-Reported Cash Split',
                    body: 'Every lender report clearly separates EcoCash/InnBucks reference-verified inflows from physical cash.',
                  },
                  {
                    icon: Building2,
                    title: 'Clean Monthly P&L & Debtors Aging PDF',
                    body: 'One-click monochrome PDF summary structured so loan officers and accountants can review it in 60 seconds.',
                  },
                ].map((row) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.title}
                      className="flex gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/80 p-5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white">{row.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">{row.body}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: PRICING & ONBOARDING */}
        <section id="pricing" className="bg-white py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <motion.div {...fadeUp} className="mx-auto mb-12 max-w-xl text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
                Simple, Local Pricing
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
                Costs less than one receipt book.
              </h2>
              <p className="mt-2 text-sm text-zinc-600">
                Start free today. Pay locally via EcoCash, Paynow, or USD Cash when you&apos;re ready.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Free Pilot */}
              <div className="flex flex-col rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-8">
                <span className="inline-flex w-fit rounded-full bg-zinc-200 px-3 py-1 text-xs font-bold text-zinc-800">
                  14-Day Free Pilot
                </span>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-5xl font-extrabold tabular-nums">$0</span>
                  <span className="text-sm text-zinc-500">/ 14 days</span>
                </div>
                <p className="mt-2 text-sm text-zinc-600">
                  Full access to every feature with zero credit card needed and guided setup.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-zinc-700">
                  {[
                    'Full USD, ZiG, EcoCash & InnBucks tracking',
                    'Instant EcoCash / InnBucks SMS parser',
                    'In-person or WhatsApp setup support',
                    'No demo clutter — start with real numbers',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-950 bg-white px-6 py-3.5 text-sm font-bold text-zinc-950 transition hover:bg-zinc-100"
                >
                  Start 14-Day Free Trial
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              {/* Monthly */}
              <div className="flex flex-col rounded-2xl border-2 border-zinc-950 bg-zinc-950 p-8 text-white shadow-xl">
                <span className="inline-flex w-fit rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-400">
                  Most Popular · SME Plan
                </span>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-5xl font-extrabold tabular-nums">$15</span>
                  <span className="text-sm text-zinc-400">/ month</span>
                </div>
                <p className="mt-2 text-sm text-zinc-400">
                  Billed easily via <strong className="text-white">EcoCash, Paynow, or USD Cash</strong>.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-zinc-200">
                  {[
                    'Unlimited daily transactions & staff entries',
                    'Full multi-currency ledger + morning rate lock',
                    'SMS parser with duplicate ref-code blocking',
                    'Daily 6 PM WhatsApp briefs & debtor nudges',
                    'Bank-ready Monthly P&L & Audit Trail PDF',
                    'Works offline during data or ZESA cuts',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-zinc-950 transition hover:bg-emerald-400"
                >
                  Launch Ledger Now
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Install Note */}
            <div className="mt-10 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-center text-xs text-zinc-600">
              <strong className="text-zinc-950">No App Store download required:</strong> Open{' '}
              <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                ledger-zw.pages.dev
              </a>{' '}
              on Android (Chrome → <em>Install app</em>) or iPhone (Safari → Share → <em>Add to Home Screen</em>).
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-zinc-200 bg-[#FAFAFA] py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <LedgerLogo size={28} />
              <span className="font-extrabold tracking-tight text-zinc-950">Ledger</span>
              <span className="text-xs text-zinc-500">· Zimbabwe SME Pocket Accountant</span>
            </div>
            <div className="flex flex-wrap gap-5 text-xs font-semibold text-zinc-600">
              <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-950">
                Open App
              </a>
              <a href={`${APP_URL}privacy`} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-950">
                Privacy &amp; Terms
              </a>
              <a href="#simulator" className="hover:text-zinc-950">Interactive Demo</a>
            </div>
          </div>
          <p className="mt-6 max-w-3xl text-[11px] leading-relaxed text-zinc-500">
            Compliance Disclaimer: Ledger automates daily bookkeeping, cash-up, and management reporting to help you run your business and share clean summaries with lenders. Ledger does not replace a registered public accountant, certified auditor, or ZIMRA-accredited fiscal device for statutory ZIMRA TaRMS or FDMS tax filings.
          </p>
        </div>
      </footer>
    </div>
  );
}
