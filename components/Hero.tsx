'use client';

import { useConnect } from 'wagmi';
import { SparklesIcon, TrophyIcon, UserGroupIcon } from '@heroicons/react/24/outline';

export function Hero() {
  const { connect, connectors } = useConnect();

  const handleConnect = () => {
    if (connectors.length > 0) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <div className="relative overflow-hidden bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Complete Daily Meme Quests,
            <br />
            <span className="text-green-500">Earn Unique NFTs</span>
          </h1>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Join the most creative crypto community. Create memes, complete quests, and collect exclusive NFT rewards on Abstract L2.
          </p>
          
          <button
            onClick={handleConnect}
            className="bg-green-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-600 transition-colors shadow-xl"
          >
            Get Started - Connect Wallet
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            <div className="bg-gray-800 p-8 rounded-xl border border-gray-700">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <SparklesIcon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Daily Quests</h3>
              <p className="text-gray-400">
                New creative meme challenges every day. Never run out of fun!
              </p>
            </div>

            <div className="bg-gray-800 p-8 rounded-xl border border-gray-700">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <TrophyIcon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Unique NFTs</h3>
              <p className="text-gray-400">
                Earn exclusive meme-themed NFTs as rewards for your creativity.
              </p>
            </div>

            <div className="bg-gray-800 p-8 rounded-xl border border-gray-700">
              <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <UserGroupIcon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Community Driven</h3>
              <p className="text-gray-400">
                Vote on submissions and help curate the best memes together.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
