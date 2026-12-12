import { useEffect, useId, useRef } from "react";
import rough from "roughjs";
import { INK } from "./traits";

export function SketchAvatar({ traits, size = 120, className = "", svgRef }) {
  const internalRef = useRef(null);
  const groupRef = useRef(null);
  const uid = useId().replace(/:/g, "");
  const clipId = `sketch-clip-${uid}`;

  const setRefs = (el) => {
    internalRef.current = el;
    if (typeof svgRef === "function") svgRef(el);
    else if (svgRef) svgRef.current = el;
  };

  useEffect(() => {
    const svg = internalRef.current;
    const g = groupRef.current;
    if (!svg || !g) return;

    while (g.firstChild) g.removeChild(g.firstChild);

    const rc = rough.svg(svg);
    const seed = 42;
    const baseOpts = {
      stroke: INK,
      strokeWidth: 2.4,
      roughness: 1.7,
      bowing: 2.0,
      seed,
    };

    const add = (node) => g.appendChild(node);

    // 1. Sketchy circle background (hachure fill)
    add(
      rc.circle(120, 128, 204, {
        ...baseOpts,
        fill: traits.bgColor,
        fillStyle: "hachure",
        fillWeight: 1.6,
        hachureGap: 7,
        hachureAngle: -38,
        strokeWidth: 0,
      })
    );

    if (traits.type === "pet") {
      // Pet Body
      add(
        rc.path("M52,248 C56,198 80,180 120,180 C160,180 184,198 188,248 Z", {
          ...baseOpts,
          fill: traits.fur.base,
          fillStyle: "solid",
        })
      );
      // Collar + Collar Type
      add(
        rc.path("M84,174 Q120,192 156,174 L152,188 Q120,206 88,188 Z", {
          ...baseOpts,
          fill: traits.collarColor,
          fillStyle: "hachure",
          hachureGap: 4,
        })
      );
      if (traits.collarType === "standard" || traits.collarType === "bell") {
        add(rc.circle(120, 196, 14, { ...baseOpts, fill: "#FACC15", fillStyle: "solid" }));
      } else if (traits.collarType === "bowtie") {
        add(rc.polygon([[120, 192], [100, 183], [100, 201]], { ...baseOpts, fill: traits.collarColor, fillStyle: "solid" }));
        add(rc.polygon([[120, 192], [140, 183], [140, 201]], { ...baseOpts, fill: traits.collarColor, fillStyle: "solid" }));
      } else if (traits.collarType === "bandana") {
        add(rc.polygon([[86, 184], [154, 184], [120, 220]], { ...baseOpts, fill: traits.collarColor, fillStyle: "hachure", hachureGap: 4 }));
      }

      // Ears
      if (traits.species === "cat" || traits.species === "fox") {
        add(rc.polygon([[66, 94], [54, 38], [102, 68]], { ...baseOpts, fill: traits.fur.base, fillStyle: "solid" }));
        add(rc.polygon([[174, 94], [186, 38], [138, 68]], { ...baseOpts, fill: traits.fur.base, fillStyle: "solid" }));
      } else if (traits.species === "bunny") {
        add(rc.ellipse(86, 48, 28, 68, { ...baseOpts, fill: traits.fur.base, fillStyle: "solid" }));
        add(rc.ellipse(154, 48, 28, 68, { ...baseOpts, fill: traits.fur.base, fillStyle: "solid" }));
      } else if (traits.species === "panda") {
        add(rc.circle(72, 64, 36, { ...baseOpts, fill: INK, fillStyle: "hachure", hachureGap: 3 }));
        add(rc.circle(168, 64, 36, { ...baseOpts, fill: INK, fillStyle: "hachure", hachureGap: 3 }));
      } else {
        // dog
        add(rc.path("M68,78 C46,74 36,112 46,140 C54,152 68,144 68,124 Z", { ...baseOpts, fill: traits.fur.patch, fillStyle: "solid" }));
        add(rc.path("M172,78 C194,74 204,112 194,140 C186,152 172,144 172,124 Z", { ...baseOpts, fill: traits.fur.patch, fillStyle: "solid" }));
      }

      // Pet Head
      add(
        rc.path("M62,114 C62,74 86,58 120,58 C154,58 178,74 178,114 C178,152 154,174 120,174 C86,174 62,152 62,114 Z", {
          ...baseOpts,
          fill: traits.fur.base,
          fillStyle: "solid",
        })
      );
      if (traits.pattern === "spotted") {
        add(rc.circle(90, 96, 28, { ...baseOpts, fill: traits.fur.patch, fillStyle: "hachure", hachureGap: 4, strokeWidth: 0 }));
        add(rc.circle(148, 140, 22, { ...baseOpts, fill: traits.fur.patch, fillStyle: "hachure", hachureGap: 4, strokeWidth: 0 }));
      } else if (traits.pattern === "bicolor") {
        add(rc.path("M66,124 C86,118 106,130 120,130 C134,130 154,118 174,124 C172,154 150,172 120,172 C90,172 68,154 66,124 Z", { ...baseOpts, fill: traits.fur.patch, fillStyle: "solid", strokeWidth: 0 }));
      }

      // Pet Eyes
      if (traits.eyeStyle === "happy") {
        add(rc.path("M84,110 Q94,98 104,110", { ...baseOpts, fill: "none" }));
        add(rc.path("M136,110 Q146,98 156,110", { ...baseOpts, fill: "none" }));
      } else {
        add(rc.circle(94, 108, 15, { ...baseOpts, fill: INK, fillStyle: "solid" }));
        add(rc.circle(146, 108, 15, { ...baseOpts, fill: INK, fillStyle: "solid" }));
      }

      // Pet Nose & Mouth
      add(rc.ellipse(120, 126, 16, 11, { ...baseOpts, fill: traits.species === "cat" ? "#FB7185" : INK, fillStyle: "solid" }));
      add(rc.path("M108,138 Q114,145 120,137 Q126,145 132,138", { ...baseOpts, fill: "none" }));
    } else {
      // Human Neck & Clothes
      add(
        rc.rectangle(102, 158, 36, 30, {
          ...baseOpts,
          fill: traits.skin.shadow,
          fillStyle: "hachure",
          hachureGap: 4,
        })
      );
      add(
        rc.path("M36,248 C40,198 70,182 120,182 C170,182 200,198 204,248 Z", {
          ...baseOpts,
          fill: traits.clothesColor,
          fillStyle: "hachure",
          hachureGap: 5,
        })
      );

      // Human Head
      add(
        rc.path("M66,102 C66,60 88,50 120,50 C152,50 174,60 174,102 L170,142 C166,160 146,168 120,168 C94,168 74,160 70,142 Z", {
          ...baseOpts,
          fill: traits.skin.base,
          fillStyle: "solid",
        })
      );

      // Brows & Eyes
      add(rc.path("M84,86 Q96,80 108,85", { ...baseOpts, fill: "none" }));
      add(rc.path("M132,85 Q144,80 156,86", { ...baseOpts, fill: "none" }));
      if (traits.eyeStyle === "happy") {
        add(rc.path("M86,106 Q96,94 106,106", { ...baseOpts, fill: "none" }));
        add(rc.path("M134,106 Q144,94 154,106", { ...baseOpts, fill: "none" }));
      } else {
        add(rc.circle(96, 104, 15, { ...baseOpts, fill: "#FFFFFF", fillStyle: "solid" }));
        add(rc.circle(97, 104, 7, { ...baseOpts, fill: INK, fillStyle: "solid" }));
        add(rc.circle(144, 104, 15, { ...baseOpts, fill: "#FFFFFF", fillStyle: "solid" }));
        add(rc.circle(145, 104, 7, { ...baseOpts, fill: INK, fillStyle: "solid" }));
      }

      // Nose & Mouth
      add(rc.path("M119,106 C116,114 115,120 121,122", { ...baseOpts, fill: "none" }));
      add(rc.path("M103,137 Q120,149 137,137", { ...baseOpts, fill: "none" }));

      // Facial Hair
      if (traits.facialHair === "mustache") {
        add(rc.path("M102,133 Q112,126 120,131 Q128,126 138,133", { ...baseOpts, fill: "none", strokeWidth: 3.5 }));
      } else if (traits.facialHair === "beard") {
        add(rc.path("M70,124 C70,156 92,172 120,172 C148,172 170,156 170,124", { ...baseOpts, fill: traits.hairColor, fillStyle: "hachure", hachureGap: 4 }));
      }

      // Hair
      add(
        rc.path("M64,94 C60,60 84,42 120,42 C156,42 180,60 176,94 L160,76 L148,88 L132,72 L116,88 L102,72 L84,86 Z", {
          ...baseOpts,
          fill: traits.hairColor,
          fillStyle: "hachure",
          hachureGap: 4,
        })
      );
    }

    // Glasses (shared)
    if (traits.glasses === "round") {
      add(rc.circle(96, 104, 28, { ...baseOpts, fill: "none" }));
      add(rc.circle(144, 104, 28, { ...baseOpts, fill: "none" }));
      add(rc.line(110, 104, 130, 104, { ...baseOpts }));
    } else if (traits.glasses === "square") {
      add(rc.rectangle(80, 92, 30, 22, { ...baseOpts, fill: "none" }));
      add(rc.rectangle(130, 92, 30, 22, { ...baseOpts, fill: "none" }));
      add(rc.line(110, 102, 130, 102, { ...baseOpts }));
    } else if (traits.glasses === "shades") {
      add(rc.rectangle(78, 92, 34, 22, { ...baseOpts, fill: INK, fillStyle: "hachure", hachureGap: 3 }));
      add(rc.rectangle(128, 92, 34, 22, { ...baseOpts, fill: INK, fillStyle: "hachure", hachureGap: 3 }));
      add(rc.line(112, 98, 128, 98, { ...baseOpts }));
    } else if (traits.glasses === "monocle") {
      add(rc.circle(144, 104, 28, { ...baseOpts, fill: "none" }));
    } else if (traits.glasses === "catEye") {
      add(rc.polygon([[74, 94], [112, 98], [108, 116], [82, 114]], { ...baseOpts, fill: "none" }));
      add(rc.polygon([[166, 94], [128, 98], [132, 116], [158, 114]], { ...baseOpts, fill: "none" }));
      add(rc.line(112, 100, 128, 100, { ...baseOpts }));
    }

    // Headwear (shared)
    const yOff = traits.type === "pet" ? 8 : 0;
    if (traits.headwear === "beanie") {
      add(rc.path(`M66,${68 + yOff} C68,${26 + yOff} 172,${26 + yOff} 174,${68 + yOff} Z`, { ...baseOpts, fill: "#F97316", fillStyle: "hachure", hachureGap: 4 }));
      add(rc.rectangle(61, 58 + yOff, 118, 17, { ...baseOpts, fill: "#FDBA74", fillStyle: "solid" }));
    } else if (traits.headwear === "cap") {
      add(rc.path(`M66,${68 + yOff} C68,${30 + yOff} 172,${30 + yOff} 174,${68 + yOff} Z`, { ...baseOpts, fill: "#3B82F6", fillStyle: "hachure", hachureGap: 4 }));
      add(rc.line(64, 66 + yOff, 190, 72 + yOff, { ...baseOpts, strokeWidth: 4 }));
    } else if (traits.headwear === "headphones" || traits.headwear === "gamingHeadset") {
      const col = traits.headwear === "gamingHeadset" ? "#8B5CF6" : "#EF4444";
      add(rc.path("M58,108 C58,40 182,40 182,108", { ...baseOpts, fill: "none", strokeWidth: 4 }));
      add(rc.rectangle(48, 96, 16, 34, { ...baseOpts, fill: col, fillStyle: "hachure", hachureGap: 3 }));
      add(rc.rectangle(176, 96, 16, 34, { ...baseOpts, fill: col, fillStyle: "hachure", hachureGap: 3 }));
      if (traits.headwear === "gamingHeadset") {
        add(rc.path("M54,124 Q64,146 96,144", { ...baseOpts, fill: "none" }));
      }
    } else if (traits.headwear === "bandana") {
      add(rc.path(`M64,${74 + yOff} Q120,${60 + yOff} 176,${74 + yOff} L174,${86 + yOff} Q120,${72 + yOff} 66,${86 + yOff} Z`, { ...baseOpts, fill: "#EF4444", fillStyle: "hachure", hachureGap: 4 }));
    } else if (traits.headwear === "crown") {
      add(rc.polygon([[84, 54 + yOff], [78, 24 + yOff], [102, 40 + yOff], [120, 18 + yOff], [138, 40 + yOff], [162, 24 + yOff], [156, 54 + yOff]], { ...baseOpts, fill: "#FACC15", fillStyle: "hachure", hachureGap: 4 }));
    }

    // Outer sketchy ring
    add(
      rc.circle(120, 128, 204, {
        ...baseOpts,
        fill: "none",
        strokeWidth: 3.2,
      })
    );
  }, [traits]);

  return (
    <svg
      ref={setRefs}
      width={size}
      height={size}
      viewBox="0 0 240 240"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Avatarss rough sketch avatar"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="120" cy="128" r="103" />
        </clipPath>
      </defs>
      <g ref={groupRef} clipPath={`url(#${clipId})`} />
    </svg>
  );
}
