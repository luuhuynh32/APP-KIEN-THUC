
import React from 'react';
import { SUBJECTS } from '../constants';

interface SubjectSelectionProps {
  onSelectSubject: (subject: string) => void;
}

const SubjectSelection: React.FC<SubjectSelectionProps> = ({ onSelectSubject }) => {
  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          Kiến Thức Vô Tận
        </h1>
        <p className="text-lg text-slate-300">Con hãy chọn một chủ đề mình yêu thích nhé!</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {SUBJECTS.map((subject) => (
          <button
            key={subject.name}
            onClick={() => onSelectSubject(subject.name)}
            className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-4 md:p-6 text-center text-white hover:bg-slate-700/70 hover:border-blue-500 transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="flex justify-center items-center mb-3 text-slate-400 group-hover:text-blue-400 transition-colors duration-300">
              {subject.icon}
            </div>
            <h2 className="font-semibold text-sm md:text-base">{subject.name}</h2>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SubjectSelection;
