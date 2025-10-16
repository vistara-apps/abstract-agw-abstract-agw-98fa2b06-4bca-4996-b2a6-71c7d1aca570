'use client';

import { useState } from 'react';
import { NFTCard } from './NFTCard';

interface NFT {
  id: string;
  name: string;
  image: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  questTitle: string;
  mintDate: string;
}

const mockNFTs: NFT[] = [
  {
    id: '1',
    name: 'Gas Fee Warrior #001',
    image: 'https://via.placeholder.com/300x300/10b981/ffffff?text=NFT+1',
    rarity: 'Common',
    questTitle: 'Gas Fee Meme Challenge',
    mintDate: '2024-01-15',
  },
  {
    id: '2',
    name: 'Abstract Legend #042',
    image: 'https://via.placeholder.com/300x300/3b82f6/ffffff?text=NFT+2',
    rarity: 'Rare',
    questTitle: 'Abstract L2 Hype',
    mintDate: '2024-01-14',
  },
  {
    id: '3',
    name: 'DeFi Degen #777',
    image: 'https://via.placeholder.com/300x300/ef4444/ffffff?text=NFT+3',
    rarity: 'Epic',
    questTitle: 'DeFi Degen Life',
    mintDate: '2024-01-13',
  },
];

export function NFTGallery() {
  const [filter, setFilter] = useState<string>('all');

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">My NFT Collection</h2>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'all'
                ? 'bg-green-500 text-white'
                : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('common')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'common'
                ? 'bg-green-500 text-white'
                : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
            }`}
          >
            Common
          </button>
          <button
            onClick={() => setFilter('rare')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'rare'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
            }`}
          >
            Rare
          </button>
          <button
            onClick={() => setFilter('epic')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'epic'
                ? 'bg-red-500 text-white'
                : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
            }`}
          >
            Epic
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockNFTs.map((nft) => (
          <NFTCard key={nft.id} nft={nft} />
        ))}
      </div>
    </div>
  );
}
