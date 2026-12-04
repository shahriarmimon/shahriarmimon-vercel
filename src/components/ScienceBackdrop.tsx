export function ScienceBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Left Margin: DNA Double Helix, Biomolecular Condensate Droplets & Phytochemical Ring */}
      <svg
        className="absolute top-[72px] left-[-34px] h-[780px] w-[96px] fill-none opacity-[0.08] md:left-[-12px] md:w-[155px] md:opacity-[0.14] xl:left-[max(12px,calc(50%-625px))] xl:w-[215px] xl:opacity-[0.22]"
        viewBox="0 0 220 760"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M50 20 C 130 80, 130 140, 50 200 C -30 260, -30 320, 50 380 C 130 440, 130 500, 50 560 C -30 620, -30 680, 50 740"
          strokeWidth="2.4"
          stroke="#1D4ED8"
        />
        <path
          d="M90 20 C 10 80, 10 140, 90 200 C 170 260, 170 320, 90 380 C 10 440, 10 500, 90 560 C 170 620, 170 680, 90 740"
          strokeWidth="2.4"
          stroke="#166534"
        />
        <line x1="65" y1="45" x2="75" y2="45" strokeWidth="1.7" stroke="#166534" />
        <line x1="88" y1="75" x2="52" y2="75" strokeWidth="1.7" stroke="#1D4ED8" />
        <line x1="102" y1="110" x2="38" y2="110" strokeWidth="1.7" stroke="#166534" />
        <line x1="88" y1="145" x2="52" y2="145" strokeWidth="1.7" stroke="#1D4ED8" />
        <line x1="65" y1="175" x2="75" y2="175" strokeWidth="1.7" stroke="#166534" />
        <line x1="45" y1="225" x2="95" y2="225" strokeWidth="1.7" stroke="#1D4ED8" />
        <line x1="22" y1="260" x2="118" y2="260" strokeWidth="1.7" stroke="#166534" />
        <line x1="15" y1="290" x2="125" y2="290" strokeWidth="1.7" stroke="#1D4ED8" />
        <line x1="22" y1="320" x2="118" y2="320" strokeWidth="1.7" stroke="#166534" />
        <line x1="45" y1="355" x2="95" y2="355" strokeWidth="1.7" stroke="#1D4ED8" />
        <line x1="88" y1="435" x2="52" y2="435" strokeWidth="1.7" stroke="#166534" />
        <line x1="102" y1="470" x2="38" y2="470" strokeWidth="1.7" stroke="#1D4ED8" />
        <line x1="88" y1="505" x2="52" y2="505" strokeWidth="1.7" stroke="#166534" />
        <line x1="22" y1="620" x2="118" y2="620" strokeWidth="1.7" stroke="#1D4ED8" />
        <line x1="15" y1="650" x2="125" y2="650" strokeWidth="1.7" stroke="#166534" />
        <line x1="22" y1="680" x2="118" y2="680" strokeWidth="1.7" stroke="#1D4ED8" />

        {/* Biomolecular Condensate (LLPS) Droplets */}
        <circle
          cx="165"
          cy="150"
          r="24"
          fill="rgba(29, 78, 216, 0.08)"
          stroke="#1D4ED8"
          strokeWidth="1.8"
          strokeDasharray="4 3"
        />
        <circle
          cx="158"
          cy="145"
          r="6"
          fill="rgba(22, 101, 52, 0.18)"
          stroke="#166534"
          strokeWidth="1.5"
        />
        <circle
          cx="174"
          cy="156"
          r="4"
          fill="rgba(29, 78, 216, 0.2)"
          stroke="#1D4ED8"
          strokeWidth="1.5"
        />
        <circle
          cx="186"
          cy="188"
          r="11"
          fill="rgba(22, 101, 52, 0.1)"
          stroke="#166534"
          strokeWidth="1.5"
        />

        {/* Rod Microbe with Flagella */}
        <g transform="translate(135, 385) rotate(-25)">
          <rect
            x="0"
            y="0"
            width="42"
            height="18"
            rx="9"
            fill="rgba(22, 101, 52, 0.1)"
            stroke="#166534"
            strokeWidth="2"
          />
          <circle cx="12" cy="9" r="2.5" fill="#166534" />
          <path d="M42 6 Q 56 0, 64 9 T 80 6" stroke="#166534" strokeWidth="1.6" />
          <path d="M42 12 Q 54 20, 66 13 T 78 16" stroke="#166534" strokeWidth="1.6" />
        </g>

        {/* Phytochemical Hexagonal Ring */}
        <g transform="translate(130, 535)">
          <polygon
            points="26,0 52,15 52,45 26,60 0,45 0,15"
            fill="rgba(29, 78, 216, 0.06)"
            stroke="#1D4ED8"
            strokeWidth="1.8"
          />
          <polygon
            points="26,8 44,19 44,41 26,52 8,41 8,19"
            stroke="#1D4ED8"
            strokeWidth="1.3"
            strokeDasharray="6 4"
          />
          <line x1="52" y1="15" x2="68" y2="5" stroke="#1D4ED8" strokeWidth="1.8" />
          <circle
            cx="71"
            cy="3"
            r="3.5"
            fill="#166534"
            stroke="#166534"
            strokeWidth="1.5"
          />
        </g>
      </svg>

      {/* Right Margin: Botanical Plant Shoot, Root System & Rhizosphere Microbes */}
      <svg
        className="absolute top-[80px] right-[-34px] h-[800px] w-[100px] fill-none opacity-[0.08] md:right-[-12px] md:w-[160px] md:opacity-[0.14] xl:right-[max(12px,calc(50%-625px))] xl:w-[225px] xl:opacity-[0.22]"
        viewBox="0 0 240 780"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M130 430 Q 125 280, 140 110"
          stroke="#166534"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M136 160 C 175 140, 210 165, 205 195 C 180 205, 150 185, 136 160 Z"
          fill="rgba(22, 101, 52, 0.1)"
          stroke="#166534"
          strokeWidth="2"
        />
        <path d="M136 160 Q 170 172, 202 193" stroke="#166534" strokeWidth="1.4" />
        <path
          d="M133 220 C 90 195, 55 220, 60 255 C 88 265, 118 245, 133 220 Z"
          fill="rgba(22, 101, 52, 0.1)"
          stroke="#166534"
          strokeWidth="2"
        />
        <path d="M133 220 Q 95 235, 62 253" stroke="#166534" strokeWidth="1.4" />
        <path
          d="M130 290 C 175 270, 215 295, 208 330 C 180 340, 148 318, 130 290 Z"
          fill="rgba(22, 101, 52, 0.1)"
          stroke="#166534"
          strokeWidth="2"
        />
        <path d="M130 290 Q 168 305, 205 328" stroke="#166534" strokeWidth="1.4" />
        <path
          d="M140 110 C 125 65, 150 35, 168 55 C 172 80, 155 100, 140 110 Z"
          fill="rgba(22, 101, 52, 0.12)"
          stroke="#166534"
          strokeWidth="2"
        />
        <path
          d="M30 430 Q 130 422, 225 435"
          stroke="#166534"
          strokeWidth="1.6"
          strokeDasharray="6 5"
        />
        <path d="M130 430 Q 128 510, 115 600" stroke="#166534" strokeWidth="2.2" />
        <path d="M128 465 Q 90 495, 65 545" stroke="#166534" strokeWidth="1.8" />
        <path d="M126 500 Q 165 535, 188 585" stroke="#166534" strokeWidth="1.8" />
        <path d="M92 505 Q 85 535, 95 565" stroke="#166534" strokeWidth="1.4" />
        <path d="M158 540 Q 150 575, 162 605" stroke="#166534" strokeWidth="1.4" />

        <g transform="translate(42, 578) rotate(20)">
          <rect
            x="0"
            y="0"
            width="36"
            height="15"
            rx="7.5"
            fill="rgba(29, 78, 216, 0.1)"
            stroke="#1D4ED8"
            strokeWidth="1.8"
          />
          <path d="M36 7.5 Q 48 2, 56 9 T 70 6" stroke="#1D4ED8" strokeWidth="1.5" />
        </g>
        <g transform="translate(148, 632) rotate(-15)">
          <rect
            x="0"
            y="0"
            width="34"
            height="14"
            rx="7"
            fill="rgba(22, 101, 52, 0.1)"
            stroke="#166534"
            strokeWidth="1.8"
          />
          <path d="M0 7 Q -12 1, -20 8 T -32 5" stroke="#166534" strokeWidth="1.5" />
        </g>

        <circle
          cx="110"
          cy="645"
          r="7"
          fill="rgba(29, 78, 216, 0.12)"
          stroke="#1D4ED8"
          strokeWidth="1.6"
        />
        <circle
          cx="122"
          cy="651"
          r="5.5"
          fill="rgba(29, 78, 216, 0.12)"
          stroke="#1D4ED8"
          strokeWidth="1.6"
        />
        <circle
          cx="114"
          cy="660"
          r="5"
          fill="rgba(29, 78, 216, 0.12)"
          stroke="#1D4ED8"
          strokeWidth="1.6"
        />
        <circle cx="72" cy="485" r="3.5" fill="#166534" />
        <circle cx="178" cy="505" r="3.5" fill="#1D4ED8" />
        <circle cx="140" cy="575" r="3" fill="#166534" />
      </svg>
    </div>
  );
}
