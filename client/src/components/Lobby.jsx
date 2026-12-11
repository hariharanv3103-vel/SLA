import React, { useState } from 'react';
import { socket } from '../socket';
import { FRANCHISES, formatMoney } from '../utils/helpers';

export default function Lobby({ room, myToken }) {
  const [playerName, setPlayerName] = useState(sessionStorage.getItem('sl_name') || '');
  const [franchiseId, setFranchiseId] = useState('CHK');
  const [joinCode, setJoinCode] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCreate = () => {
    if (!playerName.trim()) return alert('Please enter your manager name!');
    sessionStorage.setItem('sl_name', playerName.trim());
    socket.emit('create_room', { playerName: playerName.trim(), franchiseId, token: myToken });
  };

  const handleJoin = () => {
    if (!playerName.trim() || !joinCode.trim()) return alert('Enter your name and Room Code!');
    sessionStorage.setItem('sl_name', playerName.trim());
    socket.emit('join_room', { roomCode: joinCode.trim().toUpperCase(), playerName: playerName.trim(), franchiseId, token: myToken });
  };

  const copyCode = () => {
    navigator.clipboard.writeText(room.roomCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  if (room) {
    const isHost = room.hostToken === myToken;
    const teamList = Object.values(room.teams);

    return (
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl mb-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-800 pb-6 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                AUCTION LOBBY LIVE
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-wide text-white">
                SUPER LEAGUE <span className="text-amber-400">MEGA AUCTION</span>
              </h1>
              <p className="text-slate-400 text-sm mt-1">
                ₹150 Cr Purse • 20-Player Mandatory Squad • Max 5 Overseas • 2-Min Playing 11 Showdown
              </p>
            </div>

            <div className="bg-slate-950/90 border border-amber-400/30 rounded-2xl p-4 flex items-center gap-4 self-stretch md:self-auto justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">Room Code</p>
                <p className="font-display text-3xl font-black tracking-[0.2em] text-amber-400">{room.roomCode}</p>
              </div>
              <button
                onClick={copyCode}
                className="px-4 py-2.5 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-300 rounded-xl text-xs font-bold transition"
              >
                {copied ? '✅ Copied!' : '📋 Copy'}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300">
              Franchises Joined ({teamList.length} / 10)
            </h2>
            {isHost && teamList.length < 10 && (
              <button
                onClick={() => socket.emit('add_bot', { roomCode: room.roomCode, token: myToken })}
                className="px-3.5 py-2 bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/30 text-indigo-300 rounded-xl text-xs font-bold transition"
              >
                + Add AI Bot Rival
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
            {teamList.map((t) => (
              <div
                key={t.token}
                className="p-4 bg-slate-950/70 border border-slate-800 rounded-2xl flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center font-display font-black text-sm text-slate-950 shadow"
                    style={{ backgroundColor: t.color }}
                  >
                    {t.short}
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm flex items-center gap-1.5">
                      {t.teamName}
                      {t.token === room.hostToken && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">HOST</span>
                      )}
                      {t.isBot && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300">AI</span>
                      )}
                    </p>
                    <p className="text-xs text-slate-400">{t.playerName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-emerald-400">{formatMoney(t.purse)}</p>
                  {isHost && t.isBot && (
                    <button
                      onClick={() => socket.emit('remove_bot', { roomCode: room.roomCode, token: myToken, botToken: t.token })}
                      className="text-[10px] text-rose-400 hover:underline mt-0.5"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 text-xs">
            <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-800">
              <p className="text-slate-400">Set Order</p>
              <p className="font-bold text-white mt-0.5">BAT ➔ WK ➔ AR ➔ FAST ➔ SPIN</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-800">
              <p className="text-slate-400">Mandatory Squad</p>
              <p className="font-bold text-amber-300 mt-0.5">8 Bat • 2 WK • 3 AR • 5 Fast • 2 Spin</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-800">
              <p className="text-slate-400">Overseas Cap</p>
              <p className="font-bold text-sky-300 mt-0.5">Max 5 Overseas Players</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-800">
              <p className="text-slate-400">Winning Rule</p>
              <p className="font-bold text-emerald-300 mt-0.5">Highest Playing 11 Points Wins</p>
            </div>
          </div>

          {isHost ? (
            <button
              onClick={() => socket.emit('start_auction', { roomCode: room.roomCode, token: myToken })}
              disabled={teamList.length < 2}
              className="w-full py-4 bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 text-slate-950 font-black text-lg tracking-wide rounded-2xl shadow-lg shadow-amber-500/20 transition"
            >
              {teamList.length < 2
                ? 'WAIT FOR 1 MORE FRANCHISE (OR ADD AI BOT)'
                : `🔨 LAUNCH MEGA AUCTION (${teamList.length} FRANCHISES)`}
            </button>
          ) : (
            <div className="w-full py-4 bg-slate-950/80 border border-slate-800 text-center rounded-2xl text-amber-300 font-semibold animate-pulse">
              Waiting for the Host to launch the Mega Auction...
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-bold tracking-wider mb-3">
          🏏 LIVE ONLINE MULTIPLAYER • 200+ PLAYERS READY
        </div>
        <h1 className="font-display text-4xl sm:text-6xl font-black tracking-tight text-white">
          SUPER LEAGUE <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500">MEGA AUCTION</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto mt-2">
          Draft a 20-player championship squad with ₹150 Cr, outsmart rivals in real-time bidding wars, pick your best Playing 11 formation in 2 minutes, and climb to #1.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-7 shadow-2xl">
          <div className="mb-5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              1. Manager Name
            </label>
            <input
              type="text"
              maxLength={24}
              placeholder="Enter your name (e.g. Karthik)"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              className="w-full px-4 py-3.5 bg-slate-950/90 border border-slate-700 focus:border-amber-400 rounded-xl text-white font-semibold outline-none transition"
            />
          </div>

          <div className="mb-6">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              2. Choose Your Franchise (₹150 Cr Purse)
            </label>
            <div className="grid grid-cols-2 gap-2.5 max-h-64 overflow-y-auto pr-1">
              {FRANCHISES.map((f) => {
                const selected = franchiseId === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFranchiseId(f.id)}
                    className={`p-3 rounded-xl border text-left flex items-center gap-3 transition ${
                      selected
                        ? 'bg-slate-800 border-amber-400 ring-1 ring-amber-400/50'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <span
                      className="w-9 h-9 rounded-lg flex items-center justify-center font-display font-black text-xs text-slate-950 shrink-0"
                      style={{ backgroundColor: f.color }}
                    >
                      {f.short}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-white leading-tight">{f.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={handleCreate}
            className="w-full py-4 bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black rounded-2xl text-base tracking-wide shadow-lg shadow-amber-500/20 transition"
          >
            🔨 CREATE NEW AUCTION ROOM
          </button>

          <div className="relative flex py-5 items-center">
            <div className="flex-grow border-t border-slate-800" />
            <span className="flex-shrink mx-3 text-slate-500 text-xs font-bold tracking-widest">OR JOIN FRIENDS</span>
            <div className="flex-grow border-t border-slate-800" />
          </div>

          <div className="flex gap-3">
            <input
              type="text"
              maxLength={6}
              placeholder="ROOM CODE"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              className="w-1/2 px-4 py-3.5 bg-slate-950/90 border border-slate-700 focus:border-emerald-400 rounded-xl text-center font-display text-xl font-bold tracking-[0.2em] uppercase outline-none"
            />
            <button
              onClick={handleJoin}
              className="w-1/2 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl text-base transition shadow-lg shadow-emerald-500/20"
            >
              JOIN ROOM ➔
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 space-y-4">
          <h3 className="font-display text-xl font-bold text-amber-400 tracking-wide">HOW TO WIN THE TROPHY 🏆</h3>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80">
              <p className="font-bold text-white mb-1">1. ₹150 Cr Purse & 272-Player Pool</p>
              <p className="text-slate-400 text-xs">Auction runs strictly by sets: Batsmen ➔ Wicket-Keepers ➔ All-Rounders ➔ Fast Bowlers ➔ Spinners. Base prices scale from ₹20L to ₹2 Cr by rating.</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80">
              <p className="font-bold text-white mb-1">2. Exact 20-Player Squad Auto-Close</p>
              <p className="text-slate-400 text-xs">Draft 8 Batsmen, 2 Wicket-Keepers, 3 All-Rounders, 5 Fast Bowlers, 2 Spinners (Max 5 Overseas). Hit 20 players and your auction closes automatically!</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80">
              <p className="font-bold text-white mb-1">3. Instant Skip & 2-Min Playing 11 Builder</p>
              <p className="text-slate-400 text-xs">If everyone hits SKIP, the player goes UNSOLD instantly. Once all squads lock at 20, choose 1 of 4 Playing 11 Formation Slots within 2 minutes (a 2nd WK can play as a Batsman).</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
