import { useEffect, useRef, useState } from 'react';
import { Star, Phone, ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import FloatingHats from '../components/FloatingHats';

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ratingRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    
    const tl = gsap.timeline({ delay: 0.3 });
    
    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    )
    .fromTo(
      subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      '-=0.5'
    )
    .fromTo(
      ratingRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' },
      '-=0.4'
    )
    .fromTo(
      buttonsRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      '-=0.3'
    );
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Floating Hats Background */}
      <FloatingHats />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f1f18]/60 via-[#1a3d2e]/40 to-[#1a3d2e] z-[1]" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Decorative line */}
        <div 
          className={`w-24 h-px bg-gradient-to-r from-transparent via-[#c9a962] to-transparent mx-auto mb-8 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}
        />
        
        {/* Main Title */}
        <h1
          ref={titleRef}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 opacity-0"
        >
          <span className="text-gold-gradient">Шляпный бутик</span>
        </h1>
        
        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="font-decorative text-xl sm:text-2xl md:text-3xl text-[#f5f0e6]/90 mb-8 opacity-0"
        >
          Магазин головных уборов премиум-класса
        </p>
        
        {/* Rating */}
        <div
          ref={ratingRef}
          className="flex items-center justify-center gap-4 mb-10 opacity-0"
        >
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-6 h-6 fill-[#c9a962] text-[#c9a962] star-animate"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
          <span className="text-[#f5f0e6]/70 text-sm">
            5.0 · 6 оценок
          </span>
        </div>
        
        {/* CTA Buttons */}
        <div
          ref={buttonsRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0"
        >
          <button
            onClick={() => scrollToSection('gallery')}
            className="btn-gold text-base sm:text-lg px-8 py-4"
          >
            Посмотреть коллекцию
          </button>
          <a
            href="tel:+79118570756"
            className="btn-outline flex items-center gap-2 text-base sm:text-lg px-8 py-4"
          >
            <Phone className="w-5 h-5" />
            Связаться
          </a>
        </div>
        
        {/* Location hint */}
        <div className="mt-12 text-[#f5f0e6]/60 text-sm">
          <p>Калининград · Центральный район</p>
          <p className="mt-1">Улица Черняховского, 31</p>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown 
          className="w-8 h-8 text-[#c9a962]/60 cursor-pointer"
          onClick={() => scrollToSection('about')}
        />
      </div>
    </section>
  );
}
