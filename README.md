# 🐉 Drakon Max Arcade

A mobile-first arcade lobby prototype with a plum/obsidian and gold look, built with React, TypeScript, Vite and Tailwind CSS.

Drakon Max is a **front-end demo**. All balances, bets, rewards, referrals and leaderboards are simulated in your browser. There is no backend, no sign-in, and no real payment, deposit, withdrawal or cash-prize processing. The ₹ symbol stands for virtual credits only.

## 📚 Contents

- [✨ Features](#-features)
- [🎮 Game engines](#-game-engines)
- [🎁 Rewards system](#-rewards-system)
- [🛠️ Tech stack](#%EF%B8%8F-tech-stack)
- [🚀 Getting started](#-getting-started)
- [📁 Project structure](#-project-structure)
- [💾 Data and storage](#-data-and-storage)
- [🎨 Customising](#-customising)
- [🌐 Deployment](#-deployment)
- [⚠️ Known limitations](#%EF%B8%8F-known-limitations)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

## ✨ Features

**🏠 Home**
- Promotional banner carousel and announcement marquee
- Category browsing: Lottery, Popular, Mini Game, Slots, Fishing, Sports and Casino
- 40 game tiles powered by six reusable game engines
- Winning feed, Super Jackpot panel and an animated demo leaderboard
- Collapsible quick-action dock: Lucky, Invite, Telegram, Dragon and Support

**🎯 Activity**
- Daily check-in, gift-code redemption and promotional reward cards

**🎡 Get ₹500**
- A progress wheel that fills toward a ₹500 virtual reward

**📣 Promotion**
- Demo agency dashboard with an invite code and link, referral figures and commission claims

**👤 Account**
- Profile, balance, game history, statistics, VIP tier, settings, help and demo reset

**🌗 Across the app**
- Light and dark themes (light by default)
- Synthesised sound effects using the Web Audio API, with a mute toggle
- A centred, phone-width layout (up to 532px) that also works on desktop

## 🎮 Game engines

Each tile in `src/data/catalog.ts` is mapped to one of these engines. Many titles share an engine and differ only in name and artwork.

| Engine | How to play | Payouts |
| --- | --- | --- |
| 🔴 Win Go | Pick a colour, a number (0–9), or Big/Small | Number 9x · Violet 4.5x · Green, Red, Big, Small 2x · Green on 5 or Red on 0 pays 1.5x |
| 🎲 Dice (K3) | Bet on the sum of three dice: Big, Small, Odd or Even | 1.96x |
| 🚀 Crash | Launch, then cash out before the flight ends | Live multiplier, crash point between 1.08x and 18x |
| 💣 Mines | Reveal safe tiles on a 4×4 grid with 2, 3, 5 or 7 mines | `(1 + mines × 0.085) ^ safe tiles` |
| 🪙 Coin Flip | Choose Gold Star or Royal Crown | 1.96x |
| 🎰 Slots | Spin three reels | Two matching 1.8x · three matching 6x, 👑 10x, 7️⃣ 15x |

Bet sizes are ₹10, ₹50, ₹100 or ₹500. Outcomes come from `Math.random()` in the browser. They are not provably fair, audited or suitable for real-money use. Labels in the catalog such as "Hash Verified" or "x1000" are display text only.

## 🎁 Rewards system

| Feature | Rule |
| --- | --- |
| Starting balance | ₹1,000.89 |
| Wallet top-up | Add ₹500, ₹2,000 or ₹10,000 virtual credits at any time |
| Daily Spin | 3 spins per day, prizes from ₹15 to ₹500 |
| Daily check-in | ₹25 × check-in day, capped at day 15 (the demo profile starts with 3 days completed) |
| Get ₹500 wheel | Each spin adds ₹12–₹36 of progress; reaching ₹500 credits the balance |
| VIP | 1 XP per ₹1 bet, across 8 tiers from Bronze I to Diamond, each with a one-time bonus |
| Jackpot bonus | A multiplier of 5x or more adds 50% of the bet, up to ₹500 |
| Referrals | "Simulate invite" adds ₹50 commission and one wheel spin |

Demo gift codes (each works once per profile):

| Code | Credits |
| --- | --- |
| `DRAKON500` | ₹500 |
| `VIP777` | ₹777 |
| `LUCKY100` | ₹100 |

## 🛠️ Tech stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Lucide](https://lucide.dev/) icons

## 🚀 Getting started

### ✅ Prerequisites

- Node.js 20.19+ or 22.12+
- npm

### ▶️ Install and run

```bash
git clone https://github.com/bhoomibhardwaj/Drakon-Max.git
cd Drakon-Max
npm install
npm run dev
```

Open http://localhost:3000.

No environment variables are needed. `.env.example` lists `GEMINI_API_KEY`, but the source code does not use it.

### 📜 Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server on port 3000 |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Type-check with `tsc --noEmit` |
| `npm run clean` | Remove `dist/` and `server.js` (needs a Unix-like shell) |

## 📁 Project structure

```text
.
├── index.html                  # Loads src/main.tsx
├── public/                     # Artwork, promotions, icons, manifest, service worker
├── src/
│   ├── main.tsx                # Entry point and initial theme
│   ├── App.tsx                 # App state, navigation and reward logic
│   ├── index.css               # Active stylesheet
│   ├── components/             # Lobby, tabs, modals, navigation
│   │   └── games/              # Game engines
│   ├── data/catalog.ts         # Games, VIP tiers, leaderboard demo data
│   ├── types/game.ts           # Shared types
│   └── utils/                  # Formatting and sound
├── netlify.toml
└── vite.config.ts
```

The `.jsx` files, `src/screens/`, `src/data.js`, `src/lottery.js` and `src/styles.css` belong to an earlier version. The current entry point does not load them.

## 💾 Data and storage

Everything stays in the browser's `localStorage`:

| Key | Contents |
| --- | --- |
| `drakonmax_lobby_state_v1` | Balance, VIP XP, rewards, referrals and the last 50 rounds |
| `drakonmax_theme` | `light` or `dark` |

To start again, use **Reset demo account** on the Account tab or clear the site data.

## 🎨 Customising

| To change | Edit |
| --- | --- |
| Games, VIP tiers, leaderboard data | `src/data/catalog.ts` |
| Starting profile and reward rules | `src/App.tsx` |
| Daily Spin prizes | `src/components/FeatureModals.tsx` |
| Gift codes | `src/components/ActivityHubView.tsx` |
| Payouts and odds | `src/components/games/` |
| Styling | `src/index.css` |

## 🌐 Deployment

The repository includes a Netlify configuration (build command `npm run build`, publish directory `dist`). Any static host also works if the site is served from the domain root, because asset paths are root-relative.

## ⚠️ Known limitations

- **Install and offline support are not wired up.** A manifest and service worker exist in `public/`, but `index.html` does not link the manifest, and the service worker is only registered by the unused `main.jsx`. The "Add to Desktop" button will usually show manual instructions instead.
- Community and support links are placeholders. Support and feedback messages are not sent anywhere.
- The Hindi language option does not translate the interface.
- The winning feed, leaderboard, trend chart and agency figures are invented demo data.
- There are no automated tests.

## 🤝 Contributing

1. Fork the repository and create a branch.
2. Make your changes.
3. Run `npm run lint` and `npm run build`.
4. Open a pull request describing what changed.

## 📄 License

No license file is included yet, so the code and artwork are not licensed for reuse. Contact the repository owner for permission.
