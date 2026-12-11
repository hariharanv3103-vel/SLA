import React, { useEffect, useState } from 'react';
import { socket } from '../socket';
import { ROLE_META, getRoleCounts, getOverseasCount } from '../utils/helpers';

export default function Playing11({ room, myToken }) {
  const myTeam = room.teams[myToken];
  const formations = room.formations || [];

  const [selectedFormationId, setSelectedFormationId] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [timeLeft, setTimeLeft] = useState(120);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!room.select11EndTime) return;
      const diff = Math.max(0, Math.ceil((room.select11EndTime - Date.now()) / 1000));
      setTimeLeft(diff);
    }, 300);
    return () => clearInterval(interval);
  }, [room.select11EndTime]);

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (myTeam?.disqualified) {
    return (
      <div className="max-w-xl mx-auto mt-14 px-4">
        <div className="p-8 bg-rose-950/40 border border-rose-700/60 rounded-3xl text-center shadow-2xl">
          <p className="text-4xl mb-3">❌</p>
          <h2 className="font-display text-3xl font-black text-rose-400 mb-2">FRANCHISE DISQUALIFIED</h2>
          <p className="text-slate-300 text-sm">
            Your squad did not complete the mandatory 20-player quota (8 Bat, 2 WK, 3 AR, 5 Fast, 2 Spin).
          </p>
          <p className="text-xs text-slate-400 mt-4 animate-pulse">
            Waiting for qualified franchises to lock their Playing 11 ({formatTimer(timeLeft)} left)...
          </p>
        </div>
      </div>
    );
  }

  if (myTeam?.finalPoints !== null) {
    const waitingOn = Object.values(room.teams).filter((t) => !t.disqualified && t.finalPoints === null);
    return (
      <div className="max-w-xl mx-auto mt-14 px-4">
        <div className="p-8 bg-slate-900/90 border border-emerald-500/40 rounded-3xl text-center shadow-2xl">
          <p className="text-4xl mb-2">✅</p>
          <h2 className="font-display text-3xl font-black text-emerald-400">PLAYING 11 LOCKED!</h2>
          <p className="font-display text-5xl font-black text-white my-4">{myTeam.finalPoints} PTS</p>
          <p className="text-slate-400 text-sm mb-4">
            Waiting for {waitingOn.length} franchise(s) to finish • Auto-lock in{' '}
            <strong className="text-amber-400">{formatTimer(timeLeft)}</strong>
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {waitingOn.map((t) => (
              <span key={t.token} className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-300">
                ⏳ {t.teamName}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const activeForm = formations.find((f) => f.id === selectedFormationId);
  const squad = myTeam?.squad || [];
  const selectedPlayers = squad.filter((p) => selectedIds.includes(p._id));

  const counts = getRoleCounts(selectedPlayers);
  const overseasCount = getOverseasCount(selectedPlayers);

  const wkFilled = Math.min(1, counts['Wicket-Keeper']);
  const extraWKAsBat = Math.max(0, counts['Wicket-Keeper'] - 1);
  const batFilled = counts['Batsman'] + extraWKAsBat;
  const arFilled = counts['All-Rounder'];
  const fastFilled = counts['Fast Bowler'];
  const spinFilled = counts['Spinner'];

  const previewPoints = Number(selectedPlayers.reduce((sum, p) => sum + p.points, 0).toFixed(1));

  const canSelectPlayer = (p) => {
    if (!activeForm) return { ok: false, reason: 'Pick a Formation Slot first' };
    if (selectedIds.includes(p._id)) return { ok: true, reason: '' };
    if (selectedIds.length >= 11) return { ok: false, reason: '11/11 Full' };
    if (p.type === 'Overseas' && overseasCount >= 5) return { ok: false, reason: 'Max 5 OS' };

    if (p.role === 'Wicket-Keeper') {
      if (counts['Wicket-Keeper'] === 0) return { ok: true, reason: '' };
      if (counts['Wicket-Keeper'] === 1 && batFilled < activeForm.bat) return { ok: true, reason: 'As Batsman' };
      return { ok: false, reason: 'Bat/WK Full' };
    }
    if (p.role === 'Batsman' && batFilled >= activeForm.bat) return { ok: false, reason: 'Bat Full' };
    if (p.role === 'All-Rounder' && arFilled >= activeForm.ar) return { ok: false, reason: 'AR Full' };
    if (p.role === 'Fast Bowler' && fastFilled >= activeForm.fast) return { ok: false, reason: 'Fast Full' };
    if (p.role === 'Spinner' && spinFilled >= activeForm.spin) return { ok: false, reason: 'Spin Full' };

    return { ok: true, reason: '' };
  };

  const togglePlayer = (p) => {
    if (selectedIds.includes(p._id)) {
      setSelectedIds(selectedIds.filter((id) => id !== p._id));
      return;
    }
    const { ok } = canSelectPlayer(p);
    if (ok) setSelectedIds([...selectedIds, p._id]);
  };

  const chooseFormation = (formId) => {
    setSelectedFormationId(formId);
    setSelectedIds([]);
  };

  const autoFillFormation = () => {
    if (!activeForm) return;
    const byRole = {
      'Batsman': squad.filter((p) => p.role === 'Batsman').sort((a, b) => b.points - a.points),
      'Wicket-Keeper': squad.filter((p) => p.role === 'Wicket-Keeper').sort((a, b) => b.points - a.points),
      'All-Rounder': squad.filter((p) => p.role === 'All-Rounder').sort((a, b) => b.points - a.points),
      'Fast Bowler': squad.filter((p) => p.role === 'Fast Bowler').sort((a, b) => b.points - a.points),
      'Spinner': squad.filter((p) => p.role === 'Spinner').sort((a, b) => b.points - a.points)
    };
    const wk1 = byRole['Wicket-Keeper'][0];
    const batPool = [...byRole['Batsman'], ...byRole['Wicket-Keeper'].slice(1)].sort((a, b) => b.points - a.points);
    const pick = [
      wk1,
      ...batPool.slice(0, activeForm.bat),
      ...byRole['All-Rounder'].slice(0, activeForm.ar),
      ...byRole['Fast Bowler'].slice(0, activeForm.fast),
      ...byRole['Spinner'].slice(0, activeForm.spin)
    ].filter(Boolean);
    setSelectedIds(pick.map((p) => p._id));
  };

  const isComplete =
    activeForm &&
    selectedPlayers.length === 11 &&
    wkFilled === 1 &&
    batFilled === activeForm.bat &&
    arFilled === activeForm.ar &&
    fastFilled === activeForm.fast &&
    spinFilled === activeForm.spin &&
    overseasCount <= 5;

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 mb-6 flex flex-wrap justify-between items-center gap-4 shadow-xl">
        <div>
          <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold">
            PHASE 2 • PLAYING 11 SELECTION
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-black text-white mt-2">
            BUILD YOUR CHAMPIONSHIP XI
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Step 1: Choose 1 of the 4 Formation Slots • Step 2: Pick 11 highest-point players from your 20-man squad
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[11px] uppercase text-slate-400 font-bold">Playing 11 Score</p>
            <p className="font-display text-3xl font-black text-emerald-400">{previewPoints} PTS</p>
          </div>
          <div
            className={`px-5 py-3 rounded-2xl border text-center ${
              timeLeft <= 20
                ? 'bg-rose-500/20 border-rose-500 text-rose-400 animate-pulse'
                : 'bg-amber-500/15 border-amber-400/40 text-amber-300'
            }`}
          >
            <p className="text-[10px] uppercase font-bold tracking-wider">Time Left</p>
            <p className="font-display text-3xl font-black">{formatTimer(timeLeft)}</p>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-amber-400">
            Step 1: Select Your Playing 11 Formation Slot
          </h2>
          {activeForm && (
            <button
              onClick={autoFillFormation}
              className="px-3.5 py-1.5 bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/40 text-indigo-300 text-xs font-bold rounded-xl transition"
            >
              ✨ Auto-Pick Best XI for This Slot
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {formations.map((f, idx) => {
            const active = selectedFormationId === f.id;
            return (
              <button
                key={f.id}
                onClick={() => chooseFormation(f.id)}
                className={`p-4 rounded-2xl border text-left transition ${
                  active
                    ? 'bg-amber-500/15 border-amber-400 ring-2 ring-amber-400/40 shadow-lg shadow-amber-500/10'
                    : 'bg-slate-900/75 border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-black uppercase tracking-wider text-amber-400">
                    SLOT {idx + 1}
                  </span>
                  {active && <span className="text-xs font-bold text-emerald-400">✅ ACTIVE</span>}
                </div>
                <p className="font-bold text-white text-sm mb-2">{f.name.split(' (')[0]}</p>
                <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">{f.bat} BAT/WK2</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300">{f.wk} WK</span>
                  <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">{f.ar} AR</span>
                  <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">{f.fast} FAST</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">{f.spin} SPIN</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {!activeForm ? (
        <div className="p-12 bg-slate-900/60 border border-dashed border-slate-700 rounded-3xl text-center">
          <p className="text-3xl mb-2">👆</p>
          <p className="font-bold text-lg text-white">Choose one Formation Slot above to start picking your Playing 11!</p>
          <p className="text-xs text-slate-400 mt-1">Tip: You can even play your 2nd Wicket-Keeper in a Batsman slot.</p>
        </div>
      ) : (
        <>
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 mb-5 grid grid-cols-3 sm:grid-cols-7 gap-2 text-center text-xs font-bold">
            <div className={`p-2.5 rounded-xl ${selectedPlayers.length === 11 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-white'}`}>
              TOTAL: {selectedPlayers.length}/11
            </div>
            <div className={`p-2.5 rounded-xl ${batFilled === activeForm.bat ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-amber-300'}`}>
              BAT/WK2: {batFilled}/{activeForm.bat}
            </div>
            <div className={`p-2.5 rounded-xl ${wkFilled === 1 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-cyan-300'}`}>
              WK: {wkFilled}/1
            </div>
            <div className={`p-2.5 rounded-xl ${arFilled === activeForm.ar ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-purple-300'}`}>
              AR: {arFilled}/{activeForm.ar}
            </div>
            <div className={`p-2.5 rounded-xl ${fastFilled === activeForm.fast ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-rose-300'}`}>
              FAST: {fastFilled}/{activeForm.fast}
            </div>
            <div className={`p-2.5 rounded-xl ${spinFilled === activeForm.spin ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-emerald-300'}`}>
              SPIN: {spinFilled}/{activeForm.spin}
            </div>
            <div className="p-2.5 rounded-xl bg-sky-500/15 text-sky-300">
              ✈️ OS: {overseasCount}/5
            </div>
          </div>

          <div className="space-y-5 mb-24">
            {['Batsman', 'Wicket-Keeper', 'All-Rounder', 'Fast Bowler', 'Spinner'].map((role) => {
              const roleGroup = squad.filter((p) => p.role === role).sort((a, b) => b.points - a.points);
              const meta = ROLE_META[role];
              return (
                <div key={role}>
                  <h3 className={`text-xs font-black uppercase tracking-wider mb-2.5 ${meta.color}`}>
                    {meta.icon} {role}s ({roleGroup.length})
                    {role === 'Wicket-Keeper' && (
                      <span className="ml-2 text-slate-400 font-normal normal-case">
                        (1 Mandatory WK • 2nd WK can fill a Batsman slot)
                      </span>
                    )}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {roleGroup.map((p) => {
                      const picked = selectedIds.includes(p._id);
                      const check = canSelectPlayer(p);
                      return (
                        <button
                          key={p._id}
                          onClick={() => togglePlayer(p)}
                          disabled={!picked && !check.ok}
                          className={`p-3.5 rounded-2xl border text-left transition flex justify-between items-center ${
                            picked
                              ? 'bg-emerald-500/15 border-emerald-400 ring-1 ring-emerald-400/50'
                              : check.ok
                              ? 'bg-slate-900/80 border-slate-800 hover:border-amber-400/60'
                              : 'bg-slate-950/40 border-slate-900 opacity-45 cursor-not-allowed'
                          }`}
                        >
                          <div>
                            <p className="font-bold text-sm text-white flex items-center gap-1">
                              {p.name}
                              {p.type === 'Overseas' && <span className="text-[10px] text-sky-400">✈️</span>}
                            </p>
                            <p className="text-[11px] text-slate-400 mt-0.5">
                              {picked ? '✅ Selected' : check.reason || 'Tap to pick'}
                            </p>
                          </div>
                          <span className="font-display text-xl font-black text-amber-300">
                            {p.points}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="fixed bottom-0 left-0 right-0 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 p-4 z-40">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-xs sm:text-sm text-slate-300">
                Selected <strong className="text-amber-400">{selectedPlayers.length}/11</strong> • Total Score:{' '}
                <strong className="text-emerald-400">{previewPoints} Points</strong>
              </div>
              <button
                disabled={!isComplete}
                onClick={() =>
                  socket.emit('submit_playing11', {
                    roomCode: room.roomCode,
                    token: myToken,
                    formationId: activeForm.id,
                    playerIds: selectedIds
                  })
                }
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 text-slate-950 font-black rounded-2xl transition shadow-lg shadow-emerald-500/20"
              >
                {isComplete ? '🏆 LOCK FINAL PLAYING 11' : 'FILL ALL 11 SLOTS TO LOCK'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
