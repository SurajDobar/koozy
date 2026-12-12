import React, { useState } from 'react';
import {
  Dog,
  Cat,
  Rabbit,
  PawPrint,
  Sparkles,
  Shuffle,
  Check,
  Bookmark,
  Palette,
  Smile,
  Glasses,
  Crown,
  Tag,
  Image as ImageIcon,
  SlidersHorizontal,
} from 'lucide-react';
import AnimalAvatar from './animals';
import {
  BG_COLORS,
  BG_PATTERNS,
  COLLAR_COLORS,
  COLLAR_TYPES,
  EXPRESSIONS,
  FUR_COLORS,
  GLASSES_STYLES,
  HEADWEAR_STYLES,
  PET_PATTERNS,
} from './animals/traits';
import { ANIMAL_OPTIONS } from '../utils/avatar';
import { playSfx } from '../utils/sfx';

const SPECIES_ICONS = {
  dog: Dog,
  cat: Cat,
  fox: PawPrint,
  bunny: Rabbit,
  panda: Sparkles,
};

const TRAIT_TABS = [
  { id: 'fur', label: 'Fur', Icon: Palette },
  { id: 'face', label: 'Expression', Icon: Smile },
  { id: 'glasses', label: 'Glasses', Icon: Glasses },
  { id: 'hat', label: 'Headwear', Icon: Crown },
  { id: 'collar', label: 'Collar', Icon: Tag },
  { id: 'bg', label: 'Background', Icon: ImageIcon },
];

export default function PfpPicker({
  pfpConfig,
  onChangeTrait,
  onSelectSpecies,
  onRandomize,
  onSave,
  hasSavedPfp = false,
  justSaved = false,
  compact = false,
}) {
  const [activeTab, setActiveTab] = useState('fur');
  const [showTraits, setShowTraits] = useState(!compact);

  const species = pfpConfig?.species || 'dog';
  const activeLabel = ANIMAL_OPTIONS.find((a) => a.id === species)?.label || 'Animal';

  return (
    <div className={`rounded-2xl bg-[#f7f3eb] border-2 border-[#191817]/15 ${compact ? 'p-3' : 'p-3.5'}`}>
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#77736c]">
          Avatar · {activeLabel}
        </span>
        <div className="flex items-center gap-1.5">
          {hasSavedPfp && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#107c41] bg-[#e6f4ea] px-1.5 py-0.5 rounded-full">
              <Check size={10} />
              Saved
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              playSfx('tick-immersive');
              setShowTraits((prev) => !prev);
            }}
            className={`w-6 h-6 rounded-lg border inline-flex items-center justify-center cursor-pointer transition-colors ${
              showTraits
                ? 'bg-[#191817] text-white border-[#191817]'
                : 'bg-white text-[#77736c] border-[#d8d3ca] hover:text-[#191817]'
            }`}
            title={showTraits ? 'Hide traits' : 'Customize traits'}
          >
            <SlidersHorizontal size={12} />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3.5">
        <div className="shrink-0 rounded-[44%_56%_65%_35%/48%_42%_58%_52%] overflow-hidden border-2 border-[#191817] shadow-[3px_3px_0_#191817] bg-white">
          <AnimalAvatar renderStyle="clean" {...pfpConfig} size={compact ? 80 : 96} />
        </div>

        <div className="flex-1 min-w-0 space-y-2">
          {/* Minimal icon-only species selector */}
          <div className="flex flex-wrap gap-1">
            {ANIMAL_OPTIONS.map((animal) => {
              const active = species === animal.id;
              const Icon = SPECIES_ICONS[animal.id] || PawPrint;
              return (
                <button
                  key={animal.id}
                  type="button"
                  onClick={() => onSelectSpecies(animal.id)}
                  title={animal.label}
                  aria-label={animal.label}
                  className={`w-7 h-7 rounded-lg border transition-all cursor-pointer inline-flex items-center justify-center ${
                    active
                      ? 'bg-[#6c4de8] text-white border-[#191817] shadow-[1.5px_1.5px_0_#191817]'
                      : 'bg-white text-[#191817] border-[#d8d3ca] hover:border-[#6c4de8]'
                  }`}
                >
                  <Icon size={14} />
                </button>
              );
            })}
          </div>

          {/* Minimal action buttons */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={onRandomize}
              title={`Random ${activeLabel}`}
              className="px-2 py-1 rounded-lg text-[11px] font-bold bg-white border border-[#191817]/30 text-[#191817] hover:bg-[#eeeafd] hover:border-[#6c4de8] transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              <Shuffle size={12} />
              <span>Random</span>
            </button>

            <button
              type="button"
              onClick={onSave}
              title="Save PFP to browser"
              className={`px-2 py-1 rounded-lg text-[11px] font-bold border transition-colors inline-flex items-center gap-1 cursor-pointer ${
                justSaved
                  ? 'bg-[#107c41] text-white border-[#107c41]'
                  : 'bg-[#eeeafd] text-[#6c4de8] border-[#c9bfff] hover:bg-[#e1d9fc]'
              }`}
            >
              {justSaved ? <Check size={12} /> : <Bookmark size={12} />}
              <span>{justSaved ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Trait customization icon tabs & options */}
      {showTraits && (
        <div className="mt-3 pt-2.5 border-t border-[#191817]/10 space-y-2">
          <div className="flex flex-wrap gap-1">
            {TRAIT_TABS.map(({ id, label, Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    playSfx('tick-immersive');
                    setActiveTab(id);
                  }}
                  title={label}
                  aria-label={label}
                  className={`w-7 h-7 rounded-lg border inline-flex items-center justify-center cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#191817] text-white border-[#191817]'
                      : 'bg-white text-[#77736c] border-[#d8d3ca] hover:text-[#191817]'
                  }`}
                >
                  <Icon size={13} />
                </button>
              );
            })}
          </div>

          {activeTab === 'fur' && (
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {FUR_COLORS.map((f) => {
                  const active = pfpConfig?.fur === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => onChangeTrait('fur', f.id)}
                      title={f.label}
                      className={`w-5 h-5 rounded-full border-2 cursor-pointer transition-transform ${
                        active ? 'border-[#6c4de8] scale-115 ring-2 ring-[#6c4de8]/30' : 'border-[#191817]/40'
                      }`}
                      style={{ backgroundColor: f.base }}
                    />
                  );
                })}
              </div>
              <div className="flex flex-wrap gap-1">
                {PET_PATTERNS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onChangeTrait('pattern', p.id)}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold border cursor-pointer ${
                      pfpConfig?.pattern === p.id
                        ? 'bg-[#6c4de8] text-white border-[#191817]'
                        : 'bg-white text-[#191817] border-[#d8d3ca]'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'face' && (
            <div className="flex flex-wrap gap-1">
              {EXPRESSIONS.map((exp) => (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => onChangeTrait('expression', exp.id)}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold border cursor-pointer ${
                    pfpConfig?.expression === exp.id
                      ? 'bg-[#6c4de8] text-white border-[#191817]'
                      : 'bg-white text-[#191817] border-[#d8d3ca]'
                  }`}
                >
                  {exp.label}
                </button>
              ))}
            </div>
          )}

          {activeTab === 'glasses' && (
            <div className="flex flex-wrap gap-1">
              {GLASSES_STYLES.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => onChangeTrait('glasses', g.id)}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold border cursor-pointer ${
                    pfpConfig?.glasses === g.id
                      ? 'bg-[#6c4de8] text-white border-[#191817]'
                      : 'bg-white text-[#191817] border-[#d8d3ca]'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          )}

          {activeTab === 'hat' && (
            <div className="flex flex-wrap gap-1">
              {HEADWEAR_STYLES.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => onChangeTrait('headwear', h.id)}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold border cursor-pointer ${
                    pfpConfig?.headwear === h.id
                      ? 'bg-[#6c4de8] text-white border-[#191817]'
                      : 'bg-white text-[#191817] border-[#d8d3ca]'
                  }`}
                >
                  {h.label}
                </button>
              ))}
            </div>
          )}

          {activeTab === 'collar' && (
            <div className="space-y-1.5">
              <div className="flex flex-wrap gap-1">
                {COLLAR_TYPES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onChangeTrait('collarType', c.id)}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold border cursor-pointer ${
                      pfpConfig?.collarType === c.id
                        ? 'bg-[#6c4de8] text-white border-[#191817]'
                        : 'bg-white text-[#191817] border-[#d8d3ca]'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {COLLAR_COLORS.map((c) => {
                  const active = pfpConfig?.collarColor === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onChangeTrait('collarColor', c.id)}
                      title={c.label}
                      className={`w-5 h-5 rounded-full border-2 cursor-pointer transition-transform ${
                        active ? 'border-[#6c4de8] scale-115 ring-2 ring-[#6c4de8]/30' : 'border-[#191817]/40'
                      }`}
                      style={{ backgroundColor: c.value }}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'bg' && (
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {BG_COLORS.map((b) => {
                  const active = pfpConfig?.bgColor === b.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => onChangeTrait('bgColor', b.id)}
                      title={b.label}
                      className={`w-5 h-5 rounded-full border-2 cursor-pointer transition-transform ${
                        active ? 'border-[#6c4de8] scale-115 ring-2 ring-[#6c4de8]/30' : 'border-[#191817]/40'
                      }`}
                      style={{ backgroundColor: b.value }}
                    />
                  );
                })}
              </div>
              <div className="flex flex-wrap gap-1">
                {BG_PATTERNS.map((bp) => (
                  <button
                    key={bp.id}
                    type="button"
                    onClick={() => onChangeTrait('bgPattern', bp.id)}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold border cursor-pointer ${
                      pfpConfig?.bgPattern === bp.id
                        ? 'bg-[#6c4de8] text-white border-[#191817]'
                        : 'bg-white text-[#191817] border-[#d8d3ca]'
                    }`}
                  >
                    {bp.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
