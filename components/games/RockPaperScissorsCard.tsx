import React from 'react';
import { useSharedData } from '../../hooks/useSharedData';
import { User, ProfileId, RockPaperScissorsMove } from '../../types';
import { PROFILES } from '../../constants';

interface RockPaperScissorsCardProps {
    currentUser: User;
    partner: User;
}

const MoveButton: React.FC<{
    move: RockPaperScissorsMove;
    emoji: string;
    onClick: () => void;
    isSelected: boolean;
    isDisabled: boolean;
}> = ({ move, emoji, onClick, isSelected, isDisabled }) => (
    <button
        onClick={onClick}
        disabled={isDisabled}
        className={`w-16 h-16 md:w-20 md:h-20 flex items-center justify-center text-4xl rounded-full transition-all duration-200
            ${isSelected ? 'bg-purple-500 scale-110 shadow-lg' : 'bg-white/10 hover:bg-white/20'}
            ${isDisabled && !isSelected ? 'opacity-50' : ''}
        `}
    >
        {emoji}
    </button>
);

const RockPaperScissorsCard: React.FC<RockPaperScissorsCardProps> = ({ currentUser, partner }) => {
    const { data, playRPS, resetRPS } = useSharedData();
    const { moves, winner } = data.rockPaperScissors;

    const userMove = moves[currentUser.id];
    const partnerMove = moves[partner.id];
    const bothPlayed = userMove && partnerMove;

    const movesOptions: { move: RockPaperScissorsMove; emoji: string }[] = [
        { move: 'rock', emoji: '✊' },
        { move: 'paper', emoji: '✋' },
        { move: 'scissors', emoji: '✌️' },
    ];

    const getStatus = () => {
        if (winner) {
            if (winner === 'draw') return 'Berabere!';
            const winnerName = PROFILES[winner].name;
            return `${winnerName} kazandı!`;
        }
        if (userMove) return `${partner.name} bekleniyor...`;
        return 'Hamleni yap!';
    };

    return (
        <div className="card-bg h-full flex flex-col rounded-2xl shadow-lg p-5 space-y-4">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">✌️</span>
                </div>
                <h2 className="text-lg font-bold">Taş Kağıt Makas</h2>
            </div>
            
            <div className="flex flex-col items-center justify-center flex-grow gap-4 text-center">
                <p className="font-semibold text-base bg-black/20 px-4 py-1 rounded-full">{getStatus()}</p>
                
                {bothPlayed && winner && (
                    <div className="flex justify-around w-full items-center">
                        <div className="flex flex-col items-center gap-2">
                            <p className="font-bold">{currentUser.name}</p>
                            <span className="text-5xl">{movesOptions.find(m => m.move === userMove)?.emoji}</span>
                        </div>
                         <p className="text-xl font-bold">vs</p>
                        <div className="flex flex-col items-center gap-2">
                             <p className="font-bold">{partner.name}</p>
                            <span className="text-5xl">{movesOptions.find(m => m.move === partnerMove)?.emoji}</span>
                        </div>
                    </div>
                )}

                <div className="flex justify-center gap-4">
                    {movesOptions.map(({ move, emoji }) => (
                        <MoveButton
                            key={move}
                            move={move}
                            emoji={emoji}
                            onClick={() => playRPS(currentUser.id, move)}
                            isSelected={userMove === move}
                            isDisabled={!!userMove}
                        />
                    ))}
                </div>

                {winner && (
                    <button onClick={resetRPS} className="bg-white/90 text-gray-900 font-bold py-2 px-6 rounded-lg hover:bg-white transition-colors">
                        Tekrar Oyna
                    </button>
                )}
            </div>
        </div>
    );
};

export default RockPaperScissorsCard;