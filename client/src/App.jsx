import React, { useEffect, useState } from 'react';
import { socket } from './socket';
import Lobby from './components/Lobby';
import AuctionRoom from './components/AuctionRoom';
import Playing11 from './components/Playing11';
import Leaderboard from './components/Leaderboard';

// sessionStorage keeps token unique per browser tab (so multi-tab local testing works seamlessly!)
// while still surviving page refreshes inside the same tab.
function getOrCreateToken() {
  let token = sessionStorage.getItem('sl_token');
  if (!token) {
    token = `usr_${Math.random().toString(36).substring(2, 10)}`;
    sessionStorage.setItem('sl_token', token);
  }
  return token;
}

export default function App() {
  const [myToken] = useState(getOrCreateToken);
  const [room, setRoom] = useState(null);
  const [error, setError] = useState('');
  const [connected, setConnected] = useState(socket.connected);
  const [soundOn, setSoundOn] = useState(true);

  useEffect(() => {
    const onConnect = () => {
      setConnected(true);
      const savedRoom = sessionStorage.getItem('sl_room');
      if (savedRoom) {
        socket.emit('reconnect_session', { roomCode: savedRoom, token: myToken });
      }
    };
    const onDisconnect = () => setConnected(false);

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);

    socket.on('room_joined', ({ room: roomData }) => {
      setRoom(roomData);
      sessionStorage.setItem('sl_room', roomData.roomCode);
      setError('');
    });

    socket.on('update_room', (roomData) => {
      setRoom(roomData);
    });

    socket.on('session_expired', () => {
      sessionStorage.removeItem('sl_room');
      setRoom(null);
    });

    socket.on('error_msg', (msg) => {
      setError(msg);
      setTimeout(() => setError(''), 4000);
    });

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('room_joined');
      socket.off('update_room');
      socket.off('session_expired');
      socket.off('error_msg');
    };
  }, [myToken]);

  const handleLeaveRoom = () => {
    sessionStorage.removeItem('sl_room');
    setRoom(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="px-4 py-2 flex justify-between items-center text-[11px] text-slate-400 border-b border-slate-900 bg-slate-950/60">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${connected ? 'bg-emerald-400' : 'bg-rose-500 animate-pulse'}`} />
          <span>{connected ? 'Live Server Connected' : 'Reconnecting to server...'}</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSoundOn((s) => !s)}
            className="hover:text-white transition font-semibold"
          >
            {soundOn ? '🔊 Sound ON' : '🔇 Sound OFF'}
          </button>
          {room && (
            <button
              onClick={handleLeaveRoom}
              className="text-rose-400 hover:text-rose-300 font-semibold"
            >
              Leave Room
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="fixed top-14 right-4 z-50 bg-rose-600/95 backdrop-blur-md text-white px-4 py-3 rounded-2xl shadow-2xl border border-rose-400/40 font-bold text-sm max-w-sm">
          ⚠️ {error}
        </div>
      )}

      <main className="flex-1">
        {!room || room.status === 'WAITING' ? (
          <Lobby room={room} myToken={myToken} />
        ) : room.status === 'AUCTION' ? (
          <AuctionRoom room={room} myToken={myToken} soundOn={soundOn} />
        ) : room.status === 'SELECT_11' ? (
          <Playing11 room={room} myToken={myToken} />
        ) : (
          <Leaderboard room={room} onLeave={handleLeaveRoom} />
        )}
      </main>
    </div>
  );
}
