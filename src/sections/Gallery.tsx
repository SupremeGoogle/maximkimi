import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const categories = [
  {
    id: 1,
    name: 'Шляпы',
    description: 'Классические и современные модели',
    image: '/images/collection-hats.jpg',
  },
  {
    id: 2,
    name: 'Кепки',
    description: 'Стильные городские модели',
    image: '/images/collection-caps.jpg',
  },
  {
    id: 3,
    name: 'Шапки',
    description: 'Тёплые зимние изделия',
    image: '/images/collection-beanies.jpg',
  },
  {
    id: 4,
    name: 'Береты',
    description: 'Французская элегантность',
    image: '/images/collection-berets.jpg',
  },
  {
    id: 5,
    name: 'Панамы',
    description: 'Летние соломенные шляпы',
    image: '/images/collection-panamas.jpg',
  },
  {
    id: 6,
    name: 'Аксессуары',
    description: 'Заколки, ленты, перья',
    image: '/images/collection-accessories.jpg',
  },
];

function GalleryCard({ 
  category, 
  index 
}: { 
  category: typeof categories[0]; 
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    setMousePosition({ x, y });
  };

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const trigger = ScrollTrigger.create({
      trigger: card,
      start: 'top 85%',
      onEnter: () => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 50 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 0.8, 
            delay: index * 0.1,
            ease: 'power3.out' 
          }
        );
      },
      once: true,
    });

    return () => trigger.kill();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className="gallery-card opacity-0 cursor-pointer group"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePosition({ x: 0, y: 0 });
      }}
      style={{
        perspective: '1000px',
      }}
    >
      <div
        className="relative h-[300px] md:h-[350px] rounded-2xl overflow-hidden transition-transform duration-300 ease-out"
        style={{
          transform: isHovered
            ? `rotateY(${mousePosition.x * 10}deg) rotateX(${-mousePosition.y * 10}deg) translateZ(20px)`
            : 'rotateY(0) rotateX(0) translateZ(0)',
          transformStyle: 'preserve-3d',
        }}
      >
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1f18] via-[#0f1f18]/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
        
        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-2xl font-bold text-[#f5f0e6] mb-2">
            {category.name}
          </h3>
          <p className="text-[#f5f0e6]/70 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {category.description}
          </p>
          <div className="flex items-center gap-2 text-[#c9a962] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-sm font-medium">Смотреть</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        {/* Border glow effect */}
        <div 
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            boxShadow: 'inset 0 0 30px rgba(201, 169, 98, 0.3)',
          }}
        />
      </div>
    </div>
  );
}

export default function Gallery() {
  const headerRef = useRef<HTMLDivElement>(null);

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

  return (
    <section id="gallery" className="section relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className="text-[#c9a962] text-sm font-medium tracking-wider uppercase opacity-0">
            Коллекция
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#f5f0e6] mt-2 mb-4 opacity-0">
            Наша галерея
          </h2>
          <p className="text-[#f5f0e6]/70 text-lg max-w-2xl mx-auto opacity-0">
            Откройте для себя разнообразие стилей — от классических шляп 
            до современных аксессуаров
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {categories.map((category, index) => (
            <GalleryCard
              key={category.id}
              category={category}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
