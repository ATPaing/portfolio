export function AstronautIllustration({ reducedMotion }) {
  return (
  <div
    className={`relative w-[min(220px,38dvh)] h-[min(220px,38dvh)] sm:w-[min(280px,40dvh)] sm:h-[min(280px,40dvh)] lg:w-[min(340px,42dvh)] lg:h-[min(340px,42dvh)] flex items-center justify-center ${
      reducedMotion ? '' : 'animate-float-astronaut'
    }`}
  >
    <svg
      viewBox="0 0 360 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      role="img"
      aria-label="Illustration of an astronaut sitting on a crescent moon with a laptop"
    >
      {/* Rotating dashed orbital ring + orbiting starlet */}
      <g className={reducedMotion ? '' : 'animate-orbit-spin'}>
        <circle
          cx="180"
          cy="182"
          r="142"
          stroke="#8DDCFF"
          strokeOpacity="0.26"
          strokeWidth="1.5"
          strokeDasharray="4 7"
        />
        <circle cx="180" cy="40" r="4" fill="#8DDCFF" />
        <circle cx="180" cy="40" r="8" fill="#8DDCFF" fillOpacity="0.25" />
      </g>

      {/* Breathing ambient halo behind moon */}
      <circle
        cx="180"
        cy="184"
        r="118"
        fill="#8DDCFF"
        className={reducedMotion ? '' : 'animate-halo-pulse'}
        style={{ opacity: reducedMotion ? 0.06 : undefined }}
      />

      {/* Crescent moon */}
      <path
        d="M214 78C152 80 102 131 102 193C102 255 153 305 215 305C243 305 268 294 288 276C250 288 206 271 185 235C163 197 171 149 203 120C215 109 229 102 244 98C235 86 225 79 214 78Z"
        fill="#A5D8FF"
      />
      <path
        d="M214 78C152 80 102 131 102 193C102 255 153 305 215 305C243 305 268 294 288 276C250 288 206 271 185 235C163 197 171 149 203 120C215 109 229 102 244 98C235 86 225 79 214 78Z"
        fill="url(#moonGrad)"
      />
      {/* Moon craters */}
      <circle cx="136" cy="176" r="11" fill="#7AB8E8" fillOpacity="0.45" />
      <circle cx="154" cy="242" r="14" fill="#7AB8E8" fillOpacity="0.4" />
      <circle cx="128" cy="214" r="6.5" fill="#7AB8E8" fillOpacity="0.45" />

      {/* Backpack */}
      <rect
        x="148"
        y="148"
        width="28"
        height="54"
        rx="10"
        fill="#CBD5E1"
        stroke="#0F172A"
        strokeWidth="3"
      />

      {/* Legs sitting on crescent */}
      <path
        d="M174 202L218 228L204 252L168 226Z"
        fill="#F1F5F9"
        stroke="#0F172A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect
        x="202"
        y="236"
        width="30"
        height="16"
        rx="8"
        transform="rotate(24 202 236)"
        fill="#E2E8F0"
        stroke="#0F172A"
        strokeWidth="3"
      />

      {/* Torso */}
      <rect
        x="166"
        y="144"
        width="46"
        height="64"
        rx="18"
        fill="#F8FAFC"
        stroke="#0F172A"
        strokeWidth="3"
      />

      {/* Helmet */}
      <circle
        cx="196"
        cy="112"
        r="38"
        fill="#F8FAFC"
        stroke="#0F172A"
        strokeWidth="3"
      />
      {/* Helmet ear piece */}
      <circle cx="158" cy="112" r="9" fill="#8DDCFF" stroke="#0F172A" strokeWidth="3" />
      {/* Visor */}
      <rect
        x="176"
        y="92"
        width="48"
        height="36"
        rx="18"
        fill="#0B132B"
        stroke="#0F172A"
        strokeWidth="2.5"
      />
      {/* Visor reflection */}
      <path
        d="M186 102C192 97 204 97 212 101"
        stroke="#8DDCFF"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Arm reaching to laptop */}
      <g className={reducedMotion ? '' : 'animate-typing-bob'}>
        <path
          d="M186 164L222 184"
          stroke="#F8FAFC"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M186 164L222 184"
          stroke="#0F172A"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* Laptop */}
      <path
        d="M214 192L254 192L266 154L226 154Z"
        fill="#64748B"
        stroke="#0F172A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M198 192L252 192L244 202L192 202Z"
        fill="#94A3B8"
        stroke="#0F172A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Glowing laptop dot */}
      <circle
        cx="246"
        cy="173"
        r="3.2"
        fill="#E0F4FF"
        className={reducedMotion ? '' : 'animate-pulse-node'}
      />

      <defs>
        <linearGradient
          id="moonGrad"
          x1="102"
          y1="78"
          x2="288"
          y2="305"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#BDE9FF" />
          <stop offset="1" stopColor="#65B5D7" stopOpacity="0.85" />
        </linearGradient>
      </defs>
    </svg>
  </div>
  );
}
