'use client';

import { useState, useRef } from 'react';
import { XMarkIcon, PhotoIcon, PaperAirplaneIcon } from '@heroicons/react/24/outline';
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';

interface Quest {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  reward: string;
}

interface SubmitMemeModalProps {
  isOpen: boolean;
  onClose: () => void;
  quest: Quest;
}

export function SubmitMemeModal({ isOpen, onClose, quest }: SubmitMemeModalProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { writeContract, data: hash } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!selectedFile) return;

    setIsSubmitting(true);
    
    // Simulate IPFS upload
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock contract address and ABI for demonstration
    const mockContractAddress = '0x1234567890123456789012345678901234567890';
    
    try {
      // This would be replaced with actual contract interaction
      console.log('Submitting meme for quest:', quest.id);
      console.log('File:', selectedFile.name);
      
      // Example of how writeContract would be used with actual contract
      // writeContract({
      //   address: mockContractAddress as `0x${string}`,
      //   abi: [...],
      //   functionName: 'submitMeme',
      //   args: [quest.id, 'ipfs://...'],
      // });
      
      setIsSubmitting(false);
      alert('Meme submitted successfully! (Demo mode)');
      onClose();
    } catch (error) {
      console.error('Submission error:', error);
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-700 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Submit Meme</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="bg-gray-900 rounded-lg p-4 mb-6">
            <h3 className="text-lg font-semibold text-white mb-2">{quest.title}</h3>
            <p className="text-gray-400 text-sm">{quest.description}</p>
            <div className="mt-3 flex items-center space-x-4">
              <span className="text-sm text-gray-500">Reward:</span>
              <span className="text-green-500 font-semibold">{quest.reward}</span>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-white mb-3">
              Upload Your Meme
            </label>
            
            {!previewUrl ? (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-700 rounded-lg p-12 text-center cursor-pointer hover:border-green-500 transition-colors"
              >
                <PhotoIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 mb-2">Click to upload your meme</p>
                <p className="text-sm text-gray-500">PNG, JPG, GIF up to 10MB</p>
              </div>
            ) : (
              <div className="relative">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full rounded-lg"
                />
                <button
                  onClick={() => {
                    setPreviewUrl('');
                    setSelectedFile(null);
                  }}
                  className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-lg hover:bg-red-600"
                >
                  <XMarkIcon className="w-5 h-5" />
                </button>
              </div>
            )}
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={handleSubmit}
              disabled={!selectedFile || isSubmitting || isConfirming}
              className="flex-1 flex items-center justify-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
            >
              <PaperAirplaneIcon className="w-5 h-5" />
              <span className="font-semibold">
                {isSubmitting || isConfirming ? 'Submitting...' : 'Submit Meme'}
              </span>
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
          </div>

          {isSuccess && (
            <div className="mt-4 bg-green-500 bg-opacity-20 border border-green-500 rounded-lg p-4">
              <p className="text-green-500 text-sm">
                ✓ Meme submitted successfully! Your submission is now pending community review.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
