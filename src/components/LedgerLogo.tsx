export function LedgerLogo({ size = 32, inverted = false }: { size?: number; inverted?: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="64" height="64" rx="16" fill={inverted ? '#FAFAFA' : '#09090B'} />
      <rect x="18" y="14" width="9" height="36" rx="3" fill={inverted ? '#09090B' : '#FAFAFA'} />
      <rect x="18" y="41" width="29" height="9" rx="3" fill={inverted ? '#09090B' : '#FAFAFA'} />
      <rect x="32" y="24" width="9" height="13" rx="3" fill="#10B981" />
      <circle cx="44" cy="18" r="3.2" fill="#34D399" />
    </svg>
  );
}
