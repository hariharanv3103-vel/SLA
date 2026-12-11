require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
const Player = require('./models/Player');
const MatchResult = require('./models/MatchResult');
const { PLAYERS_DATA, SET_ORDER } = require('./data/playersData');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  },
  pingTimeout: 30000,
  pingInterval: 10000
});

let dbConnected = false;
if (process.env.MONGO_URI && process.env.MONGO_URI.trim() !== '') {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => {
      dbConnected = true;
      console.log('✅ MongoDB Atlas Connected');
    })
    .catch((err) => {
      console.warn('⚠️ MongoDB connection failed — running with built-in 272-player pool:', err.message);
    });
} else {
  console.log('⚡ Running in Instant Local/RAM Mode (272 Players Built-in, Zero DB setup needed)');
}

// =========================================================================
// CORE GAME CONSTANTS & RULES
// =========================================================================
const INITIAL_PURSE = 15000;        // ₹150 Crore in Lakhs
const MIN_BASE_PRICE = 20;          // ₹20 Lakhs
const MAX_OVERSEAS = 5;             // Max 5 Overseas players
const SQUAD_LIMIT = 20;             // Exact 20 players closes team's auction automatically
const INITIAL_BID_TIMER_MS = 15000; // 15s initial countdown
const RESET_BID_TIMER_MS = 10000;   // 10s reset after every new bid
const INTERMISSION_MS = 2200;       // 2.2s SOLD / UNSOLD hammer banner
const SELECT_11_TIMER_MS = 120000;  // 2 minutes to pick Playing 11

const SQUAD_QUOTA = {
  'Batsman': 8,
  'Wicket-Keeper': 2,
  'All-Rounder': 3,
  'Fast Bowler': 5,
  'Spinner': 2
};

// 4 Valid Playing 11 Formation Slots (2nd WK can occupy a Batsman slot)
const FORMATIONS = [
  { id: 'slot1', name: 'Batting Pace (5-1-1-3-1)', bat: 5, wk: 1, ar: 1, fast: 3, spin: 1 },
  { id: 'slot2', name: 'Batting Spin (5-1-1-2-2)', bat: 5, wk: 1, ar: 1, fast: 2, spin: 2 },
  { id: 'slot3', name: 'Balanced Pace (4-1-2-3-1)', bat: 4, wk: 1, ar: 2, fast: 3, spin: 1 },
  { id: 'slot4', name: 'Balanced Spin (4-1-2-2-2)', bat: 4, wk: 1, ar: 2, fast: 2, spin: 2 }
];

const FRANCHISES = [
  { id: 'CHK', name: 'Chennai Kings', short: 'CHK', color: '#FACC15' },
  { id: 'MUG', name: 'Mumbai Giants', short: 'MUG', color: '#38BDF8' },
  { id: 'BGC', name: 'Bengaluru Challengers', short: 'BGC', color: '#EF4444' },
  { id: 'KLK', name: 'Kolkata Knights', short: 'KLK', color: '#A855F7' },
  { id: 'HYS', name: 'Hyderabad Sunrisers', short: 'HYS', color: '#F97316' },
  { id: 'RJR', name: 'Rajasthan Rajputs', short: 'RJR', color: '#EC4899' },
  { id: 'DLW', name: 'Delhi Warriors', short: 'DLW', color: '#3B82F6' },
  { id: 'PBL', name: 'Punjab Lions', short: 'PBL', color: '#F43F5E' },
  { id: 'GTS', name: 'Gujarat Strikers', short: 'GTS', color: '#14B8A6' },
  { id: 'LKS', name: 'Lucknow Superstars', short: 'LKS', color: '#06B6D4' }
];

const rooms = {};
const roomTimers = {};

app.get('/', (req, res) => {
  res.json({
    status: 'OK',
    game: 'Super League Mega Auction v2',
    activeRooms: Object.keys(rooms).length,
    dbConnected
  });
});

// =========================================================================
// HELPER FUNCTIONS
// =========================================================================
function getNextBidAmount(currentBid, hasBid) {
  if (!hasBid) return currentBid;
  if (currentBid < 100) return currentBid + 10;
  if (currentBid < 500) return currentBid + 20;
  if (currentBid < 1000) return currentBid + 25;
  return currentBid + 50;
}

function getRoleCounts(players) {
  const counts = { 'Batsman': 0, 'Wicket-Keeper': 0, 'All-Rounder': 0, 'Fast Bowler': 0, 'Spinner': 0 };
  players.forEach((p) => {
    if (counts[p.role] !== undefined) counts[p.role]++;
  });
  return counts;
}

function getOverseasCount(players) {
  return players.filter((p) => p.type === 'Overseas').length;
}

function getMaxAllowedBid(team) {
  const remainingSlots = Math.max(0, SQUAD_LIMIT - team.squad.length);
  if (remainingSlots <= 0) return 0;
  const reserveNeeded = (remainingSlots - 1) * MIN_BASE_PRICE;
  return Math.max(0, team.purse - reserveNeeded);
}

function getTeamBidEligibility(team, player, requiredBid) {
  if (!team) return { canBid: false, reason: 'No team' };
  if (team.auctionClosed || team.squad.length >= SQUAD_LIMIT) {
    return { canBid: false, reason: 'Squad Complete (20/20)' };
  }
  const counts = getRoleCounts(team.squad);
  if (counts[player.role] >= SQUAD_QUOTA[player.role]) {
    return { canBid: false, reason: `${player.role} Quota Full (${counts[player.role]}/${SQUAD_QUOTA[player.role]})` };
  }
  if (player.type === 'Overseas' && getOverseasCount(team.squad) >= MAX_OVERSEAS) {
    return { canBid: false, reason: `Max ${MAX_OVERSEAS} Overseas Reached` };
  }
  const maxBid = getMaxAllowedBid(team);
  if (requiredBid > maxBid) {
    return { canBid: false, reason: `Insufficient Purse (Keep ₹20L/slot reserve)` };
  }
  return { canBid: true, reason: '' };
}

function checkSquadComplete(squad) {
  if (squad.length < SQUAD_LIMIT) return false;
  const c = getRoleCounts(squad);
  return (
    c['Batsman'] >= SQUAD_QUOTA['Batsman'] &&
    c['Wicket-Keeper'] >= SQUAD_QUOTA['Wicket-Keeper'] &&
    c['All-Rounder'] >= SQUAD_QUOTA['All-Rounder'] &&
    c['Fast Bowler'] >= SQUAD_QUOTA['Fast Bowler'] &&
    c['Spinner'] >= SQUAD_QUOTA['Spinner'] &&
    getOverseasCount(squad) <= MAX_OVERSEAS
  );
}

function validatePlaying11(selected11, formationId) {
  if (!Array.isArray(selected11) || selected11.length !== 11) {
    return { valid: false, error: 'Exactly 11 players must be selected.' };
  }
  if (getOverseasCount(selected11) > MAX_OVERSEAS) {
    return { valid: false, error: `Maximum ${MAX_OVERSEAS} Overseas players allowed in Playing 11.` };
  }

  const counts = getRoleCounts(selected11);
  if (counts['Wicket-Keeper'] < 1 || counts['Wicket-Keeper'] > 2) {
    return { valid: false, error: '1 Wicket-Keeper is mandatory (a 2nd WK can play as a Batsman).' };
  }

  const effectiveBatsmen = counts['Batsman'] + (counts['Wicket-Keeper'] - 1);

  const form = FORMATIONS.find((f) => f.id === formationId);
  if (form) {
    const matches =
      effectiveBatsmen === form.bat &&
      counts['All-Rounder'] === form.ar &&
      counts['Fast Bowler'] === form.fast &&
      counts['Spinner'] === form.spin;
    if (!matches) {
      return { valid: false, error: `Squad does not match ${form.name}.` };
    }
    return { valid: true, formation: form };
  }

  const matchedForm = FORMATIONS.find(
    (f) =>
      effectiveBatsmen === f.bat &&
      counts['All-Rounder'] === f.ar &&
      counts['Fast Bowler'] === f.fast &&
      counts['Spinner'] === f.spin
  );
  if (!matchedForm) {
    return { valid: false, error: 'Invalid Playing 11 combination.' };
  }
  return { valid: true, formation: matchedForm };
}

function autoPickBestPlaying11(squad) {
  const byRole = {
    'Batsman': squad.filter((p) => p.role === 'Batsman').sort((a, b) => b.points - a.points),
    'Wicket-Keeper': squad.filter((p) => p.role === 'Wicket-Keeper').sort((a, b) => b.points - a.points),
    'All-Rounder': squad.filter((p) => p.role === 'All-Rounder').sort((a, b) => b.points - a.points),
    'Fast Bowler': squad.filter((p) => p.role === 'Fast Bowler').sort((a, b) => b.points - a.points),
    'Spinner': squad.filter((p) => p.role === 'Spinner').sort((a, b) => b.points - a.points)
  };

  if (byRole['Wicket-Keeper'].length < 1) return { players: [], formation: FORMATIONS[0], points: 0 };

  let best = { players: [], formation: FORMATIONS[0], points: -1 };
  const mandatoryWK = byRole['Wicket-Keeper'][0];
  const extraWK = byRole['Wicket-Keeper'].slice(1);
  const batCandidates = [...byRole['Batsman'], ...extraWK].sort((a, b) => b.points - a.points);

  for (const form of FORMATIONS) {
    if (
      batCandidates.length >= form.bat &&
      byRole['All-Rounder'].length >= form.ar &&
      byRole['Fast Bowler'].length >= form.fast &&
      byRole['Spinner'].length >= form.spin
    ) {
      const picked = [
        mandatoryWK,
        ...batCandidates.slice(0, form.bat),
        ...byRole['All-Rounder'].slice(0, form.ar),
        ...byRole['Fast Bowler'].slice(0, form.fast),
        ...byRole['Spinner'].slice(0, form.spin)
      ];
      const pts = Number(picked.reduce((s, p) => s + p.points, 0).toFixed(1));
      if (pts > best.points) {
        best = { players: picked, formation: form, points: pts };
      }
    }
  }
  return best;
}

async function buildOrderedPlayerPool() {
  let pool = [];
  if (dbConnected) {
    try {
      const dbPlayers = await Player.find({}).lean();
      if (dbPlayers && dbPlayers.length >= 100) {
        pool = dbPlayers.map((p) => ({ ...p, _id: String(p._id) }));
      }
    } catch (e) {}
  }
  if (pool.length === 0) {
    pool = PLAYERS_DATA.map((p) => ({ ...p }));
  }

  const ordered = [];
  for (const role of SET_ORDER) {
    const rolePlayers = pool.filter((p) => p.role === role);
    const tiers = {};
    rolePlayers.forEach((p) => {
      const key = String(p.points);
      if (!tiers[key]) tiers[key] = [];
      tiers[key].push(p);
    });
    const sortedKeys = Object.keys(tiers).sort((a, b) => Number(b) - Number(a));
    for (const k of sortedKeys) {
      const arr = tiers[k].sort(() => Math.random() - 0.5);
      ordered.push(...arr);
    }
  }
  return ordered;
}

function clearRoomTimers(roomCode) {
  if (roomTimers[roomCode]) {
    if (roomTimers[roomCode].main) clearTimeout(roomTimers[roomCode].main);
    if (roomTimers[roomCode].bot) clearTimeout(roomTimers[roomCode].bot);
    delete roomTimers[roomCode];
  }
}

function formatLakhs(lakhs) {
  if (lakhs >= 100) return `₹${(lakhs / 100).toFixed(2)} Cr`;
  return `₹${lakhs} L`;
}

function sanitizeRoomForClient(room) {
  const currentPlayer = room.playersPool[room.currentIndex] || null;
  const upcomingPlayers = room.playersPool.slice(room.currentIndex + 1, room.currentIndex + 6);
  const currentSet = currentPlayer ? currentPlayer.role : null;

  return {
    roomCode: room.roomCode,
    hostToken: room.hostToken,
    status: room.status,
    paused: room.paused,
    roundNumber: room.roundNumber,
    currentIndex: room.currentIndex,
    totalPlayersInPool: room.playersPool.length,
    currentSet,
    currentPlayer,
    upcomingPlayers,
    currentBid: room.currentBid,
    highestBidder: room.highestBidder,
    skippedTokens: Array.from(room.skippedTokens || []),
    endTime: room.endTime,
    select11EndTime: room.select11EndTime,
    lastEvent: room.lastEvent,
    chat: room.chat.slice(-25),
    teams: room.teams,
    formations: FORMATIONS,
    squadQuota: SQUAD_QUOTA,
    maxOverseas: MAX_OVERSEAS
  };
}

function broadcastRoom(roomCode) {
  const room = rooms[roomCode];
  if (!room) return;
  io.to(roomCode).emit('update_room', sanitizeRoomForClient(room));
}

// =========================================================================
// AUTHORITATIVE AUCTION ENGINE
// =========================================================================
function getEligibleActiveTeams(room, player, nextBidAmt, excludeToken = null) {
  return Object.values(room.teams).filter((t) => {
    if (t.token === excludeToken) return false;
    if (t.auctionClosed) return false;
    const { canBid } = getTeamBidEligibility(t, player, nextBidAmt);
    return canBid;
  });
}

function checkAllActiveSkippedOrDone(roomCode) {
  const room = rooms[roomCode];
  if (!room || room.status !== 'AUCTION' || room.paused || room.resolving) return;

  const player = room.playersPool[room.currentIndex];
  if (!player) return;

  const nextBidAmt = getNextBidAmount(room.currentBid, room.highestBidder !== null);
  const excludeToken = room.highestBidder ? room.highestBidder.token : null;
  const eligibleOthers = getEligibleActiveTeams(room, player, nextBidAmt, excludeToken);

  const allOthersSkipped = eligibleOthers.every((t) => room.skippedTokens.has(t.token));

  if (eligibleOthers.length === 0 || allOthersSkipped) {
    resolveCurrentPlayer(roomCode, true);
  }
}

function scheduleBotActions(roomCode) {
  const room = rooms[roomCode];
  if (!room || room.status !== 'AUCTION' || room.paused || room.resolving) return;

  const bots = Object.values(room.teams).filter((t) => t.isBot && !t.auctionClosed);
  if (bots.length === 0) return;

  if (!roomTimers[roomCode]) roomTimers[roomCode] = {};
  if (roomTimers[roomCode].bot) clearTimeout(roomTimers[roomCode].bot);

  const activeHumans = Object.values(room.teams).filter((t) => !t.isBot && !t.auctionClosed);
  const delay = activeHumans.length === 0 ? 450 : (1300 + Math.floor(Math.random() * 1200));

  roomTimers[roomCode].bot = setTimeout(() => {
    const r = rooms[roomCode];
    if (!r || r.status !== 'AUCTION' || r.paused || r.resolving) return;
    const player = r.playersPool[r.currentIndex];
    if (!player) return;

    const nextBid = getNextBidAmount(r.currentBid, r.highestBidder !== null);
    const shuffledBots = [...bots].sort(() => Math.random() - 0.5);
    let bidPlaced = false;

    for (const bot of shuffledBots) {
      if (r.highestBidder && r.highestBidder.token === bot.token) continue;
      if (r.skippedTokens.has(bot.token)) continue;

      const { canBid } = getTeamBidEligibility(bot, player, nextBid);
      if (!canBid) {
        r.skippedTokens.add(bot.token);
        continue;
      }

      const targetVal =
        player.points >= 9.5 ? 1150 :
        player.points >= 9.0 ? 880 :
        player.points >= 8.5 ? 620 :
        player.points >= 8.0 ? 420 :
        player.points >= 7.0 ? 220 : 90;

      const jitterVal = targetVal * (0.78 + Math.random() * 0.44);
      const maxAllowed = getMaxAllowedBid(bot);

      // If no active humans remain or accelerated round, bot buys needed players swiftly at base price
      const mustFill = (activeHumans.length === 0 || r.roundNumber >= 2) && r.highestBidder === null;

      if (mustFill || nextBid <= Math.min(jitterVal, maxAllowed)) {
        r.currentBid = nextBid;
        r.highestBidder = { token: bot.token, teamName: bot.teamName, short: bot.short, playerName: bot.playerName };
        r.endTime = Date.now() + RESET_BID_TIMER_MS;
        r.lastEvent = {
          type: 'BID',
          message: `${bot.teamName} bid ${formatLakhs(nextBid)} for ${player.name}`
        };
        bidPlaced = true;
        scheduleAuctionTimer(roomCode, RESET_BID_TIMER_MS);
        broadcastRoom(roomCode);
        break;
      } else {
        r.skippedTokens.add(bot.token);
      }
    }

    if (bidPlaced) {
      scheduleBotActions(roomCode);
      checkAllActiveSkippedOrDone(roomCode);
    } else {
      broadcastRoom(roomCode);
      checkAllActiveSkippedOrDone(roomCode);
    }
  }, delay);
}

function scheduleAuctionTimer(roomCode, durationMs) {
  if (!roomTimers[roomCode]) roomTimers[roomCode] = {};
  if (roomTimers[roomCode].main) clearTimeout(roomTimers[roomCode].main);

  roomTimers[roomCode].main = setTimeout(() => {
    resolveCurrentPlayer(roomCode, false);
  }, durationMs);
}

function startPlayerTurn(roomCode) {
  const room = rooms[roomCode];
  if (!room || room.status !== 'AUCTION') return;

  const allTeamsClosed = Object.values(room.teams).every((t) => t.auctionClosed);
  if (allTeamsClosed) {
    return transitionToPlaying11(roomCode);
  }

  while (room.currentIndex < room.playersPool.length) {
    const candidate = room.playersPool[room.currentIndex];
    const eligible = getEligibleActiveTeams(room, candidate, candidate.basePrice);
    if (eligible.length > 0) break;
    room.unsoldPool.push(candidate);
    room.currentIndex++;
  }

  if (room.currentIndex >= room.playersPool.length) {
    if (room.unsoldPool.length > 0 && room.roundNumber < 3) {
      room.roundNumber++;
      room.playersPool = [...room.unsoldPool];
      room.unsoldPool = [];
      room.currentIndex = 0;

      let anyBuyable = false;
      for (const p of room.playersPool) {
        if (getEligibleActiveTeams(room, p, p.basePrice).length > 0) {
          anyBuyable = true;
          break;
        }
      }
      if (!anyBuyable) {
        return transitionToPlaying11(roomCode);
      }
      room.lastEvent = {
        type: 'ROUND',
        message: `🔥 Accelerated Unsold Round ${room.roundNumber} Started!`
      };
      return startPlayerTurn(roomCode);
    } else {
      return transitionToPlaying11(roomCode);
    }
  }

  const player = room.playersPool[room.currentIndex];
  room.resolving = false;
  room.currentBid = player.basePrice;
  room.highestBidder = null;
  room.skippedTokens = new Set();
  room.endTime = Date.now() + INITIAL_BID_TIMER_MS;

  broadcastRoom(roomCode);
  scheduleAuctionTimer(roomCode, INITIAL_BID_TIMER_MS);
  scheduleBotActions(roomCode);
}

function resolveCurrentPlayer(roomCode, instant = false) {
  const room = rooms[roomCode];
  if (!room || room.status !== 'AUCTION' || room.resolving) return;

  room.resolving = true;
  clearRoomTimers(roomCode);

  const player = room.playersPool[room.currentIndex];
  if (!player) return transitionToPlaying11(roomCode);

  if (room.highestBidder) {
    const winnerTeam = room.teams[room.highestBidder.token];
    if (winnerTeam && !winnerTeam.auctionClosed) {
      winnerTeam.purse -= room.currentBid;
      winnerTeam.squad.push({ ...player, soldPrice: room.currentBid });

      let closedNotice = '';
      if (winnerTeam.squad.length >= SQUAD_LIMIT) {
        winnerTeam.auctionClosed = true;
        closedNotice = ' • 20/20 SQUAD COMPLETE!';
      }

      room.lastEvent = {
        type: 'SOLD',
        playerName: player.name,
        role: player.role,
        teamName: winnerTeam.teamName,
        short: winnerTeam.short,
        amount: room.currentBid,
        instant,
        message: `SOLD! ${player.name} goes to ${winnerTeam.teamName} for ${formatLakhs(room.currentBid)}${closedNotice}`
      };
    }
  } else {
    room.unsoldPool.push(player);
    room.lastEvent = {
      type: 'UNSOLD',
      playerName: player.name,
      role: player.role,
      instant,
      message: instant
        ? `ALL SKIPPED — ${player.name} goes UNSOLD!`
        : `UNSOLD — No bids for ${player.name}`
    };
  }

  room.endTime = null;
  broadcastRoom(roomCode);

  const activeHumans = Object.values(room.teams).filter((t) => !t.isBot && !t.auctionClosed);
  const pauseMs = activeHumans.length === 0 ? 750 : INTERMISSION_MS;

  if (!roomTimers[roomCode]) roomTimers[roomCode] = {};
  roomTimers[roomCode].main = setTimeout(() => {
    const r = rooms[roomCode];
    if (!r || r.status !== 'AUCTION') return;
    r.currentIndex++;
    startPlayerTurn(roomCode);
  }, pauseMs);
}

function transitionToPlaying11(roomCode) {
  const room = rooms[roomCode];
  if (!room) return;
  clearRoomTimers(roomCode);

  room.status = 'SELECT_11';
  room.resolving = false;
  room.endTime = null;
  room.select11EndTime = Date.now() + SELECT_11_TIMER_MS;

  Object.values(room.teams).forEach((team) => {
    team.auctionClosed = true;
    if (!checkSquadComplete(team.squad)) {
      team.disqualified = true;
      team.finalPoints = 0;
    } else if (team.isBot) {
      const best = autoPickBestPlaying11(team.squad);
      team.playing11 = best.players;
      team.selectedFormation = best.formation.id;
      team.finalPoints = best.points;
    }
  });

  room.lastEvent = {
    type: 'PHASE',
    message: '⏱ All 20-Player Squads Locked! You have 2 Minutes to pick your Playing 11!'
  };

  const allDone = Object.values(room.teams).every((t) => t.disqualified || t.finalPoints !== null);
  if (allDone) {
    return finalizeLeaderboard(roomCode);
  }

  broadcastRoom(roomCode);

  roomTimers[roomCode] = {
    main: setTimeout(() => {
      const r = rooms[roomCode];
      if (!r || r.status !== 'SELECT_11') return;

      Object.values(r.teams).forEach((team) => {
        if (!team.disqualified && team.finalPoints === null) {
          const best = autoPickBestPlaying11(team.squad);
          team.playing11 = best.players;
          team.selectedFormation = best.formation.id;
          team.finalPoints = best.points;
          team.autoSelected = true;
        }
      });

      finalizeLeaderboard(roomCode);
    }, SELECT_11_TIMER_MS)
  };
}

async function finalizeLeaderboard(roomCode) {
  const room = rooms[roomCode];
  if (!room) return;
  clearRoomTimers(roomCode);

  room.status = 'FINISHED';
  room.select11EndTime = null;

  const sorted = Object.values(room.teams).sort((a, b) => {
    if (a.disqualified && !b.disqualified) return 1;
    if (!a.disqualified && b.disqualified) return -1;
    if ((b.finalPoints || 0) !== (a.finalPoints || 0)) {
      return (b.finalPoints || 0) - (a.finalPoints || 0);
    }
    return (b.purse || 0) - (a.purse || 0);
  });

  const champ = sorted[0];
  room.lastEvent = {
    type: 'CHAMPION',
    message:
      champ && !champ.disqualified
        ? `🏆 ${champ.teamName} wins the Championship with ${champ.finalPoints} Points!`
        : 'Tournament Completed!'
  };

  if (dbConnected && champ && !champ.disqualified) {
    try {
      await MatchResult.create({
        roomCode,
        winnerTeam: champ.teamName,
        winnerPlayerName: champ.playerName,
        totalPoints: champ.finalPoints,
        formation: champ.selectedFormation || '',
        playing11: champ.playing11.map((p) => p.name),
        standings: sorted.map((t, i) => ({
          rank: i + 1,
          teamName: t.teamName,
          playerName: t.playerName,
          totalPoints: t.finalPoints || 0,
          disqualified: t.disqualified
        }))
      });
    } catch (e) {}
  }

  broadcastRoom(roomCode);

  roomTimers[roomCode] = {
    main: setTimeout(() => {
      delete rooms[roomCode];
      delete roomTimers[roomCode];
    }, 30 * 60 * 1000)
  };
}

// =========================================================================
// SOCKET.IO EVENTS
// =========================================================================
io.on('connection', (socket) => {
  socket.on('reconnect_session', ({ roomCode, token }) => {
    const code = (roomCode || '').toUpperCase().trim();
    const room = rooms[code];
    if (!room || !room.teams[token]) {
      return socket.emit('session_expired');
    }
    room.teams[token].socketId = socket.id;
    room.teams[token].connected = true;
    socket.data = { roomCode: code, token };
    socket.join(code);
    socket.emit('room_joined', { room: sanitizeRoomForClient(room), token });
    broadcastRoom(code);
  });

  socket.on('create_room', async ({ playerName, franchiseId, token }) => {
    try {
      const cleanName = (playerName || '').trim().slice(0, 24);
      if (!cleanName) return socket.emit('error_msg', 'Please enter your name!');

      const franchise = FRANCHISES.find((f) => f.id === franchiseId) || FRANCHISES[0];
      const userToken = token || `usr_${Math.random().toString(36).substring(2, 10)}`;

      let roomCode = Math.random().toString(36).substring(2, 7).toUpperCase();
      while (rooms[roomCode]) {
        roomCode = Math.random().toString(36).substring(2, 7).toUpperCase();
      }

      const orderedPool = await buildOrderedPlayerPool();

      rooms[roomCode] = {
        roomCode,
        hostToken: userToken,
        status: 'WAITING',
        paused: false,
        resolving: false,
        roundNumber: 1,
        playersPool: orderedPool,
        unsoldPool: [],
        currentIndex: 0,
        currentBid: 0,
        highestBidder: null,
        skippedTokens: new Set(),
        endTime: null,
        select11EndTime: null,
        lastEvent: { type: 'INFO', message: `Room ${roomCode} created by ${cleanName}` },
        chat: [],
        teams: {
          [userToken]: {
            token: userToken,
            socketId: socket.id,
            playerName: cleanName,
            franchiseId: franchise.id,
            teamName: franchise.name,
            short: franchise.short,
            color: franchise.color,
            isBot: false,
            connected: true,
            purse: INITIAL_PURSE,
            squad: [],
            auctionClosed: false,
            playing11: [],
            selectedFormation: null,
            finalPoints: null,
            disqualified: false
          }
        }
      };

      socket.data = { roomCode, token: userToken };
      socket.join(roomCode);
      socket.emit('room_joined', { room: sanitizeRoomForClient(rooms[roomCode]), token: userToken });
    } catch (err) {
      socket.emit('error_msg', 'Could not create room. Please try again.');
    }
  });

  socket.on('join_room', ({ roomCode, playerName, franchiseId, token }) => {
    const code = (roomCode || '').toUpperCase().trim();
    const room = rooms[code];
    if (!room) return socket.emit('error_msg', 'Invalid Room Code! Check and try again.');
    if (room.status !== 'WAITING') return socket.emit('error_msg', 'Auction has already started!');
    if (Object.keys(room.teams).length >= 10) return socket.emit('error_msg', 'Room is full (Max 10 franchises).');

    const cleanName = (playerName || '').trim().slice(0, 24);
    if (!cleanName) return socket.emit('error_msg', 'Please enter your name!');

    const franchise = FRANCHISES.find((f) => f.id === franchiseId);
    if (!franchise) return socket.emit('error_msg', 'Invalid franchise selected.');

    const taken = Object.values(room.teams).some((t) => t.franchiseId === franchise.id);
    if (taken) return socket.emit('error_msg', `${franchise.name} is already taken! Pick another franchise.`);

    const userToken = token || `usr_${Math.random().toString(36).substring(2, 10)}`;

    room.teams[userToken] = {
      token: userToken,
      socketId: socket.id,
      playerName: cleanName,
      franchiseId: franchise.id,
      teamName: franchise.name,
      short: franchise.short,
      color: franchise.color,
      isBot: false,
      connected: true,
      purse: INITIAL_PURSE,
      squad: [],
      auctionClosed: false,
      playing11: [],
      selectedFormation: null,
      finalPoints: null,
      disqualified: false
    };

    room.lastEvent = { type: 'INFO', message: `${cleanName} joined as ${franchise.name}` };
    socket.data = { roomCode: code, token: userToken };
    socket.join(code);
    socket.emit('room_joined', { room: sanitizeRoomForClient(room), token: userToken });
    broadcastRoom(code);
  });

  socket.on('add_bot', ({ roomCode, token }) => {
    const room = rooms[roomCode];
    if (!room || room.hostToken !== token || room.status !== 'WAITING') return;
    if (Object.keys(room.teams).length >= 10) return socket.emit('error_msg', 'Room already has 10 teams!');

    const usedIds = new Set(Object.values(room.teams).map((t) => t.franchiseId));
    const freeFranchise = FRANCHISES.find((f) => !usedIds.has(f.id));
    if (!freeFranchise) return;

    const botToken = `bot_${Math.random().toString(36).substring(2, 8)}`;
    room.teams[botToken] = {
      token: botToken,
      socketId: null,
      playerName: 'AI Manager',
      franchiseId: freeFranchise.id,
      teamName: freeFranchise.name,
      short: freeFranchise.short,
      color: freeFranchise.color,
      isBot: true,
      connected: true,
      purse: INITIAL_PURSE,
      squad: [],
      auctionClosed: false,
      playing11: [],
      selectedFormation: null,
      finalPoints: null,
      disqualified: false
    };
    broadcastRoom(roomCode);
  });

  socket.on('remove_bot', ({ roomCode, token, botToken }) => {
    const room = rooms[roomCode];
    if (!room || room.hostToken !== token || room.status !== 'WAITING') return;
    if (room.teams[botToken] && room.teams[botToken].isBot) {
      delete room.teams[botToken];
      broadcastRoom(roomCode);
    }
  });

  socket.on('start_auction', ({ roomCode, token }) => {
    const room = rooms[roomCode];
    if (!room || room.hostToken !== token || room.status !== 'WAITING') return;
    if (Object.keys(room.teams).length < 2) {
      return socket.emit('error_msg', 'Need at least 2 franchises to start! Invite a friend or add an AI Bot.');
    }
    room.status = 'AUCTION';
    room.lastEvent = { type: 'PHASE', message: '🔨 Mega Auction Started! Set 1: BATSMEN' };
    startPlayerTurn(roomCode);
  });

  socket.on('place_bid', ({ roomCode, token }) => {
    const room = rooms[roomCode];
    if (!room || room.status !== 'AUCTION' || room.paused || room.resolving) return;

    const team = room.teams[token];
    const player = room.playersPool[room.currentIndex];
    if (!team || !player) return;

    if (room.highestBidder && room.highestBidder.token === token) {
      return socket.emit('error_msg', 'You already hold the highest bid!');
    }

    const nextBid = getNextBidAmount(room.currentBid, room.highestBidder !== null);
    const { canBid, reason } = getTeamBidEligibility(team, player, nextBid);
    if (!canBid) {
      return socket.emit('error_msg', reason);
    }

    room.currentBid = nextBid;
    room.highestBidder = {
      token: team.token,
      teamName: team.teamName,
      short: team.short,
      playerName: team.playerName
    };
    room.skippedTokens.delete(token);
    room.endTime = Date.now() + RESET_BID_TIMER_MS;
    room.lastEvent = {
      type: 'BID',
      message: `${team.teamName} bid ${formatLakhs(nextBid)} for ${player.name}`
    };

    scheduleAuctionTimer(roomCode, RESET_BID_TIMER_MS);
    broadcastRoom(roomCode);
    scheduleBotActions(roomCode);
    checkAllActiveSkippedOrDone(roomCode);
  });

  socket.on('skip_player', ({ roomCode, token }) => {
    const room = rooms[roomCode];
    if (!room || room.status !== 'AUCTION' || room.paused || room.resolving) return;
    const team = room.teams[token];
    if (!team || team.auctionClosed) return;

    if (room.highestBidder && room.highestBidder.token === token) {
      return socket.emit('error_msg', 'You hold the highest bid right now!');
    }

    room.skippedTokens.add(token);
    broadcastRoom(roomCode);
    checkAllActiveSkippedOrDone(roomCode);
  });

  socket.on('toggle_pause', ({ roomCode, token }) => {
    const room = rooms[roomCode];
    if (!room || room.hostToken !== token || room.status !== 'AUCTION' || room.resolving) return;

    if (!room.paused) {
      room.paused = true;
      room.remainingPauseMs = Math.max(3000, (room.endTime || Date.now()) - Date.now());
      room.endTime = null;
      clearRoomTimers(roomCode);
      room.lastEvent = { type: 'INFO', message: '⏸ Auction Paused by Host' };
      broadcastRoom(roomCode);
    } else {
      room.paused = false;
      const resumeMs = room.remainingPauseMs || 10000;
      room.endTime = Date.now() + resumeMs;
      room.lastEvent = { type: 'INFO', message: '▶ Auction Resumed!' };
      broadcastRoom(roomCode);
      scheduleAuctionTimer(roomCode, resumeMs);
      scheduleBotActions(roomCode);
    }
  });

  socket.on('force_next', ({ roomCode, token }) => {
    const room = rooms[roomCode];
    if (!room || room.hostToken !== token || room.status !== 'AUCTION' || room.resolving) return;
    resolveCurrentPlayer(roomCode, true);
  });

  socket.on('end_auction_early', ({ roomCode, token }) => {
    const room = rooms[roomCode];
    if (!room || room.hostToken !== token || room.status !== 'AUCTION') return;
    transitionToPlaying11(roomCode);
  });

  socket.on('submit_playing11', ({ roomCode, token, formationId, playerIds }) => {
    const room = rooms[roomCode];
    if (!room || room.status !== 'SELECT_11') return;

    const team = room.teams[token];
    if (!team) return;
    if (team.disqualified) {
      return socket.emit('error_msg', 'Your franchise was disqualified (under 20-player quota).');
    }

    const squadMap = new Map(team.squad.map((p) => [p._id, p]));
    const uniqueIds = Array.from(new Set(playerIds || []));
    const selected11 = uniqueIds.map((id) => squadMap.get(id)).filter(Boolean);

    const check = validatePlaying11(selected11, formationId);
    if (!check.valid) {
      return socket.emit('error_msg', check.error);
    }

    team.playing11 = selected11;
    team.selectedFormation = check.formation.id;
    team.finalPoints = Number(selected11.reduce((sum, p) => sum + p.points, 0).toFixed(1));

    room.lastEvent = {
      type: 'INFO',
      message: `✅ ${team.teamName} locked their Playing 11!`
    };

    const allDone = Object.values(room.teams).every((t) => t.disqualified || t.finalPoints !== null);
    if (allDone) {
      finalizeLeaderboard(roomCode);
    } else {
      broadcastRoom(roomCode);
    }
  });

  socket.on('send_chat', ({ roomCode, token, text }) => {
    const room = rooms[roomCode];
    if (!room || !room.teams[token]) return;
    const clean = (text || '').trim().slice(0, 120);
    if (!clean) return;
    const t = room.teams[token];
    room.chat.push({
      id: Date.now() + Math.random(),
      teamShort: t.short,
      color: t.color,
      playerName: t.playerName,
      text: clean
    });
    if (room.chat.length > 40) room.chat.shift();
    broadcastRoom(roomCode);
  });

  socket.on('disconnect', () => {
    const { roomCode, token } = socket.data || {};
    if (roomCode && token && rooms[roomCode] && rooms[roomCode].teams[token]) {
      rooms[roomCode].teams[token].connected = false;
      broadcastRoom(roomCode);
    }
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Super League Mega Auction Server running on http://localhost:${PORT}`);
});
