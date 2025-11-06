import React, { useState } from 'react';
import { useSharedData } from '../hooks/useSharedData';
import { User } from '../types';
import { COUPLE_CHALLENGE_QUESTIONS } from '../constants';
import TrophyIcon from './icons/TrophyIcon';

interface CoupleChallengeCardProps {
    currentUser: User;
    partner: User;
}

const CoupleChallengeCard: React.FC<CoupleChallengeCardProps> = ({ currentUser, partner }) => {
    const { data, setChallengeAnswer, submitChallengeGuess } = useSharedData();
    const { questionId, subject, correctAnswer, guess, result } = data.coupleChallenge;
    const [answer, setAnswer] = useState('');

    const questionTemplate = COUPLE_CHALLENGE_QUESTIONS[questionId];
    const isSubject = currentUser.id === subject;
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (answer.trim()) {
            if (isSubject) {
                setChallengeAnswer(currentUser.id, answer);
            } else {
                submitChallengeGuess(currentUser.id, answer);
            }
            setAnswer('');
        }
    };

    const renderContent = () => {
        if (result) {
            return (
                <div className="text-center space-y-2">
                    {result === 'correct' ? (
                        <>
                            <p className="text-2xl">🎉</p>
                            <p className="font-bold text-green-300">Doğru bildin! +20 Puan</p>
                        </>
                    ) : (
                         <>
                            <p className="text-2xl">😢</p>
                            <p className="font-bold text-red-300">Yanlış cevap!</p>
                        </>
                    )}
                    <p className="text-gray-300 text-sm">Doğru Cevap: <span className="font-semibold italic">"{correctAnswer}"</span></p>
                </div>
            );
        }

        if (isSubject) {
            return correctAnswer ? (
                <p className="text-center text-gray-400">Harika! Cevabın alındı. Şimdi <b>{partner.name}</b>'ın tahmin etmesini bekliyorsun.</p>
            ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <p className="text-center text-gray-300 font-medium">{questionTemplate}</p>
                    <p className="text-center text-gray-400 text-sm -mt-2 mb-2">(Bu sorunun doğru cevabını yaz)</p>
                    <input
                        type="text"
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        placeholder="Doğru cevabı yaz..."
                        className="w-full bg-white/10 text-white placeholder-gray-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                    />
                    <button type="submit" className="bg-purple-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors">
                        Cevabı Belirle
                    </button>
                </form>
            );
        } else { // is Guesser
            return correctAnswer ? (
                 <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <p className="text-center text-gray-300 font-medium">{questionTemplate}</p>
                     <p className="text-center text-gray-400 text-sm -mt-2 mb-2">({partner.name} için tahminini yaz)</p>
                    <input
                        type="text"
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        placeholder="Tahminini yaz..."
                        className="w-full bg-white/10 text-white placeholder-gray-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                    />
                    <button type="submit" className="bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                        Tahmin Et
                    </button>
                </form>
            ) : (
                <p className="text-center text-gray-400"><b>{partner.name}</b>, bu soruya cevap veriyor. Hazır olduğunda sana haber vereceğim!</p>
            );
        }
    };

    return (
        <div className="card-bg rounded-2xl p-5 space-y-4">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                    <TrophyIcon className="w-6 h-6 text-green-300" />
                </div>
                <div>
                    <h2 className="text-lg font-bold">Beni Ne Kadar Tanıyorsun?</h2>
                    <p className="text-xs text-gray-400 -mt-1">Bakalım birbirinizi ne kadar iyi tanıyorsunuz?</p>
                </div>
            </div>
            {renderContent()}
        </div>
    );
};

export default CoupleChallengeCard;