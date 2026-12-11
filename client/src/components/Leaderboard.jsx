import React, { useState } from 'react';
import { ROLE_META, formatMoney } from '../utils/helpers';

export default function Leaderboard({ room, onLeave }) {
  const [expandedToken, setExpandedToken] = useState(null);

  const sortedTeams = Object.values(room.teams).sort((a, b) => {
    if (a.disqualified && !b.disqualified) return 1;
    if (!a.disqualified && b.disqualified) return -1;
    if ((b.finalPoints || 0) !== (a.finalPoints || 0)) {
      return (b.finalPoints || 0) - (a.finalPoints || 0);
    }
    return (b.purse || 0) - (a.purse || 0);
  });

  const champion = sortedTeams[0];

  const getRankBadge = (rank) => {
    if (rank === 1) return '🥇 1ST';
    if (rank === 2) return '🥈 2ND';
    if (rank === 3) return '🥉 3RD';
    return `#${rank}`;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="relative bg-gradient-to-b from-amber-500/20 via-slate-900 to-slate-900 border border-amber-400/50 rounded-3xl p-8 text-center shadow-2xl mb-8 overflow-hidden">
        <p className="text-5xl mb-3">🏆</p>
        <p className="text-xs font-black uppercase tracking-[0.3em] text-amber-300">
          SUPER LEAGUE AUCTION CHAMPION
        </p>

        {champion && !champion.disqualified ? (
          <>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-white mt-2">
              {champion.teamName}
            </h1>
            <p className="text-slate-300 font-semibold mt-1">Manager: {champion.playerName}</p>
            <div className="inline-flex items-center gap-4 mt-5 px-6 py-2.5 rounded-2xl bg-slate-950/80 border border-emerald-400/40">
              <span className="font-display text-3xl font-black text-emerald-400">
                {champion.finalPoints} PTS
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-sm text-amber-300 font-bold">
                Purse Left: {formatMoney(champion.purse)}
              </span>
            </div>
          </>
        ) : (
          <h1 className="font-display text-3xl font-black text-rose-400 mt-2">
            No Qualified Franchises
          </h1>
        )}
      </div>

      <div className="bg-slate-900/85 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-display text-xl font-black uppercase tracking-wider text-white">
            Final Standings (1st to {sortedTeams.length}{sortedTeams.length === 2 ? 'nd' : sortedTeams.length === 3 ? 'rd' : 'th'} Place)
          </h2>
          <span className="text-xs text-slate-400">Tap any team to inspect Playing 11</span>
        </div>

        <div className="space-y-3">
          {sortedTeams.map((team, idx) => {
            const rank = idx + 1;
            const isOpen = expandedToken === team.token;

            return (
              <div
                key={team.token}
                className={`rounded-2xl border overflow-hidden transition ${
                  rank === 1 && !team.disqualified
                    ? 'bg-amber-500/10 border-amber-400/50'
                    : 'bg-slate-950/70 border-slate-800'
                }`}
              >
                <div
                  onClick={() => setExpandedToken(isOpen ? null : team.token)}
                  className="p-4 flex items-center justify-between cursor-pointer hover:bg-white/5 transition"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`font-display text-lg font-black w-16 text-center py-1 rounded-xl ${
                        rank === 1
                          ? 'bg-amber-400 text-slate-950'
                          : rank === 2
                          ? 'bg-slate-300 text-slate-950'
                          : rank === 3
                          ? 'bg-amber-700 text-white'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {getRankBadge(rank)}
                    </span>

                    <div
                      className="w-10 h-10 rounded-xl hidden sm:flex items-center justify-center font-display font-black text-xs text-slate-950"
                      style={{ backgroundColor: team.color }}
                    >
                      {team.short}
                    </div>

                    <div>
                      <p className="font-bold text-white text-base">{team.teamName}</p>
                      <p className="text-xs text-slate-400">
                        {team.playerName} • Purse Left: {formatMoney(team.purse)}
                        {team.autoSelected && ' • (Auto-Picked XI)'}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    {team.disqualified ? (
                      <span className="px-3 py-1 bg-rose-500/20 text-rose-400 rounded-full text-xs font-bold">
                        DISQUALIFIED
                      </span>
                    ) : (
                      <div>
                        <p className="font-display text-2xl font-black text-emerald-400">
                          {team.finalPoints} PTS
                        </p>
                        <p className="text-[11px] text-slate-400">{isOpen ? 'Hide XI ▲' : 'View XI ▼'}</p>
                      </div>
                    )}
                  </div>
                </div>

                {isOpen && !team.disqualified && (
                  <div className="px-4 pb-4 pt-2 border-t border-slate-800/80 bg-slate-950/60">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                      {team.playing11?.map((p) => (
                        <div
                          key={p._id}
                          className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center text-xs"
                        >
                          <div>
                            <p className="font-bold text-white">
                              {p.name} {p.type === 'Overseas' && <span className="text-sky-400">✈️</span>}
                            </p>
                            <p className="text-[10px] text-slate-400">
                              {ROLE_META[p.role]?.icon} {p.role}
                            </p>
                          </div>
                          <span className="font-black text-amber-300">⭐ {p.points}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={onLeave}
          className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-2xl transition shadow-lg shadow-amber-500/20"
        >
          🔄 PLAY NEW AUCTION
        </button>
      </div>
    </div>
  );
}
