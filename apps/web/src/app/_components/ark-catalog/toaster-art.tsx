export function ToasterArt() {
  return (
    <svg viewBox="0 0 320 224" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="shell" x2="0.94" y2="0.35">
          <stop stopColor="#d4d8df" />
          <stop offset=".15" stopColor="#fafbfc" />
          <stop offset=".42" stopColor="#fff" />
          <stop offset=".95" stopColor="#eceef2" />
          <stop offset="1" stopColor="#d1d5dc" />
        </linearGradient>
        <linearGradient id="base" x2=".08" y2="1">
          <stop stopColor="#a3e635" />
          <stop offset=".58" stopColor="#65a30d" />
          <stop offset="1" stopColor="#3f6212" />
        </linearGradient>
        <linearGradient id="bread" x2=".2" y2="1">
          <stop stopColor="#fff3c8" />
          <stop offset="1" stopColor="#ffcb77" />
        </linearGradient>
        <filter id="soft" x="-50%" y="-100%" width="200%" height="300%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="lift" x="-50%" y="-50%" width="200%" height="220%">
          <feDropShadow dx="1" dy="5" stdDeviation="5" floodColor="#365314" floodOpacity=".18" />
        </filter>
        <path id="spark" d="M0 -13 Q2 -2 12 0 Q2 2 0 13 Q-2 2 -12 0 Q-2 -2 0 -13" />
      </defs>
      <ellipse cx="169" cy="197" rx="96" ry="11" fill="#4d7c0f" opacity=".18" filter="url(#soft)" />
      <g transform="rotate(-6 160 140)">
        <rect x="99" y="178" width="22" height="18" rx="7" fill="#3f6212" />
        <rect x="214" y="178" width="22" height="18" rx="7" fill="#3f6212" />
        <rect x="73" y="151" width="181" height="38" rx="18" fill="url(#base)" />
        <rect
          x="78"
          y="76"
          width="171"
          height="101"
          rx="31"
          fill="url(#shell)"
          filter="url(#lift)"
        />
        <rect x="98" y="84" width="126" height="14" rx="8" fill="#d5d9e0" />
        <rect x="100" y="88" width="122" height="10" rx="6" fill="#636975" />
        <g transform="rotate(10 157 75)" filter="url(#lift)">
          <path
            d="M116 90V57C89 32 135 13 167 17S227 43 203 60V90Z"
            fill="#ed9946"
            stroke="#d5813b"
            strokeWidth="3"
          />
          <path
            d="M122 88V54C101 33 139 21 166 23S217 43 197 56V88Z"
            fill="url(#bread)"
            stroke="#ffce84"
            strokeWidth="3"
          />
          <path
            d="M150 47l-10 8 10 8m22-16 10 8-10 8m-8-20-6 23"
            fill="none"
            stroke="#ad5d28"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <path d="M102 98h119" stroke="white" strokeWidth="5" strokeLinecap="round" />
        <rect x="93" y="106" width="7" height="48" fill="#7787a4" rx="4" />
        <rect x="73" y="117" width="33" height="15" fill="url(#base)" rx="7" filter="url(#lift)" />
        <g fill="#202c48">
          <ellipse cx="151" cy="133" rx="4.5" ry="6" />
          <ellipse cx="197" cy="133" rx="4.5" ry="6" />
        </g>
        <path
          d="M166 140q8 11 16 0"
          fill="none"
          stroke="#202c48"
          strokeLinecap="round"
          strokeWidth="3.5"
        />
        <ellipse cx="139" cy="143" rx="8" ry="4" fill="#ffb4b0" />
        <ellipse cx="209" cy="143" rx="8" ry="4" fill="#ffb4b0" />
      </g>
      <g fill="#65a30d">
        <use href="#spark" transform="translate(57 73)" />
        <use href="#spark" transform="translate(266 37) scale(.65)" />
      </g>
      <use href="#spark" fill="#ffbb41" transform="translate(270 162) scale(.9)" />
      <g transform="translate(28 134) rotate(-13)" filter="url(#lift)">
        <rect width="39" height="39" rx="12" fill="url(#base)" />
        <path
          d="M10 20l7 7 13-15"
          fill="none"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g transform="translate(234 61) rotate(12)" filter="url(#lift)">
        <rect width="61" height="34" rx="17" fill="url(#base)" />
        <circle cx="44" cy="17" r="13" fill="white" />
      </g>
    </svg>
  );
}
