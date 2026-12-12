import React, { useState, useEffect } from 'react';
import { Clock, Users, CheckCircle2, Square, UserCheck, AlertTriangle } from 'lucide-react';
import { endQuiz, admitParticipant } from '../utils/api';
import AnimalAvatar from './animals';
import { resolveParticipantAvatar } from '../utils/avatar';
import { playSfx } from '../utils/sfx';

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export default function HostLiveDashboard({ session, onEndSuccess, isSettling = false, onStartSettling }) {
  const [secondsRemaining, setSecondsRemaining] = useState(session.seconds_remaining || 0);
  const [ending, setEnding] = useState(false);
  const [showConfirmEnd, setShowConfirmEnd] = useState(false);
  const [admittingId, setAdmittingId] = useState(null);
  const [settling, setSettling] = useState(isSettling);
  const [settleCountdown, setSettleCountdown] = useState(4);

  useEffect(() => {
    if (isSettling) setSettling(true);
  }, [isSettling]);

  useEffect(() => {
    setSecondsRemaining(session.seconds_remaining || 0);
  }, [session.seconds_remaining]);

  // Regular quiz countdown timer
  useEffect(() => {
    if (session.status !== 'ACTIVE' || secondsRemaining <= 0) return;
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        if (prev <= 11 && prev > 1) {
          playSfx('tick', { volume: 0.6 });
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [session.status]);

  // Settlement countdown & auto-finalize when all submitted or timer expires
  const participants = session.participants || [];
  const submissionsCount = session.submissions_count || 0;
  const participantCount = session.participant_count || participants.length;

  useEffect(() => {
    if (!settling) return;

    // If all participants have submitted, finalize immediately
    if (participantCount > 0 && submissionsCount >= participantCount) {
      const timeout = setTimeout(() => {
        if (onEndSuccess) onEndSuccess();
      }, 500);
      return () => clearTimeout(timeout);
    }

    // Safety fallback timer so host is never stuck waiting for disconnected users
    const timer = setInterval(() => {
      setSettleCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (onEndSuccess) onEndSuccess();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [settling, submissionsCount, participantCount, onEndSuccess]);

  const confirmEndQuiz = async () => {
    playSfx('button');
    setEnding(true);
    setShowConfirmEnd(false);
    setSettling(true);
    if (onStartSettling) onStartSettling();

    try {
      await endQuiz(session.game_pin);
    } catch (err) {
      console.error('End quiz error', err);
    } finally {
      setEnding(false);
    }
  };

  const handleManualFinalize = () => {
    playSfx('button');
    if (onEndSuccess) onEndSuccess();
  };

  const handleAdmit = async (id) => {
    setAdmittingId(id);
    playSfx('success');
    try {
      await admitParticipant(session.game_pin, id);
      setAdmittingId(null);
    } catch (err) {
      console.error(err);
      setAdmittingId(null);
    }
  };

  const pendingParticipants = session.pending_participants || [];
  const isTimeLow = secondsRemaining <= 30;

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10">
      <div className="kz-card p-6 md:p-8 mb-6 bg-[#fffdf7] border-2 border-[#191817] shadow-[4px_4px_0_#191817] rounded-3xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-[#d8d3ca]">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff0000] animate-ping"></span>
              <span className="text-xs uppercase font-bold tracking-widest text-[#77736c]">
                Live Quiz Running
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#191817] mt-1">
              {session.quiz_title}
            </h2>
            <p className="text-sm text-[#77736c]">
              {session.question_count} Questions · {participantCount} Students playing · PIN: <span className="font-mono font-bold text-[#191817]">{session.game_pin}</span>
            </p>
          </div>

          {/* Global Timer Ring */}
          <div className={`flex items-center gap-3 px-5 py-3 rounded-2xl border-2 transition-all ${isTimeLow ? 'bg-[#fee2e2] border-[#ff0000] text-[#ff0000] animate-bounce' : 'bg-white border-[#191817] text-[#191817]'}`}>
            <Clock size={22} className={isTimeLow ? 'text-[#ff0000]' : 'text-[#6c4de8]'} />
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider opacity-70">Remaining</p>
              <p className="font-mono text-2xl md:text-3xl font-black leading-none">
                {formatTime(secondsRemaining)}
              </p>
            </div>
          </div>
        </div>

        {/* Live Progress Bar */}
        <div className="my-6">
          <div className="flex justify-between items-center text-xs font-bold text-[#77736c] mb-1.5">
            <span>Quiz Submissions</span>
            <span>{submissionsCount} / {participantCount} submitted ({participantCount > 0 ? Math.round(submissionsCount / participantCount * 100) : 0}%)</span>
          </div>
          <div className="w-full h-3 bg-[#ebe7df] rounded-full overflow-hidden border border-[#d8d3ca]">
            <div
              className="h-full bg-[#6c4de8] transition-all duration-500 rounded-full"
              style={{ width: `${participantCount > 0 ? (submissionsCount / participantCount) * 100 : 0}%` }}
            ></div>
          </div>
        </div>

        {/* Pending Late Joiners (Section 10 & 11) */}
        {pendingParticipants.length > 0 && (
          <div className="mb-6 p-4 bg-[#fff3cd] border-2 border-[#856404] rounded-2xl text-left animate-fadeIn">
            <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-[#856404] mb-2">
              <UserCheck size={16} />
              <span>Late Joiners Waiting for Admission ({pendingParticipants.length})</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {pendingParticipants.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center gap-2 pl-1.5 pr-3 py-1.5 bg-white border border-[#856404] rounded-xl text-xs font-bold"
                >
                  <div className="rounded-[44%_56%_65%_35%/48%_42%_58%_52%] overflow-hidden border border-[#191817]/25 bg-white shrink-0">
                    <AnimalAvatar {...resolveParticipantAvatar(p)} size={32} />
                  </div>
                  <span>{p.display_name}</span>
                  <button
                    onClick={() => handleAdmit(p.id)}
                    disabled={admittingId === p.id}
                    className="bg-[#6c4de8] text-white px-2.5 py-0.5 rounded-lg text-xs font-bold hover:bg-[#5838d6] cursor-pointer"
                  >
                    {admittingId === p.id ? 'Admitting...' : 'Admit →'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Live Participants Roster */}
        <div className="mt-6">
          <h3 className="text-sm uppercase font-bold tracking-wider text-[#77736c] mb-3 flex items-center gap-2">
            <Users size={16} />
            <span>Student Status</span>
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[260px] overflow-y-auto p-1">
            {participants.map((p) => (
              <div
                key={p.id}
                className={`p-3 rounded-xl border-2 flex items-center justify-between gap-2 text-sm transition-all ${
                  p.has_submitted
                    ? 'bg-[#e6ffe6] border-[#00ff04] text-[#08660a] shadow-xs'
                    : 'bg-white border-[#d8d3ca] text-[#191817]'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="rounded-[44%_56%_65%_35%/48%_42%_58%_52%] overflow-hidden border border-[#191817]/25 bg-white shrink-0">
                    <AnimalAvatar {...resolveParticipantAvatar(p)} size={40} />
                  </div>
                  <span className="font-semibold truncate">{p.display_name}</span>
                </div>
                {p.has_submitted ? (
                  <CheckCircle2 size={16} className="text-[#00cc05] shrink-0" />
                ) : (
                  <span className="text-[11px] font-bold text-[#77736c] shrink-0">Writing…</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-10 pt-6 border-t border-[#d8d3ca] flex justify-end">
          <button
            data-sfx-special="true"
            onClick={() => {
              playSfx('koozy-error');
              setShowConfirmEnd(true);
            }}
            className="flex items-center gap-2 bg-white hover:bg-[#fee2e2] text-[#ff0000] hover:text-[#990000] border-2 border-[#ff0000] px-5 py-2.5 rounded-xl font-bold text-sm shadow-[2px_2px_0_#ff0000] hover:shadow-[3px_3px_0_#990000] transition-all cursor-pointer"
          >
            <Square size={16} fill="currentColor" />
            <span>End Quiz Early</span>
          </button>
        </div>
      </div>

      {/* In-app End Quiz Confirmation Modal */}
      {showConfirmEnd && (
        <div className="fixed inset-0 bg-[#191817]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="kz-card p-6 md:p-8 max-w-md w-full bg-white border-2 border-[#191817] shadow-[6px_6px_0_#191817] rounded-3xl text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#fee2e2] text-[#ff0000] border-2 border-[#191817] flex items-center justify-center shadow-[3px_3px_0_#191817] mx-auto mb-4">
              <AlertTriangle size={24} />
            </div>

            <h3 className="text-2xl font-black text-[#191817] mb-2">
              End Quiz Early?
            </h3>
            <p className="text-sm text-[#77736c] mb-6">
              This will immediately lock answer submissions for all students and display the final leaderboard.
            </p>

            <div className="flex gap-3 justify-center">
              <button
                type="button"
                onClick={() => setShowConfirmEnd(false)}
                className="kz-btn-secondary px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmEndQuiz}
                disabled={ending}
                className="bg-[#ff0000] hover:bg-[#cc0000] text-white border-2 border-[#191817] shadow-[2.5px_2.5px_0_#191817] px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Square size={14} fill="currentColor" />
                <span>{ending ? 'Ending...' : 'Yes, End Quiz'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Settling / Finalizing Modal */}
      {settling && (
        <div className="fixed inset-0 bg-[#191817]/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="kz-card p-8 max-w-md w-full bg-white border-2 border-[#191817] shadow-[8px_8px_0_#191817] rounded-3xl text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#eeeafd] text-[#6c4de8] border-2 border-[#191817] flex items-center justify-center shadow-[3px_3px_0_#191817] mx-auto mb-5 animate-pulse">
              <Clock size={28} />
            </div>

            <h3 className="text-2xl font-black text-[#191817] mb-2 tracking-tight">
              Finalizing Quiz & Scores...
            </h3>
            <p className="text-xs font-bold text-[#77736c] mb-5">
              Collecting answers from all active students before displaying the final leaderboard.
            </p>

            <div className="bg-[#f7f5ef] p-4 rounded-2xl border-2 border-[#191817] mb-6">
              <div className="flex justify-between items-center text-xs font-black text-[#191817] mb-2">
                <span>Submissions In:</span>
                <span className="text-[#6c4de8] font-black">{submissionsCount} / {participantCount} submitted</span>
              </div>
              <div className="w-full h-3 bg-white rounded-full overflow-hidden border border-[#191817]">
                <div
                  className="h-full bg-[#00cc05] transition-all duration-300 rounded-full"
                  style={{ width: `${participantCount > 0 ? (submissionsCount / participantCount) * 100 : 0}%` }}
                ></div>
              </div>
              <p className="text-[11px] text-[#77736c] font-semibold mt-2">
                Auto-advancing in <span className="font-bold text-[#191817]">{settleCountdown}s</span>
              </p>
            </div>

            <button
              type="button"
              onClick={handleManualFinalize}
              className="kz-btn-primary w-full py-3 rounded-xl text-xs font-black flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Show Leaderboard Now →</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
