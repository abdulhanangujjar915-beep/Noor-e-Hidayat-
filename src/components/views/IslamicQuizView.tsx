import React, { useState, useEffect, useMemo } from 'react';
import {
  Award,
  CheckCircle2,
  XCircle,
  Play,
  RotateCcw,
  Trophy,
  BookOpen,
  Sparkles,
  ArrowRight,
  History
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import {
  ISLAMIC_QUIZ_QUESTIONS,
  QUIZ_CATEGORIES,
  QuizCategory,
  QuizQuestion
} from '../../data/quizData';

interface QuizHistoryEntry {
  id: string;
  date: string;
  category: QuizCategory;
  score: number;
  total: number;
  percentage: number;
}

const QUIZ_HISTORY_KEY = 'noor_quiz_scores_v1';

export const IslamicQuizView: React.FC = () => {
  const { language, showToast } = useApp();
  const { currentTheme } = useTheme();

  const [selectedCategory, setSelectedCategory] = useState<QuizCategory>('all');
  const [questionLimit, setQuestionLimit] = useState<number>(10);
  const [quizPhase, setQuizPhase] = useState<'setup' | 'playing' | 'result'>('setup');

  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);

  const [history, setHistory] = useState<QuizHistoryEntry[]>(() => {
    try {
      const raw = localStorage.getItem(QUIZ_HISTORY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(QUIZ_HISTORY_KEY, JSON.stringify(history));
    } catch {
      // ignore storage errors
    }
  }, [history]);

  const availableCount = useMemo(() => {
    if (selectedCategory === 'all') return ISLAMIC_QUIZ_QUESTIONS.length;
    return ISLAMIC_QUIZ_QUESTIONS.filter((q) => q.category === selectedCategory).length;
  }, [selectedCategory]);

  const bestScorePercent = useMemo(() => {
    if (history.length === 0) return 0;
    return Math.max(...history.map((h) => h.percentage));
  }, [history]);

  const startQuiz = () => {
    const pool =
      selectedCategory === 'all'
        ? [...ISLAMIC_QUIZ_QUESTIONS]
        : ISLAMIC_QUIZ_QUESTIONS.filter((q) => q.category === selectedCategory);

    // Shuffle Fisher-Yates
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    const chosen = pool.slice(0, Math.min(questionLimit, pool.length));
    setSessionQuestions(chosen);
    setCurrentIdx(0);
    setSelectedOption(null);
    setUserAnswers([]);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setQuizPhase('playing');
  };

  const currentQuestion = sessionQuestions[currentIdx];

  const handleSelectOption = (optionIdx: number) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(optionIdx);
    const isCorrect = optionIdx === currentQuestion.correctIndex;

    setUserAnswers((prev) => [...prev, optionIdx]);

    if (isCorrect) {
      setScore((s) => s + 1);
      setStreak((st) => {
        const nextSt = st + 1;
        setBestStreak((b) => Math.max(b, nextSt));
        return nextSt;
      });
    } else {
      setStreak(0);
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < sessionQuestions.length) {
      setCurrentIdx((idx) => idx + 1);
      setSelectedOption(null);
    } else {
      // Finish quiz and save score
      const total = sessionQuestions.length;
      const pct = Math.round((score / total) * 100);
      const entry: QuizHistoryEntry = {
        id: `qz_${Date.now()}`,
        date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }),
        category: selectedCategory,
        score,
        total,
        percentage: pct
      };
      setHistory((prev) => [entry, ...prev].slice(0, 10));
      setQuizPhase('result');

      if (pct >= 70) {
        confetti({
          particleCount: 70,
          spread: 70,
          origin: { y: 0.65 }
        });
        showToast(language === 'ur' ? `ماشاء اللہ! آپ نے ${pct}% اسکور حاصل کیا۔` : `MashaAllah! You scored ${pct}%!`);
      }
    }
  };

  return (
    <div className="space-y-7 pb-20">
      {/* Header Banner */}
      <div
        className="islamic-pattern-hero rounded-3xl p-5 sm:p-6 border shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 overflow-hidden"
        style={{ borderColor: currentTheme.borderColor }}
      >
        <div className="flex items-start gap-3">
          <div className="p-3 rounded-2xl text-white shadow-sm flex-shrink-0" style={{ backgroundColor: currentTheme.primary, boxShadow: '0 0 0 2px rgba(201, 164, 76, 0.4)' }}>
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h2 className={`font-black text-[#174C3A] ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'ur' ? 'اسلامی معلومات کوئز (سوالات و اسکور)' : 'Islamic Knowledge Quiz & Scoring'}
            </h2>
            <p className={`text-body text-[#333333] mt-1 ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'ur'
                ? 'قرآن، صحیح احادیث، سیرت النبی ﷺ، انبیاءؑ اور عبادات سے متعلق مستند سوالات اور فوری وضاحت۔'
                : 'Test your knowledge of Quran, Sahih Hadith, Seerah, Prophets, and Fiqh with verified references.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="noor-card px-4 py-2 text-center" style={{ borderColor: 'rgba(201, 164, 76, 0.5)' }}>
            <span className="small-label font-bold text-[#7A5810] block">
              {language === 'ur' ? 'بہترین اسکور' : 'Best Score'}
            </span>
            <span className="text-lg font-black font-mono tabular-nums" style={{ color: currentTheme.primary }}>
              {bestScorePercent}%
            </span>
          </div>
          <div className="noor-card px-4 py-2 text-center">
            <span className="small-label font-bold text-[#333333] block">
              {language === 'ur' ? 'مکمل کوئز' : 'Completed'}
            </span>
            <span className="text-lg font-black text-[#26364A] font-mono tabular-nums">{history.length}</span>
          </div>
        </div>
      </div>

      {/* PHASE 1: SETUP SCREEN */}
      {quizPhase === 'setup' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 noor-card p-5 sm:p-7 space-y-5">
            <div className="space-y-2.5">
              <h3 className={`font-black text-[#1D5945] ${language === 'ur' ? 'font-urdu' : ''}`}>
                {language === 'ur' ? '1. کوئز کا موضوع منتخب کریں:' : '1. Choose Quiz Category:'}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {QUIZ_CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`p-3 rounded-2xl border btn-text transition-all cursor-pointer ${
                        isActive ? 'btn-primary-noor' : 'btn-secondary-noor'
                      }`}
                      style={{
                        backgroundColor: isActive ? currentTheme.primary : undefined,
                        borderColor: isActive ? currentTheme.primary : currentTheme.borderColor
                      }}
                    >
                      {language === 'ur' ? cat.labelUrdu : cat.labelEn}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className={`font-black text-[#1D5945] ${language === 'ur' ? 'font-urdu' : ''}`}>
                {language === 'ur' ? '2. سوالات کی تعداد:' : '2. Number of Questions:'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {[5, 10, 15, 25].map((num) => {
                  const disabled = num > availableCount && availableCount < 5 ? false : false;
                  const effectiveMax = Math.min(num, availableCount);
                  const isSelected = questionLimit === num;
                  return (
                    <button
                      key={num}
                      disabled={disabled}
                      onClick={() => setQuestionLimit(num)}
                      className={`px-4 py-2.5 rounded-2xl border btn-text transition-all cursor-pointer ${
                        isSelected ? 'btn-primary-noor' : 'btn-secondary-noor'
                      }`}
                      style={{
                        backgroundColor: isSelected ? currentTheme.primary : undefined,
                        borderColor: isSelected ? currentTheme.primary : currentTheme.borderColor
                      }}
                    >
                      {effectiveMax} {language === 'ur' ? 'سوالات' : 'Questions'}
                    </button>
                  );
                })}
              </div>
              <p className="small-label text-[#333333]">
                {language === 'ur'
                  ? `اس موضوع میں دستیاب کل مستند سوالات: ${availableCount}`
                  : `Available verified questions in this category: ${availableCount}`}
              </p>
            </div>

            <button
              onClick={startQuiz}
              className="w-full py-3.5 rounded-2xl font-black btn-primary-noor btn-text flex items-center justify-center gap-2 cursor-pointer"
              style={{ backgroundColor: currentTheme.primary }}
            >
              <Play className="w-5 h-5 fill-white" />
              <span>{language === 'ur' ? 'کوئز شروع کریں' : 'Start Islamic Quiz'}</span>
            </button>
          </div>

          {/* Past Scores History */}
          <div className="lg:col-span-5 noor-card p-5 sm:p-6 space-y-3">
            <h3 className={`font-black text-[#C49A45] flex items-center gap-2 ${language === 'ur' ? 'font-urdu' : ''}`}>
              <History className="w-4 h-4 flex-shrink-0" style={{ color: currentTheme.primary }} />
              <span>{language === 'ur' ? 'گزشتہ نتائج و اسکور' : 'Recent Quiz Scores'}</span>
            </h3>

            {history.length === 0 ? (
              <div className="py-8 text-center space-y-2">
                <Trophy className="w-10 h-10 text-[#C9A44C] mx-auto" />
                <p className={`text-body text-[#333333] ${language === 'ur' ? 'font-urdu' : ''}`}>
                  {language === 'ur'
                    ? 'کوئز مکمل کرنے کے بعد آپ کے تمام اسکور یہاں محفوظ ہوں گے۔'
                    : 'Your quiz scores will be saved here after your first attempt.'}
                </p>
              </div>
            ) : (
              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {history.map((h) => {
                  const catInfo = QUIZ_CATEGORIES.find((c) => c.id === h.category);
                  return (
                    <div
                      key={h.id}
                      className="p-3 rounded-2xl bg-[#FBF8F1] border flex items-center justify-between gap-2"
                      style={{ borderColor: currentTheme.borderColor }}
                    >
                      <div>
                        <span className="text-body font-black text-[#26364A] block">
                          {language === 'ur' ? catInfo?.labelUrdu : catInfo?.labelEn}
                        </span>
                        <span className="small-label text-[#333333]">{h.date}</span>
                      </div>
                      <div className="text-right">
                        <span
                          className={`text-body font-black font-mono tabular-nums block ${
                            h.percentage >= 70 ? 'text-[#087F5B]' : 'text-[#7A5810]'
                          }`}
                        >
                          {h.score}/{h.total} ({h.percentage}%)
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* PHASE 2: ACTIVE QUESTION */}
      {quizPhase === 'playing' && currentQuestion && (
        <div className="noor-card p-5 sm:p-7 space-y-5 max-w-3xl mx-auto">
          {/* Progress Bar & Live Score */}
          <div className="space-y-2">
            <div className="flex items-center justify-between small-label font-bold text-[#333333]">
              <span className="tabular-nums">
                {language === 'ur'
                  ? `سوال ${currentIdx + 1} از ${sessionQuestions.length}`
                  : `Question ${currentIdx + 1} of ${sessionQuestions.length}`}
              </span>
              <div className="flex items-center gap-3">
                {streak >= 2 && (
                  <span className="px-2.5 py-0.5 rounded-full gold-pill font-bold flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#C9A44C]" />
                    {streak} {language === 'ur' ? 'مسلسل درست' : 'Streak'}
                  </span>
                )}
                <span className="tabular-nums" style={{ color: currentTheme.primary }}>
                  {language === 'ur' ? `اسکور: ${score}` : `Score: ${score}`}
                </span>
              </div>
            </div>
            <div className="w-full h-2 rounded-full bg-[#EDF4F0] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${((currentIdx + 1) / sessionQuestions.length) * 100}%`,
                  backgroundColor: currentTheme.primary
                }}
              />
            </div>
          </div>

          {/* Question Text */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#FBF8F1] border" style={{ borderColor: currentTheme.borderColor }}>
            <span className="small-label font-bold uppercase tracking-wider block mb-1.5" style={{ color: currentTheme.primary }}>
              {language === 'ur'
                ? QUIZ_CATEGORIES.find((c) => c.id === currentQuestion.category)?.labelUrdu
                : QUIZ_CATEGORIES.find((c) => c.id === currentQuestion.category)?.labelEn}
            </span>
            <h3
              className={`font-black text-[#1D5945] ${language === 'ur' ? 'font-urdu' : ''}`}
              dir={language === 'ur' ? 'rtl' : 'ltr'}
            >
              {language === 'ur' ? currentQuestion.questionUrdu : currentQuestion.questionEn}
            </h3>
          </div>

          {/* Options */}
          <div className="space-y-2.5">
            {(language === 'ur' ? currentQuestion.optionsUrdu : currentQuestion.optionsEn).map((opt, idx) => {
              const isAnswered = selectedOption !== null;
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQuestion.correctIndex;

              let btnClass = 'bg-white hover:bg-[#FBF8F1] border-[#E6DFD1] text-[#26364A]';
              if (isAnswered) {
                if (isCorrect) {
                  btnClass = 'bg-[#EDF4F0] border-[#087F5B] text-[#26364A] ring-1 ring-[#087F5B]';
                } else if (isSelected) {
                  btnClass = 'bg-rose-50 border-rose-500 text-rose-950';
                } else {
                  btnClass = 'bg-[#FBF8F1] border-[#E6DFD1] text-[#333333]/70';
                }
              }

              return (
                <button
                  key={idx}
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full p-3.5 sm:p-4 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all cursor-pointer disabled:cursor-default ${btnClass}`}
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <span className="w-7 h-7 rounded-xl bg-[#FBF8F1] border border-[#E6DFD1] text-[#26364A] font-bold small-label flex items-center justify-center flex-shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className={`text-body font-bold ${language === 'ur' ? 'font-urdu text-right flex-1' : ''}`} dir={language === 'ur' ? 'rtl' : 'ltr'}>
                      {opt}
                    </span>
                  </div>
                  {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 text-[#087F5B] flex-shrink-0" />}
                  {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Instant Scholarly Explanation */}
          {selectedOption !== null && (
            <div className="p-4 rounded-2xl bg-[#EDF4F0] border border-[#087F5B]/30 space-y-2 animate-in fade-in duration-150">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-body font-black text-[#26364A] flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-[#087F5B]" />
                  {selectedOption === currentQuestion.correctIndex
                    ? language === 'ur'
                      ? 'ماشاء اللہ! درست جواب'
                      : 'Correct Answer!'
                    : language === 'ur'
                    ? 'درست وضاحت:'
                    : 'Correct Explanation:'}
                </span>
                <span className="small-label font-bold px-2.5 py-0.5 rounded-full gold-pill">
                  {currentQuestion.reference}
                </span>
              </div>
              <p className={language === 'ur' ? 'urdu-translation text-[#26364A] text-right' : 'text-body text-[#26364A]'} dir={language === 'ur' ? 'rtl' : 'ltr'}>
                {language === 'ur' ? currentQuestion.explanationUrdu : currentQuestion.explanationEn}
              </p>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleNextQuestion}
                  className="px-5 py-2.5 rounded-xl btn-primary-noor btn-text flex items-center gap-2 cursor-pointer"
                  style={{ backgroundColor: currentTheme.primary }}
                >
                  <span>
                    {currentIdx + 1 < sessionQuestions.length
                      ? language === 'ur'
                        ? 'اگلا سوال'
                        : 'Next Question'
                      : language === 'ur'
                      ? 'نتیجہ دیکھیں'
                      : 'View Final Results'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* PHASE 3: RESULT & REVIEW */}
      {quizPhase === 'result' && (
        <div className="space-y-6 max-w-3xl mx-auto">
          <div className="noor-card islamic-pattern-hero p-6 sm:p-8 text-center space-y-4 overflow-hidden">
            <div className="w-16 h-16 rounded-3xl gold-pill flex items-center justify-center mx-auto">
              <Trophy className="w-9 h-9 text-[#C9A44C]" />
            </div>

            <div>
              <h3 className={`font-black text-[#1D5945] ${language === 'ur' ? 'font-urdu' : ''}`}>
                {Math.round((score / sessionQuestions.length) * 100)}% —{' '}
                {score / sessionQuestions.length >= 0.7
                  ? language === 'ur'
                    ? 'شاندار کارکردگی!'
                    : 'Excellent Knowledge!'
                  : language === 'ur'
                  ? 'اچھی کوشش، مزید مطالعہ کریں!'
                  : 'Good Effort, Keep Learning!'}
              </h3>
              <p className={`text-body text-[#333333] mt-1 ${language === 'ur' ? 'font-urdu' : ''}`}>
                {language === 'ur'
                  ? `آپ نے ${sessionQuestions.length} میں سے ${score} سوالات درست حل کیے • بہترین سلسلہ: ${bestStreak}`
                  : `You answered ${score} out of ${sessionQuestions.length} correctly • Best streak: ${bestStreak}`}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={startQuiz}
                className="px-5 py-2.5 rounded-xl btn-primary-noor btn-text flex items-center gap-2 cursor-pointer"
                style={{ backgroundColor: currentTheme.primary }}
              >
                <RotateCcw className="w-4 h-4" />
                <span>{language === 'ur' ? 'دوبارہ کوئز کھیلیں' : 'Play Again'}</span>
              </button>
              <button
                onClick={() => setQuizPhase('setup')}
                className="px-5 py-2.5 rounded-xl btn-secondary-noor btn-text cursor-pointer"
              >
                {language === 'ur' ? 'موضوع تبدیل کریں' : 'Change Topic'}
              </button>
            </div>
          </div>

          {/* Answer Review List */}
          <div className="noor-card p-5 sm:p-6 space-y-3">
            <h4 className={`font-black text-[#243447] ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'ur' ? 'جوابات کا مکمل جائزہ:' : 'Answer Review:'}
            </h4>
            <div className="space-y-3">
              {sessionQuestions.map((q, i) => {
                const userAns = userAnswers[i];
                const isCorrect = userAns === q.correctIndex;
                const opts = language === 'ur' ? q.optionsUrdu : q.optionsEn;
                return (
                  <div
                    key={q.id}
                    className={`p-4 rounded-2xl border space-y-2 ${
                      isCorrect ? 'bg-[#EDF4F0]/65 border-[#087F5B]/30' : 'bg-rose-50/50 border-rose-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className={`text-body font-black text-[#26364A] ${language === 'ur' ? 'font-urdu' : ''}`}>
                        {i + 1}. {language === 'ur' ? q.questionUrdu : q.questionEn}
                      </p>
                      {isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-[#087F5B] flex-shrink-0" />
                      ) : (
                        <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-body text-[#26364A]">
                      <span className="font-bold">{language === 'ur' ? 'درست جواب:' : 'Correct Answer:'}</span>{' '}
                      <span className="text-[#087F5B] font-bold">{opts[q.correctIndex]}</span>
                      {!isCorrect && userAns !== undefined && (
                        <span className="text-rose-700 ml-2">
                          ({language === 'ur' ? 'آپ کا جواب:' : 'Your answer:'} {opts[userAns]})
                        </span>
                      )}
                    </p>
                    <p className={language === 'ur' ? 'urdu-translation text-[#333333] text-right' : 'small-label text-[#333333]'} dir={language === 'ur' ? 'rtl' : 'ltr'}>
                      {language === 'ur' ? q.explanationUrdu : q.explanationEn} ({q.reference})
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
