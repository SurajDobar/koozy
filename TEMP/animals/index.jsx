import { useMemo } from "react";
import { createRng } from "./prng";
import {
  BG_COLORS,
  BG_PATTERNS,
  COLLAR_COLORS,
  COLLAR_TYPES,
  EXPRESSIONS,
  EYE_STYLES,
  FUR_COLORS,
  GLASSES_STYLES,
  HEADWEAR_STYLES,
  MOUTH_STYLES,
  PET_PATTERNS,
  PET_SPECIES,
} from "./traits";
import { PetAvatar } from "./PetAvatar";
import { SketchAvatar } from "./SketchAvatar";

export function generateAnimalTraits(seed, overrides = {}) {
  const rng = createRng(seed);

  const bgObj =
    BG_COLORS.find((b) => b.id === overrides.bgColor) || rng.pick(BG_COLORS);
  const bgColor = overrides.bgColor?.startsWith("#")
    ? overrides.bgColor
    : bgObj.value;
  const bgPattern = overrides.bgPattern || rng.pick(BG_PATTERNS).id;
  const headwear = overrides.headwear || rng.pick(HEADWEAR_STYLES).id;
  const expObj = EXPRESSIONS.find((e) => e.id === overrides.expression);
  const eyeStyle = overrides.eyes || expObj?.eyes || rng.pick(EYE_STYLES);
  const mouthStyle = overrides.mouth || expObj?.mouth || rng.pick(MOUTH_STYLES);

  const species = overrides.species || rng.pick(PET_SPECIES);
  const furObj =
    FUR_COLORS.find((f) => f.id === overrides.fur) || rng.pick(FUR_COLORS);
  const collarObj =
    COLLAR_COLORS.find((c) => c.id === overrides.collarColor) ||
    rng.pick(COLLAR_COLORS);

  return {
    type: "pet",
    species,
    bgColor,
    bgPattern,
    fur: furObj,
    pattern: overrides.pattern || rng.pick(PET_PATTERNS).id,
    collarColor: overrides.collarColor?.startsWith("#")
      ? overrides.collarColor
      : collarObj.value,
    collarType: overrides.collarType || rng.pick(COLLAR_TYPES).id,
    glasses: overrides.glasses || rng.pick(GLASSES_STYLES).id,
    headwear,
    eyeStyle,
    mouthStyle,
  };
}

/**
 * AnimalAvatar — Standalone hand-drawn animal avatar component for bots/users.
 */
export function AnimalAvatar({
  renderStyle = "sketch",
  seed,
  species,
  fur,
  pattern,
  collarColor,
  collarType,
  glasses,
  headwear,
  expression,
  bgColor,
  bgPattern,
  size = 120,
  className = "",
  svgRef,
}) {
  const traits = useMemo(
    () =>
      generateAnimalTraits(seed, {
        species,
        fur,
        pattern,
        collarColor,
        collarType,
        glasses,
        headwear,
        expression,
        bgColor,
        bgPattern,
      }),
    [
      seed,
      species,
      fur,
      pattern,
      collarColor,
      collarType,
      glasses,
      headwear,
      expression,
      bgColor,
      bgPattern,
    ]
  );

  if (renderStyle === "sketch") {
    return (
      <SketchAvatar
        traits={traits}
        size={size}
        className={className}
        svgRef={svgRef}
      />
    );
  }

  return (
    <PetAvatar
      traits={traits}
      size={size}
      className={className}
      svgRef={svgRef}
    />
  );
}

export default AnimalAvatar;
