import React, { useEffect, useRef, useState } from 'react';
import { socket } from '../socket';
import PlayerAvatar from './PlayerAvatar';
import {
  ROLE_META,
  formatMoney,
  getNextBid,
  getRoleCounts,
  getOverseasCount,
  getMaxAllowedBid,
  playSound
} from '../utils/helpers';

export default function AuctionRoom({ room, myToken, soundOn }) {
  const [timeLeft, setTimeLeft] = useState(15);
  const [rightTab, setRightTab] = useState('MY_SQUAD');
  const [inspectTeamToken, setInspectTeamToken] = useState(null);
  const [chatText, setChatText] = useState('');
  const prevEventRef = useRef(null);
  const prevTickRef = useRef(null);

  const myTeam = room.teams[myToken];
  const isHost = room.hostToken === myToken;
  const player = room.currentPlayer;

  useEffect(() => {
    if (room.endTime && !room.paused) {
      setTimeLeft(Math.max(0, Math.ceil((room.endTime - Date.now()) / 1000)));
    }
    const interval = setInterval(() => {
      if (!room.endTime || room.paused) return;
      const diff = Math.max(0, Math.ceil((room.endTime - Date.now()) / 1000));
      setTimeLeft(diff);
      if (diff > 0 && diff <= 3 && prevTickRef.current !== diff) {
        prevTickRef.current = diff;
        playSound('tick', soundOn);
      }
    }, 200);
    return () => clearInterval(interval);
  }, [room.endTime, room.paused, room.currentIndex, soundOn]);

  useEffect(() => {
    const ev = room.lastEvent;
    if (!ev || ev === prevEventRef.current) return;
    prevEventRef.current = ev;
    if (ev.type === 'BID') playSound('bid', soundOn);
    else if (ev.type === 'SOLD') playSound('sold', soundOn);
    else if (ev.type === 'UNSOLD') playSound('unsold', soundOn);
  }, [room.lastEvent, soundOn]);

  if (!player) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <p className="text-amber-400 font-bold text-lg animate-pulse">Preparing next auction set...</p>
      </div>
    );
  }

  const roleMeta = ROLE_META[player.role] || ROLE_META['Batsman'];
  const roleCounts = getRoleCounts(myTeam?.squad || []);
  const myOverseas = getOverseasCount(myTeam?.squad || []);
  const maxAllowed = getMaxAllowedBid(myTeam);
  const nextBid = getNextBid(room.currentBid, room.highestBidder !== null);

  const isHighestBidder = room.highestBidder?.token === myToken;
  const hasSkipped = (room.skippedTokens || []).includes(myToken);

  let bidLockReason = '';
  if (myTeam?.auctionClosed) bidLockReason = '20/20 Squad Complete — Auction Closed';
  else if (room.paused) bidLockReason = 'Auction Paused';
  else if (isHighestBidder) bidLockReason = 'You Hold the Highest Bid';
  else if (roleCounts[player.role] >= room.squadQuota[player.role]) bidLockReason = `${player.role} Quota Full (${roleCounts[player.role]}/${room.squadQuota[player.role]})`;
  else if (player.type === 'Overseas' && myOverseas >= room.maxOverseas) bidLockReason = `Max ${room.maxOverseas} Overseas Limit Reached`;
  else if (nextBid > maxAllowed) bidLockReason = `Max Bid Allowed: ${formatMoney(maxAllowed)} (Reserve ₹20L/slot)`;

  const canBid = !bidLockReason && room.endTime !== null;
  const activeTeamsCount = Object.values(room.teams).filter((t) => !t.auctionClosed).length;
  const skippedCount = (room.skippedTokens || []).length;

  const isHammerOverlay = room.endTime === null && !room.paused && (room.lastEvent?.type === 'SOLD' || room.lastEvent?.type === 'UNSOLD');

  const sendChat = (e) => {
    e.preventDefault();
    if (!chatText.trim()) return;
    socket.emit('send_chat', { roomCode: room.roomCode, token: myToken, text: chatText });
    setChatText('');
  };

  const inspectTeam = inspectTeamToken ? room.teams[inspectTeamToken] : null;

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-5 py-4">
      <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl px-4 py-3 mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="font-display text-lg font-black text-amber-400 tracking-wide">
            SUPER LEAGUE AUCTION
          </span>
          <span className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-xs font-bold text-slate-300">
            ROOM: <span className="text-amber-300">{room.roomCode}</span>
          </span>
          <span className={`px-2.5 py-0.5 rounded-lg border text-xs font-bold ${roleMeta.bg} ${roleMeta.color}`}>
            SET: {player.role.toUpperCase()} {room.roundNumber > 1 ? `(UNSOLD RD ${room.roundNumber})` : ''}
          </span>
          <span className="text-xs text-slate-400 font-medium">
            Player #{room.currentIndex + 1} / {room.totalPlayersInPool}
          </span>
        </div>

        {isHost && (
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => socket.emit('toggle_pause', { roomCode: room.roomCode, token: myToken })}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 transition"
            >
              {room.paused ? '▶ Resume' : '⏸ Pause'}
            </button>
            <button
              onClick={() => socket.emit('force_next', { roomCode: room.roomCode, token: myToken })}
              className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/30 text-xs font-bold text-amber-300 transition"
            >
              🔨 Hammer Now
            </button>
            <button
              onClick={() => {
                if (window.confirm('End auction now and jump to Playing 11 Selection?')) {
                  socket.emit('end_auction_early', { roomCode: room.roomCode, token: myToken });
                }
              }}
              className="px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-xs font-bold text-rose-300 transition"
            >
              End Auction
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 space-y-4">
          <div className="relative bg-slate-900/85 backdrop-blur-xl border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl overflow-hidden">
            {isHammerOverlay && (
              <div className="absolute inset-0 z-30 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
                <div className="animate-hammer">
                  <div
                    className={`inline-block px-6 py-2 rounded-2xl border-4 font-display text-4xl sm:text-5xl font-black tracking-widest mb-4 ${
                      room.lastEvent.type === 'SOLD'
                        ? 'border-emerald-400 text-emerald-400 bg-emerald-500/15'
                        : 'border-rose-500 text-rose-400 bg-rose-500/15'
                    }`}
                  >
                    {room.lastEvent.type === 'SOLD' ? '🔨 SOLD!' : '❌ UNSOLD'}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white">{room.lastEvent.playerName}</h3>
                  {room.lastEvent.type === 'SOLD' ? (
                    <p className="text-lg sm:text-xl font-bold text-amber-400 mt-2">
                      {room.lastEvent.teamName} • {formatMoney(room.lastEvent.amount)}
                    </p>
                  ) : (
                    <p className="text-slate-400 mt-2 text-sm">{room.lastEvent.message}</p>
                  )}
                </div>
              </div>
            )}

            <div className="flex justify-between items-center mb-5">
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full border text-xs font-extrabold ${roleMeta.bg} ${roleMeta.color}`}>
                  {roleMeta.icon} {player.role.toUpperCase()}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  player.type === 'Overseas'
                    ? 'bg-sky-500/15 text-sky-300 border border-sky-400/30'
                    : 'bg-slate-800 text-slate-300 border border-slate-700'
                }`}>
                  {player.type === 'Overseas' ? '✈️ Overseas' : '🇮🇳 Indian'}
                </span>
              </div>

              <div
                className={`flex items-center gap-2 px-4 py-1.5 rounded-2xl border font-display text-2xl font-black ${
                  room.paused
                    ? 'bg-slate-800 border-slate-700 text-slate-400'
                    : timeLeft <= 4
                    ? 'bg-rose-500/20 border-rose-500 text-rose-400 animate-pulse-fast'
                    : 'bg-amber-500/15 border-amber-400/40 text-amber-300'
                }`}
              >
                <span>⏱</span>
                <span>{room.paused ? 'PAUSED' : `${timeLeft}s`}</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-950/90 via-slate-900/80 to-slate-950/90 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-6 mb-5">
              <PlayerAvatar player={player} size="lg" />

              <div className="flex-1 text-center sm:text-left">
                <h2 className="font-display text-3xl sm:text-4xl font-black text-white tracking-wide">
                  {player.name}
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
                  <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3">
                    <p className="text-[11px] text-slate-400 uppercase font-semibold">Base Price</p>
                    <p className="text-lg font-extrabold text-white mt-0.5">{formatMoney(player.basePrice)}</p>
                  </div>
                  <div className="bg-slate-900/90 border border-emerald-500/30 rounded-xl p-3">
                    <p className="text-[11px] text-slate-400 uppercase font-semibold">Rating Points</p>
                    <p className="text-lg font-black text-emerald-400 mt-0.5">⭐ {player.points} / 10</p>
                  </div>
                  <div className="col-span-2 sm:col-span-1 bg-slate-900/90 border border-slate-800 rounded-xl p-3">
                    <p className="text-[11px] text-slate-400 uppercase font-semibold">Skips</p>
                    <p className="text-lg font-extrabold text-slate-200 mt-0.5">
                      {skippedCount} / {activeTeamsCount}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-5 text-center mb-5 relative">
              <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">
                {room.highestBidder ? 'Current Highest Bid' : 'Opening Base Price'}
              </p>
              <p className="font-display text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 my-1">
                {formatMoney(room.currentBid)}
              </p>
              {room.highestBidder ? (
                <div className="inline-flex items-center gap-2 mt-1 px-4 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-sm font-bold">
                  <span>Held by {room.highestBidder.teamName}</span>
                  <span className="text-xs text-emerald-400/80">({room.highestBidder.playerName})</span>
                </div>
              ) : (
                <p className="text-sm text-slate-400 font-medium mt-1">
                  Be the first franchise to open the bid — or hit SKIP!
                </p>
              )}
            </div>

            {myTeam?.auctionClosed ? (
              <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 text-center">
                <p className="font-display text-xl font-black text-emerald-300">
                  ✅ YOUR 20-PLAYER SQUAD IS COMPLETE & LOCKED!
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  Waiting for remaining franchises to complete their 20-player squads. 2-minute Playing 11 builder starts automatically once all close!
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <button
                    disabled={!canBid}
                    onClick={() => socket.emit('place_bid', { roomCode: room.roomCode, token: myToken })}
                    className="sm:col-span-8 py-4 px-6 bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 text-slate-950 font-black text-lg tracking-wide rounded-2xl shadow-lg shadow-emerald-500/20 transition active:scale-[0.99]"
                  >
                    {canBid
                      ? `🔨 BID ${formatMoney(nextBid)}`
                      : bidLockReason.toUpperCase()}
                  </button>

                  <button
                    disabled={isHighestBidder || hasSkipped || room.paused || room.endTime === null}
                    onClick={() => socket.emit('skip_player', { roomCode: room.roomCode, token: myToken })}
                    className={`sm:col-span-4 py-4 px-4 rounded-2xl font-extrabold text-sm border transition ${
                      hasSkipped
                        ? 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                        : 'bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border-slate-700 text-slate-200'
                    }`}
                  >
                    {hasSkipped ? '✔ SKIPPED' : '⏭ SKIP / PASS'}
                  </button>
                </div>

                <div className="flex justify-between items-center text-[11px] text-slate-400 px-1">
                  <span>Your Purse: <strong className="text-emerald-400">{formatMoney(myTeam?.purse)}</strong></span>
                  <span>Max Safe Bid: <strong className="text-amber-300">{formatMoney(maxAllowed)}</strong></span>
                </div>
              </div>
            )}
          </div>

          {room.upcomingPlayers?.length > 0 && (
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                Up Next in {player.role} Set
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {room.upcomingPlayers.map((up) => (
                  <div key={up._id} className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs">
                    <p className="font-bold text-slate-200 truncate">{up.name}</p>
                    <div className="flex justify-between items-center mt-1 text-[11px]">
                      <span className="text-emerald-400 font-bold">⭐ {up.points}</span>
                      <span className="text-slate-400">{formatMoney(up.basePrice)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-4 bg-slate-900/85 backdrop-blur-xl border border-slate-800 rounded-3xl p-5 flex flex-col h-[680px]">
          <div className="pb-4 mb-4 border-b border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5">
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center font-display font-black text-xs text-slate-950"
                  style={{ backgroundColor: myTeam?.color }}
                >
                  {myTeam?.short}
                </span>
                <div>
                  <h3 className="font-bold text-white text-sm">{myTeam?.teamName}</h3>
                  <p className="text-[11px] text-slate-400">{myTeam?.playerName}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-400">Purse Left</p>
                <p className="font-display text-xl font-black text-emerald-400">{formatMoney(myTeam?.purse)}</p>
              </div>
            </div>

            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-2">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-amber-400 transition-all duration-300"
                style={{ width: `${Math.min(100, ((myTeam?.purse || 0) / 15000) * 100)}%` }}
              />
            </div>

            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-semibold">
                Squad: <strong className="text-amber-400">{myTeam?.squad.length || 0} / 20</strong>
              </span>
              <span className="text-slate-300 font-semibold">
                Overseas: <strong className={myOverseas >= 5 ? 'text-rose-400' : 'text-sky-400'}>{myOverseas} / 5</strong>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-950 rounded-xl mb-4 text-xs font-bold">
            {[
              { id: 'MY_SQUAD', label: 'My Squad' },
              { id: 'RIVALS', label: `Rivals (${Object.keys(room.teams).length})` },
              { id: 'CHAT', label: 'Chat' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setRightTab(tab.id); setInspectTeamToken(null); }}
                className={`py-2 rounded-lg transition ${
                  rightTab === tab.id ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {rightTab === 'MY_SQUAD' && (
            <div className="flex-1 overflow-y-auto pr-1 space-y-4">
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  20-Player Mandatory Quota
                </p>
                {Object.entries(room.squadQuota).map(([role, req]) => {
                  const curr = roleCounts[role] || 0;
                  const done = curr >= req;
                  const meta = ROLE_META[role];
                  return (
                    <div key={role} className="bg-slate-950/70 border border-slate-800/90 rounded-xl p-2.5">
                      <div className="flex justify-between items-center text-xs mb-1.5">
                        <span className="font-semibold text-slate-200">{meta.icon} {role}</span>
                        <span className={`font-black ${done ? 'text-emerald-400' : 'text-amber-300'}`}>
                          {curr} / {req} {done ? '✅' : ''}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${done ? 'bg-emerald-400' : 'bg-amber-400'}`}
                          style={{ width: `${Math.min(100, (curr / req) * 100)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Bought Players ({myTeam?.squad.length || 0})
                </p>
                {myTeam?.squad.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-6 bg-slate-950/40 rounded-xl">
                    No players bought yet. Start bidding!
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {[...myTeam.squad].reverse().map((p) => (
                      <div key={p._id} className="flex justify-between items-center p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/70 text-xs">
                        <div>
                          <p className="font-bold text-white">
                            {p.name} {p.type === 'Overseas' && <span className="text-sky-400 text-[10px]">✈️</span>}
                          </p>
                          <p className="text-[10px] text-slate-400">{p.role} • ⭐ {p.points} pts</p>
                        </div>
                        <span className="font-bold text-amber-300">{formatMoney(p.soldPrice)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {rightTab === 'RIVALS' && (
            <div className="flex-1 overflow-y-auto pr-1 space-y-2.5">
              {inspectTeam ? (
                <div>
                  <button
                    onClick={() => setInspectTeamToken(null)}
                    className="text-xs text-amber-400 font-bold mb-3 hover:underline"
                  >
                    ← Back to All Franchises
                  </button>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 mb-3">
                    <p className="font-bold text-white">{inspectTeam.teamName}</p>
                    <p className="text-xs text-slate-400">
                      Purse: {formatMoney(inspectTeam.purse)} • Squad: {inspectTeam.squad.length}/20 • OS: {getOverseasCount(inspectTeam.squad)}/5
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    {inspectTeam.squad.map((p) => (
                      <div key={p._id} className="flex justify-between p-2 rounded-lg bg-slate-950/60 border border-slate-800 text-xs">
                        <span>{p.name} <span className="text-slate-400">({ROLE_META[p.role]?.short})</span></span>
                        <span className="text-emerald-400 font-bold">⭐ {p.points}</span>
                      </div>
                    ))}
                    {inspectTeam.squad.length === 0 && (
                      <p className="text-xs text-slate-500 text-center py-4">No players bought yet.</p>
                    )}
                  </div>
                </div>
              ) : (
                Object.values(room.teams).map((t) => (
                  <div
                    key={t.token}
                    onClick={() => setInspectTeamToken(t.token)}
                    className="p-3 rounded-2xl bg-slate-950/70 hover:bg-slate-800/70 border border-slate-800 cursor-pointer transition"
                  >
                    <div className="flex justify-between items-center mb-1">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: t.color }} />
                        <span className="font-bold text-xs text-white">{t.teamName}</span>
                        {t.auctionClosed && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                            20/20 DONE
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-black text-emerald-400">{formatMoney(t.purse)}</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>{t.playerName}</span>
                      <span>Squad: {t.squad.length}/20 • OS: {getOverseasCount(t.squad)}/5</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {rightTab === 'CHAT' && (
            <div className="flex-1 flex flex-col min-h-0">
              <div className="flex-1 overflow-y-auto space-y-2 pr-1 mb-3">
                {room.chat?.length === 0 && (
                  <p className="text-xs text-slate-500 text-center mt-8">Trash-talk your rivals here! 💬</p>
                )}
                {room.chat?.map((c) => (
                  <div key={c.id} className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs">
                    <span className="font-black mr-1.5" style={{ color: c.color }}>[{c.teamShort}]</span>
                    <span className="text-slate-400 mr-1.5">{c.playerName}:</span>
                    <span className="text-slate-100">{c.text}</span>
                  </div>
                ))}
              </div>
              <form onSubmit={sendChat} className="flex gap-2">
                <input
                  type="text"
                  maxLength={120}
                  value={chatText}
                  onChange={(e) => setChatText(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs"
                >
                  Send
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
