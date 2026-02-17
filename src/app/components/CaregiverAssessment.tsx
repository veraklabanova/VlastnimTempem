import { useState } from 'react';
import { useNavigate } from 'react-router';
import { questions, answers } from '../data/questions';
import { ArrowLeft } from 'lucide-react';

export function CaregiverAssessment() {
  const navigate = useNavigate();
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});

  const handleAnswerChange = (questionId: number, value: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleSubmit = () => {
    const totalScore = Object.values(selectedAnswers).reduce((sum, val) => sum + val, 0);
    console.log('CaregiverAssessment - selectedAnswers:', selectedAnswers);
    console.log('CaregiverAssessment - totalScore:', totalScore);
    navigate('/caregiver/topics', { state: { score: totalScore } });
  };

  const allAnswered = questions.every(q => selectedAnswers[q.id] !== undefined);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FDF9F3' }}>
      {/* Header */}
      <header className="border-b" style={{ borderColor: '#DED7C9' }}>
        <div className="max-w-4xl mx-auto px-6 py-6">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-lg hover:opacity-70 transition-opacity"
            style={{ color: '#1A2A3A' }}
          >
            <ArrowLeft size={20} />
            Zpět na hlavní stránku
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h1 
            className="mb-4"
            style={{ 
              fontFamily: "'Libre Baskerville', serif",
              fontSize: '2.5rem',
              fontWeight: 700,
              color: '#1A2A3A'
            }}
          >
            Dotazník pro výběr obtížnosti
          </h1>
          <p className="text-xl" style={{ color: '#1A2A3A' }}>
            Odpovězte prosím na 6 otázek o stavu vašeho blízkého. Pomůže nám to nastavit správnou úroveň cvičení.
          </p>
        </div>

        <div className="space-y-10">
          {questions.map((question, index) => (
            <div 
              key={question.id}
              className="p-8 rounded-lg border"
              style={{ 
                backgroundColor: '#ffffff',
                borderColor: '#DED7C9'
              }}
            >
              <div className="mb-6">
                <span 
                  className="inline-block px-3 py-1 rounded-full text-sm mb-3"
                  style={{ 
                    backgroundColor: '#E9F0E6',
                    color: '#1A2A3A',
                    fontWeight: 600
                  }}
                >
                  Otázka {index + 1} z 6
                </span>
                <h3 
                  className="text-xl"
                  style={{ 
                    fontFamily: "'Libre Baskerville', serif",
                    fontWeight: 700,
                    color: '#1A2A3A'
                  }}
                >
                  {question.caregiverText}
                </h3>
              </div>

              <div className="space-y-3">
                {answers.map((answer) => (
                  <label
                    key={answer.value}
                    className="flex items-center gap-4 p-4 rounded border-2 cursor-pointer transition-all hover:border-opacity-60"
                    style={{ 
                      backgroundColor: selectedAnswers[question.id] === answer.value ? '#E9F0E6' : '#FDF9F3',
                      borderColor: selectedAnswers[question.id] === answer.value ? '#1A2A3A' : '#DED7C9'
                    }}
                  >
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      value={answer.value}
                      checked={selectedAnswers[question.id] === answer.value}
                      onChange={() => handleAnswerChange(question.id, answer.value)}
                      className="w-5 h-5"
                      style={{ accentColor: '#8B261D' }}
                    />
                    <span className="text-lg" style={{ color: '#1A2A3A' }}>
                      {answer.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            onClick={handleSubmit}
            disabled={!allAnswered}
            className="px-12 py-5 rounded text-xl font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90"
            style={{ 
              backgroundColor: '#8B261D',
              color: '#ffffff',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}
          >
            Vyhodnotit a vybrat téma
          </button>
        </div>
      </main>
    </div>
  );
}
