import React, { useState, useEffect } from 'react';
import { SLIDES } from './constants';
import { SlideType } from './types';
import { ArrowRight, ArrowLeft, BarChart3, PieChart, Layers, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideChart } from './components/Charts';
import { InfographicView } from './components/InfographicView';

const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const slide = SLIDES[currentSlideIndex];
  const totalSlides = SLIDES.length;

  const nextSlide = () => {
    if (currentSlideIndex < totalSlides - 1) {
      setCurrentSlideIndex(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex]);

  const renderIcon = (type: SlideType) => {
    switch (type) {
      case SlideType.ROI: return <BarChart3 className="w-8 h-8 text-mckinsey-accent" />;
      case SlideType.COMPARISON: return <Layers className="w-8 h-8 text-mckinsey-accent" />;
      case SlideType.CONCLUSION: return <PieChart className="w-8 h-8 text-mckinsey-accent" />;
      default: return <Terminal className="w-8 h-8 text-mckinsey-accent" />;
    }
  };

  // Determine chart type based on slide ID
  const getChartType = (id: number) => {
    if (id === 2) return 'debt';
    if (id === 8) return 'time';
    return 'roi';
  };

  return (
    <div className="flex flex-col h-screen bg-mckinsey-light text-slate-800 font-sans overflow-hidden">
      
      {/* Top Header */}
      <header className="flex-none h-16 bg-white border-b border-gray-200 flex items-center px-8 justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-mckinsey-blue rounded-sm"></div>
          <span className="font-serif font-bold text-mckinsey-blue tracking-tight">EXECUTIVE SUMMARY</span>
        </div>
        <div className="text-sm text-gray-500 font-medium">
          Infrastructure Framework Strategy
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden p-6 md:p-12 flex items-center justify-center">
        <AnimatePresence mode='wait'>
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="w-full max-w-6xl h-full flex flex-col"
          >
            {/* Slide Header */}
            <div className="mb-8 border-l-4 border-mckinsey-accent pl-6">
              <div className="flex items-center gap-4 mb-2">
                {slide.type !== SlideType.TITLE && renderIcon(slide.type)}
                <h1 className={`${slide.type === SlideType.TITLE ? 'text-5xl md:text-6xl' : 'text-3xl md:text-4xl'} font-serif font-bold text-mckinsey-blue`}>
                  {slide.title}
                </h1>
              </div>
              {slide.subtitle && (
                <h2 className="text-xl md:text-2xl text-gray-500 font-light mt-2">
                  {slide.subtitle}
                </h2>
              )}
            </div>

            {/* Slide Body */}
            <div className="flex-1 flex flex-col md:flex-row gap-12 overflow-hidden">
              
              {/* Left Column: Bullets */}
              {slide.bullets.length > 0 && (
                <div className="flex-1 overflow-y-auto pr-4">
                  <ul className="space-y-6">
                    {slide.bullets.map((bullet, idx) => (
                      <motion.li 
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 + 0.3 }}
                        className="flex items-start gap-3 text-lg leading-relaxed text-slate-700"
                      >
                        <span className="mt-2 w-2 h-2 bg-mckinsey-accent rounded-full flex-shrink-0" />
                        {bullet}
                      </motion.li>
                    ))}
                  </ul>

                  {/* Highlight Box if exists */}
                  {slide.highlight && (
                    <motion.div 
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      className="mt-8 p-6 bg-mckinsey-blue text-white rounded-lg shadow-xl inline-block min-w-[300px]"
                    >
                      <span className="uppercase tracking-widest text-xs font-bold text-mckinsey-accent opacity-80 block mb-1">
                        {slide.highlight.label}
                      </span>
                      <div className="text-5xl font-serif font-bold mb-2">
                        {slide.highlight.value}
                      </div>
                      <div className="text-sm opacity-80 border-t border-white/20 pt-2">
                        {slide.highlight.description}
                      </div>
                    </motion.div>
                  )}
                </div>
              )}

              {/* Right/Full Column: Visuals (Chart or Infographic) */}
              {(slide.chartData || slide.infographicId) && (
                 <div className={`${slide.bullets.length === 0 ? 'w-full' : 'flex-1'} h-full min-h-[300px] flex flex-col`}>
                   {slide.chartData && (
                     <div className="bg-white p-6 rounded-lg shadow-lg h-full flex flex-col justify-center border border-gray-100">
                        <SlideChart 
                          data={slide.chartData} 
                          type={getChartType(slide.id)} 
                        />
                     </div>
                   )}
                   {slide.infographicId && (
                     <InfographicView id={slide.infographicId} />
                   )}
                 </div>
              )}

            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <footer className="flex-none h-20 bg-white border-t border-gray-200 px-8 flex items-center justify-between z-10">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-gray-400">
            Slide {currentSlideIndex + 1} of {totalSlides}
          </span>
          <div className="w-32 h-1 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-mckinsey-accent transition-all duration-300"
              style={{ width: `${((currentSlideIndex + 1) / totalSlides) * 100}%` }}
            />
          </div>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={prevSlide}
            disabled={currentSlideIndex === 0}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
              currentSlideIndex === 0 
                ? 'bg-gray-100 text-gray-300 cursor-not-allowed' 
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 hover:shadow-md'
            }`}
          >
            <ArrowLeft className="w-4 h-4" /> Previous
          </button>
          
          <button 
            onClick={nextSlide}
            disabled={currentSlideIndex === totalSlides - 1}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
              currentSlideIndex === totalSlides - 1
                ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                : 'bg-mckinsey-blue text-white hover:bg-slate-800 hover:shadow-lg'
            }`}
          >
            Next <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </footer>

    </div>
  );
};

export default App;