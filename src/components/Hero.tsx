import React from 'react';
import { Button } from './Button';

interface HeroProps {
  onShopNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopNow }) => {
  return (
    <div className="relative bg-gray-900 h-[85vh] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?q=80&w=2000&auto=format&fit=crop" 
          alt="Luxury Watch Movement" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8">
        <span className="text-brand-accent tracking-[0.2em] uppercase text-sm font-semibold mb-4 animate-slide-up">
          Swiss Engineering
        </span>
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-serif font-bold text-white mb-8 animate-slide-up leading-tight tracking-tight">
          Master the <span className="text-brand-accent italic">Moment</span>
        </h1>
        <p className="max-w-xl mx-auto text-lg sm:text-xl text-gray-300 mb-12 animate-slide-up font-light leading-relaxed" style={{ animationDelay: '0.2s' }}>
          Discover a collection where precision meets artistry. BrandName defines the standard for modern luxury timepieces.
        </p>
        <div className="animate-slide-up flex flex-col sm:flex-row gap-4" style={{ animationDelay: '0.4s' }}>
          <Button 
            variant="primary" 
            size="lg" 
            onClick={onShopNow} 
            className="bg-brand-accent text-black hover:bg-white border-none font-semibold px-10"
          >
            Explore Collection
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="border-white text-white hover:bg-white hover:text-black px-10"
          >
             Our Heritage
          </Button>
        </div>
      </div>
    </div>
  );
};