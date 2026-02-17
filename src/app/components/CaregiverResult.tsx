import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { calculateResult } from '../data/questions';
import { ArrowLeft, Download } from 'lucide-react';

export function CaregiverResult() {
  const navigate = useNavigate();
  const location = useLocation();
  const [score] = useState(() => location.state?.score || 0);
  const [topic] = useState(() => location.state?.topic);
  
  console.log('CaregiverResult - location.state:', location.state);
  console.log('CaregiverResult - score:', score);
  console.log('CaregiverResult - topic:', topic);
  
  const result = calculateResult(score);

  const handleDownload = () => {
    // Mock download functionality
    alert('V produkční verzi by se zde stáhl PDF sešit.');
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FDF9F3' }}>
      {/* Header */}
      <header className="border-b" style={{ borderColor: '#DED7C9' }}>
        <div className="max-w-5xl mx-auto px-6 py-6">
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

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Analysis Result Box */}
        <div 
          className="p-8 rounded-lg border-2 mb-12"
          style={{ 
            backgroundColor: '#E9F0E6',
            borderColor: '#1A2A3A'
          }}
        >
          <h2 
            className="mb-4"
            style={{ 
              fontFamily: "'Libre Baskerville', serif",
              fontSize: '1.75rem',
              fontWeight: 700,
              color: '#1A2A3A'
            }}
          >
            Výsledek analýzy
          </h2>
          
          <div className="space-y-3">
            <div>
              <span className="text-lg" style={{ color: '#1A2A3A' }}>
                Kategorie: 
              </span>
              <span 
                className="text-lg ml-2"
                style={{ 
                  color: '#1A2A3A',
                  fontWeight: 700
                }}
              >
                {result.category}
              </span>
            </div>
            
            <div>
              <span className="text-lg" style={{ color: '#1A2A3A' }}>
                Skóre: 
              </span>
              <span 
                className="text-lg ml-2"
                style={{ 
                  color: '#1A2A3A',
                  fontWeight: 700
                }}
              >
                {result.score} bodů
              </span>
            </div>
            
            <div 
              className="pt-4 mt-4"
              style={{ borderTop: '1px solid #DED7C9' }}
            >
              <p className="text-lg" style={{ color: '#1A2A3A' }}>
                {result.recommendation}
              </p>
            </div>
          </div>
        </div>

        {/* Workbook Preview */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h1 
              className="mb-6"
              style={{ 
                fontFamily: "'Libre Baskerville', serif",
                fontSize: '2.5rem',
                fontWeight: 700,
                color: '#1A2A3A'
              }}
            >
              Váš doporučený sešit
            </h1>
            
            <div 
              className="p-8 rounded-lg mb-6"
              style={{ 
                backgroundColor: '#ffffff',
                border: '2px solid #DED7C9'
              }}
            >
              <h3 
                className="mb-3"
                style={{ 
                  fontFamily: "'Libre Baskerville', serif",
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: '#1A2A3A'
                }}
              >
                {topic?.label || 'Vybrané téma'}
              </h3>
              <p className="text-lg mb-4" style={{ color: '#1A2A3A' }}>
                Úroveň {result.level} – Přizpůsobeno stupni: {result.category}
              </p>
              <div 
                className="text-5xl mb-4 flex justify-center"
              >
                {topic?.icon}
              </div>
              <p className="text-lg" style={{ color: '#1A2A3A' }}>
                Sešit obsahuje cvičení zaměřená na téma "{topic?.label}" s obtížností přizpůsobenou aktuálnímu stavu.
              </p>
            </div>

            <button
              onClick={handleDownload}
              className="w-full px-8 py-5 rounded text-xl font-semibold transition-all hover:opacity-90 flex items-center justify-center gap-3"
              style={{ 
                backgroundColor: '#8B261D',
                color: '#ffffff',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
            >
              <Download size={24} />
              Stáhnout PDF k tisku
            </button>
          </div>

          {/* Preview Image Area */}
          <div 
            className="rounded-lg overflow-hidden"
            style={{ 
              border: '2px solid #DED7C9',
              backgroundColor: '#ffffff'
            }}
          >
            <div 
              className="aspect-[3/4] flex items-center justify-center"
              style={{ backgroundColor: '#F5F5F0' }}
            >
              <div className="text-center p-8">
                <div className="text-6xl mb-4">{topic?.icon}</div>
                <h3 
                  style={{ 
                    fontFamily: "'Libre Baskerville', serif",
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: '#1A2A3A'
                  }}
                >
                  {topic?.label}
                </h3>
                <p className="text-lg mt-2" style={{ color: '#1A2A3A' }}>
                  Náhled obálky sešitu
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => navigate('/caregiver/topics', { state: { score } })}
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
