export default function TahuIllustration({ type = "putih" }: { type?: "putih" | "kuning" }) {
  const color = type === "kuning" ? "#F0C040" : "#F5F0E0";
  const stroke = type === "kuning" ? "#D4A020" : "#D0C8B0";

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Bowl */}
      <path d="M10 30 Q10 65 40 65 Q70 65 70 30 Z" fill="#FFF8F0" stroke="#E0D0C0" strokeWidth="2" />
      {/* Broth */}
      <ellipse cx="40" cy="38" rx="28" ry="10" fill="#F5E0B0" opacity="0.5" />
      {/* Tofu pieces */}
      <rect x="26" y="32" width="12" height="10" rx="2" fill={color} stroke={stroke} strokeWidth="1.5" />
      <rect x="42" y="30" width="12" height="10" rx="2" fill={color} stroke={stroke} strokeWidth="1.5" />
      <rect x="34" y="26" width="10" height="8" rx="2" fill={color} stroke={stroke} strokeWidth="1.5" />
      <rect x="48" y="34" width="10" height="8" rx="2" fill={color} stroke={stroke} strokeWidth="1.5" />
      {/* Steam */}
      <path d="M32 18 Q35 10 32 4" stroke="#D0C0B0" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <path d="M42 14 Q45 6 42 0" stroke="#D0C0B0" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <path d="M52 18 Q55 10 52 4" stroke="#D0C0B0" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}
