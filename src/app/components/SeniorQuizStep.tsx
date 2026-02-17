import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { questions, seniorAnswers } from '../data/questions';
import { ArrowLeft } from 'lucide-react';

export function SeniorQuizStep() {
  const navigate = useNavigate();
  const { step } = useParams<{ step: string }>();
  const currentStep = parseInt(step || '1', 10);
  const currentQuestion = questions[currentStep - 1];
  
  // Store answers in sessionStorage
  const [answers, setAnswers] = useState<Record<number, number>>(() => {
    const stored = sessionStorage.getItem('seniorAnswers');
    return stored ? JSON.parse(stored) : {};
  });

  useEffect(() => {
    sessionStorage.setItem('seniorAnswers', JSON.stringify(answers));
  }, [answers]);

  const handleAnswerSelect = (value: number) => {
    const newAnswers = {
      ...answers,
      [currentQuestion.id]: value
    };
    setAnswers(newAnswers);

    // Auto-advance to next question
    setTimeout(() => {
      if (currentStep < 6) {
        navigate(`/senior/quiz/${currentStep + 1}`);
      } else {
        // Calculate total and go to topic selection
        const totalScore = Object.values(newAnswers).reduce((sum, val) => sum + val, 0);
        navigate('/senior/topics', { state: { score: totalScore } });
      }
    }, 300);
  };

  if (!currentQuestion) {
    navigate('/senior/quiz/1');
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FDF9F3' }}>
      {/* Header */}
      <header className="border-b" style={{ borderColor: '#DED7C9' }}>
        <div className="max-w-3xl mx-auto px-6 py-6">
          <button
            onClick={() => currentStep > 1 ? navigate(`/senior/quiz/${currentStep - 1}`) : navigate('/')}
            className="flex items-center gap-2 text-lg hover:opacity-70 transition-opacity"
            style={{ color: '#1A2A3A' }}
          >
            <ArrowLeft size={20} />
            Zpět
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col max-w-3xl mx-auto px-6 py-12 w-full">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-3">
            <span className="text-lg" style={{ color: '#1A2A3A' }}>
              Otázka {currentStep} z 6
            </span>
            <span className="text-lg" style={{ color: '#1A2A3A' }}>
              {Math.round((currentStep / 6) * 100)}%
            </span>
          </div>
          <div 
            className="w-full h-3 rounded-full overflow-hidden"
            style={{ backgroundColor: '#DED7C9' }}
          >
            <div 
              className="h-full transition-all duration-500"
              style={{ 
                backgroundColor: '#8B261D',
                width: `${(currentStep / 6) * 100}%`
              }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="flex-1 flex flex-col justify-center">
          <h1 
            className="mb-12 text-center"
            style={{ 
              fontFamily: "'Libre Baskerville', serif",
              fontSize: '2rem',
              fontWeight: 700,
              color: '#1A2A3A',
              lineHeight: '1.4'
            }}
          >
            {currentQuestion.seniorText}
          </h1>

          {/* Answer Buttons - Large Vertical Buttons */}
          <div className="space-y-4">
            {seniorAnswers.map((answer) => (
              <button
                key={answer.value}
                onClick={() => handleAnswerSelect(answer.value)}
                className="w-full p-8 rounded-lg border-3 transition-all hover:scale-102 text-left"
                style={{ 
                  backgroundColor: '#ffffff',
                  borderColor: '#1A2A3A',
                  borderWidth: '2px',
                  minHeight: '80px'
                }}
              >
                <span 
                  className="text-2xl block text-center"
                  style={{ 
                    color: '#1A2A3A',
                    fontWeight: 600
                  }}
                >
                  {answer.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
