import React from 'react';
import { HelpCircle } from 'lucide-react';

export function Card({ id, color, isFlipped, isMatched, onClick }) {
    return (
        <div
            className="relative w-24 h-24 cursor-pointer perspective-1000"
            onClick={() => onClick(id)}
        >
            <div
                className={`w-full h-full transition-all duration-500 transform-style-3d ${isFlipped || isMatched ? 'rotate-y-180' : ''
                    }`}
            >
                {/* Front (Hidden) */}
                <div className="absolute w-full h-full backface-hidden bg-slate-700 rounded-xl border-2 border-slate-600 flex items-center justify-center hover:bg-slate-600 transition-colors">
                    <HelpCircle className="text-slate-400 w-8 h-8" />
                </div>

                {/* Back (Revealed) */}
                <div
                    className="absolute w-full h-full backface-hidden rotate-y-180 rounded-xl border-2 border-white shadow-lg flex items-center justify-center bg-white"
                >
                    <div
                        className="w-16 h-16 rounded-full shadow-inner"
                        style={{ backgroundColor: color }}
                    />
                </div>
            </div>
        </div>
    );
}
