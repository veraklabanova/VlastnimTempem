import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { topics } from '../data/questions';

export function SeniorResult() {
  const navigate = useNavigate();
  const location = useLocation();
  const [topicId] = useState(() => location.state?.topicId);
  const topic = topics.find(t => t.id === topicId);
  
  console.log('SeniorResult - location.state:', location.state);
  console.log('SeniorResult - topicId:', topicId);
  console.log('SeniorResult - topic:', topic);

  const handleOpenWorkbook = () => {
    // Mock opening workbook functionality
    alert('V produkční verzi by se zde otevřel interaktivní sešit.');
  };

  const handleSelectDifferentTopic = () => {
    const score = location.state?.score || 0;
    navigate('/senior/topics', { state: { score }, replace: true });
  };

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
        {/* Success Message - NO SCORE SHOWN */}
        <div className="text-center mb-12">
          <div 
            className="inline-block p-4 rounded-full mb-6"
            style={{ backgroundColor: '#E9F0E6' }}
          >
            <div className="text-6xl">✓</div>
          </div>
          
          <h1 
            className="mb-4"
            style={{ 
              fontFamily: "'Libre Baskerville', serif",
              fontSize: '2.5rem',
              fontWeight: 700,
              color: '#1A2A3A'
            }}
          >
            Váš sešit je připraven.
          </h1>
          
          <p className="text-2xl mb-2" style={{ color: '#1A2A3A' }}>
            Vybrali jsme pro vás cvičení, které vám půjde.
          </p>
          <p className="text-xl" style={{ color: '#1A2A3A', opacity: 0.8 }}>
            {topic?.label 
              ? `Můžete se těšit na téma ${topic.label}.`
              : 'Můžete se těšit na cvičení.'}
          </p>
        </div>

        {/* Workbook Preview */}
        <div 
          className="p-12 rounded-lg mb-8"
          style={{ 
            backgroundColor: '#ffffff',
            border: '3px solid #1A2A3A'
          }}
        >
          <div className="flex flex-col items-center text-center">
            <div 
              className="w-32 h-32 rounded-full flex items-center justify-center text-7xl mb-6"
              style={{ backgroundColor: '#E9F0E6' }}
            >
              {topic?.icon}
            </div>
            
            <h2 
              className="mb-4"
              style={{ 
                fontFamily: "'Libre Baskerville', serif",
                fontSize: '2rem',
                fontWeight: 700,
                color: '#1A2A3A'
              }}
            >
              {topic?.label}
            </h2>
            
            <p className="text-xl mb-8" style={{ color: '#1A2A3A' }}>
              Sešit s cvičeními připravený právě pro vás
            </p>

            {/* Large Preview Area */}
            <div 
              className="w-full max-w-md aspect-[3/4] rounded-lg flex items-center justify-center mb-6"
              style={{ 
                backgroundColor: '#F5F5F0',
                border: '2px solid #DED7C9'
              }}
            >
              <div className="text-center p-8">
                <div className="text-8xl mb-4">{topic?.icon}</div>
                <h3 
                  style={{ 
                    fontFamily: "'Libre Baskerville', serif",
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: '#1A2A3A'
                  }}
                >
                  Náhled sešitu
                </h3>
              </div>
            </div>
          </div>
        </div>

        {/* Main Action Button */}
        <div className="flex flex-col items-center gap-6">
          <button
            onClick={handleOpenWorkbook}
            className="w-full max-w-md px-12 py-6 rounded text-2xl font-semibold transition-all hover:opacity-90"
            style={{ 
              backgroundColor: '#8B261D',
              color: '#ffffff',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}
          >
            OTEVŘÍT SEŠIT
          </button>

          <button
            onClick={handleSelectDifferentTopic}
            className="text-lg hover:opacity-70 transition-opacity"
            style={{ 
              color: '#B28A44',
              textDecoration: 'underline'
            }}
          >
            Vybrat jiné téma
          </button>
        </div>
      </main>
    </div>
  );
}
