'use client';

import { ClockIcon, FireIcon, SparklesIcon } from '@heroicons/react/24/outline';

interface Quest {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  reward: string;
  expiresIn: string;
  status: 'active' | 'completed' | 'expired';
}

interface QuestCardProps {
  quest: Quest;
  onStartQuest: (quest: Quest) => void;
}

export function QuestCard({ quest, onStartQuest }: QuestCardProps) {
  const difficultyColors = {
    Easy: 'bg-green-500',
    Medium: 'bg-blue-500',
    Hard: 'bg-red-500',
  };

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-green-500 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-xl font-bold text-white">{quest.title}</h3>
            <span className={`${difficultyColors[quest.difficulty]} text-white text-xs px-3 py-1 rounded-full font-semibold`}>
              {quest.difficulty}
            </span>
          </div>
          <p className="text-gray-400">{quest.description}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <ClockIcon className="w-5 h-5 text-gray-400" />
            <span className="text-sm text-gray-400">{quest.expiresIn}</span>
          </div>
          <div className="flex items-center space-x-2">
            <SparklesIcon className="w-5 h-5 text-green-500" />
            <span className="text-sm text-green-500 font-semibold">{quest.reward}</span>
          </div>
        </div>

        <button
          onClick={() => onStartQuest(quest)}
          className="flex items-center space-x-2 bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors"
        >
          <FireIcon className="w-5 h-5" />
          <span className="font-semibold">Start Quest</span>
        </button>
      </div>
    </div>
  );
}
