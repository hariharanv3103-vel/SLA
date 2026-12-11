require('dotenv').config();
const mongoose = require('mongoose');
const Player = require('./models/Player');
const { PLAYERS_DATA } = require('./data/playersData');

if (!process.env.MONGO_URI) {
  console.error('❌ Please set MONGO_URI in server/.env before seeding.');
  process.exit(1);
}

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await Player.deleteMany({});
    const docs = PLAYERS_DATA.map(({ _id, ...rest }) => rest);
    await Player.insertMany(docs);
    console.log(`✅ Successfully seeded ${docs.length} copyright-free players into MongoDB!`);
    process.exit(0);
  })
  .catch((err) => {
    console.error('❌ Seed Error:', err);
    process.exit(1);
  });
