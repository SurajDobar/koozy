import { PET_SPECIES } from '../components/animals/traits';

const PFP_STORAGE_KEY = 'koozy_participant_pfp';

export const ANIMAL_OPTIONS = [
  { id: 'dog', label: 'Dog' },
  { id: 'cat', label: 'Cat' },
  { id: 'fox', label: 'Fox' },
  { id: 'bunny', label: 'Bunny' },
  { id: 'panda', label: 'Panda' },
];

const TRAIT_KEYS = [
  'species',
  'seed',
  'fur',
  'pattern',
  'expression',
  'glasses',
  'headwear',
  'collarType',
  'collarColor',
  'bgColor',
  'bgPattern',
  'renderStyle',
];

export function generateRandomSeed() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function sanitizePfpConfig(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const clean = {};
  for (const key of TRAIT_KEYS) {
    if (typeof raw[key] === 'string' && raw[key].length > 0) {
      clean[key] = raw[key];
    }
  }
  if (!clean.seed) return null;
  if (clean.species && !PET_SPECIES.includes(clean.species)) {
    clean.species = 'dog';
  }
  return clean;
}

export function getSavedPfp() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(PFP_STORAGE_KEY);
    if (!raw) return null;
    return sanitizePfpConfig(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function savePfp(pfp) {
  if (typeof window === 'undefined') return;
  const clean = sanitizePfpConfig(pfp);
  if (!clean) return;
  try {
    window.localStorage.setItem(PFP_STORAGE_KEY, JSON.stringify(clean));
  } catch {
    // Ignore storage quota errors
  }
}

export function resolveParticipantAvatar(participant) {
  const clean = sanitizePfpConfig(participant?.avatar);
  if (clean) {
    return clean;
  }
  const fallbackSeed = participant?.id
    ? `koozy-p-${participant.id}`
    : participant?.display_name || 'koozy-player';
  return {
    seed: fallbackSeed,
  };
}
