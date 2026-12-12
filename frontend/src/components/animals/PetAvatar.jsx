import { useId } from "react";
import { INK, STROKE } from "./traits";
import { BackdropPattern, Headwear } from "./sharedLayers";

function PetBody({ fur, collarColor, collarType = "standard" }) {
  return (
    <g>
      {/* Shoulders / Chest */}
      <path
        d="M52,248 C56,198 80,180 120,180 C160,180 184,198 188,248 Z"
        fill={fur.base}
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      {/* Chest patch */}
      <path
        d="M92,184 Q120,224 148,184 Q120,192 92,184 Z"
        fill={fur.patch}
      />
      {/* Collar */}
      <path
        d="M84,174 Q120,192 156,174 L152,188 Q120,206 88,188 Z"
        fill={collarColor}
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      {collarType === "standard" && (
        <circle cx="120" cy="196" r="7" fill="#FDE047" stroke={INK} strokeWidth="2.4" />
      )}
      {collarType === "bell" && (
        <g>
          <circle cx="120" cy="197" r="8" fill="#FACC15" stroke={INK} strokeWidth="2.4" />
          <circle cx="120" cy="200" r="2" fill={INK} />
        </g>
      )}
      {collarType === "bowtie" && (
        <g fill={collarColor} stroke={INK} strokeWidth="2.4" strokeLinejoin="round">
          <polygon points="120,192 100,183 100,201" />
          <polygon points="120,192 140,183 140,201" />
          <circle cx="120" cy="192" r="4" fill="#FFFFFF" />
        </g>
      )}
      {collarType === "bandana" && (
        <polygon
          points="86,184 154,184 120,220"
          fill={collarColor}
          stroke={INK}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

function PetEars({ species, fur }) {
  if (species === "cat" || species === "fox") {
    return (
      <g>
        <path
          d="M66,94 L54,38 L102,68 Z"
          fill={fur.base}
          stroke={INK}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <path d="M68,84 L60,50 L90,70 Z" fill={species === "fox" ? "#1C1917" : "#FDA4AF"} />
        <path
          d="M174,94 L186,38 L138,68 Z"
          fill={fur.base}
          stroke={INK}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <path d="M172,84 L180,50 L150,70 Z" fill={species === "fox" ? "#1C1917" : "#FDA4AF"} />
      </g>
    );
  }
  if (species === "bunny") {
    return (
      <g>
        <ellipse cx="86" cy="48" rx="14" ry="34" transform="rotate(-10 86 48)" fill={fur.base} stroke={INK} strokeWidth={STROKE} />
        <ellipse cx="86" cy="50" rx="7" ry="22" transform="rotate(-10 86 50)" fill="#FDA4AF" />
        <ellipse cx="154" cy="48" rx="14" ry="34" transform="rotate(10 154 48)" fill={fur.base} stroke={INK} strokeWidth={STROKE} />
        <ellipse cx="154" cy="50" rx="7" ry="22" transform="rotate(10 154 50)" fill="#FDA4AF" />
      </g>
    );
  }
  if (species === "panda") {
    return (
      <g fill="#1C1917" stroke={INK} strokeWidth={STROKE}>
        <circle cx="72" cy="64" r="18" />
        <circle cx="168" cy="64" r="18" />
      </g>
    );
  }
  // dog
  return (
    <g>
      <path
        d="M68,78 C46,74 36,112 46,140 C54,152 68,144 68,124 Z"
        fill={fur.patch}
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      <path
        d="M172,78 C194,74 204,112 194,140 C186,152 172,144 172,124 Z"
        fill={fur.patch}
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
    </g>
  );
}

function PetHead({ species, fur, pattern }) {
  return (
    <g>
      {/* Head */}
      <path
        d="M62,114 C62,74 86,58 120,58 C154,58 178,74 178,114 C178,152 154,174 120,174 C86,174 62,152 62,114 Z"
        fill={fur.base}
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />

      {/* Fur Patterns */}
      {pattern === "bicolor" && (
        <path
          d="M66,124 C86,118 106,130 120,130 C134,130 154,118 174,124 C172,154 150,172 120,172 C90,172 68,154 66,124 Z"
          fill={fur.patch}
        />
      )}
      {pattern === "spotted" && (
        <g fill={fur.patch}>
          <circle cx="90" cy="96" r="16" opacity="0.85" />
          <circle cx="148" cy="140" r="12" opacity="0.85" />
        </g>
      )}

      {/* Panda eye patches */}
      {species === "panda" && (
        <g fill="#1C1917">
          <ellipse cx="94" cy="108" rx="16" ry="13" transform="rotate(-14 94 108)" />
          <ellipse cx="146" cy="108" rx="16" ry="13" transform="rotate(14 146 108)" />
        </g>
      )}

      {/* Dog / Fox muzzle */}
      {(species === "dog" || species === "fox") && (
        <ellipse
          cx="120"
          cy="138"
          rx="28"
          ry="20"
          fill={fur.patch}
          stroke={INK}
          strokeWidth="2.4"
        />
      )}
    </g>
  );
}

function PetEyes({ style }) {
  if (style === "happy") {
    return (
      <g stroke={INK} strokeWidth={STROKE} strokeLinecap="round" fill="none">
        <path d="M84,110 Q94,98 104,110" />
        <path d="M136,110 Q146,98 156,110" />
      </g>
    );
  }
  if (style === "wink") {
    return (
      <g>
        <circle cx="94" cy="108" r="8" fill={INK} />
        <circle cx="96.5" cy="105.5" r="2.6" fill="#FFFFFF" />
        <path
          d="M136,109 Q146,99 156,109"
          fill="none"
          stroke={INK}
          strokeWidth={STROKE}
          strokeLinecap="round"
        />
      </g>
    );
  }
  if (style === "cool") {
    return (
      <g>
        <path d="M82,102 L106,105" stroke={INK} strokeWidth={STROKE} strokeLinecap="round" />
        <path d="M134,105 L158,102" stroke={INK} strokeWidth={STROKE} strokeLinecap="round" />
        <path d="M84,106 A10,8 0 0,0 104,106 Z" fill={INK} />
        <path d="M136,106 A10,8 0 0,0 156,106 Z" fill={INK} />
      </g>
    );
  }
  if (style === "wide") {
    return (
      <g>
        <circle cx="94" cy="107" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
        <circle cx="94" cy="107" r="4.5" fill={INK} />
        <circle cx="146" cy="107" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
        <circle cx="146" cy="107" r="4.5" fill={INK} />
      </g>
    );
  }
  // default
  return (
    <g>
      <circle cx="94" cy="108" r="8.5" fill={INK} />
      <circle cx="96.5" cy="105.5" r="2.8" fill="#FFFFFF" />
      <circle cx="146" cy="108" r="8.5" fill={INK} />
      <circle cx="148.5" cy="105.5" r="2.8" fill="#FFFFFF" />
    </g>
  );
}

function PetFaceDetails({ species, mouthStyle }) {
  if (species === "cat") {
    return (
      <g>
        {/* Pink triangle nose */}
        <polygon
          points="120,130 113,122 127,122"
          fill="#FB7185"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Cat mouth */}
        {mouthStyle === "surprised" ? (
          <ellipse cx="120" cy="142" rx="5.5" ry="7" fill={INK} />
        ) : mouthStyle === "smirk" ? (
          <path
            d="M110,138 Q123,142 133,134"
            fill="none"
            stroke={INK}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M108,136 Q114,143 120,135 Q126,143 132,136"
            fill="none"
            stroke={INK}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {/* Whiskers */}
        <g stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.75">
          <line x1="52" y1="122" x2="78" y2="126" />
          <line x1="50" y1="134" x2="78" y2="134" />
          <line x1="188" y1="122" x2="162" y2="126" />
          <line x1="190" y1="134" x2="162" y2="134" />
        </g>
      </g>
    );
  }

  // Dog nose + happy tongue/mouth
  return (
    <g>
      <ellipse cx="120" cy="127" rx="10" ry="7" fill={INK} />
      <ellipse cx="117" cy="125" rx="3" ry="1.8" fill="#FFFFFF" opacity="0.5" />
      {mouthStyle === "surprised" ? (
        <ellipse cx="120" cy="145" rx="6" ry="7.5" fill={INK} />
      ) : mouthStyle === "smirk" ? (
        <path
          d="M110,141 Q123,145 133,137"
          fill="none"
          stroke={INK}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M108,140 Q114,146 120,138 Q126,146 132,140"
          fill="none"
          stroke={INK}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {(mouthStyle === "tongue" || mouthStyle === "grin") && (
        <path
          d="M114,143 L114,154 C114,159 126,159 126,154 L126,143 Z"
          fill="#FB7185"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

function PetGlasses({ style }) {
  if (style === "round") {
    return (
      <g stroke={INK} strokeWidth="2.8" fill="none">
        <circle cx="94" cy="108" r="15" fill="#FFFFFF" fillOpacity="0.18" />
        <circle cx="146" cy="108" r="15" fill="#FFFFFF" fillOpacity="0.18" />
        <path d="M109,107 Q120,104 131,107" />
      </g>
    );
  }
  if (style === "square") {
    return (
      <g stroke={INK} strokeWidth="2.8" fill="none" strokeLinejoin="round">
        <rect x="78" y="96" width="32" height="24" rx="4" fill="#FFFFFF" fillOpacity="0.18" />
        <rect x="130" y="96" width="32" height="24" rx="4" fill="#FFFFFF" fillOpacity="0.18" />
        <line x1="110" y1="106" x2="130" y2="106" />
      </g>
    );
  }
  if (style === "shades") {
    return (
      <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round">
        <path d="M75,97 L111,97 L108,119 C96,122 79,119 75,97 Z" fill={INK} />
        <path d="M129,97 L165,97 C161,119 144,122 132,119 Z" fill={INK} />
        <line x1="111" y1="100" x2="129" y2="100" />
      </g>
    );
  }
  if (style === "monocle") {
    return (
      <g stroke={INK} strokeWidth="2.8" fill="none">
        <circle cx="146" cy="108" r="15" fill="#FFFFFF" fillOpacity="0.22" />
        <path d="M161,112 Q168,138 160,166" strokeDasharray="3 3" strokeWidth="2" />
      </g>
    );
  }
  if (style === "catEye") {
    return (
      <g stroke={INK} strokeWidth="2.8" fill="none" strokeLinejoin="round">
        <path d="M72,98 L110,102 L106,120 C94,122 80,118 72,98 Z" fill="#FFFFFF" fillOpacity="0.18" />
        <path d="M168,98 L130,102 L134,120 C146,122 160,118 168,98 Z" fill="#FFFFFF" fillOpacity="0.18" />
        <line x1="110" y1="104" x2="130" y2="104" />
      </g>
    );
  }
  return null;
}

export function PetAvatar({ traits, size = 120, className = "", svgRef }) {
  const uid = useId().replace(/:/g, "");
  const circleClipId = `pet-clip-${uid}`;
  const sketchId = `pet-sketch-${uid}`;

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox="0 0 240 240"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`Avatarss ${traits.species} avatar`}
    >
      <defs>
        <clipPath id={circleClipId}>
          <circle cx="120" cy="128" r="102" />
        </clipPath>
        <filter id={sketchId} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.03"
            numOctaves="2"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="1.8"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>

      <circle cx="120" cy="128" r="102" fill={traits.bgColor} />

      <g clipPath={`url(#${circleClipId})`} filter={`url(#${sketchId})`}>
        <BackdropPattern pattern={traits.bgPattern} uid={uid} />
        <PetBody fur={traits.fur} collarColor={traits.collarColor} collarType={traits.collarType} />
        <PetEars species={traits.species} fur={traits.fur} />
        <PetHead
          species={traits.species}
          fur={traits.fur}
          pattern={traits.pattern}
        />
        <PetEyes style={traits.eyeStyle} />
        <PetFaceDetails
          species={traits.species}
          mouthStyle={traits.mouthStyle}
        />
        <PetGlasses style={traits.glasses} />
        <Headwear style={traits.headwear} isPet />
      </g>

      <circle
        cx="120"
        cy="128"
        r="102"
        fill="none"
        stroke={INK}
        strokeWidth="3.5"
        filter={`url(#${sketchId})`}
      />
    </svg>
  );
}
