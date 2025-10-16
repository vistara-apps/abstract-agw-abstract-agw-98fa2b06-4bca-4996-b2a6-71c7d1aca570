'use client';

import { Header } from '@/components/Header';
import { Leaderboard } from '@/components/Leaderboard';

export default function LeaderboardPage() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Leaderboard</h1>
          <p className="text-gray-400">Top creators in the MemeQuest community</p>
        </div>
        <div className="max-w-2xl">
          <Leaderboard />
        </div>
      </main>
    </div>
  );
}
