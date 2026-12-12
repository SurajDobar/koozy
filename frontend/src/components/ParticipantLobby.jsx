import React, { useState, useEffect } from 'react';
import { Users, Loader2, Clock, Pencil, X } from 'lucide-react';
import AnimalAvatar from './animals';
import PfpPicker from './PfpPicker';
import {
  generateRandomSeed,
  getSavedPfp,
  resolveParticipantAvatar,
  savePfp,
} from '../utils/avatar';
import { getParticipantToken, joinGame } from '../utils/api';
import { playSfx } from '../utils/sfx';

export default function ParticipantLobby({ session, participant, onRefreshState }) {
  const participants = session.participants || [];
  const count = session.participant_count || participants.length;
  const isPendingAdmission = participant?.is_admitted === false;
  const currentAvatar = resolveParticipantAvatar(participant);

  const [editingPfp, setEditingPfp] = useState(false);
  const [pfpConfig, setPfpConfig] = useState(() => ({
    species: currentAvatar.species || 'dog',
    ...currentAvatar,
  }));
  const [hasSavedPfp, setHasSavedPfp] = useState(() => Boolean(getSavedPfp()));
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    if (!editingPfp && participant?.avatar?.seed) {
      setPfpConfig({
        species: participant.avatar.species || 'dog',
        ...participant.avatar,
      });
    }
  }, [editingPfp, participant?.avatar]);

  const syncAvatarToRoom = async (nextConfig) => {
    if (!session?.game_pin || !participant?.display_name) return;
    try {
      const token = getParticipantToken(session.game_pin);
      await joinGame(session.game_pin, participant.display_name, nextConfig, token);
      if (onRefreshState) onRefreshState();
    } catch (err) {
      console.error('Failed to update avatar:', err);
    }
  };

  const handleSelectSpecies = (speciesId) => {
    playSfx('choose-answer-pop-button');
    const nextConfig = { species: speciesId, seed: generateRandomSeed() };
    setPfpConfig(nextConfig);
    setJustSaved(false);
    syncAvatarToRoom(nextConfig);
  };

  const handleRandomizePfp = () => {
    playSfx('tick-immersive');
    const nextConfig = {
      species: pfpConfig.species || 'dog',
      seed: generateRandomSeed(),
    };
    setPfpConfig(nextConfig);
    setJustSaved(false);
    syncAvatarToRoom(nextConfig);
  };

  const handleChangeTrait = (key, value) => {
    playSfx('tick-immersive');
    const nextConfig = { ...pfpConfig, [key]: value };
    setPfpConfig(nextConfig);
    setJustSaved(false);
    syncAvatarToRoom(nextConfig);
  };

  const handleSavePfp = () => {
    playSfx('tick-immersive');
    savePfp(pfpConfig);
    setHasSavedPfp(true);
    setJustSaved(true);
    syncAvatarToRoom(pfpConfig);
  };

  if (isPendingAdmission) {
    return (
      <div className="max-w-md mx-auto p-6 md:p-10 text-center animate-fadeIn">
        <div className="inline-block font-hand text-3xl text-[#6c4de8] -rotate-2 mb-2 select-none">
          hang tight ✦
        </div>

        <div className="kz-card p-8 md:p-10 mb-6 bg-[#fffdf7] border-2 border-[#191817] shadow-[4px_4px_0_#191817] rounded-3xl">
          <div className="w-14 h-14 rounded-2xl bg-[#fff3cd] text-[#856404] border-2 border-[#191817] flex items-center justify-center shadow-[3px_3px_0_#191817] mx-auto mb-4 animate-bounce">
            <Clock size={28} />
          </div>

          <h2 className="text-2xl md:text-3xl font-black text-[#191817] mb-2">
            Waiting for the host to let you in.
          </h2>

          <p className="text-sm text-[#77736c] mb-6">
            The quiz has already started. The host has been notified that you're waiting and will admit you in a moment.
          </p>

          <div className="p-3.5 bg-[#eeeafd] border border-[#c9bfff] rounded-xl text-xs font-bold text-[#6c4de8] flex items-center justify-center gap-2">
            <div className="rounded-[44%_56%_65%_35%/48%_42%_58%_52%] overflow-hidden border border-[#191817]/25 bg-white shrink-0">
              <AnimalAvatar {...currentAvatar} size={32} />
            </div>
            <Loader2 size={15} className="animate-spin shrink-0" />
            <span>Connecting as <strong className="text-[#191817]">{participant?.display_name}</strong></span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 md:p-10 text-center">
      <div className="inline-block font-hand text-3xl text-[#6c4de8] -rotate-2 mb-2 select-none">
        you're in! wait for host to start ✦
      </div>

      <div className="kz-card p-8 md:p-12 mb-6 bg-[#fffdf7] border-2 border-[#191817] shadow-[4px_4px_0_#191817] rounded-3xl">
        <p className="text-xs uppercase font-bold tracking-widest text-[#77736c] mb-1">
          {session.quiz_title || 'Live Quiz'}
        </p>

        <div className="flex flex-col items-center gap-3 mb-2">
          <div className="inline-flex items-center gap-3.5 px-4 py-2 rounded-2xl bg-[#f7f3eb] border-2 border-[#191817] shadow-[3px_3px_0_#191817]">
            <div className="rounded-[44%_56%_65%_35%/48%_42%_58%_52%] overflow-hidden border-2 border-[#191817] bg-white shrink-0">
              <AnimalAvatar
                {...(editingPfp ? pfpConfig : currentAvatar)}
                size={64}
              />
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-[#191817] tracking-tight">
              {participant?.display_name || 'Player'}
            </h1>
            <button
              type="button"
              onClick={() => {
                playSfx('tick-immersive');
                setEditingPfp((prev) => !prev);
              }}
              className="ml-1 px-2.5 py-1 rounded-xl text-xs font-bold bg-white border border-[#191817]/20 hover:border-[#6c4de8] text-[#6c4de8] inline-flex items-center gap-1 cursor-pointer transition-colors"
              title="Change Avatar"
            >
              {editingPfp ? <X size={13} /> : <Pencil size={13} />}
              <span>{editingPfp ? 'Close' : 'Edit PFP'}</span>
            </button>
          </div>

          {editingPfp && (
            <div className="w-full max-w-md text-left mt-2">
              <PfpPicker
                pfpConfig={pfpConfig}
                onChangeTrait={handleChangeTrait}
                onSelectSpecies={handleSelectSpecies}
                onRandomize={handleRandomizePfp}
                onSave={handleSavePfp}
                hasSavedPfp={hasSavedPfp}
                justSaved={justSaved}
                compact
              />
            </div>
          )}
        </div>

        <div className="inline-flex items-center gap-2 bg-[#eeeafd] border border-[#c9bfff] px-4 py-1.5 rounded-xl text-sm font-bold text-[#6c4de8] my-4">
          <span>Game PIN:</span>
          <span className="font-mono tracking-widest font-extrabold">{session.game_pin}</span>
        </div>

        <div className="my-8 flex flex-col items-center justify-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-[#eeeafd] text-[#6c4de8] border-2 border-[#191817] flex items-center justify-center shadow-[3px_3px_0_#191817] animate-pulse">
            <Loader2 size={26} className="animate-spin" />
          </div>
          <p className="text-[#77736c] text-sm font-medium">
            Waiting for the host to launch the quiz...
          </p>
        </div>

        <div className="pt-6 border-t border-[#d8d3ca]">
          <div className="flex items-center justify-center gap-2 mb-4 text-xs font-bold text-[#77736c] uppercase tracking-wider">
            <Users size={15} />
            <span>Players in Room ({count})</span>
          </div>

          <div className="flex flex-wrap justify-center gap-2 max-h-[200px] overflow-y-auto p-1">
            {participants.map((p) => {
              const isMe = Boolean(participant?.id && p.id === participant.id);
              return (
                <div
                  key={p.id}
                  className={`pl-1.5 pr-3.5 py-1 rounded-xl text-xs font-bold transition-all inline-flex items-center gap-2 ${
                    isMe
                      ? 'bg-[#6c4de8] text-white border-2 border-[#191817] shadow-[2px_2px_0_#191817]'
                      : 'bg-white border-1.5 border-[#d8d3ca] text-[#191817]'
                  }`}
                >
                  <div className="rounded-[44%_56%_65%_35%/48%_42%_58%_52%] overflow-hidden border border-[#191817]/25 bg-white shrink-0">
                    <AnimalAvatar
                      {...(isMe ? pfpConfig : resolveParticipantAvatar(p))}
                      size={36}
                    />
                  </div>
                  <span>{p.display_name} {isMe && '(You)'}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
