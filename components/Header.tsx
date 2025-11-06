import React, { useState } from 'react';
import { User } from '../types';
import GalleryIcon from './icons/GalleryIcon';
import LogoutIcon from './icons/LogoutIcon';
import { useSharedData } from '../hooks/useSharedData';
import EditIcon from './icons/EditIcon';
import HeartIcon from './icons/HeartIcon';

interface HeaderProps {
    partner: User;
    onLogout: () => void;
    onMemoriesClick: () => void;
    onEditProfileClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ partner, onLogout, onMemoriesClick, onEditProfileClick }) => {
    const { profiles, sendMissYou } = useSharedData();
    const [sent, setSent] = useState(false);

    const handleMissYouClick = () => {
        if(sent) return;
        sendMissYou(partner.id);
        setSent(true);
        setTimeout(() => setSent(false), 2500);
    };

    // Assuming the current user is the one not matching the partner's id
    const currentUserId = partner.id === 'sekerliKola' ? 'ardagorsoyy' : 'sekerliKola';
    const currentUser = profiles[currentUserId];

  return (
    <header className="p-4">
      <div className="max-w-2xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
            <img src={currentUser.avatar} alt={currentUser.name} className="w-16 h-16 rounded-full object-cover border-2 border-purple-400" />
            
            <div className="flex items-center gap-1">
                <div>
                    <h1 className="text-xl font-bold text-gray-100 leading-tight">{currentUser.name}</h1>
                </div>
            </div>
        </div>
        <div className="flex items-center gap-1">
             <button
                onClick={handleMissYouClick}
                disabled={sent}
                className="relative p-2 rounded-full hover:bg-white/10 transition-colors"
                aria-label="Seni özledim gönder"
            >
                <HeartIcon className={`w-6 h-6 transition-colors ${sent ? 'text-green-400' : 'text-gray-300'}`} />
                {sent && <HeartIcon className="w-6 h-6 text-red-400 absolute top-2 left-2 animate-ping opacity-75" />}
            </button>
            <button onClick={onEditProfileClick} className="p-2 rounded-full hover:bg-white/10 transition-colors">
                <EditIcon className="w-6 h-6 text-gray-300" />
            </button>
            <button onClick={onMemoriesClick} className="p-2 rounded-full hover:bg-white/10 transition-colors">
                <GalleryIcon className="w-6 h-6 text-gray-300" />
            </button>
             <button onClick={onLogout} className="p-2 rounded-full hover:bg-white/10 transition-colors">
                <LogoutIcon className="w-6 h-6 text-gray-300" />
            </button>
        </div>
      </div>
    </header>
  );
};

export default Header;