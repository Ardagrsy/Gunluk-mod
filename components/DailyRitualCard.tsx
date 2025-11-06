import React from 'react';
import { useSharedData } from '../hooks/useSharedData';
import HeartIcon from './icons/HeartIcon';

interface DailyRitualCardProps {
    onCardClick: () => void;
}

const DailyRitualCard: React.FC<DailyRitualCardProps> = ({ onCardClick }) => {
    const { data } = useSharedData();
    const bothSelected = data.moods.sekerliKola && data.moods.ardagorsoyy;

    return (
        <div onClick={onCardClick} className="card-bg rounded-2xl p-5 cursor-pointer transform transition-transform hover:scale-[1.02] shadow-lg">
            <div className="flex items-center gap-3 mb-2">
                 <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                    <HeartIcon className="w-6 h-6 text-red-300" />
                </div>
                <div>
                    <h2 className="text-lg font-bold">Bugünkü Modun?</h2>
                </div>
            </div>
            <p className="text-gray-300 text-sm">
                Bugün nasıl hissettiğini seçerek partnerinle paylaş.
            </p>
            {bothSelected && (
                 <div className="mt-3 text-center bg-green-500/20 p-2 rounded-lg text-sm text-green-200">
                    ✨ İkiniz de bugünkü modunuzu seçtiniz! ✨
                </div>
            )}
        </div>
    );
}

export default DailyRitualCard;