const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: {
    type: String,
    enum: ['Batsman', 'Wicket-Keeper', 'All-Rounder', 'Fast Bowler', 'Spinner'],
    required: true
  },
  type: {
    type: String,
    enum: ['Indian', 'Overseas'],
    required: true
  },
  points: { type: Number, required: true },
  basePrice: { type: Number, required: true },
  imageUrl: { type: String, default: '' }
});

module.exports = mongoose.model('Player', playerSchema);
