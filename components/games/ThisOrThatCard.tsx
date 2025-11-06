import React from 'react';
import { useSharedData } from '../../hooks/useSharedData';
import { User } from '../../types';
import { THIS_OR_THAT_QUESTIONS } from '../../constants';
import ChoiceIcon from '../icons/ChoiceIcon';

interface ThisOrThatCardProps {
    currentUser: User;
    partner: User;
}

const ThisOrThatCard: React.FC<ThisOrThatCardProps> = ({ currentUser, partner }) => {
    const { data, chooseThisOrThat, nextThisOrThatQuestion } = useSharedData();
    const { questionId, choices, result } = data.thisOrThat;
    const question = THIS_OR_THAT_QUESTIONS[questionId];

    const userChoice = choices[currentUser.id];
    const partnerChoice = choices[partner.id];

    const handleChoose = (choice: 'A' | 'B') => {
        if (!userChoice) {
            chooseThisOrThat(currentUser.id, choice);
        }
    };

    const renderContent = () => {
        if (result) {
            return (
                <div className="text-center space-y-3">
                    {result === 'match' ? (
                        <>
                            <p className="text-2xl">🎉</p>
                            <p className="font-bold text-emerald-300">Harika! İkiniz de aynı şeyi seçtiniz.</p>
                        </>
                    ) : (
                         <>
                            <p className="text-2xl">🤔</p>
                            <p className="font-bold text-amber-300">Farklı zevkler, güzeldir!</p>
                        </>
                    )}
                    <div className="text-gray-300 text-sm bg-black/20 p-2 rounded-lg">
                        <p>{currentUser.name}: <span className="font-semibold">{userChoice === 'A' ? question.optionA : question.optionB}</span></p>
                        <p>{partner.name}: <span className="font-semibold">{partnerChoice === 'A' ? question.optionA : question.optionB}</span></p>
                    </div>
                    <button onClick={nextThisOrThatQuestion} className="bg-white/90 text-gray-900 font-bold py-2 px-6 rounded-lg hover:bg-white transition-colors">
                        Sonraki Soru
                    </button>
                </div>
            )
        }

        if (userChoice) {
            return (
                <div className="text-center text-gray-400">
                    <p>Seçimin yapıldı!</p>
                    <p>Şimdi <span className="font-bold text-white">{partner.name}</span> bekleniyor...</p>
                </div>
            );
        }

        return (
            <div className="space-y-4">
                 <p className="text-center font-semibold text-lg text-purple-200">Hangisini tercih edersin?</p>
                 <div className="flex flex-col sm:flex-row gap-3">
                    <button onClick={() => handleChoose('A')} className="w-full text-center bg-white/10 text-white font-bold py-4 px-4 rounded-lg hover:bg-purple-500/50 transition-colors transform hover:scale-105">
                        {question.optionA}
                    </button>
                     <button onClick={() => handleChoose('B')} className="w-full text-center bg-white/10 text-white font-bold py-4 px-4 rounded-lg hover:bg-purple-500/50 transition-colors transform hover:scale-105">
                        {question.optionB}
                    </button>
                 </div>
            </div>
        );
    };

    return (
        <div className="card-bg h-full flex flex-col rounded-2xl shadow-lg p-5 space-y-4">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-500/20 rounded-lg flex items-center justify-center">
                    <ChoiceIcon className="w-6 h-6 text-amber-300" />
                </div>
                <div>
                    <h2 className="text-lg font-bold">Bu mu, Şu mu?</h2>
                </div>
            </div>
            
            <div className="flex flex-col items-center justify-center flex-grow">
               {renderContent()}
            </div>
        </div>
    );
};

export default ThisOrThatCard;
