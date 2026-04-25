
import React, { useState } from 'react';
import SubjectSelection from './components/SubjectSelection';
import Quiz from './components/Quiz';
import Results from './components/Results';
import { AppState } from './types';
import { TOTAL_QUESTIONS } from './constants';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('selection');
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [finalScore, setFinalScore] = useState<number>(0);

  const handleSelectSubject = (subject: string) => {
    setSelectedSubject(subject);
    setAppState('quiz');
  };

  const handleQuizComplete = (score: number) => {
    setFinalScore(score);
    setAppState('results');
  };

  const handlePlayAgain = () => {
    setAppState('selection');
    setSelectedSubject(null);
    setFinalScore(0);
  };
  
  const handleBackToSelection = () => {
    setAppState('selection');
    setSelectedSubject(null);
  };

  const renderContent = () => {
    switch (appState) {
      case 'quiz':
        return selectedSubject && <Quiz subject={selectedSubject} onQuizComplete={handleQuizComplete} onBack={handleBackToSelection} />;
      case 'results':
        return <Results score={finalScore} onPlayAgain={handlePlayAgain} />;
      case 'selection':
      default:
        return <SubjectSelection onSelectSubject={handleSelectSubject} />;
    }
  };

  return (
    <main className="bg-slate-900 min-h-screen flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-900 to-black">
      <div className="w-full h-full">
        {renderContent()}
      </div>
    </main>
  );
};

export default App;
