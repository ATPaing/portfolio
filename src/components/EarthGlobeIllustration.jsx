export function EarthGlobeIllustration({ reducedMotion }) {
  const continentsTile = (offsetX) => (
    <g transform={`translate(${offsetX}, 0)`}>
      {/* Greenland */}
      <path
        d="M114 54C121 50 132 51 138 58C142 64 137 73 128 75C120 77 112 71 111 63C110 59 111 56 114 54Z"
        fill="#3C76B8"
        fillOpacity="0.65"
      />
      {/* North America */}
      <path
        d="M34 86C48 76 74 75 94 82C108 87 116 98 111 110C106 121 93 124 85 133C78 141 79 152 84 159C76 161 68 156 62 148C54 138 40 132 33 118C27 107 26 93 34 86Z"
        fill="#3C76B8"
        fillOpacity="0.68"
      />
      {/* South America */}
      <path
        d="M84 166C95 162 109 168 118 180C127 192 124 209 114 224C105 238 97 254 88 262C82 267 77 260 77 248C77 233 74 218 72 203C70 188 73 171 84 166Z"
        fill="#3C76B8"
        fillOpacity="0.66"
      />
      {/* UK & Ireland */}
      <path
        d="M156 97C160 95 165 98 166 103C166 107 162 110 158 109C154 108 153 100 156 97Z"
        fill="#4B8AD0"
        fillOpacity="0.82"
      />
      {/* Continental Europe */}
      <path
        d="M167 84C181 78 202 78 214 87C222 93 219 107 211 114C202 121 187 121 176 117C168 114 164 106 165 97C165 91 164 86 167 84Z"
        fill="#3C76B8"
        fillOpacity="0.7"
      />
      {/* Africa */}
      <path
        d="M164 129C178 123 199 124 212 134C224 143 229 159 224 176C218 194 208 216 196 232C189 241 180 241 175 230C169 216 167 198 160 183C153 168 148 152 153 139C155 134 159 131 164 129Z"
        fill="#3C76B8"
        fillOpacity="0.68"
      />
      {/* Asia */}
      <path
        d="M216 74C239 69 272 74 294 89C310 100 315 121 304 137C293 153 273 158 256 154C243 151 235 142 227 134C219 126 211 118 212 104C212 91 209 76 216 74Z"
        fill="#3C76B8"
        fillOpacity="0.64"
      />
      {/* Australia */}
      <path
        d="M268 192C281 188 296 193 302 204C307 213 301 226 289 229C277 232 264 225 261 214C259 205 261 195 268 192Z"
        fill="#3C76B8"
        fillOpacity="0.64"
      />
    </g>
  );

  const routes = [
    { d: 'M162 104 Q118 92 78 118', tx: 78, ty: 118, delay: '0s' },
    { d: 'M162 104 Q120 144 98 202', tx: 98, ty: 202, delay: '0.8s' },
    { d: 'M162 104 Q216 82 264 116', tx: 264, ty: 116, delay: '1.5s' },
    { d: 'M162 104 Q202 146 192 214', tx: 192, ty: 214, delay: '2.2s' },
  ];

  return (
    <div className="relative w-[min(220px,38dvh)] h-[min(220px,38dvh)] sm:w-[min(280px,42dvh)] sm:h-[min(280px,42dvh)] lg:w-[min(340px,46dvh)] lg:h-[min(340px,46dvh)] flex items-center justify-center">
      <svg
        viewBox="0 0 340 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        role="img"
        aria-label="Rotating Earth globe with pulsing network routes radiating from Bristol, UK"
      >
        <defs>
          <clipPath id="earthClip">
            <circle cx="170" cy="170" r="134" />
          </clipPath>
          <radialGradient
            id="earthOcean"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(128 118) rotate(48) scale(220)"
          >
            <stop stopColor="#1D4D89" />
            <stop offset="0.58" stopColor="#0D2650" />
            <stop offset="1" stopColor="#06132C" />
          </radialGradient>
          <radialGradient
            id="earthAtmosphere"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(170 170) scale(152)"
          >
            <stop offset="0.72" stopColor="#8DDCFF" stopOpacity="0" />
            <stop offset="0.9" stopColor="#8DDCFF" stopOpacity="0.14" />
            <stop offset="1" stopColor="#8DDCFF" stopOpacity="0" />
          </radialGradient>
          <radialGradient
            id="earthRimShade"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(132 122) rotate(45) scale(195)"
          >
            <stop offset="0.55" stopColor="#080F20" stopOpacity="0" />
            <stop offset="1" stopColor="#040915" stopOpacity="0.62" />
          </radialGradient>
        </defs>

        {/* Outer atmospheric halo */}
        <circle cx="170" cy="170" r="150" fill="url(#earthAtmosphere)" />

        {/* Ocean sphere */}
        <circle cx="170" cy="170" r="134" fill="url(#earthOcean)" />

        {/* Clipped graticule + seamlessly rotating continents + 3D shading */}
        <g clipPath="url(#earthClip)">
          {/* Latitude & longitude graticule */}
          <ellipse
            cx="170"
            cy="170"
            rx="134"
            ry="42"
            stroke="#8DDCFF"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <ellipse
            cx="170"
            cy="170"
            rx="134"
            ry="88"
            stroke="#8DDCFF"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
          <line
            x1="36"
            y1="170"
            x2="304"
            y2="170"
            stroke="#8DDCFF"
            strokeOpacity="0.1"
            strokeWidth="1"
          />
          <line
            x1="170"
            y1="36"
            x2="170"
            y2="304"
            stroke="#8DDCFF"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <ellipse
            cx="170"
            cy="170"
            rx="68"
            ry="134"
            stroke="#8DDCFF"
            strokeOpacity="0.13"
            strokeWidth="1"
          />

          {/* Seamlessly tiling continents */}
          <g className={reducedMotion ? '' : 'animate-earth-drift'}>
            {continentsTile(0)}
            {continentsTile(320)}
          </g>

          {/* 3D spherical terminator shading */}
          <circle cx="170" cy="170" r="134" fill="url(#earthRimShade)" />
        </g>

        {/* Crisp atmospheric rim */}
        <circle
          cx="170"
          cy="170"
          r="134"
          stroke="#8DDCFF"
          strokeWidth="2"
          strokeOpacity="0.72"
        />

        {/* Network routes radiating from Bristol, UK */}
        {routes.map((route, idx) => (
          <g key={idx}>
            <path
              d={route.d}
              stroke="#8DDCFF"
              strokeWidth="1.4"
              strokeOpacity="0.32"
              fill="none"
            />
            {!reducedMotion && (
              <path
                d={route.d}
                stroke="#E0F4FF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="24 160"
                className="animate-route-travel"
                style={{ animationDelay: route.delay }}
                fill="none"
              />
            )}
            <circle
              cx={route.tx}
              cy={route.ty}
              r="6"
              fill="#8DDCFF"
              fillOpacity="0.28"
              className={reducedMotion ? '' : 'animate-pulse-node'}
              style={{ animationDelay: route.delay }}
            />
            <circle cx={route.tx} cy={route.ty} r="2.8" fill="#E0F4FF" />
          </g>
        ))}

        {/* Bristol, UK origin hub */}
        <circle
          cx="162"
          cy="104"
          r="11"
          fill="#7CE3B6"
          fillOpacity="0.28"
          className={reducedMotion ? '' : 'animate-pulse-node'}
        />
        <circle
          cx="162"
          cy="104"
          r="4.5"
          fill="#7CE3B6"
          stroke="#080F20"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
