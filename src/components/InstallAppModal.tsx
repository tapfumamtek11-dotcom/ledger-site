'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Download, ShieldCheck, Smartphone, X } from 'lucide-react';
import { LedgerLogo } from '@/components/LedgerLogo';

const APP_INSTALL_URL = 'https://ledger-zw.pages.dev/?install=1';
const PRIVACY_URL = 'https://ledger-zw.pages.dev/privacy';

export interface InstallAppModalProps {
  open: boolean;
  onClose: () => void;
}

export function InstallAppModal({ open, onClose }: InstallAppModalProps) {
  const [step, setStep] = useState<'prompt' | 'terms' | 'launched'>('prompt');
  const [agreed, setAgreed] = useState(false);

  const handleClose = () => {
    setStep('prompt');
    setAgreed(false);
    onClose();
  };

  const handleAcceptAndInstall = () => {
    if (!agreed) return;
    window.open(APP_INSTALL_URL, '_blank', 'noopener,noreferrer');
    setStep('launched');
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-modal-title"
        >
          {/* Dimmed blurred backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-zinc-950/45 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-white/80 bg-white/90 p-6 shadow-[0_32px_70px_-20px_rgba(9,9,11,0.45),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-950"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Step 1: Instant Install Prompt */}
            {step === 'prompt' && (
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <LedgerLogo size={42} />
                  <div>
                    <h2
                      id="install-modal-title"
                      className="font-display text-lg font-bold leading-tight text-zinc-950"
                    >
                      Install Ledger
                    </h2>
                    <p className="text-xs text-zinc-500">
                      ledger-zw.pages.dev · Free · Works offline
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-zinc-600">
                  Add Ledger straight to your home screen — tiny download, no App Store needed, and ready to log sales even without internet.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-[11px]">
                  <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3">
                    <p className="mb-1 flex items-center gap-1 font-bold text-zinc-900">
                      <Smartphone className="h-3.5 w-3.5 text-emerald-600" />
                      Android (Chrome)
                    </p>
                    <p className="text-zinc-500">Tap <strong>⋮ → Install app</strong> when Ledger opens.</p>
                  </div>
                  <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3">
                    <p className="mb-1 flex items-center gap-1 font-bold text-zinc-900">
                      <Smartphone className="h-3.5 w-3.5 text-zinc-700" />
                      iPhone (Safari)
                    </p>
                    <p className="text-zinc-500">Tap <strong>Share → Add to Home Screen</strong>.</p>
                  </div>
                </div>

                <div className="mt-6 flex gap-2.5">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="flex-1 rounded-xl border border-zinc-200 bg-white py-3 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50"
                  >
                    Not now
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep('terms')}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-950 py-3 text-xs font-bold text-white transition hover:bg-zinc-800"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Install App
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Terms of Use */}
            {step === 'terms' && (
              <div>
                <div className="mb-4 flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-950 text-emerald-400">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <h2
                      id="install-modal-title"
                      className="font-display text-base font-bold leading-tight text-zinc-950"
                    >
                      Terms of Use
                    </h2>
                    <p className="text-[11px] text-zinc-500">Please review and accept to continue</p>
                  </div>
                </div>

                <div className="max-h-48 space-y-3 overflow-y-auto rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-xs leading-relaxed text-zinc-700">
                  <p>
                    <strong className="text-zinc-950">1. Daily Bookkeeping Only:</strong> Ledger automates daily bookkeeping, cash-up, and management reporting. It does <strong>not</strong> replace a registered public accountant, certified auditor, or ZIMRA-accredited fiscal device for statutory TaRMS or FDMS tax filings.
                  </p>
                  <p>
                    <strong className="text-zinc-950">2. Your Data &amp; Privacy:</strong> Sales, expenses, exchange rates, and customer balances you enter belong to your business and are stored locally/offline in your browser storage (IndexedDB) until synced. We never sell your business data.
                  </p>
                  <p>
                    <strong className="text-zinc-950">3. Security:</strong> You are responsible for keeping your Owner Password private when sharing devices in Cashier Mode.
                  </p>
                  <p>
                    <a
                      href={PRIVACY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-zinc-950 underline underline-offset-2"
                    >
                      Read full Privacy &amp; Terms →
                    </a>
                  </p>
                </div>

                <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-xs text-zinc-700">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-zinc-950"
                  />
                  <span>
                    I have read and agree to the <strong>Terms of Use &amp; Privacy Policy</strong>.
                  </span>
                </label>

                <div className="mt-5 flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => setStep('prompt')}
                    className="flex-1 rounded-xl border border-zinc-200 bg-white py-3 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    disabled={!agreed}
                    onClick={handleAcceptAndInstall}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-3 text-xs font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Agree &amp; Install
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Confirmation */}
            {step === 'launched' && (
              <div className="py-2 text-center">
                <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-emerald-600" />
                <h2
                  id="install-modal-title"
                  className="font-display text-lg font-bold text-zinc-950"
                >
                  Opening Ledger…
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                  Tap <strong>Install app</strong> (Android) or <strong>Share → Add to Home Screen</strong> (iPhone) on the Ledger tab to finish installing.
                </p>
                <div className="mt-5 flex gap-2">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="flex-1 rounded-xl border border-zinc-200 py-2.5 text-xs font-semibold text-zinc-700"
                  >
                    Done
                  </button>
                  <a
                    href={APP_INSTALL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center rounded-xl bg-zinc-950 py-2.5 text-xs font-bold text-white"
                  >
                    Open Again
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
