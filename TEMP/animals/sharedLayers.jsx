import { INK, STROKE } from "./traits";

export function BackdropPattern({ pattern, uid }) {
  if (!pattern || pattern === "solid") return null;
  const patId = `pat-${pattern}-${uid}`;

  if (pattern === "halftone") {
    return (
      <>
        <defs>
          <pattern id={patId} width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="8" cy="8" r="2.4" fill={INK} fillOpacity="0.12" />
          </pattern>
        </defs>
        <rect width="240" height="240" fill={`url(#${patId})`} />
      </>
    );
  }

  if (pattern === "grid") {
    return (
      <>
        <defs>
          <pattern id={patId} width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke={INK}
              strokeWidth="1.2"
              strokeOpacity="0.12"
            />
          </pattern>
        </defs>
        <rect width="240" height="240" fill={`url(#${patId})`} />
      </>
    );
  }

  if (pattern === "sunburst") {
    return (
      <g opacity="0.12" fill={INK}>
        {Array.from({ length: 12 }).map((_, i) => (
          <polygon
            key={i}
            points="120,128 106,-20 134,-20"
            transform={`rotate(${i * 30} 120 128)`}
          />
        ))}
      </g>
    );
  }

  if (pattern === "sparkles") {
    return (
      <g fill={INK} opacity="0.22">
        <path d="M46,66 L49,73 L56,76 L49,79 L46,86 L43,79 L36,76 L43,73 Z" />
        <path d="M192,72 L194,77 L199,79 L194,81 L192,86 L190,81 L185,79 L190,77 Z" />
        <path d="M52,184 L54,189 L59,191 L54,193 L52,198 L50,193 L45,191 L50,189 Z" />
        <path d="M188,180 L191,187 L198,190 L191,193 L188,200 L185,193 L178,190 L185,187 Z" />
      </g>
    );
  }

  return null;
}

export function Headwear({ style, isPet = false }) {
  if (!style || style === "none") return null;
  const yOff = isPet ? 8 : 0;

  if (style === "beanie") {
    return (
      <g transform={`translate(0, ${yOff})`}>
        <path
          d="M66,68 C68,26 172,26 174,68 Z"
          fill="#F97316"
          stroke={INK}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <rect
          x="61"
          y="58"
          width="118"
          height="17"
          rx="8"
          fill="#FDBA74"
          stroke={INK}
          strokeWidth={STROKE}
        />
      </g>
    );
  }

  if (style === "cap") {
    return (
      <g transform={`translate(0, ${yOff})`}>
        <path
          d="M66,68 C68,30 172,30 174,68 Z"
          fill="#3B82F6"
          stroke={INK}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <path
          d="M64,66 Q130,54 192,72 Q150,76 64,66 Z"
          fill="#1D4ED8"
          stroke={INK}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
      </g>
    );
  }

  if (style === "headphones") {
    return (
      <g>
        <path
          d="M58,108 C58,40 182,40 182,108"
          fill="none"
          stroke={INK}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M58,108 C58,40 182,40 182,108"
          fill="none"
          stroke="#EF4444"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <rect
          x="48"
          y="96"
          width="16"
          height="34"
          rx="7"
          fill="#EF4444"
          stroke={INK}
          strokeWidth={STROKE}
        />
        <rect
          x="176"
          y="96"
          width="16"
          height="34"
          rx="7"
          fill="#EF4444"
          stroke={INK}
          strokeWidth={STROKE}
        />
      </g>
    );
  }

  if (style === "gamingHeadset") {
    return (
      <g>
        <path
          d="M56,108 C56,36 184,36 184,108"
          fill="none"
          stroke={INK}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M56,108 C56,36 184,36 184,108"
          fill="none"
          stroke="#8B5CF6"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <rect x="46" y="94" width="18" height="36" rx="7" fill="#8B5CF6" stroke={INK} strokeWidth={STROKE} />
        <rect x="176" y="94" width="18" height="36" rx="7" fill="#8B5CF6" stroke={INK} strokeWidth={STROKE} />
        {/* Mic boom */}
        <path d="M54,124 Q64,146 96,144" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <circle cx="98" cy="144" r="4" fill={INK} />
      </g>
    );
  }

  if (style === "bandana") {
    return (
      <g transform={`translate(0, ${yOff})`}>
        <path
          d="M64,74 Q120,60 176,74 L174,86 Q120,72 66,86 Z"
          fill="#EF4444"
          stroke={INK}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <path d="M174,78 L192,70 L186,86 Z" fill="#EF4444" stroke={INK} strokeWidth={STROKE} strokeLinejoin="round" />
      </g>
    );
  }

  if (style === "crown") {
    return (
      <path
        transform={`translate(0, ${yOff})`}
        d="M84,54 L78,24 L102,40 L120,18 L138,40 L162,24 L156,54 Z"
        fill="#FACC15"
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
    );
  }

  return null;
}
