const mongoose = require('mongoose');

const matchResultSchema = new mongoose.Schema({
  roomCode: String,
  winnerTeam: String,
  winnerPlayerName: String,
  totalPoints: Number,
  formation: String,
  playing11: [String],
  standings: [
    {
      rank: Number,
      teamName: String,
      playerName: String,
      totalPoints: Number,
      disqualified: Boolean
    }
  ],
  playedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('MatchResult', matchResultSchema);
