import React, { useState } from 'react';
import { User } from '../types';
import MissYouNotification from './MissYouNotification';
import Header from './Header';
import AddMemoryModal from './AddMemoryModal';
import MemoryLane from './MemoryLane';
import SongCard from './SongCard';
import UpdateSongModal from './UpdateSongModal';
import MoodSelectionModal from './MoodSelectionModal';
import ProfileCustomizationModal from './ProfileCustomizationModal';
import DailyRitualCard from './DailyRitualCard';
import TicTacToeCard from './games/TicTacToeCard';
import RockPaperScissorsCard from './games/RockPaperScissorsCard';
import ThisOrThatCard from './games/ThisOrThatCard';
import CoupleChallengeCard from './CoupleChallengeCard';
import MemoryOfTheDayCard from './DailyQuestionCard';
import CloseIcon from './icons/CloseIcon';


interface DashboardProps {
  currentUser: User;
  partner: User;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ currentUser, partner, onLogout }) => {
  const [isAddMemoryModalOpen, setIsAddMemoryModalOpen] = useState(false);
  const [isMemoriesListOpen, setIsMemoriesListOpen] = useState(false);
  const [isSongModalOpen, setIsSongModalOpen] = useState(false);
  const [isMoodModalOpen, setIsMoodModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  return (
    <div className="min-h-screen text-white pb-20">
      <Header 
        onLogout={onLogout} 
        onMemoriesClick={() => setIsMemoriesListOpen(true)}
        partner={partner}
        onEditProfileClick={() => setIsProfileModalOpen(true)}
      />
      <main className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
        <MissYouNotification currentUser={currentUser} partner={partner} />
        
        <DailyRitualCard onCardClick={() => setIsMoodModalOpen(true)} />

        <MemoryOfTheDayCard onAddMemoryClick={() => setIsAddMemoryModalOpen(true)} />

        <CoupleChallengeCard currentUser={currentUser} partner={partner} />
        
        <SongCard onCardClick={() => setIsSongModalOpen(true)} />

        <div>
            <h2 className="text-2xl font-bold text-purple-300 mb-4 px-2">Oyun Zamanı</h2>
            <div className="flex overflow-x-auto space-x-4 pb-4 game-carousel">
                <div className="flex-shrink-0 w-[90%] md:w-full">
                    <TicTacToeCard currentUser={currentUser} partner={partner} />
                </div>
                 <div className="flex-shrink-0 w-[90%] md:w-full">
                    <RockPaperScissorsCard currentUser={currentUser} partner={partner} />
                </div>
                 <div className="flex-shrink-0 w-[90%] md:w-full">
                    <ThisOrThatCard currentUser={currentUser} partner={partner} />
                </div>
            </div>
        </div>

      </main>

      {isSongModalOpen && <UpdateSongModal currentUser={currentUser} onClose={() => setIsSongModalOpen(false)} />}
      {isMoodModalOpen && <MoodSelectionModal currentUser={currentUser} partner={partner} onClose={() => setIsMoodModalOpen(false)} />}
      {isProfileModalOpen && <ProfileCustomizationModal currentUser={currentUser} onClose={() => setIsProfileModalOpen(false)} />}
      
      {isMemoriesListOpen && (
        <>
            <div className="fixed inset-0 bg-black bg-opacity-70 z-40 transition-opacity" onClick={() => setIsMemoriesListOpen(false)}></div>
            <div className="fixed top-0 right-0 h-full w-full max-w-md bg-gray-900 border-l border-purple-500/20 shadow-lg p-6 overflow-y-auto z-50 transform transition-transform translate-x-0">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-purple-300">Anılarımız</h2>
                    <div className="flex items-center gap-2">
                        <button onClick={() => { setIsMemoriesListOpen(false); setIsAddMemoryModalOpen(true); }} className="bg-purple-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-700 transition-all shadow-md">
                            Anı Ekle
                        </button>
                        <button onClick={() => setIsMemoriesListOpen(false)} className="p-2 rounded-full hover:bg-white/10 transition-colors">
                            <CloseIcon className="w-6 h-6 text-gray-300" />
                        </button>
                    </div>
                </div>
                <MemoryLane />
            </div>
        </>
      )}
      {isAddMemoryModalOpen && <AddMemoryModal onClose={() => setIsAddMemoryModalOpen(false)} />}
    </div>
  );
};

export default Dashboard;