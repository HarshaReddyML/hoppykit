export default function Frog({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <ellipse cx="32" cy="40" rx="24" ry="18" fill="#8be06b" stroke="var(--frog-line)" strokeWidth="3" />
      <circle cx="20" cy="22" r="10" fill="#8be06b" stroke="var(--frog-line)" strokeWidth="3" />
      <circle cx="44" cy="22" r="10" fill="#8be06b" stroke="var(--frog-line)" strokeWidth="3" />
      <circle cx="20" cy="21" r="6" fill="#fff" /><circle cx="44" cy="21" r="6" fill="#fff" />
      <circle cx="21" cy="22" r="3" fill="#1f2a16" /><circle cx="45" cy="22" r="3" fill="#1f2a16" />
      <path d="M20 42 Q32 52 44 42" stroke="#1f2a16" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="14" cy="38" r="3" fill="#ff8fb4" /><circle cx="50" cy="38" r="3" fill="#ff8fb4" />
    </svg>
  );
}
