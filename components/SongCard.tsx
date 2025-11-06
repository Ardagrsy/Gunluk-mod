import React from 'react';
import { useSharedData } from '../hooks/useSharedData';
import HeartIcon from './icons/HeartIcon';
import MusicNoteIcon from './icons/MusicNoteIcon';

interface SongCardProps {
    onCardClick: () => void;
}

const SongCard: React.FC<SongCardProps> = ({ onCardClick }) => {
    const { data, toggleSongLike, profiles } = useSharedData();
    const { sharedSong } = data;
    const addedByName = sharedSong.addedBy ? profiles[sharedSong.addedBy].name : '';

    const handleLikeClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        toggleSongLike();
    };
    
    return (
        <div onClick={onCardClick} className="card-bg rounded-2xl p-5 cursor-pointer transform transition-transform hover:scale-[1.02] shadow-lg">
            <div className="flex justify-between items-start">
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-pink-500/20 rounded-lg flex items-center justify-center">
                        <MusicNoteIcon className="w-6 h-6 text-pink-300" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold">Günün Şarkısı</h2>
                        {addedByName && <p className="text-xs text-gray-400 -mt-1">{addedByName} ekledi</p>}
                    </div>
                </div>
                <button onClick={handleLikeClick} className="p-1">
                    <HeartIcon className={`w-7 h-7 transition-all ${sharedSong.liked ? 'text-red-400 fill-current' : 'text-white/30'}`} />
                </button>
            </div>
            {sharedSong.url && sharedSong.title ? (
                 <a href={sharedSong.url} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="mt-4 block">
                    <div className="bg-black/20 rounded-lg p-4 flex flex-col items-center text-center hover:bg-black/30 transition-colors">
                        <h3 className="text-xl font-bold truncate text-white">{sharedSong.title}</h3>
                        <p className="text-md opacity-80 text-gray-300">{sharedSong.artist}</p>
                    </div>
                 </a>
            ) : (
                <div className="mt-4 text-center py-8 bg-black/20 rounded-lg">
                    <p className="opacity-70">Günün şarkısını seçmek için tıkla</p>
                </div>
            )}
        </div>
    );
};

export default SongCard;