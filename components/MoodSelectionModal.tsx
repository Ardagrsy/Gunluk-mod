import React, { useState } from 'react';
import { User } from '../types';
import { useSharedData } from '../hooks/useSharedData';
import { MOODS, MOOD_RESPONSES } from '../constants';
import FireIcon from './icons/FireIcon';

interface MoodSelectionModalProps {
  currentUser: User;
  partner: User;
  onClose: () => void;
}

const MoodCard: React.FC<{ user: User, isPartner?: boolean }> = ({ user, isPartner }) => {
    const { data } = useSharedData();
    const moodEntry = data.moods[user.id];
    const mood = moodEntry ? MOODS.find(m => m.id === moodEntry.moodId) : null;
    const streak = data.moodStreaks[user.id] || 0;

    return (
        <div className={`relative flex-1 bg-gray-800/50 border border-white/10 p-6 rounded-2xl shadow-inner flex flex-col items-center justify-center text-center`}>
            <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full object-cover border-4 border-white/20 shadow-md mb-3" />
            <h4 className="text-lg font-bold text-gray-200">{user.name}</h4>
            {mood ? (
                <>
                    <p className="text-5xl my-2">{mood.emoji}</p>
                    <p className="font-semibold text-purple-300">{mood.label}</p>
                </>
            ) : (
                <p className="text-gray-400 my-4 h-20 flex items-center">Henüz modunu seçmedi.</p>
            )}
             <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/30 rounded-full px-2 py-1 text-sm">
                <FireIcon className={`w-5 h-5 ${streak > 0 ? 'text-orange-400' : 'text-gray-500'}`} />
                <span className="font-bold text-gray-300">{streak}</span>
            </div>
        </div>
    )
}

const MoodSelectionModal: React.FC<MoodSelectionModalProps> = ({ currentUser, partner, onClose }) => {
  const { data, setMood } = useSharedData();
  const [response, setResponse] = useState('');
  
  const currentUserMoodEntry = data.moods[currentUser.id];

  const handleMoodSelect = (moodId: string) => {
    setMood(currentUser.id, moodId);
    setResponse(MOOD_RESPONSES[moodId] || 'Harika bir seçim!');
    setTimeout(() => {
        onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4 backdrop-blur-sm" onClick={onClose}>
        <div className="bg-gray-900 border border-purple-500/30 p-6 rounded-2xl shadow-lg space-y-6 w-full max-w-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex flex-col md:flex-row gap-4">
                <MoodCard user={currentUser} />
                <MoodCard user={partner} isPartner />
            </div>

            <div className="text-center">
                <h2 className="text-2xl font-bold text-purple-300 mb-1">Bugün modun nasıl?</h2>
                <p className="text-gray-400">{partner.name}'a bugünkü ruh halini bildir!</p>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
                {MOODS.map((mood) => (
                <button
                    key={mood.id}
                    onClick={() => handleMoodSelect(mood.id)}
                    className={`px-4 py-2 rounded-full flex items-center gap-2 text-lg border-2 transition-all duration-200 ${
                    currentUserMoodEntry?.moodId === mood.id
                        ? 'bg-purple-500 text-white border-purple-500 scale-110 shadow-lg'
                        : 'bg-transparent text-gray-300 border-gray-600 hover:bg-purple-500/20 hover:border-purple-400'
                    }`}
                >
                    <span>{mood.emoji}</span>
                    <span>{mood.label}</span>
                </button>
                ))}
            </div>

            {response && (
                <div className="bg-purple-500/20 text-purple-200 p-4 rounded-lg text-center font-medium transition-all duration-300">
                {response}
                </div>
            )}
        </div>
    </div>
  );
};

export default MoodSelectionModal;