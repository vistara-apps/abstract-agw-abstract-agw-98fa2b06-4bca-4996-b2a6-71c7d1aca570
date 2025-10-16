# MemeQuest - Daily Crypto Meme Quests

A production-ready dApp built on Abstract L2 with Abstract Global Wallet (AGW) integration.

## Features

- 🎮 Daily gamified meme quests
- 🏆 Unique NFT reward system
- 👥 Community-curated content
- 🔐 Gasless transactions via AGW
- 📱 Social login (email, passkeys, social accounts)
- ⚡ Built on Abstract Testnet (Chain ID: 11124)

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **React**: 19
- **Wallet**: Abstract Global Wallet (AGW)
- **Blockchain**: Abstract Testnet (ZK Stack)
- **Styling**: Tailwind CSS (standard classes only)
- **State Management**: React Query + Wagmi v2
- **Icons**: Heroicons

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Abstract Global Wallet Integration

This dApp uses AGW for:
- One-time user signup (email/social/passkey)
- Cross-application smart contract wallet
- Gasless transactions via account abstraction
- Native support for 100M+ users

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Home page
│   ├── providers.tsx       # AGW & React Query providers
│   ├── quests/             # Quests page
│   ├── collection/         # NFT collection page
│   └── leaderboard/        # Leaderboard page
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Hero.tsx            # Landing hero section
│   ├── QuestList.tsx       # Quest listing
│   ├── QuestCard.tsx       # Individual quest card
│   ├── SubmitMemeModal.tsx # Meme submission modal
│   ├── NFTGallery.tsx      # NFT collection display
│   ├── NFTCard.tsx         # Individual NFT card
│   └── Leaderboard.tsx     # Top creators leaderboard
└── public/                 # Static assets
```

## Network Configuration

- **Chain**: Abstract Testnet
- **Chain ID**: 11124
- **RPC**: https://api.testnet.abs.xyz
- **Explorer**: https://explorer.testnet.abs.xyz

## Building for Production

```bash
npm run build
npm start
```

## License

MIT
