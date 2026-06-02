export default function CartIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 350"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Cart Body */}
      <rect x="80" y="160" width="240" height="130" rx="12" fill="#C62828" />
      <rect x="80" y="160" width="240" height="130" rx="12" fill="url(#cartGradient)" />

      {/* Cart Top Rim */}
      <rect x="75" y="155" width="250" height="14" rx="6" fill="#B71C1C" />

      {/* Metal handles */}
      <rect x="75" y="120" width="8" height="40" rx="4" fill="#8D8D8D" />
      <rect x="317" y="120" width="8" height="40" rx="4" fill="#8D8D8D" />
      <rect x="75" y="116" width="250" height="10" rx="5" fill="#A0A0A0" />

      {/* Wheel */}
      <circle cx="140" cy="295" r="28" fill="#555" />
      <circle cx="140" cy="295" r="22" fill="#777" />
      <circle cx="140" cy="295" r="6" fill="#999" />
      {/* Wheel spokes */}
      <line x1="140" y1="275" x2="140" y2="315" stroke="#888" strokeWidth="2" />
      <line x1="120" y1="295" x2="160" y2="295" stroke="#888" strokeWidth="2" />

      <circle cx="260" cy="295" r="28" fill="#555" />
      <circle cx="260" cy="295" r="22" fill="#777" />
      <circle cx="260" cy="295" r="6" fill="#999" />
      <line x1="260" y1="275" x2="260" y2="315" stroke="#888" strokeWidth="2" />
      <line x1="240" y1="295" x2="280" y2="295" stroke="#888" strokeWidth="2" />

      {/* Axle */}
      <line x1="140" y1="293" x2="260" y2="293" stroke="#666" strokeWidth="4" />

      {/* Steam coming from cart */}
      <g opacity="0.4">
        <path d="M160 150 Q165 130 160 110" stroke="#DDD" strokeWidth="3" fill="none" strokeLinecap="round">
          <animate attributeName="d" values="M160 150 Q165 130 160 110;M160 150 Q155 130 160 110;M160 150 Q165 130 160 110" dur="3s" repeatCount="indefinite" />
        </path>
        <path d="M200 145 Q205 125 200 105" stroke="#DDD" strokeWidth="3" fill="none" strokeLinecap="round">
          <animate attributeName="d" values="M200 145 Q205 125 200 105;M200 145 Q195 125 200 105;M200 145 Q205 125 200 105" dur="3.5s" repeatCount="indefinite" />
        </path>
        <path d="M240 150 Q245 130 240 110" stroke="#DDD" strokeWidth="3" fill="none" strokeLinecap="round">
          <animate attributeName="d" values="M240 150 Q245 130 240 110;M240 150 Q235 130 240 110;M240 150 Q245 130 240 110" dur="2.8s" repeatCount="indefinite" />
        </path>
      </g>

      {/* Bowl on cart */}
      <ellipse cx="200" cy="170" rx="60" ry="18" fill="#FFF8F0" stroke="#E0D0C0" strokeWidth="2" />
      <ellipse cx="200" cy="168" rx="50" ry="12" fill="#F5E6D3" />

      {/* Food inside bowl */}
      <circle cx="185" cy="166" r="6" fill="#E8C48C" />
      <circle cx="200" cy="164" r="7" fill="#E8C48C" />
      <circle cx="215" cy="166" r="5" fill="#E8C48C" />
      <circle cx="192" cy="162" r="4" fill="#F0D4A0" />
      <circle cx="208" cy="163" r="5" fill="#F0D4A0" />

      {/* BCA text on cart */}
      <text x="200" y="230" textAnchor="middle" fill="white" fontSize="28" fontWeight="bold" fontFamily="sans-serif">
        BCA
      </text>
      <text x="200" y="255" textAnchor="middle" fill="#FFCDD2" fontSize="11" fontFamily="sans-serif">
        Bakso Cilok Ayam
      </text>

      {/* Gradient definitions */}
      <defs>
        <linearGradient id="cartGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D32F2F" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#B71C1C" stopOpacity="0.3" />
        </linearGradient>
      </defs>
    </svg>
  );
}
