const RAILS = [
  {
    name: 'EcoCash',
    sub: 'USD & ZiG',
    src: '/logos/ecocash.png',
    alt: 'EcoCash official logo',
  },
  {
    name: 'InnBucks',
    sub: 'MicroBank Wallet',
    src: '/logos/innbucks.png',
    alt: 'InnBucks official logo',
  },
  {
    name: 'ZimSwitch',
    sub: 'Swipe / POS',
    src: '/logos/zimswitch.jpg',
    alt: 'ZimSwitch official logo',
  },
  {
    name: 'Paynow',
    sub: 'Local Billing',
    src: '/logos/paynow.png',
    alt: 'Paynow official logo',
  },
  {
    name: 'WhatsApp',
    sub: '6 PM Pulse & Nudges',
    src: '/logos/whatsapp.svg',
    alt: 'WhatsApp official logo',
  },
  {
    name: 'ZIMRA',
    sub: 'Management Packs*',
    src: '/logos/zimra.png',
    alt: 'ZIMRA official logo',
  },
];

export function RailsCarousel() {
  const doubled = [...RAILS, ...RAILS, ...RAILS];

  return (
    <section
      aria-label="Supported payment rails and channels"
      className="border-b border-zinc-200 bg-white py-9"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="mb-5 text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
          Works with the platforms Zimbabwean SMEs already run on
        </p>
      </div>

      <div className="ledger-carousel-mask overflow-hidden">
        <div className="ledger-carousel-track gap-4 px-4">
          {doubled.map((rail, idx) => (
            <div
              key={`${rail.name}-${idx}`}
              className="glass-pill flex shrink-0 items-center gap-3 rounded-2xl px-4 py-2.5"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1 shadow-[0_1px_3px_rgba(9,9,11,0.08)]">
                <img
                  src={rail.src}
                  alt={rail.alt}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <p className="font-display text-sm font-bold text-zinc-950">{rail.name}</p>
                <p className="text-[10px] font-medium text-zinc-500">{rail.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 px-5 text-center text-[10px] text-zinc-400">
        *Ledger prepares management summaries and does not replace ZIMRA-accredited fiscal devices for statutory TaRMS/FDMS filing.
      </p>
    </section>
  );
}
