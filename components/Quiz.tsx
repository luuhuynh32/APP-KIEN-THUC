import React, { useState, useEffect, useCallback } from 'react';
import { Question } from '../types';
import { generateQuizQuestions, generateImage } from '../services/geminiService';
import Spinner from './Spinner';
import { TOTAL_QUESTIONS } from '../constants';

interface QuizProps {
  subject: string;
  onQuizComplete: (score: number) => void;
  onBack: () => void;
}

const Quiz: React.FC<QuizProps> = ({ subject, onQuizComplete, onBack }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentImageUrl, setCurrentImageUrl] = useState<string | null>(null);
  const [imageLoading, setImageLoading] = useState(true);

  const loadQuestions = useCallback(async () => {
    setLoading(true);
    setError(null);
    setQuestions([]);
    setCurrentImageUrl(null);
    try {
      const fetchedQuestions = await generateQuizQuestions(subject);
      if (fetchedQuestions.length < TOTAL_QUESTIONS) {
        throw new Error(`Ối, AI không nghĩ ra đủ câu hỏi về "${subject}" rồi. Con thử lại hoặc chọn chủ đề khác nhé!`);
      }
      const validQuestions = fetchedQuestions.filter(q => q.image_prompt);
      if (validQuestions.length < TOTAL_QUESTIONS) {
         throw new Error(`Ối, AI không nghĩ ra đủ gợi ý hình ảnh rồi. Con thử lại nhé!`);
      }
      setQuestions(validQuestions.slice(0, TOTAL_QUESTIONS));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Có lỗi nhỏ xảy ra rồi. Con thử lại nhé!");
    } finally {
      setLoading(false);
    }
  }, [subject]);

  useEffect(() => {
    loadQuestions();
  }, [loadQuestions]);

  useEffect(() => {
    if (questions.length > 0 && currentQuestionIndex < questions.length) {
      const fetchImage = async () => {
        setImageLoading(true);
        setCurrentImageUrl(null); 
        const prompt = questions[currentQuestionIndex].image_prompt;
        if(prompt) {
          const imageUrl = await generateImage(prompt);
          setCurrentImageUrl(imageUrl);
        }
        setImageLoading(false);
      };
      fetchImage();
    }
  }, [currentQuestionIndex, questions]);


  const handleAnswer = (answer: string) => {
    if (isAnswered) return;

    setSelectedAnswer(answer);
    setIsAnswered(true);
    if (answer === questions[currentQuestionIndex].correctAnswer) {
      setScore(prevScore => prevScore + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      onQuizComplete(score);
    }
  };
  
  const getButtonClass = (option: string) => {
    if (!isAnswered) {
      return 'bg-slate-700 hover:bg-slate-600';
    }
    const isCorrect = option === questions[currentQuestionIndex].correctAnswer;
    const isSelected = option === selectedAnswer;

    if (isCorrect) {
      return 'bg-green-600 border-green-500 scale-105';
    }
    if (isSelected && !isCorrect) {
      return 'bg-red-600 border-red-500';
    }
    return 'bg-slate-800 text-slate-400 cursor-not-allowed';
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center text-white">
        <Spinner />
        <p className="mt-4 text-lg text-center">AI đang nấu những câu hỏi "{subject}"<br/>thật hay cho con đây...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center text-white bg-slate-800 p-8 rounded-lg">
        <p className="text-yellow-400 text-lg mb-6 text-center">{error}</p>
        <div className="flex space-x-4">
          <button
            onClick={loadQuestions}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg"
          >
            Thử lại
          </button>
           <button
            onClick={onBack}
            className="bg-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-4 rounded-lg"
          >
            Chọn chủ đề khác
          </button>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return <div className="text-white">Không có câu hỏi nào.</div>;
  }

  const currentQuestion = questions[currentQuestionIndex];

  const ImagePlaceholder = () => (
    <div className="w-full aspect-video bg-slate-700 rounded-lg flex items-center justify-center mb-6 animate-pulse">
        <svg className="w-10 h-10 text-slate-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
        </svg>
    </div>
  );

  return (
    <div className="w-full max-w-3xl mx-auto p-4">
      <div className="bg-slate-800/70 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 md:p-8 shadow-2xl">
        <button onClick={onBack} className="text-slate-400 hover:text-white mb-4 transition-colors">&larr; Chọn chủ đề khác</button>
        
        {imageLoading ? (
            <ImagePlaceholder />
        ) : currentImageUrl ? (
            <img src={currentImageUrl} alt="Hình ảnh minh họa cho câu hỏi" className="w-full aspect-video object-cover rounded-lg mb-6" />
        ) : (
            <div className="w-full aspect-video bg-slate-700 rounded-lg flex items-center justify-center mb-6">
                <p className="text-slate-400">Không thể tải ảnh</p>
            </div>
        )}
        
        <div className="flex justify-between items-center mb-4">
          <p className="text-blue-400 font-semibold">Câu hỏi {currentQuestionIndex + 1}/{questions.length}</p>
          <p className="text-green-400 font-semibold">Điểm: {score}</p>
        </div>
        <div className="bg-slate-900 rounded-lg p-4 mb-6 min-h-[100px] flex items-center">
            <p className="text-xl text-white font-medium">{currentQuestion.question}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(option)}
              disabled={isAnswered}
              className={`w-full p-4 rounded-lg text-left text-white font-medium border-2 border-transparent transition-all duration-300 ${getButtonClass(option)}`}
            >
              {option}
            </button>
          ))}
        </div>
        {isAnswered && (
          <div className="mt-6 text-center">
            <button
              onClick={handleNextQuestion}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition duration-300 transform hover:scale-105"
            >
              {currentQuestionIndex < questions.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;