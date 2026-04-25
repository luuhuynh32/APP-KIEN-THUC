
import React from 'react';
import { TOTAL_QUESTIONS } from '../constants';

interface ResultsProps {
  score: number;
  onPlayAgain: () => void;
}

const Results: React.FC<ResultsProps> = ({ score, onPlayAgain }) => {
  const percentage = Math.round((score / TOTAL_QUESTIONS) * 100);
  let message = '';
  let emoji = '';

  if (percentage >= 80) {
    message = 'Tuyệt vời! Con là nhà thông thái nhí!';
    emoji = '🌟';
  } else if (percentage >= 50) {
    message = 'Làm tốt lắm! Con đã cố gắng rất nhiều.';
    emoji = '👍';
  } else {
    message = 'Không sao cả! Lần sau sẽ tốt hơn mà!';
    emoji = '😊';
  }

  return (
    <div className="flex flex-col items-center justify-center text-white w-full max-w-2xl mx-auto">
      <div className="bg-slate-800/70 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12 shadow-2xl text-center w-full">
        <div className="text-6xl mb-4">{emoji}</div>
        <h2 className="text-3xl font-bold text-blue-400 mb-2">Hoàn thành!</h2>
        <p className="text-lg text-slate-300 mb-6">{message}</p>
        <div className="bg-slate-900 rounded-lg p-6 mb-8">
          <p className="text-xl text-slate-300">Điểm của con</p>
          <p className="text-5xl font-bold my-2">
            <span className="text-green-400">{score}</span> / {TOTAL_QUESTIONS}
          </p>
        </div>
        <button
          onClick={onPlayAgain}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg text-lg transition duration-300 transform hover:scale-105"
        >
          Chơi lại
        </button>
      </div>
    </div>
  );
};

export default Results;
