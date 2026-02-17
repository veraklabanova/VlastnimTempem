import { useNavigate } from 'react-router';
import { BookOpen, Heart } from 'lucide-react';

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FDF9F3' }}>
      {/* Header */}
      <header className="border-b" style={{ 
        borderColor: '#DED7C9',
        boxShadow: '0 2px 8px rgba(26, 42, 58, 0.05)'
      }}>
        <div className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ 
                backgroundColor: '#1A2A3A',
                boxShadow: '0 4px 12px rgba(26, 42, 58, 0.2)'
              }}
            >
              <BookOpen size={24} style={{ color: '#FDF9F3' }} />
            </div>
            <h1 className="text-3xl" style={{ 
              fontFamily: "'Libre Baskerville', serif",
              color: '#1A2A3A',
              fontWeight: 700,
              letterSpacing: '0.02em'
            }}>
              Vlastním tempem
            </h1>
          </div>
          <nav className="flex gap-8">
            <a 
              href="#o-projektu" 
              className="text-lg hover:opacity-70 transition-opacity"
              style={{ color: '#1A2A3A' }}
            >
              O projektu
            </a>
            <a 
              href="#kontakt" 
              className="text-lg hover:opacity-70 transition-opacity"
              style={{ color: '#1A2A3A' }}
            >
              Kontakt
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-20">
          <div 
            className="inline-block px-6 py-2 rounded-full mb-6"
            style={{ 
              backgroundColor: '#ffffff',
              border: '1px solid #DED7C9'
            }}
          >
            <p className="text-lg" style={{ 
              color: '#8B261D',
              fontFamily: "'Libre Baskerville', serif",
              fontWeight: 600
            }}>
              V2.0
            </p>
          </div>
          <h1 className="mb-6" style={{ 
            fontFamily: "'Libre Baskerville', serif",
            fontSize: '3.5rem',
            fontWeight: 700,
            color: '#1A2A3A',
            lineHeight: '1.2',
            letterSpacing: '0.01em'
          }}>
            Trénink paměti.<br />Vlastním tempem.
          </h1>
          <p className="text-2xl max-w-3xl mx-auto" style={{ 
            color: '#1A2A3A',
            fontFamily: "'Libre Baskerville', serif",
            fontStyle: 'italic',
            opacity: 0.8
          }}>
            Pracovní sešity pro důstojné procvičování hlavy.
          </p>
        </div>

        {/* Decision Fork - Two Large Cards */}
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Card A - For Senior (Dominant) */}
          <button
            onClick={() => navigate('/senior/quiz/1')}
            className="group relative p-12 rounded-xl transition-all hover:scale-105 text-left"
            style={{ 
              backgroundColor: '#ffffff',
              border: '3px solid #1A2A3A',
              boxShadow: '0 8px 24px rgba(26, 42, 58, 0.15)'
            }}
          >
            <div className="flex flex-col items-center text-center gap-6">
              <div 
                className="w-28 h-28 rounded-full flex items-center justify-center"
                style={{ 
                  backgroundColor: '#1A2A3A',
                  boxShadow: '0 4px 16px rgba(26, 42, 58, 0.3)'
                }}
              >
                <BookOpen size={52} style={{ color: '#FDF9F3' }} />
              </div>
              
              <div>
                <h2 
                  className="mb-4"
                  style={{ 
                    fontFamily: "'Libre Baskerville', serif",
                    fontSize: '2.25rem',
                    fontWeight: 700,
                    color: '#1A2A3A',
                    letterSpacing: '0.03em'
                  }}
                >
                  CHCI CVIČIT
                </h2>
                <p 
                  className="text-xl leading-relaxed"
                  style={{ color: '#1A2A3A', opacity: 0.8 }}
                >
                  Otevřít sešit a začít luštit.
                </p>
              </div>
            </div>
          </button>

          {/* Card B - For Caregiver (Secondary) */}
          <button
            onClick={() => navigate('/caregiver/assessment')}
            className="group relative p-12 rounded-xl transition-all hover:scale-105 text-left"
            style={{ 
              backgroundColor: '#ffffff',
              border: '3px solid #8B261D',
              boxShadow: '0 8px 24px rgba(139, 38, 29, 0.15)'
            }}
          >
            <div className="flex flex-col items-center text-center gap-6">
              <div 
                className="w-28 h-28 rounded-full flex items-center justify-center"
                style={{ 
                  backgroundColor: '#8B261D',
                  boxShadow: '0 4px 16px rgba(139, 38, 29, 0.3)'
                }}
              >
                <Heart size={52} style={{ color: '#FDF9F3' }} />
              </div>
              
              <div>
                <h2 
                  className="mb-4"
                  style={{ 
                    fontFamily: "'Libre Baskerville', serif",
                    fontSize: '2.25rem',
                    fontWeight: 700,
                    color: '#1A2A3A',
                    letterSpacing: '0.03em'
                  }}
                >
                  JSEM PEČUJÍCÍ
                </h2>
                <p 
                  className="text-xl leading-relaxed"
                  style={{ color: '#1A2A3A', opacity: 0.8 }}
                >
                  Vybrat a vytisknout sešit pro mého blízkého.
                </p>
              </div>
            </div>
          </button>
        </div>
      </main>
    </div>
  );
}
