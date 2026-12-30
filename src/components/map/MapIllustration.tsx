import React from "react";

// Simplified drawing of the office area, shown instead of the Yandex widget
// until the visitor accepts cookies. Traced from the widget at the current
// coordinates (see Map.tsx): ул. Алибегова across the top, the north–south
// road through the middle, проспект газеты Правды on the right, the park and
// pond to the north-east, school grounds to the west, curved residential
// blocks. Our own style, no map-provider branding or POIs. aria-hidden
// because the address is given in text right next to it.
const MapIllustration: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 600 400"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <path id="map-label-alibegova" d="M380 133 C460 126 530 123 600 121" />
      <path id="map-label-pravdy" d="M575 400 C582 330 588 260 596 190" />
      <filter id="map-pin-shadow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="3" stdDeviation="3" floodOpacity="0.25" />
      </filter>
    </defs>

    {/* Land */}
    <rect width="600" height="400" fill="#f4f1ec" />

    {/* Greenery: park to the north-east, strip south of the main road,
        school sports fields, courtyard to the south-east */}
    <g fill="#dcebd3">
      <path d="M241 0H600V108L520 118 400 128 322 130 318 100 270 60Z" />
      <path d="M250 186 C300 182 330 180 336 186 L330 330 C300 335 270 330 250 320Z" />
      <rect x="68" y="278" width="68" height="46" rx="6" />
      <rect x="56" y="328" width="80" height="44" rx="6" />
      <rect x="525" y="296" width="47" height="37" rx="8" />
    </g>

    {/* Pond in the park */}
    <path
      d="M318 8 C330 2 372 2 386 14 C396 22 410 24 418 28 C404 34 384 32 366 30 C342 30 322 22 318 8Z"
      fill="#cfe4f1"
    />

    {/* Building blocks */}
    <g fill="#e9e2d8">
      {/* north-west, Михалово-3 */}
      <rect x="23" y="28" width="56" height="37" rx="5" />
      <rect x="103" y="32" width="14" height="83" rx="4" />
      <rect x="140" y="52" width="40" height="18" rx="4" />
      <rect x="200" y="40" width="16" height="44" rx="4" />
      <rect x="160" y="88" width="70" height="14" rx="4" />
      <rect x="252" y="40" width="24" height="44" rx="5" />
      <rect x="120" y="126" width="34" height="13" rx="4" />
      <rect x="165" y="124" width="40" height="13" rx="4" />
      <rect x="305" y="84" width="18" height="16" rx="4" />
      {/* west: school and blocks south of the main road */}
      <rect x="103" y="204" width="42" height="42" rx="5" />
      <rect x="10" y="215" width="24" height="60" rx="4" />
      <rect x="216" y="296" width="52" height="33" rx="5" />
      <rect x="10" y="330" width="22" height="40" rx="4" />
      {/* east residential */}
      <rect x="470" y="190" width="80" height="26" rx="6" />
      <rect x="400" y="236" width="34" height="38" rx="5" />
      <rect x="440" y="250" width="66" height="34" rx="5" />
      <rect x="532" y="236" width="48" height="50" rx="6" />
      <rect x="372" y="300" width="38" height="42" rx="5" />
      <rect x="420" y="322" width="70" height="38" rx="5" />
      <rect x="500" y="340" width="48" height="38" rx="5" />
    </g>
    {/* Curved residential buildings (house 8 and its neighbours) */}
    <g fill="none" stroke="#e9e2d8" strokeWidth="10" strokeLinecap="round">
      <path d="M253 201 C285 203 306 208 312 236 C316 262 304 284 292 318" />
      <path d="M200 214 C192 250 192 290 198 320" />
      <path d="M392 190 C420 172 470 172 486 176" />
    </g>

    {/* Minor streets */}
    <g stroke="#ffffff" strokeWidth="6" strokeLinecap="round" fill="none">
      <path d="M95 0V165" />
      <path d="M23 118H314" />
      <path d="M0 194H248" />
      <path d="M157 195V400" />
      <path d="M380 220 C430 214 500 214 560 222" />
      <path d="M380 290 C440 286 500 290 560 300" />
      <path d="M470 180V400" />
    </g>

    {/* ул. Алибегова: dual carriageway sweeping up to the east */}
    <path
      d="M-10 173 C150 166 280 152 345 142 C440 130 520 126 610 123"
      stroke="#e2dace"
      strokeWidth="26"
      fill="none"
    />
    <path
      d="M-10 173 C150 166 280 152 345 142 C440 130 520 126 610 123"
      stroke="#ffffff"
      strokeWidth="22"
      fill="none"
    />
    <path
      d="M-10 173 C150 166 280 152 345 142 C440 130 520 126 610 123"
      stroke="#e2dace"
      strokeWidth="1.5"
      fill="none"
    />

    {/* North–south road through the middle */}
    <path d="M366 118 L342 410" stroke="#e2dace" strokeWidth="20" />
    <path d="M366 118 L342 410" stroke="#ffffff" strokeWidth="16" />
    <path d="M366 118 L342 410" stroke="#e2dace" strokeWidth="1.5" />

    {/* проспект газеты Правды, along the east edge */}
    <path
      d="M575 410 C582 330 588 260 598 150"
      stroke="#e2dace"
      strokeWidth="16"
      fill="none"
    />
    <path
      d="M575 410 C582 330 588 260 598 150"
      stroke="#ffffff"
      strokeWidth="12"
      fill="none"
    />

    {/* Labels */}
    <g fontFamily="Arial, Helvetica, sans-serif" fill="#8a8178">
      <text fontSize="11" letterSpacing="0.6" dy="4">
        <textPath href="#map-label-alibegova" startOffset="12%">
          ул. Алибегова
        </textPath>
      </text>
      <text fontSize="10" letterSpacing="0.4" dy="3.5">
        <textPath href="#map-label-pravdy" startOffset="18%">
          пр. газеты Правды
        </textPath>
      </text>
      <text x="96" y="82" fontSize="11" letterSpacing="1.5" fill="#9a93a8">
        МИХАЛОВО-3
      </text>
    </g>

    {/* Office pin with label */}
    <ellipse cx="305" cy="208" rx="10" ry="3.5" fill="rgba(0,0,0,0.18)" />
    <g filter="url(#map-pin-shadow)">
      <path
        d="M305 208c-4-10-21-25-21-42a21 21 0 0 1 42 0c0 17-17 32-21 42Z"
        fill="#e30613"
      />
      <circle cx="305" cy="166" r="7.5" fill="#ffffff" />
    </g>
    <g filter="url(#map-pin-shadow)">
      <rect x="216" y="218" width="118" height="38" rx="10" fill="#ffffff" />
    </g>
    <text
      x="228"
      y="235"
      fontFamily="Arial, Helvetica, sans-serif"
      fontSize="13"
      fontWeight="700"
      fill="#333333"
    >
      MaxxTour
    </text>
    <text
      x="228"
      y="249"
      fontFamily="Arial, Helvetica, sans-serif"
      fontSize="10.5"
      fill="#666666"
    >
      пр. газеты Правды, 1
    </text>
  </svg>
);

export default MapIllustration;
