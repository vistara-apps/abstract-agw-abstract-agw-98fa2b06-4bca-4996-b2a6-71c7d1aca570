'use client';

import { TrophyIcon, FireIcon } from '@heroicons/react/24/outline';

interface LeaderboardEntry {
  rank: number;
  address: string;
  username: string;
  score: number;
  nftsEarned: number;
}

const mockLeaderboard: LeaderboardEntry[] = [
  {
    rank: 1,
    address: '0x1234...5678',
    username: 'MemeLord',
    score: 1250,
    nftsEarned: 42,
  },
  {
    rank: 2,
    address: '0x8765...4321',
    username: 'CryptoJester',
    score: 1100,
    nftsEarned: 38,
  },
  {
    rank: 3,
    address: '0xabcd...efgh',
    username: 'DeFiDegen',
    score: 980,
    nftsEarned: 35,
  },
  {
    rank: 4,
    address: '0x9999...1111',
    username: 'MemeQueen',
    score: 875,
    nftsEarned: 31,
  },
  {
    rank: 5,
    address: '0x2222...3333',
    username: 'NFTCollector',
    score: 820,
    nftsEarned: 29,
  },
];

export function Leaderboard() {
  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center space-x-3 mb-6">
        <TrophyIcon className="w-6 h-6 text-yellow-500" />
        <h2 className="text-xl font-bold text-white">Top Creators</h2>
      </div>

      <div className="space-y-3">
        {mockLeaderboard.map((entry) => (
          <div
            key={entry.rank}
            className={`flex items-center justify-between p-3 rounded-lg ${
              entry.rank <= 3 ? 'bg-gray-700' : 'bg-gray-900'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                  entry.rank === 1
                    ? 'bg-yellow-500 text-white'
                    : entry.rank === 2
                    ? 'bg-gray-400 text-white'
                    : entry.rank === 3
                    ? 'bg-yellow-700 text-white'
                    : 'bg-gray-600 text-gray-300'
                }`}
              >
                {entry.rank}
              </div>
              <div>
                <p className="text-white font-semibold">{entry.username}</p>
                <p className="text-xs text-gray-400">{entry.address}</p>
              </div>
            </div>

            <div className="text-right">
              <div className="flex items-center space-x-1">
                <FireIcon className="w-4 h-4 text-green-500" />
                <span className="text-green-500 font-bold">{entry.score}</span>
              </div>
              <p className="text-xs text-gray-400">{entry.nftsEarned} NFTs</p>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 bg-gray-700 text-white py-2 rounded-lg hover:bg-gray-600 transition-colors">
        View Full Leaderboard
      </button>
    </div>
  );
}
