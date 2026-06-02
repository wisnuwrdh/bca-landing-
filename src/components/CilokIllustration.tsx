export default function CilokIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Bowl */}
      <path d="M10 30 Q10 65 40 65 Q70 65 70 30 Z" fill="#FFF8F0" stroke="#E0D0C0" strokeWidth="2" />
      {/* Broth */}
      <ellipse cx="40" cy="38" rx="28" ry="10" fill="#F5E0B0" opacity="0.6" />
      {/* Cilok balls */}
      <circle cx="30" cy="36" r="7" fill="#E8C48C" />
      <circle cx="42" cy="34" r="8" fill="#E8C48C" />
      <circle cx="52" cy="37" r="6" fill="#E8C48C" />
      <circle cx="36" cy="30" r="5" fill="#F0D4A0" />
      <circle cx="48" cy="30" r="6" fill="#F0D4A0" />
      {/* Steam */}
      <path d="M32 18 Q35 10 32 4" stroke="#D0C0B0" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <path d="M42 14 Q45 6 42 0" stroke="#D0C0B0" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <path d="M52 18 Q55 10 52 4" stroke="#D0C0B0" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}
