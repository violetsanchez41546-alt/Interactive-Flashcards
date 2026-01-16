import React, { useState, useEffect } from 'react';

const flashcardsData = [
  // Día 1
  { day: 1, word: 'Climate', pronunciation: '/ˈklaɪmət/', translation: 'Clima', example: 'I study climate change in Tlaxcala' },
  { day: 1, word: 'Rain', pronunciation: '/reɪn/', translation: 'Lluvia', example: 'Rain is necessary for crops' },
  { day: 1, word: 'Temperature', pronunciation: '/ˈtemprətʃər/', translation: 'Temperatura', example: 'Temperature is rising' },
  { day: 1, word: 'Crop', pronunciation: '/krɑːp/', translation: 'Cultivo', example: 'Maize is an important crop' },
  { day: 1, word: 'Maize', pronunciation: '/meɪz/', translation: 'Maíz', example: 'I research maize production' },
  { day: 1, word: 'Farm', pronunciation: '/fɑːrm/', translation: 'Granja', example: 'Farmers work on the farm' },
  { day: 1, word: 'Farmer', pronunciation: '/ˈfɑːrmər/', translation: 'Agricultor/a', example: 'Farmers are vulnerable to climate change' },
  { day: 1, word: 'Risk', pronunciation: '/rɪsk/', translation: 'Riesgo', example: 'Climate variability creates risk' },
  { day: 1, word: 'Study', pronunciation: '/ˈstʌdi/', translation: 'Estudiar / Estudio', example: 'I study agriculture' },
  { day: 1, word: 'Research', pronunciation: '/rɪˈsɜːrtʃ/', translation: 'Investigación / Investigar', example: 'I do research on climate' },
  // Día 2
  { day: 2, word: 'Work', pronunciation: '/wɜːrk/', translation: 'Trabajar / Trabajo', example: 'I work in agriculture' },
  { day: 2, word: 'Analyze', pronunciation: '/ˈænəlaɪz/', translation: 'Analizar', example: 'I analyze soil samples' },
  { day: 2, word: 'Measure', pronunciation: '/ˈmeʒər/', translation: 'Medir', example: 'I measure temperature' },
  { day: 2, word: 'Data', pronunciation: '/ˈdeɪtə/', translation: 'Datos', example: 'I analyze the data' },
  { day: 2, word: 'Sample', pronunciation: '/ˈsæmpl/', translation: 'Muestra', example: 'He collects soil samples' },
  { day: 2, word: 'Result', pronunciation: '/rɪˈzʌlt/', translation: 'Resultado', example: 'The results are important' },
  { day: 2, word: 'Change', pronunciation: '/tʃeɪndʒ/', translation: 'Cambio', example: 'Climate change affects farmers' },
  { day: 2, word: 'Growth', pronunciation: '/ɡroʊθ/', translation: 'Crecimiento', example: 'We measure crop growth' },
  { day: 2, word: 'Important', pronunciation: '/ɪmˈpɔːrtənt/', translation: 'Importante', example: 'Research is important' },
  { day: 2, word: 'Soil', pronunciation: '/sɔɪl/', translation: 'Suelo', example: 'Soil quality affects crops' }
];

export default function Flashcards() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [filter, setFilter] = useState('all');
  const [reviewed, setReviewed] = useState(new Set());
  const [cards, setCards] = useState(flashcardsData);

  const filteredCards = filter === 'all' 
    ? cards 
    : cards.filter(card => card.day === parseInt(filter));

  const currentCard = filteredCards[currentIndex];

  useEffect(() => {
    setReviewed(prev => new Set([...prev, currentIndex]));
  }, [currentIndex]);

  const handleFlip = () => setIsFlipped(!isFlipped);
  
  const handleNext = () => {
    if (currentIndex < filteredCards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };
  
  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleShuffle = () => {
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
    setReviewed(new Set());
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setReviewed(new Set());
    setCards(flashcardsData);
  };

  const handleFilter = (newFilter) => {
    setFilter(newFilter);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrevious();
      if (e.key === ' ') {
        e.preventDefault();
        handleFlip();
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentIndex, filteredCards.length]);

  const progress = ((currentIndex + 1) / filteredCards.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center text-white mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-2 drop-shadow-lg">📚 Flashcards Interactivas</h1>
          <p className="text-xl opacity-90">Vocabulario Días 1 y 2</p>
        </div>

        {/* Instructions */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 mb-6 text-white text-center">
          <p className="text-sm sm:text-base">Haz clic en la tarjeta para voltearla. Usa las flechas ← → para navegar.</p>
        </div>

        {/* Stats */}
        <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 mb-6 flex justify-around text-white">
          <div className="text-center">
            <div className="text-3xl font-bold">{currentIndex + 1}</div>
            <div className="text-sm opacity-90">Actual</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">{filteredCards.length}</div>
            <div className="text-sm opacity-90">Total</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">{reviewed.size}</div>
            <div className="text-sm opacity-90">Revisadas</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white/20 rounded-full h-3 mb-6 overflow-hidden">
          <div 
            className="bg-green-500 h-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-2 mb-6 flex-wrap">
          <button
            onClick={() => handleFilter('all')}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              filter === 'all' 
                ? 'bg-white text-purple-700' 
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            Todas (20)
          </button>
          <button
            onClick={() => handleFilter('1')}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              filter === '1' 
                ? 'bg-white text-purple-700' 
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            Día 1 (10)
          </button>
          <button
            onClick={() => handleFilter('2')}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              filter === '2' 
                ? 'bg-white text-purple-700' 
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            Día 2 (10)
          </button>
        </div>

        {/* Card */}
        <div 
          onClick={handleFlip}
          className="relative h-96 cursor-pointer mb-6 perspective-1000"
        >
          <div 
            className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
              isFlipped ? 'rotate-y-180' : ''
            }`}
          >
            {/* Front */}
            <div className="absolute w-full h-full backface-hidden bg-white rounded-3xl shadow-2xl p-8 flex flex-col items-center justify-center">
              <div className="absolute top-4 right-4 bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold">
                Día {currentCard.day}
              </div>
              <div className="text-6xl font-bold text-purple-700 mb-4">{currentCard.word}</div>
              <div className="text-2xl text-gray-600 italic">{currentCard.pronunciation}</div>
            </div>

            {/* Back */}
            <div className="absolute w-full h-full backface-hidden bg-green-500 rounded-3xl shadow-2xl p-8 flex flex-col items-center justify-center rotate-y-180">
              <div className="absolute top-4 right-4 bg-white/30 text-white px-4 py-2 rounded-full text-sm font-bold">
                Día {currentCard.day}
              </div>
              <div className="text-5xl font-bold text-white mb-6">{currentCard.translation}</div>
              <div className="text-xl text-white text-center leading-relaxed opacity-95">
                {currentCard.example}
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4 mb-4 flex-wrap">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="px-6 py-3 bg-white/30 backdrop-blur-md text-white rounded-xl font-bold hover:bg-white/40 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            ← Anterior
          </button>
          <button
            onClick={handleFlip}
            className="px-8 py-3 bg-white text-purple-700 rounded-xl font-bold hover:scale-105 shadow-lg transition-all"
          >
            Voltear
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex === filteredCards.length - 1}
            className="px-6 py-3 bg-white/30 backdrop-blur-md text-white rounded-xl font-bold hover:bg-white/40 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Siguiente →
          </button>
        </div>

        <div className="flex justify-center gap-4 flex-wrap">
          <button
            onClick={handleShuffle}
            className="px-6 py-2 bg-white/20 backdrop-blur-md text-white rounded-xl font-semibold hover:bg-white/30 transition-all"
          >
            🔀 Mezclar
          </button>
          <button
            onClick={handleReset}
            className="px-6 py-2 bg-white/20 backdrop-blur-md text-white rounded-xl font-semibold hover:bg-white/30 transition-all"
          >
            🔄 Reiniciar
          </button>
        </div>
      </div>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}
