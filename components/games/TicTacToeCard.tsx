import React from 'react';
import { useSharedData } from '../../hooks/useSharedData';
import { User, ProfileId } from '../../types';
import GameIcon from '../icons/GameIcon';
import { PROFILES } from '../../constants';

interface TicTacToeCardProps {
    currentUser: User;
    partner: User;
}

const Square: React.FC<{ value: ProfileId | null; onClick: () => void; isWinning: boolean }> = ({ value, onClick, isWinning }) => {
    const symbol = value ? PROFILES[value].ticTacToeSymbol : null;
    return (
        <button 
            className={`w-20 h-20 md:w-24 md:h-24 flex items-center justify-center text-4xl font-bold rounded-lg transition-colors duration-300 ${isWinning ? 'bg-emerald-500' : 'bg-white/10 hover:bg-white/20'}`}
            onClick={onClick}
        >
            {symbol && <span className="animate-pop-in">{symbol}</span>}
        </button>
    );
};

const TicTacToeCard: React.FC<TicTacToeCardProps> = ({ currentUser }) => {
    const { data, playMove, resetGame } = useSharedData();
    const { board, currentPlayer, winner, winningLine } = data.ticTacToe;

    const getStatus = () => {
        if (winner) {
            if (winner === 'draw') return 'Oyun berabere bitti!';
            const winnerName = PROFILES[winner].name;
            return `Kazanan: ${winnerName}! 🎉`;
        }
        const currentPlayerName = PROFILES[currentPlayer].name;
        return `Sıra: ${currentPlayerName}`;
    };

    return (
        <div className="card-bg h-full flex flex-col rounded-2xl shadow-lg p-5 space-y-4">
            <style>{`
                @keyframes pop-in {
                    0% { transform: scale(0.5); opacity: 0; }
                    100% { transform: scale(1); opacity: 1; }
                }
                .animate-pop-in {
                    animation: pop-in 0.3s ease-out forwards;
                }
            `}</style>
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                    <GameIcon className="w-6 h-6 text-cyan-300" />
                </div>
                <h2 className="text-lg font-bold">XOX</h2>
            </div>

            <div className="flex flex-col items-center justify-center flex-grow gap-4">
                <p className="font-semibold text-base bg-black/20 px-4 py-1 rounded-full">{getStatus()}</p>
                <div className="grid grid-cols-3 gap-2 p-2 bg-black/10 rounded-xl">
                    {board.map((value, i) => (
                        <Square 
                            key={i}
                            value={value}
                            onClick={() => playMove(i, currentUser.id)}
                            isWinning={winningLine?.includes(i) ?? false}
                        />
                    ))}
                </div>
                 {(winner) && (
                    <button onClick={resetGame} className="bg-white/90 text-gray-900 font-bold py-2 px-6 rounded-lg hover:bg-white transition-colors">
                        Yeniden Başlat
                    </button>
                 )}
            </div>
        </div>
    );
}

export default TicTacToeCard;