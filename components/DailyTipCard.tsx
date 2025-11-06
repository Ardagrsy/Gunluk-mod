import React, { useMemo } from 'react';
import { DAILY_TIPS } from '../constants';
import SparklesIcon from './icons/SparklesIcon';

const getDayOfYear = (date: Date) => {
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = (date.getTime() - start.getTime()) + ((start.getTimezoneOffset() - date.getTimezoneOffset()) * 60 * 1000);
    const oneDay = 1000 * 60 * 60 * 24;
    return Math.floor(diff / oneDay);
};

const DailyTipCard: React.FC = () => {
    const dailyTip = useMemo(() => {
        const dayIndex = getDayOfYear(new Date());
        return DAILY_TIPS[dayIndex % DAILY_TIPS.length];
    }, []);

    return (
        <div className="card-bg rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                    <SparklesIcon className="w-6 h-6 text-yellow-300" />
                </div>
                <h2 className="text-lg font-bold">İpucu</h2>
            </div>
            <p className="text-gray-300 text-sm">
                {dailyTip} 😊
            </p>
        </div>
    );
};

export default DailyTipCard;
