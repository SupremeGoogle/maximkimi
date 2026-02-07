import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    id: 1,
    name: 'Марина',
    avatar: 'М',
    rating: 5,
    date: '11 сентября 2024',
    text: 'Была в Калининграде в гостях у подруги, мы с ней заглянули в Шляпный бутик. Порадовал ассортимент — можно найти головной убор на любой вкус и кошелёк. Сотрудники вежливые, доброжелательные. Помогли с выбором шляпки. Рекомендую!',
    hasReply: true,
    reply: 'Здравствуйте, Марина, благодарим за отзыв и высокую оценку 😌 Рады видеть вас снова!',
  },
  {
    id: 2,
    name: 'Елена О.',
    avatar: 'Е',
    rating: 5,
    date: '8 сентября 2024',
    text: 'Очень хороший магазин, большой выбор моделей, ассортимент периодически обновляется. Всегда нахожу здесь что-то новое для себя, осталась довольна последней покупкой!',
    hasReply: false,
  },
  {
    id: 3,
    name: 'Екатерина Петрова',
    avatar: 'ЕП',
    rating: 5,
    date: '6 сентября 2024',
    text: 'Приобрела себе комплект, шапка и шарф, качество отличное, все швы ровные, материал плотный, спасибо большое, рекомендую!',
    hasReply: true,
    reply: 'Екатерина, добрый день, спасибо вам большое за приятный отклик 😉 Нам очень приятно ❤',
  },
  {
    id: 4,
    name: 'Александра Иванова',
    avatar: 'АИ',
    rating: 5,
    date: '5 сентября 2024',
    text: 'Я уже постоянный клиент здесь. Очень люблю именно в этом магазине покупать головные уборы. Качество на высшем уровне, начиная с обслуживания и заканчивая товаром. Всегда приятно встречают и хорошо обслуживают. Спасибо большое ❤️',
    hasReply: true,
    reply: 'Добрый вечер! Благодарим вас за добрые слова 🙏 Обращайтесь 💛',
  },
  {
    id: 5,
    name: 'Виктория Фирсова',
    avatar: 'ВФ',
    rating: 5,
    date: '5 сентября 2024',
    text: 'Магазин хороший, большой выбор головных уборов, цены приятные. Продавцы вежливые, всегда помогают в выборе товара. Рекомендую.',
    hasReply: false,
  },
];

export default function Reviews() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const trigger = ScrollTrigger.create({
      trigger: header,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(
          header.children,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
        );
      },
      once: true,
    });

    return () => trigger.kill();
  }, []);

  // Auto-scroll
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating) {
        goToNext();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex, isAnimating]);

  const goToNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToPrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const getCardStyle = (index: number) => {
    const diff = index - currentIndex;
    const normalizedDiff = ((diff + reviews.length) % reviews.length);
    
    if (normalizedDiff === 0) {
      return {
        transform: 'translateX(0) scale(1) rotateY(0deg)',
        opacity: 1,
        zIndex: 10,
      };
    } else if (normalizedDiff === 1 || normalizedDiff === -reviews.length + 1) {
      return {
        transform: 'translateX(120%) scale(0.85) rotateY(-25deg)',
        opacity: 0.5,
        zIndex: 5,
      };
    } else if (normalizedDiff === reviews.length - 1 || normalizedDiff === -1) {
      return {
        transform: 'translateX(-120%) scale(0.85) rotateY(25deg)',
        opacity: 0.5,
        zIndex: 5,
      };
    } else {
      return {
        transform: 'translateX(0) scale(0.7)',
        opacity: 0,
        zIndex: 0,
      };
    }
  };

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="section relative py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className="text-[#c9a962] text-sm font-medium tracking-wider uppercase opacity-0">
            Отзывы
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#f5f0e6] mt-2 mb-4 opacity-0">
            Что говорят клиенты
          </h2>
          <p className="text-[#f5f0e6]/70 text-lg max-w-2xl mx-auto opacity-0">
            Мы ценим каждого посетителя и благодарны за ваши тёплые слова
          </p>
        </div>

        {/* 3D Carousel */}
        <div 
          className="relative h-[500px] md:h-[450px]"
          style={{ perspective: '1000px' }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            {reviews.map((review, index) => (
              <div
                key={review.id}
                className="absolute w-full max-w-2xl transition-all duration-500 ease-out"
                style={{
                  ...getCardStyle(index),
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className="review-card bg-[#2d2420]/90 backdrop-blur-sm">
                  {/* Quote icon */}
                  <Quote className="w-10 h-10 text-[#c9a962]/30 mb-4" />
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-[#c9a962] text-[#c9a962]"
                      />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-[#f5f0e6] text-lg leading-relaxed mb-6">
                    {review.text}
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-[#c9a962]/20 flex items-center justify-center text-[#c9a962] font-bold">
                      {review.avatar}
                    </div>
                    <div>
                      <p className="text-[#f5f0e6] font-medium">{review.name}</p>
                      <p className="text-[#f5f0e6]/50 text-sm">{review.date}</p>
                    </div>
                  </div>

                  {/* Reply */}
                  {review.hasReply && (
                    <div className="mt-4 pt-4 border-t border-[#c9a962]/20">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#c9a962] flex items-center justify-center text-[#1a3d2e] text-xs font-bold flex-shrink-0">
                          ШБ
                        </div>
                        <div>
                          <p className="text-[#c9a962] text-sm font-medium mb-1">
                            Шляпный бутик
                          </p>
                          <p className="text-[#f5f0e6]/70 text-sm">
                            {review.reply}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <button
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-[#c9a962]/10 hover:bg-[#c9a962]/30 flex items-center justify-center transition-colors"
            disabled={isAnimating}
          >
            <ChevronLeft className="w-6 h-6 text-[#c9a962]" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-[#c9a962]/10 hover:bg-[#c9a962]/30 flex items-center justify-center transition-colors"
            disabled={isAnimating}
          >
            <ChevronRight className="w-6 h-6 text-[#c9a962]" />
          </button>
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                if (!isAnimating) {
                  setIsAnimating(true);
                  setCurrentIndex(index);
                  setTimeout(() => setIsAnimating(false), 500);
                }
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'w-8 bg-[#c9a962]'
                  : 'bg-[#c9a962]/30 hover:bg-[#c9a962]/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
