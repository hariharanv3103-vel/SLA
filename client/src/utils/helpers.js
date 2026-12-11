export const FRANCHISES = [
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

export const ROLE_META = {
  'Batsman': { label: 'Batsman', short: 'BAT', color: 'text-amber-300', bg: 'bg-amber-500/15 border-amber-400/30', icon: '🏏' },
  'Wicket-Keeper': { label: 'Wicket-Keeper', short: 'WK', color: 'text-cyan-300', bg: 'bg-cyan-500/15 border-cyan-400/30', icon: '🧤' },
  'All-Rounder': { label: 'All-Rounder', short: 'AR', color: 'text-purple-300', bg: 'bg-purple-500/15 border-purple-400/30', icon: '⚡' },
  'Fast Bowler': { label: 'Fast Bowler', short: 'FAST', color: 'text-rose-300', bg: 'bg-rose-500/15 border-rose-400/30', icon: '🔥' },
  'Spinner': { label: 'Spinner', short: 'SPIN', color: 'text-emerald-300', bg: 'bg-emerald-500/15 border-emerald-400/30', icon: '🌀' }
};

export function formatMoney(lakhs) {
  if (lakhs === null || lakhs === undefined) return '₹0';
  if (lakhs >= 100) return `₹${(lakhs / 100).toFixed(2)} Cr`;
  return `₹${lakhs} L`;
}

export function getNextBid(currentBid, hasBid) {
  if (!hasBid) return currentBid;
  if (currentBid < 100) return currentBid + 10;
  if (currentBid < 500) return currentBid + 20;
  if (currentBid < 1000) return currentBid + 25;
  return currentBid + 50;
}

export function getRoleCounts(squad = []) {
  const counts = { 'Batsman': 0, 'Wicket-Keeper': 0, 'All-Rounder': 0, 'Fast Bowler': 0, 'Spinner': 0 };
  squad.forEach((p) => {
    if (counts[p.role] !== undefined) counts[p.role]++;
  });
  return counts;
}

export function getOverseasCount(squad = []) {
  return squad.filter((p) => p.type === 'Overseas').length;
}

export function getMaxAllowedBid(team) {
  if (!team) return 0;
  const remaining = Math.max(0, 20 - (team.squad?.length || 0));
  if (remaining <= 0) return 0;
  return Math.max(0, team.purse - (remaining - 1) * 20);
}

let audioCtx = null;
export function playSound(type, enabled = true) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;

    if (type === 'bid') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.08);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'sold') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(660, now + 0.09);
      osc.frequency.setValueAtTime(880, now + 0.18);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.start(now);
      osc.stop(now + 0.46);
    } else if (type === 'unsold') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.25);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'tick') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(900, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.06);
    }
  } catch (e) {}
}
