import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { topics } from '../data/questions';
import { ArrowLeft } from 'lucide-react';

export function CaregiverTopicSelection() {
  const navigate = useNavigate();
  const location = useLocation();
  const [score] = useState(() => location.state?.score || 0);
  const [selectedTopic, setSelectedTopic] = useState<string>('');
  
  console.log('CaregiverTopicSelection - location.state:', location.state);
  console.log('CaregiverTopicSelection - score:', score);

  const handleTopicSelect = (topicId: string) => {
    setSelectedTopic(topicId);
  };

  const handleContinue = () => {
    if (selectedTopic) {
      console.log('CaregiverTopicSelection - handleContinue - score:', score);
      navigate('/caregiver/result', { 
        state: { 
          score, 
          topic: topics.find(t => t.id === selectedTopic)
        } 
      });
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FDF9F3' }}>
      {/* Header */}
      <header className="border-b" style={{ borderColor: '#DED7C9' }}>
        <div className="max-w-4xl mx-auto px-6 py-6">
          <button
            onClick={() => navigate(-1)}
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
            Co by ji/ho dnes potěšilo?
          </h1>
          <p className="text-xl" style={{ color: '#1A2A3A' }}>
            Vyberte téma, které vaše blízké zaujme.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {topics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => handleTopicSelect(topic.id)}
              className="p-10 rounded-lg border-3 transition-all hover:scale-105"
              style={{ 
                backgroundColor: selectedTopic === topic.id ? '#E9F0E6' : '#ffffff',
                borderColor: selectedTopic === topic.id ? '#1A2A3A' : '#DED7C9',
                borderWidth: selectedTopic === topic.id ? '3px' : '2px'
              }}
            >
              <div className="flex flex-col items-center text-center gap-4">
                <div 
                  className="w-20 h-20 rounded-full flex items-center justify-center text-5xl"
                  style={{ backgroundColor: '#FDF9F3' }}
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

        <div className="flex justify-center">
          <button
            onClick={handleContinue}
            disabled={!selectedTopic}
            className="px-12 py-5 rounded text-xl font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90"
            style={{ 
              backgroundColor: '#8B261D',
              color: '#ffffff',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}
          >
            Zobrazit doporučený sešit
          </button>
        </div>
      </main>
    </div>
  );
}
