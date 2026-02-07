import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Store, Camera, MapPin, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: Store, value: 2, label: 'филиала', suffix: '' },
  { icon: Camera, value: 208, label: 'фото в галерее', suffix: '' },
  { icon: MapPin, value: 5, label: 'лет на рынке', suffix: '+' },
  { icon: Award, value: 1000, label: 'довольных клиентов', suffix: '+' },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const counterRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = counterRef.current;
    const trigger = triggerRef.current;
    if (!element || !trigger) return;

    const obj = { value: 0 };
    
    const trigger_animation = ScrollTrigger.create({
      trigger: trigger,
      start: 'top 80%',
      onEnter: () => {
        gsap.to(obj, {
          value: value,
          duration: 2,
          ease: 'power2.out',
          onUpdate: () => {
            element.textContent = Math.floor(obj.value).toString();
          },
        });
      },
      once: true,
    });

    return () => {
      trigger_animation.kill();
    };
  }, [value]);

  return (
    <div ref={triggerRef} className="text-4xl md:text-5xl font-bold text-[#c9a962]">
      <span ref={counterRef}>0</span>
      <span>{suffix}</span>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    if (!section || !image || !content) return;

    const triggers: ScrollTrigger[] = [];

    // Image reveal animation
    triggers.push(
      ScrollTrigger.create({
        trigger: image,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            image,
            { opacity: 0, x: -50, rotateY: -15 },
            { opacity: 1, x: 0, rotateY: 0, duration: 1, ease: 'power3.out' }
          );
        },
        once: true,
      })
    );

    // Content reveal animation
    triggers.push(
      ScrollTrigger.create({
        trigger: content,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            content.children,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
          );
        },
        once: true,
      })
    );

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section relative py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div
            ref={imageRef}
            className="relative opacity-0"
            style={{ perspective: '1000px' }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/collection-hats.jpg"
                alt="Коллекция шляп"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a3d2e]/60 to-transparent" />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-[#c9a962]/30 rounded-tl-2xl" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-[#c9a962]/30 rounded-br-2xl" />
            
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#c9a962] text-[#1a3d2e] px-6 py-4 rounded-xl shadow-xl">
              <p className="font-decorative text-2xl font-bold">С 2019</p>
              <p className="text-sm">года в Калининграде</p>
            </div>
          </div>

          {/* Content */}
          <div ref={contentRef} className="space-y-6">
            <div className="opacity-0">
              <span className="text-[#c9a962] text-sm font-medium tracking-wider uppercase">
                О нашем бутике
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#f5f0e6] mt-2">
                История и традиции
              </h2>
            </div>

            <p className="text-[#f5f0e6]/80 text-lg leading-relaxed opacity-0">
              Шляпный бутик — это место, где классическая элегантность встречается 
              с современными трендами. Мы тщательно отбираем каждую модель, 
              предлагая нашим клиентам только лучшие головные уборы от проверенных 
              производителей.
            </p>

            <p className="text-[#f5f0e6]/80 text-lg leading-relaxed opacity-0">
              Наша философия проста: шляпа — это не просто аксессуар, а выражение 
              индивидуальности. Независимо от вашего стиля — классического, 
              современного или авангардного — у нас вы найдёте идеальный головной убор.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 opacity-0">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-3">
                    <div className="w-12 h-12 rounded-xl bg-[#c9a962]/10 flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-[#c9a962]" />
                    </div>
                  </div>
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  <p className="text-[#f5f0e6]/60 text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
