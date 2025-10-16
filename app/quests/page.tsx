'use client';

import { Header } from '@/components/Header';
import { QuestList } from '@/components/QuestList';

export default function QuestsPage() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">All Quests</h1>
          <p className="text-gray-400">Complete daily quests to earn unique NFT rewards</p>
        </div>
        <QuestList />
      </main>
    </div>
  );
}
