'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, FileCheck2, MessageCircle } from 'lucide-react';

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
  const [showReport, setShowReport] = useState(true);

  const zigUsdEq = zigRate > 0 ? zigCash / zigRate : 0;
  const totalCashUsd = usdCash + zigUsdEq + ecocash + innbucks;
  const digitalUsd = ecocash + innbucks;
  const cashDrawerUsd = usdCash + zigUsdEq;
  const estCosts = Math.round(totalCashUsd * 0.42 * 100) / 100;
  const realProfit = totalCashUsd - estCosts;
  const verifiedPct = totalCashUsd > 0 ? Math.round((digitalUsd / totalCashUsd) * 100) : 0;

  return (
    <div className="neu-surface rounded-[28px] p-3 sm:p-5">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* 01 · SMS Parser */}
        <div className="neu-card flex flex-col rounded-2xl p-6">
          <div className="mb-5 flex items-baseline justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
              01 · SMS Parser
            </span>
            <span className="glass-pill rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
              Live regex
            </span>
          </div>

          <div className="mb-3 flex flex-wrap gap-1.5">
            {SAMPLE_SMS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSmsText(s.text)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                  smsText === s.text
                    ? 'bg-zinc-950 text-white shadow-sm'
                    : 'glass-pill text-zinc-700 hover:text-zinc-950'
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
            className="neu-well w-full rounded-xl p-3 font-mono text-[11px] leading-relaxed text-zinc-800 focus:outline-none"
            aria-label="Sample EcoCash or InnBucks SMS"
          />

          <div className="mt-4 flex-1">
            {parsed ? (
              <motion.div
                key={parsed.ref + parsed.amount}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="neu-well rounded-xl p-4 text-xs"
              >
                <div className="mb-3 flex items-center justify-between border-b border-zinc-200/80 pb-2.5">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Verified
                  </span>
                  <span className="font-mono text-[10px] font-medium text-zinc-500">
                    {parsed.ref}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-zinc-400">Amount</span>
                    <strong className="mt-0.5 block text-sm tabular-nums text-zinc-950">
                      {parsed.currency === 'USD' ? `$${parsed.amount}` : `ZiG ${parsed.amount}`}
                    </strong>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-zinc-400">Channel</span>
                    <strong className="mt-0.5 block text-sm text-zinc-950">{parsed.channel}</strong>
                  </div>
                  <div className="col-span-2">
                    <span className="block text-[10px] uppercase tracking-wider text-zinc-400">Sender</span>
                    <strong className="mt-0.5 block text-sm text-zinc-950">{parsed.sender}</strong>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-xs text-amber-900">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Paste a valid EcoCash or InnBucks SMS with an amount and reference code.</span>
              </div>
            )}
          </div>
        </div>

        {/* 02 · Multi-Currency Balance */}
        <div className="neu-card flex flex-col rounded-2xl p-6">
          <div className="mb-5 flex items-baseline justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
              02 · Daily Balance
            </span>
            <span className="glass-pill rounded-full px-2.5 py-0.5 text-[10px] font-semibold tabular-nums text-zinc-700">
              1 USD = {zigRate.toFixed(1)} ZiG
            </span>
          </div>

          <div className="space-y-4 text-xs">
            <label className="block">
              <div className="mb-1.5 flex justify-between">
                <span className="text-zinc-600">USD Cash</span>
                <span className="font-semibold tabular-nums text-zinc-950">{fmtUsd(usdCash)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={1000}
                step={10}
                value={usdCash}
                onChange={(e) => setUsdCash(Number(e.target.value))}
                className="neu-slider"
              />
            </label>

            <label className="block">
              <div className="mb-1.5 flex justify-between">
                <span className="text-zinc-600">ZiG Cash</span>
                <span className="font-semibold tabular-nums text-zinc-950">
                  {zigCash.toLocaleString()} <span className="text-zinc-400">({fmtUsd(zigUsdEq)})</span>
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={15000}
                step={250}
                value={zigCash}
                onChange={(e) => setZigCash(Number(e.target.value))}
                className="neu-slider"
              />
            </label>

            <label className="block">
              <div className="mb-1.5 flex justify-between">
                <span className="text-zinc-600">EcoCash (USD)</span>
                <span className="font-semibold tabular-nums text-emerald-700">{fmtUsd(ecocash)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={1000}
                step={5}
                value={ecocash}
                onChange={(e) => setEcocash(Number(e.target.value))}
                className="neu-slider neu-slider-emerald"
              />
            </label>

            <label className="block">
              <div className="mb-1.5 flex justify-between">
                <span className="text-zinc-600">InnBucks (USD)</span>
                <span className="font-semibold tabular-nums text-emerald-700">{fmtUsd(innbucks)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={1000}
                step={5}
                value={innbucks}
                onChange={(e) => setInnbucks(Number(e.target.value))}
                className="neu-slider neu-slider-emerald"
              />
            </label>

            <div className="flex items-center justify-between border-t border-zinc-100 pt-3">
              <span className="text-zinc-500">Morning ZiG Rate</span>
              <input
                type="number"
                step="0.5"
                min="1"
                value={zigRate}
                onChange={(e) => setZigRate(Math.max(1, Number(e.target.value) || 26.5))}
                className="w-20 rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 text-right font-semibold tabular-nums text-zinc-950 focus:border-zinc-950 focus:bg-white focus:outline-none"
                aria-label="ZiG to USD rate"
              />
            </div>
          </div>

          <div className="mt-5 border-t border-zinc-200 pt-4">
            <div className="flex items-baseline justify-between">
              <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-400">
                True USD Total
              </span>
              <span className="text-[11px] font-semibold text-emerald-700">
                {verifiedPct}% digital
              </span>
            </div>
            <p className="font-display mt-1 text-3xl font-bold tracking-tight tabular-nums text-zinc-950">
              {fmtUsd(totalCashUsd)}
            </p>
            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-zinc-100">
              <div
                className="h-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${verifiedPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* 03 · 6 PM WhatsApp Brief */}
        <div className="neu-card flex flex-col rounded-2xl p-6">
          <div className="mb-5 flex items-baseline justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
              03 · 6 PM Brief
            </span>
            <button
              type="button"
              onClick={() => setShowReport((v) => !v)}
              className="glass-pill rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-zinc-900 transition hover:text-emerald-700"
            >
              {showReport ? 'Reset' : 'Generate'}
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-between">
            <AnimatePresence mode="wait">
              {showReport ? (
                <motion.div
                  key={`${Math.round(totalCashUsd)}-${verifiedPct}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="neu-well rounded-2xl p-5 text-xs leading-relaxed text-zinc-800"
                >
                  <div className="mb-3 flex items-center justify-between border-b border-zinc-100 pb-2.5">
                    <span className="font-display font-bold text-zinc-950">Harare Auto Fix</span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                      Healthy Day
                    </span>
                  </div>
                  <div className="space-y-1.5 border-b border-zinc-100 pb-3 tabular-nums">
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Real Profit</span>
                      <strong className="text-zinc-950">{fmtUsd(realProfit)}</strong>
                    </div>
                    <div className="flex justify-between text-[11px] text-zinc-400">
                      <span>Sales {fmtUsd(totalCashUsd)}</span>
                      <span>Costs {fmtUsd(estCosts)}</span>
                    </div>
                  </div>
                  <div className="space-y-1.5 py-3 tabular-nums">
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Cash Drawer</span>
                      <span className="font-medium text-zinc-900">{fmtUsd(cashDrawerUsd)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Digital Money</span>
                      <span className="font-medium text-emerald-700">{fmtUsd(digitalUsd)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Overdue Debtors</span>
                      <span className="font-semibold text-amber-700">$150.00</span>
                    </div>
                  </div>
                  <div className="mt-1 flex items-center justify-between pt-2 text-[10px] text-zinc-400 border-t border-zinc-100">
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                      <FileCheck2 className="h-3 w-3" /> Ready for WhatsApp
                    </span>
                    <span>18:00</span>
                  </div>
                </motion.div>
              ) : (
                <motion.button
                  type="button"
                  onClick={() => setShowReport(true)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex h-full min-h-[220px] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-center text-xs text-zinc-500 transition hover:border-zinc-950 hover:text-zinc-950"
                >
                  <MessageCircle className="mb-2 h-5 w-5" />
                  <span>Click to generate 6 PM WhatsApp Brief</span>
                </motion.button>
              )}
            </AnimatePresence>

            <p className="mt-4 text-[11px] leading-relaxed text-zinc-500">
              Move any slider to watch profit, cash drawer, and digital balance update live.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
