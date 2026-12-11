# Super League Mega Auction v2 (200+ Online Multiplayer Game)

A complete, production-ready, copyright-free multiplayer cricket mega auction web game built with **React + Tailwind CSS + Node.js + Socket.io** (with optional MongoDB Atlas + Cloudinary integration).

## Complete Game Rules Implemented
- **₹150 Crore Purse** per franchise (up to 10 franchises per room; unlimited concurrent rooms for 200+ players).
- **272 Copyright-Free Players** ordered strictly by sets: **Batsmen ➔ Wicket-Keepers ➔ All-Rounders ➔ Fast Bowlers ➔ Spinners**.
- **Points-Based Base Price (₹20 Lakh to ₹2 Crore)**:
  - `9.5 – 10.0 pts`: ₹2.00 Cr
  - `9.0 pts`: ₹1.50 Cr
  - `8.5 pts`: ₹1.00 Cr
  - `8.0 pts`: ₹75 Lakhs
  - `7.0 – 7.5 pts`: ₹50 Lakhs
  - `6.0 – 6.5 pts`: ₹20 Lakhs
- **20-Player Mandatory Squad Auto-Close**: `8 Batsmen • 2 Wicket-Keepers • 3 All-Rounders • 5 Fast Bowlers • 2 Spinners` (**Max 5 Overseas**). As soon as a franchise hits 20 players, their auction closes automatically.
- **Instant All-Skip Unsold**: If all active eligible teams press **SKIP / PASS**, the player immediately goes UNSOLD without waiting for the timer.
- **2-Minute Playing 11 Builder with 4 Formation Slots**:
  - Slot 1: `5 Bat/WK2 • 1 WK • 1 AR • 3 Fast • 1 Spin`
  - Slot 2: `5 Bat/WK2 • 1 WK • 1 AR • 2 Fast • 2 Spin`
  - Slot 3: `4 Bat/WK2 • 1 WK • 2 AR • 3 Fast • 1 Spin`
  - Slot 4: `4 Bat/WK2 • 1 WK • 2 AR • 2 Fast • 2 Spin`
  - *1 Wicket-Keeper is mandatory; your 2nd Wicket-Keeper can also be selected as a Batsman.*
- **Final Standings (1st to Last Place)**: Ranked by Playing 11 Total Points with expandable XI breakdown.

---

## Instant Local Run (Zero DB Setup Needed!)

### Terminal 1 — Start Backend (`server`)
```bash
cd server
npm install
npm start
```

### Terminal 2 — Start Frontend (`client`)
```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in 2+ browser tabs (or click **+ Add AI Bot Rival** in the Lobby to test solo immediately!).

---

## Optional: Connect MongoDB Atlas & Cloudinary + Free Online Hosting
1. **MongoDB Atlas:** Add your `MONGO_URI` in `server/.env` and run `npm run seed` inside `server/`.
2. **Cloudinary:** Upload player images to Cloudinary and save optimized URLs (`w_150,h_150,c_fill,q_auto,f_auto`) in `imageUrl` (if blank, the app renders crisp role-themed SVG avatars automatically).
3. **Free Hosting:**
   - Deploy `server/` on **Koyeb** or **Render** (Free Tier).
   - Deploy `client/` on **Vercel** (Free Tier) and set `VITE_SERVER_URL=https://your-server-url`.
