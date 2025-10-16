'use client';

import { useState } from 'react';
import { QuestCard } from './QuestCard';
import { SubmitMemeModal } from './SubmitMemeModal';

interface Quest {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  reward: string;
  expiresIn: string;
  status: 'active' | 'completed' | 'expired';
}

const mockQuests: Quest[] = [
  {
    id: '1',
    title: 'Gas Fee Meme Challenge',
    description: 'Create a hilarious meme about network congestion and gas fees',
    difficulty: 'Easy',
    reward: 'Common NFT',
    expiresIn: '18h 32m',
    status: 'active',
  },
  {
    id: '2',
    title: 'Abstract L2 Hype',
    description: 'Design a meme celebrating Abstract&apos;s scalability',
    difficulty: 'Medium',
    reward: 'Rare NFT',
    expiresIn: '22h 15m',
    status: 'active',
  },
  {
    id: '3',
    title: 'DeFi Degen Life',
    description: 'Capture the essence of being a DeFi degen in one meme',
    difficulty: 'Hard',
    reward: 'Epic NFT',
    expiresIn: '12h 45m',
    status: 'active',
  },
];

export function QuestList() {
  const [selectedQuest, setSelectedQuest] = useState<Quest | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleStartQuest = (quest: Quest) => {
    setSelectedQuest(quest);
    setIsModalOpen(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Daily Quests</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-400">Refreshes in:</span>
          <span className="text-green-500 font-semibold">23h 45m</span>
        </div>
      </div>

      <div className="space-y-4">
        {mockQuests.map((quest) => (
          <QuestCard
            key={quest.id}
            quest={quest}
            onStartQuest={handleStartQuest}
          />
        ))}
      </div>

      {selectedQuest && (
        <SubmitMemeModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          quest={selectedQuest}
        />
      )}
    </div>
  );
}
