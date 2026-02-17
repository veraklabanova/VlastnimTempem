import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { topics } from '../data/questions';
import { ArrowLeft } from 'lucide-react';

export function SeniorTopicSelection() {
  const navigate = useNavigate();
  const location = useLocation();
  const [score] = useState(() => location.state?.score || 0);

  const handleTopicSelect = (topicId: string) => {
    navigate('/senior/result', { 
      state: { 
        score, 
        topicId
      } 
    });
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FDF9F3' }}>
      {/* Header */}
      <header className="border-b" style={{ borderColor: '#DED7C9' }}>
        <div className="max-w-4xl mx-auto px-6 py-6">
          <button
            onClick={() => navigate('/senior/quiz/6')}
            className="flex items-center gap-2 text-lg hover:opacity-70 transition-opacity"
            style={{ color: '#1A2A3A' }}
          >
            <ArrowLeft size={20} />
            Zpět
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-12 text-center">
          <h1 
            className="mb-4"
            style={{ 
              fontFamily: "'Libre Baskerville', serif",
              fontSize: '2.5rem',
              fontWeight: 700,
              color: '#1A2A3A'
            }}
          >
            O čem si chcete číst?
          </h1>
          <p className="text-xl" style={{ color: '#1A2A3A' }}>
            Vyberte si téma, které vás zajímá.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {topics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => handleTopicSelect(topic.id)}
              className="p-12 rounded-lg border-3 transition-all hover:scale-105"
              style={{ 
                backgroundColor: '#E9F0E6',
                borderColor: '#1A2A3A',
                borderWidth: '3px'
              }}
            >
              <div className="flex flex-col items-center text-center gap-6">
                <div 
                  className="w-24 h-24 rounded-full flex items-center justify-center text-6xl"
                  style={{ backgroundColor: '#ffffff' }}
                >
                  {topic.icon}
                </div>
                <h3 
                  className="text-2xl"
                  style={{ 
                    fontFamily: "'Libre Baskerville', serif",
                    fontWeight: 700,
                    color: '#1A2A3A'
                  }}
                >
                  {topic.label}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
