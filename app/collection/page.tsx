'use client';

import { Header } from '@/components/Header';
import { NFTGallery } from '@/components/NFTGallery';

export default function CollectionPage() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">My Collection</h1>
          <p className="text-gray-400">View all your earned NFT rewards</p>
        </div>
        <NFTGallery />
      </main>
    </div>
  );
}
