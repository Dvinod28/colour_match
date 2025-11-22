import React from 'react';
import { useGameLogic } from '../hooks/useGameLogic';
import { Card } from './Card';
import { Timer, Trophy, RefreshCw } from 'lucide-react';

export function GameBoard() {
    const {
        cards,
        flipped,
        matched,
        timer,
        bestTime,
        gameOver,
        handleCardClick,
        startNewGame
    } = useGameLogic();

    return (
        <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4">
            <div className="mb-8 text-center">
                <h1 className="text-4xl font-bold text-white mb-2">MindMatch</h1>
                <p className="text-slate-400">Find all matching pairs!</p>
            </div>

            <div className="flex justify-between w-full max-w-md mb-6 px-4">
                <div className="flex items-center gap-2 text-white bg-slate-800 px-4 py-2 rounded-lg">
                    <Timer className="w-5 h-5 text-blue-400" />
                    <span className="font-mono text-xl">{timer.toFixed(1)}s</span>
                </div>
                <div className="flex items-center gap-2 text-white bg-slate-800 px-4 py-2 rounded-lg">
                    <Trophy className="w-5 h-5 text-yellow-400" />
                    <span className="font-mono text-xl">
                        {bestTime === Infinity ? '--' : bestTime.toFixed(1)}s
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-8">
                {cards.map((card) => (
                    <Card
                        key={card.id}
                        {...card}
                        isFlipped={flipped.includes(card.id)}
                        isMatched={matched.includes(card.id)}
                        onClick={handleCardClick}
                    />
                ))}
            </div>

            {gameOver && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center backdrop-blur-sm">
                    <div className="bg-white p-8 rounded-2xl text-center shadow-2xl transform animate-bounce-in">
                        <h2 className="text-3xl font-bold text-slate-900 mb-2">You Win!</h2>
                        <p className="text-slate-600 mb-6">Time: {timer.toFixed(1)}s</p>
                        <button
                            onClick={startNewGame}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold transition-colors mx-auto"
                        >
                            <RefreshCw className="w-5 h-5" />
                            Play Again
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
