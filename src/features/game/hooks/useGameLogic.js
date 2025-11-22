import { useState, useEffect, useRef } from 'react';
import { soundManager } from '../../../utils/SoundManager';

const COLORS = [
    '#FF0000', '#0000FF', '#00FF00', '#FFFF00',
    '#FFA500', '#800080', '#00FFFF', '#FF1493'
];

export function useGameLogic() {
    const [cards, setCards] = useState([]);
    const [flipped, setFlipped] = useState([]);
    const [matched, setMatched] = useState([]);
    const [moves, setMoves] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    const [timer, setTimer] = useState(0);
    const [bestTime, setBestTime] = useState(
        parseFloat(localStorage.getItem('mindmatch_best_time')) || Infinity
    );

    const timerRef = useRef(null);
    const startTimeRef = useRef(null);

    useEffect(() => {
        startNewGame();
        return () => stopTimer();
    }, []);

    const startTimer = () => {
        stopTimer();
        startTimeRef.current = Date.now();
        timerRef.current = setInterval(() => {
            setTimer((Date.now() - startTimeRef.current) / 1000);
        }, 100);
    };

    const stopTimer = () => {
        if (timerRef.current) clearInterval(timerRef.current);
    };

    const startNewGame = () => {
        const pairs = [...COLORS, ...COLORS];
        const shuffled = pairs
            .sort(() => Math.random() - 0.5)
            .map((color, index) => ({
                id: index,
                color,
                isFlipped: false,
                isMatched: false
            }));

        setCards(shuffled);
        setFlipped([]);
        setMatched([]);
        setMoves(0);
        setGameOver(false);
        setTimer(0);
        startTimer();
    };

    const handleCardClick = (id) => {
        if (gameOver) return;
        if (flipped.length >= 2) return;
        if (flipped.includes(id)) return;
        if (matched.includes(id)) return;

        soundManager.playFlip();
        setFlipped(prev => [...prev, id]);
        setMoves(prev => prev + 1);

        if (flipped.length === 1) {
            const firstId = flipped[0];
            const secondId = id;

            if (cards[firstId].color === cards[secondId].color) {
                // Match
                soundManager.playMatch();
                setMatched(prev => [...prev, firstId, secondId]);
                setFlipped([]);

                if (matched.length + 2 === cards.length) {
                    handleWin();
                }
            } else {
                // No Match
                setTimeout(() => {
                    soundManager.playError();
                    setFlipped([]);
                }, 1000);
            }
        }
    };

    const handleWin = () => {
        stopTimer();
        setGameOver(true);
        soundManager.playWin();

        const finalTime = (Date.now() - startTimeRef.current) / 1000;
        if (finalTime < bestTime) {
            setBestTime(finalTime);
            localStorage.setItem('mindmatch_best_time', finalTime.toString());
        }
    };

    return {
        cards,
        flipped,
        matched,
        moves,
        timer,
        bestTime,
        gameOver,
        handleCardClick,
        startNewGame
    };
}
