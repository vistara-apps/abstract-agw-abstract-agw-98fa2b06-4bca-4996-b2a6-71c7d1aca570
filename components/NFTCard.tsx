'use client';

import { SparklesIcon, CalendarIcon } from '@heroicons/react/24/outline';

interface NFT {
  id: string;
  name: string;
  image: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  questTitle: string;
  mintDate: string;
}

interface NFTCardProps {
  nft: NFT;
}

export function NFTCard({ nft }: NFTCardProps) {
  const rarityColors = {
    Common: 'bg-green-500',
    Rare: 'bg-blue-500',
    Epic: 'bg-red-500',
    Legendary: 'bg-yellow-500',
  };

  const rarityBorders = {
    Common: 'border-green-500',
    Rare: 'border-blue-500',
    Epic: 'border-red-500',
    Legendary: 'border-yellow-500',
  };

  return (
    <div className={`bg-gray-800 rounded-xl overflow-hidden border-2 ${rarityBorders[nft.rarity]} hover:shadow-xl transition-shadow`}>
      <div className="relative">
        <img
          src={nft.image}
          alt={nft.name}
          className="w-full h-64 object-cover"
        />
        <div className={`absolute top-3 right-3 ${rarityColors[nft.rarity]} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
          {nft.rarity}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-bold text-white mb-2">{nft.name}</h3>
        
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-sm">
            <SparklesIcon className="w-4 h-4 text-gray-400" />
            <span className="text-gray-400">{nft.questTitle}</span>
          </div>
          
          <div className="flex items-center space-x-2 text-sm">
            <CalendarIcon className="w-4 h-4 text-gray-400" />
            <span className="text-gray-400">Minted: {nft.mintDate}</span>
          </div>
        </div>

        <button className="w-full mt-4 bg-gray-700 text-white py-2 rounded-lg hover:bg-gray-600 transition-colors">
          View on Explorer
        </button>
      </div>
    </div>
  );
}
