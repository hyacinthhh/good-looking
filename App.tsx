
import React, { useState, useCallback } from 'react';
import { AppState, QuizResult } from './types';
import { QUESTIONS, RESULTS } from './constants';
import { getDetailedAnalysis } from './geminiService';

// --- Sub-components (defined outside for clarity) ---

const Home: React.FC<{ onStart: () => void }> = ({ onStart }) => (
  <div className="flex flex-col items-center justify-center min-h-[80vh] text-center p-6 fade-enter-active">
    <div className="w-24 h-24 mb-6 bg-rose-100 rounded-full flex items-center justify-center">
      <span className="text-4xl">🐶</span>
    </div>
    <h1 className="text-3xl font-bold text-gray-800 mb-4 tracking-tight">颜狗程度大测试</h1>
    <p className="text-gray-500 mb-8 leading-relaxed max-w-xs">
      颜值即正义？还是内涵走天下？<br/>10个生活场景，揭秘你的真实审美取向。
    </p>
    <button
      onClick={onStart}
      className="w-full max-w-xs py-4 bg-emerald-400 hover:bg-emerald-500 text-white font-medium rounded-2xl shadow-lg shadow-emerald-200 transition-all active:scale-95"
    >
      立即开始测试
    </button>
    <p className="mt-6 text-xs text-gray-400">已有 1.2w+ 人参与测试</p>
  </div>
);

const Quiz: React.FC<{ onComplete: (score: number) => void }> = ({ onComplete }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [totalScore, setTotalScore] = useState(0);

  const handleSelect = (score: number) => {
    const nextScore = totalScore + score;
    if (currentIdx < QUESTIONS.length - 1) {
      setTotalScore(nextScore);
      setCurrentIdx(currentIdx + 1);
    } else {
      onComplete(nextScore);
    }
  };

  const currentQuestion = QUESTIONS[currentIdx];
  const progress = ((currentIdx + 1) / QUESTIONS.length) * 100;

  return (
    <div className="flex flex-col min-h-[80vh] p-6 fade-enter-active">
      <div className="mb-8">
        <div className="flex justify-between items-end mb-2">
          <span className="text-emerald-500 font-bold text-lg">Question {currentIdx + 1}</span>
          <span className="text-gray-400 text-sm">{currentIdx + 1} / {QUESTIONS.length}</span>
        </div>
        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-emerald-400 h-full transition-all duration-300" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <h2 className="text-xl font-semibold text-gray-800 mb-8 leading-snug">
        {currentQuestion.text}
      </h2>

      <div className="space-y-4">
        {currentQuestion.options.map((option) => (
          <button
            key={option.id}
            onClick={() => handleSelect(option.score)}
            className="w-full p-5 text-left bg-white border border-gray-100 rounded-2xl hover:border-emerald-300 hover:bg-emerald-50 transition-all active:scale-[0.98] group"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-50 text-gray-400 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors text-sm font-medium">
                {option.id.toUpperCase()}
              </span>
              <span className="text-gray-600 group-hover:text-emerald-700">{option.text}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

const Result: React.FC<{ score: number, onRestart: () => void }> = ({ score, onRestart }) => {
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [loading, setLoading] = useState(true);

  const resultData = RESULTS.find(r => score >= r.min && score <= r.max) || RESULTS[1];

  React.useEffect(() => {
    async function fetchAnalysis() {
      const analysis = await getDetailedAnalysis(score, resultData.label);
      setAiAnalysis(analysis);
      setLoading(false);
    }
    fetchAnalysis();
  }, [score, resultData.label]);

  return (
    <div className="flex flex-col items-center p-6 fade-enter-active">
      <div className="w-full bg-white rounded-3xl p-8 shadow-sm border border-gray-50 text-center mb-6">
        <p className="text-gray-400 text-sm mb-2 uppercase tracking-widest">你的颜狗指数</p>
        <div className="text-7xl font-black text-emerald-400 mb-6">{score}%</div>
        
        <div className="inline-block px-4 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mb-6">
          {resultData.label}
        </div>
        
        <p className="text-gray-600 leading-relaxed text-sm mb-8 border-t border-dashed border-gray-100 pt-6">
          {resultData.description}
        </p>

        <div className="bg-emerald-50/50 rounded-2xl p-6 text-left relative overflow-hidden">
          <div className="absolute top-2 right-4 text-emerald-200/50 text-4xl font-serif">“</div>
          <h4 className="text-xs font-bold text-emerald-600 mb-2 flex items-center gap-1">
            <span>AI 深度点评</span>
            <span className="animate-pulse">✨</span>
          </h4>
          {loading ? (
            <div className="flex flex-col gap-2">
              <div className="h-3 bg-emerald-100 rounded w-full animate-pulse"></div>
              <div className="h-3 bg-emerald-100 rounded w-5/6 animate-pulse"></div>
              <div className="h-3 bg-emerald-100 rounded w-4/6 animate-pulse"></div>
            </div>
          ) : (
            <p className="text-gray-700 text-sm italic leading-loose">
              {aiAnalysis}
            </p>
          )}
        </div>
      </div>

      <div className="w-full flex gap-4">
        <button
          onClick={onRestart}
          className="flex-1 py-4 bg-gray-100 text-gray-600 font-medium rounded-2xl transition-all active:scale-95"
        >
          重新测试
        </button>
        <button
          onClick={() => window.alert("分享功能模拟：长按保存图片或截图分享给好友吧！")}
          className="flex-1 py-4 bg-emerald-400 text-white font-medium rounded-2xl shadow-lg shadow-emerald-200 transition-all active:scale-95"
        >
          分享结果
        </button>
      </div>
    </div>
  );
};

// --- Main App Component ---

const App: React.FC = () => {
  const [state, setState] = useState<AppState>('HOME');
  const [finalScore, setFinalScore] = useState(0);

  const startQuiz = () => setState('QUIZ');
  const showResult = (score: number) => {
    setFinalScore(score);
    setState('RESULT');
  };
  const restart = () => {
    setFinalScore(0);
    setState('HOME');
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex items-center justify-center font-sans antialiased text-gray-900">
      <div className="w-full max-w-md bg-white min-h-[90vh] sm:min-h-[800px] shadow-2xl sm:rounded-[40px] relative overflow-hidden flex flex-col">
        {/* Header decoration */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-300 to-rose-300"></div>
        
        <header className="px-6 py-4 flex justify-between items-center bg-white/80 backdrop-blur-sm sticky top-0 z-10 border-b border-gray-50">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
            <span className="text-sm font-semibold text-gray-700">颜值正义测试</span>
          </div>
          {state !== 'HOME' && (
             <button onClick={restart} className="text-xs text-gray-400 hover:text-gray-600 transition-colors">
               退出
             </button>
          )}
        </header>

        <main className="flex-1">
          {state === 'HOME' && <Home onStart={startQuiz} />}
          {state === 'QUIZ' && <Quiz onComplete={showResult} />}
          {state === 'RESULT' && <Result score={finalScore} onRestart={restart} />}
        </main>

        <footer className="p-6 text-center">
          <p className="text-[10px] text-gray-300 tracking-widest uppercase">
            © 2024 Aesthetic Labs • Minimal Design
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
