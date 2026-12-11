import React from 'react';

const ROLE_GRADIENTS = {
  'Batsman': ['#F59E0B', '#B45309'],
  'Wicket-Keeper': ['#06B6D4', '#0E7490'],
  'All-Rounder': ['#A855F7', '#6B21A8'],
  'Fast Bowler': ['#F43F5E', '#9F1239'],
  'Spinner': ['#10B981', '#047857']
};

export default function PlayerAvatar({ player, size = 'lg' }) {
  const dims = size === 'lg' ? 'w-28 h-28 sm:w-32 sm:h-32' : 'w-11 h-11';
  const [c1, c2] = ROLE_GRADIENTS[player?.role] || ['#64748B', '#334155'];

  const initials = (player?.name || 'PL')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

  if (player?.imageUrl && player.imageUrl.trim() !== '') {
    return (
      <div className={`relative ${dims} rounded-2xl p-1 shrink-0`} style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}>
        <img
          src={player.imageUrl}
          alt={player.name}
          className="w-full h-full object-cover rounded-xl bg-slate-900"
        />
        {player.type === 'Overseas' && (
          <span title="Overseas Player" className="absolute -top-2 -right-2 bg-sky-500 text-slate-950 text-[10px] font-black px-1.5 py-0.5 rounded-md shadow">
            ✈️ OS
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative ${dims} rounded-2xl p-[2px] shrink-0 shadow-lg`}
      style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
    >
      <div className="w-full h-full rounded-[14px] bg-slate-950/90 flex flex-col items-center justify-center relative overflow-hidden">
        <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0 opacity-25">
          <defs>
            <radialGradient id={`g_${player?._id || 'x'}`} cx="50%" cy="30%" r="70%">
              <stop offset="0%" stopColor={c1} />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill={`url(#g_${player?._id || 'x'})`} />
          <circle cx="50" cy="36" r="18" fill={c1} />
          <path d="M20 92 C20 66, 80 66, 80 92 Z" fill={c1} />
        </svg>
        <span
          className={`relative z-10 font-display font-bold tracking-wider ${size === 'lg' ? 'text-4xl' : 'text-base'}`}
          style={{ color: c1 }}
        >
          {initials}
        </span>
        {size === 'lg' && (
          <span className="relative z-10 text-[10px] uppercase tracking-widest text-slate-300 font-semibold mt-0.5">
            {player?.type === 'Overseas' ? '✈️ Overseas' : '🇮🇳 Indian'}
          </span>
        )}
      </div>
    </div>
  );
}
