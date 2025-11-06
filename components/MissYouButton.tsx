import React, { useState } from 'react';
import { User } from '../types';
import { useSharedData } from '../hooks/useSharedData';
import HeartIcon from './icons/HeartIcon';

interface MissYouButtonProps {
    currentUser: User;
    partner: User;
}

const MissYouButton: React.FC<MissYouButtonProps> = ({ partner }) => {
    const { sendMissYou } = useSharedData();
    const [sent, setSent] = useState(false);

    const handleClick = () => {
        if(sent) return;
        sendMissYou(partner.id);
        setSent(true);
        setTimeout(() => setSent(false), 2500);
    };

    return (
        <button
            onClick={handleClick}
            disabled={sent}
            className={`relative p-2 rounded-full transition-colors ${sent ? 'bg-green-100' : 'hover:bg-red-100'}`}
            aria-label="Seni özledim gönder"
        >
            <HeartIcon className={`w-6 h-6 transition-colors ${sent ? 'text-green-500' : 'text-red-500'}`} />
            {sent && <HeartIcon className="w-6 h-6 text-red-400 absolute top-2 left-2 animate-ping" />}
        </button>
    );
};

export default MissYouButton;
