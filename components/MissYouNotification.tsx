import React from 'react';
import { User } from '../types';
import { useSharedData } from '../hooks/useSharedData';
import HeartIcon from './icons/HeartIcon';

interface MissYouNotificationProps {
    currentUser: User;
    partner: User;
}

const MissYouNotification: React.FC<MissYouNotificationProps> = ({ currentUser, partner }) => {
    const { data, dismissMissYou } = useSharedData();
    const shouldShow = data.missYou[currentUser.id];

    if (!shouldShow) {
        return null;
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex flex-col justify-center items-center z-50 backdrop-blur-md">
            <div className="text-center text-white p-8">
                <HeartIcon className="w-48 h-48 text-red-500 animate-pulse drop-shadow-lg" />
                <h2 className="text-5xl font-pacifico mt-4">{partner.name} seni özlemiş!</h2>
                <p className="text-2xl mt-2 text-gray-300">Kalbi senin için atıyor...</p>
                <button
                    onClick={() => dismissMissYou(currentUser.id)}
                    className="mt-8 bg-white text-red-500 font-bold py-3 px-8 rounded-full shadow-lg hover:scale-105 transition-transform"
                >
                    Gördüm!
                </button>
            </div>
        </div>
    );
};

export default MissYouNotification;