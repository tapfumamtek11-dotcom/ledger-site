'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  MessageCircle,
  Sparkles,
  Calculator,
  FileCheck2,
  AlertCircle,
} from 'lucide-react';

interface ParsedDemo {
  amount: string;
  sender: string;
  channel: string;
  ref: string;
  currency: 'USD' | 'ZiG';
}

const SAMPLE_SMS = [
  {
    id: 'ecocash-usd',
    label: 'EcoCash USD',
    text: 'Approval Code: PP241103.1842.K01423. Received $45.00 USD from Tinashe Moyo. New balance: $214.50 USD.',
  },
  {
    id: 'ecocash-zig',
    label: 'EcoCash ZiG',
    text: 'EcoCash: You have received ZiG 530.00 from Rudo Ncube. Approval Code: PP261224.1501.B99881. New balance: ZiG 1,240.00.',
  },
  {
    id: 'innbucks',
    label: 'InnBucks USD',
    text: 'InnBucks: You have received USD 85.00 from Nyasha Mutasa on 24/12/2026 12:10. Ref: IB-20261224-00123.',
  },
];

function parseSampleSms(raw: string): ParsedDemo | null {
  const text = raw.trim();
  if (!text) return null;

  const isInnbucks = /innbucks/i.test(text);
  const isEcocash = /ecocash|approval\s*code|PP\d{6}/i.test(text);
  if (!isInnbucks && !isEcocash) return null;

  const refMatch =
    /(?:Approval\s*Code|Ref(?:erence)?)\s*[:#]?\s*([A-Z0-9._-]{5,})/i.exec(text) ??
    /\b((?:PP|MP|IB)[A-Z0-9._-]{6,})\b/i.exec(text);
  if (!refMatch?.[1]) return null;

  const amtMatch =
    /(?:ZiG|ZWG)\s*([\d,]+(?:\.\d{1,2})?)/i.exec(text) ??
    /(?:USD|US\$|\$)\s*([\d,]+(?:\.\d{1,2})?)/i.exec(text) ??
    /([\d,]+(?:\.\d{1,2})?)\s*USD/i.exec(text);
  if (!amtMatch?.[1]) return null;

  const isZig = /(?:ZiG|ZWG)/i.test(amtMatch[0]);
  const senderMatch = /from\s+([A-Za-z][A-Za-z\s.'-]{1,35}?)(?:\s+on\s|\.|,|Ref|New|$)/i.exec(text);

  return {
    amount: amtMatch[1].replace(/,/g, ''),
    currency: isZig ? 'ZiG' : 'USD',
    sender: senderMatch?.[1]?.trim() ?? 'Verified Sender',
    channel: isInnbucks ? 'InnBucks' : isZig ? 'EcoCash (ZiG)' : 'EcoCash',
    ref: refMatch[1].replace(/\.$/, '').toUpperCase(),
  };
}

function fmtUsd(val: number): string {
  return `$${val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function InteractiveSimulator() {
  const [smsText, setSmsText] = useState(SAMPLE_SMS[0].text);
  const parsed = useMemo(() => parseSampleSms(smsText), [smsText]);

  const [usdCash, setUsdCash] = useState(210);
  const [zigCash, setZigCash] = useState(2650);
  const [ecocash, setEcocash] = useState(145);
  const [innbucks, setInnbucks] = useState(85);
  const [zigRate, setZigRate] = useState(26.5);
  const [showReport, setShowReport] = useState(false);

  const zigUsdEq = zigRate > 0 ? zigCash / zigRate : 0;
  const totalCashUsd = usdCash + zigUsdEq + ecocash + innbucks;
  const digitalUsd = ecocash + innbucks;
  const cashDrawerUsd = usdCash + zigUsdEq;
  const estCosts = Math.round(totalCashUsd * 0.42 * 100) / 100;
  const realProfit = totalCashUsd - estCosts;
  const verifiedPct = totalCashUsd > 0 ? Math.round((digitalUsd / totalCashUsd) * 100) : 0;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* 1. Interactive SMS Parser */}
      <div className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-950 text-emerald-400">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-zinc-950">1. Instant SMS Parser</h3>
            <p className="text-xs text-zinc-500">Tap a sample or edit the text</p>
          </div>
        </div>

        <div className="mb-3 flex flex-wrap gap-1.5">
          {SAMPLE_SMS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSmsText(s.text)}
              className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                smsText === s.text
                  ? 'border-zinc-950 bg-zinc-950 text-white'
                  : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-400'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <textarea
          rows={3}
          value={smsText}
          onChange={(e) => setSmsText(e.target.value)}
          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs leading-relaxed text-zinc-800 focus:border-zinc-950 focus:bg-white focus:outline-none"
          aria-label="Sample EcoCash or InnBucks SMS"
        />

        <div className="mt-4 flex-1">
          {parsed ? (
            <motion.div
              key={parsed.ref + parsed.amount}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 font-bold text-emerald-800">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Status: Verified
                </span>
                <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-900 border border-emerald-200">
                  {parsed.ref}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-zinc-800">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-zinc-500">Amount</span>
                  <strong className="text-sm tabular-nums">
                    {parsed.currency === 'USD' ? `$${parsed.amount} USD` : `ZiG ${parsed.amount}`}
                  </strong>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-zinc-500">Channel</span>
                  <strong className="text-sm">{parsed.channel}</strong>
                </div>
                <div className="col-span-2">
                  <span className="block text-[10px] uppercase tracking-wider text-zinc-500">Sender</span>
                  <strong className="text-sm">{parsed.sender}</strong>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>Paste a valid EcoCash or InnBucks SMS containing an amount and reference code.</span>
            </div>
          )}
        </div>
      </div>

      {/* 2. Daily Multi-Currency Calculator */}
      <div className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-950 text-white">
            <Calculator className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-zinc-950">2. Multi-Currency Calculator</h3>
            <p className="text-xs text-zinc-500">Live conversion at morning rate</p>
          </div>
        </div>

        <div className="space-y-3 text-xs">
          <label className="block">
            <div className="mb-1 flex justify-between font-medium text-zinc-700">
              <span>USD Cash</span>
              <span className="font-bold tabular-nums">{fmtUsd(usdCash)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={1000}
              step={10}
              value={usdCash}
              onChange={(e) => setUsdCash(Number(e.target.value))}
              className="w-full accent-zinc-950"
            />
          </label>

          <label className="block">
            <div className="mb-1 flex justify-between font-medium text-zinc-700">
              <span>ZiG Cash (at {zigRate.toFixed(1)} / USD)</span>
              <span className="font-bold tabular-nums">
                ZiG {zigCash.toLocaleString()} ({fmtUsd(zigUsdEq)})
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={15000}
              step={250}
              value={zigCash}
              onChange={(e) => setZigCash(Number(e.target.value))}
              className="w-full accent-zinc-950"
            />
          </label>

          <label className="block">
            <div className="mb-1 flex justify-between font-medium text-zinc-700">
              <span>EcoCash (USD)</span>
              <span className="font-bold tabular-nums text-emerald-700">{fmtUsd(ecocash)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={1000}
              step={5}
              value={ecocash}
              onChange={(e) => setEcocash(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </label>

          <label className="block">
            <div className="mb-1 flex justify-between font-medium text-zinc-700">
              <span>InnBucks (USD)</span>
              <span className="font-bold tabular-nums text-emerald-700">{fmtUsd(innbucks)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={1000}
              step={5}
              value={innbucks}
              onChange={(e) => setInnbucks(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </label>

          <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2">
            <span className="font-medium text-zinc-600">Today&apos;s ZiG Rate</span>
            <input
              type="number"
              step="0.5"
              min="1"
              value={zigRate}
              onChange={(e) => setZigRate(Math.max(1, Number(e.target.value) || 26.5))}
              className="w-20 rounded-lg border border-zinc-300 bg-white px-2 py-1 text-right font-bold tabular-nums focus:border-zinc-950 focus:outline-none"
              aria-label="ZiG to USD rate"
            />
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-zinc-950 p-4 text-white">
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
              True USD Total
            </span>
            <span className="text-[11px] font-semibold text-emerald-400">
              {verifiedPct}% Digital
            </span>
          </div>
          <p className="mt-1 text-3xl font-extrabold tabular-nums">{fmtUsd(totalCashUsd)}</p>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${verifiedPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* 3. Interactive 6 PM WhatsApp Report Preview */}
      <div className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <MessageCircle className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-zinc-950">3. The 6 PM WhatsApp Brief</h3>
            <p className="text-xs text-zinc-500">Generated from your live sliders</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowReport(true)}
          className="mb-4 w-full rounded-xl bg-zinc-950 py-3 text-sm font-bold text-white transition hover:bg-zinc-800 active:scale-[0.99]"
        >
          {showReport ? 'Refresh 6 PM Report' : 'Generate 6 PM Report'}
        </button>

        <div className="flex-1">
          <AnimatePresence mode="wait">
            {showReport ? (
              <motion.div
                key={`${totalCashUsd.toFixed(0)}-${verifiedPct}`}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl border border-emerald-200 bg-[#ECFDF5] p-4 font-sans text-xs leading-relaxed text-zinc-900 shadow-inner"
              >
                <p className="font-bold text-zinc-950">Harare Auto Fix — 6 PM Pulse</p>
                <p className="mb-2 text-emerald-700 font-semibold">● Healthy Day</p>
                <div className="space-y-1 border-y border-emerald-200/80 py-2 tabular-nums">
                  <p>
                    <strong>Real Profit:</strong> {fmtUsd(realProfit)}
                  </p>
                  <p className="text-zinc-600">
                    Sales {fmtUsd(totalCashUsd)} − Est. Costs {fmtUsd(estCosts)}
                  </p>
                </div>
                <div className="space-y-1 py-2 tabular-nums">
                  <p>
                    <strong>Cash Drawer:</strong> {fmtUsd(cashDrawerUsd)}
                  </p>
                  <p>
                    <strong>Digital Money:</strong> {fmtUsd(digitalUsd)}
                  </p>
                  <p className="text-amber-700 font-semibold">
                    Overdue Debtors: $150.00 (2 shops)
                  </p>
                </div>
                <div className="mt-1 flex items-center justify-between text-[10px] text-zinc-500">
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                    <FileCheck2 className="h-3 w-3" /> Ready to forward
                  </span>
                  <span>18:00 ✓✓</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex h-full min-h-[190px] flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-6 text-center text-xs text-zinc-500"
              >
                <MessageCircle className="mb-2 h-6 w-6 text-zinc-400" />
                <p>
                  Adjust the sliders and tap <strong>Generate 6 PM Report</strong> to preview the exact WhatsApp message sent to the owner.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
