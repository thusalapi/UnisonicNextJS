/** Small Santa hat drawn over the corner of a sale badge (decorative). */
export default function SantaHat({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 48" aria-hidden="true" className={`pointer-events-none ${className}`}>
      <path d="M6 38 C10 18 22 6 38 5 C48 5 54 12 55 20 C52 16 47 15 44 18 C38 24 40 32 42 38 Z" fill="#D32F2F" />
      <path d="M38 5 C46 4 53 10 55 20" fill="none" stroke="#9E1F19" strokeWidth="1.5" opacity=".5" />
      <rect x="2" y="34" width="44" height="11" rx="5.5" fill="#fff" />
      <circle cx="54" cy="22" r="6" fill="#fff" />
    </svg>
  );
}
