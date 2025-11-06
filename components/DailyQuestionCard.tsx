import React, { useMemo } from 'react';
import { useSharedData } from '../hooks/useSharedData';
import RewindIcon from './icons/QuestionIcon';
import { formatDate } from '../utils/dateUtils';

interface MemoryOfTheDayCardProps {
    onAddMemoryClick: () => void;
}

const getDayOfYear = (date: Date) => {
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = (date.getTime() - start.getTime()) + ((start.getTimezoneOffset() - date.getTimezoneOffset()) * 60 * 1000);
    const oneDay = 1000 * 60 * 60 * 24;
    return Math.floor(diff / oneDay);
};

const MemoryOfTheDayCard: React.FC<MemoryOfTheDayCardProps> = ({ onAddMemoryClick }) => {
    const { data } = useSharedData();

    const memoryOfTheDay = useMemo(() => {
        if (data.memories.length === 0) {
            return null;
        }
        const dayIndex = getDayOfYear(new Date());
        const memoryIndex = dayIndex % data.memories.length;
        return data.memories[memoryIndex];
    }, [data.memories]);

    return (
        <div className="card-bg rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <RewindIcon className="w-6 h-6 text-blue-300" />
                </div>
                <div>
                    <h2 className="text-lg font-bold">Günün Anısı</h2>
                </div>
            </div>
            {memoryOfTheDay ? (
                <div>
                    <img src={memoryOfTheDay.photoBase64} alt={memoryOfTheDay.title} className="w-full h-40 object-cover rounded-lg mb-3" />
                    <div className="flex justify-between items-start">
                        <div>
                            <h4 className="font-bold text-gray-200">{memoryOfTheDay.title}</h4>
                            <p className="text-sm text-gray-400">{formatDate(memoryOfTheDay.date)}</p>
                        </div>
                        <span className="text-3xl">{memoryOfTheDay.emoji}</span>
                    </div>
                </div>
            ) : (
                <div className="text-center py-4">
                    <p className="text-gray-400">Geçmişten bir anıyı hatırlamaya ne dersin?</p>
                    <button 
                        onClick={onAddMemoryClick}
                        className="mt-3 bg-purple-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors"
                    >
                        İlk Anını Ekle
                    </button>
                </div>
            )}
        </div>
    );
};

export default MemoryOfTheDayCard;