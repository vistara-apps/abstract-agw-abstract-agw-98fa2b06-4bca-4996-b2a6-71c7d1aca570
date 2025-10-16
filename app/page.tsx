'use client';

import { useAccount } from 'wagmi';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { QuestList } from '@/components/QuestList';
import { NFTGallery } from '@/components/NFTGallery';
import { Leaderboard } from '@/components/Leaderboard';

export default function HomePage() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <main>
        {!isConnected ? (
          <Hero />
        ) : (
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <QuestList />
              </div>
              <div className="space-y-6">
                <Leaderboard />
              </div>
            </div>
            <div className="mt-8">
              <NFTGallery />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
