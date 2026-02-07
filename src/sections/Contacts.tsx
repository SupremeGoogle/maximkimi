import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Navigation,
  ExternalLink
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: MapPin,
    label: 'Адрес',
    value: 'Улица Черняховского, 31',
    subvalue: '2 этаж · Центральный район',
    action: 'https://yandex.ru/maps/-/CDX4z0O7',
  },
  {
    icon: Navigation,
    label: 'Город',
    value: 'Калининград',
    subvalue: '236001',
  },
  {
    icon: Clock,
    label: 'Часы работы',
    value: 'Ежедневно 11:00–19:00',
    subvalue: 'Без выходных',
  },
  {
    icon: Phone,
    label: 'Телефон',
    value: '+7 911 857-07-56',
    subvalue: 'Единый номер',
    action: 'tel:+79118570756',
  },
];

export default function Contacts() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const triggers: ScrollTrigger[] = [];

    // Header animation
    if (headerRef.current) {
      triggers.push(
        ScrollTrigger.create({
          trigger: headerRef.current,
          start: 'top 80%',
          onEnter: () => {
            gsap.fromTo(
              headerRef.current!.children,
              { opacity: 0, y: 30 },
              { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
            );
          },
          once: true,
        })
      );
    }

    // Card animation
    if (cardRef.current) {
      triggers.push(
        ScrollTrigger.create({
          trigger: cardRef.current,
          start: 'top 80%',
          onEnter: () => {
            gsap.fromTo(
              cardRef.current,
              { opacity: 0, y: 50, rotateX: -10 },
              { opacity: 1, y: 0, rotateX: 0, duration: 1, ease: 'power3.out' }
            );
          },
          once: true,
        })
      );
    }

    // Info items animation
    if (infoRef.current) {
      triggers.push(
        ScrollTrigger.create({
          trigger: infoRef.current,
          start: 'top 80%',
          onEnter: () => {
            gsap.fromTo(
              infoRef.current!.children,
              { opacity: 0, x: -30 },
              { opacity: 1, x: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: 0.3 }
            );
          },
          once: true,
        })
      );
    }

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="contacts"
      ref={sectionRef}
      className="section relative py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className="text-[#c9a962] text-sm font-medium tracking-wider uppercase opacity-0">
            Контакты
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#f5f0e6] mt-2 mb-4 opacity-0">
            Приходите в гости
          </h2>
          <p className="text-[#f5f0e6]/70 text-lg max-w-2xl mx-auto opacity-0">
            Мы всегда рады видеть вас в нашем бутике
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Card */}
          <div
            ref={cardRef}
            className="glass rounded-3xl p-8 md:p-10 opacity-0"
            style={{ perspective: '1000px' }}
          >
            {/* Status */}
            <div className="flex items-center justify-between mb-8">
              <span className="status-open">Открыто</span>
              <span className="text-[#f5f0e6]/50 text-sm">
                2 филиала
              </span>
            </div>

            {/* Contact Items */}
            <div ref={infoRef} className="space-y-6">
              {contactInfo.map((item, index) => (
                <div key={index}>
                  {item.action ? (
                    <a
                      href={item.action}
                      target={item.action.startsWith('http') ? '_blank' : undefined}
                      rel={item.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="contact-item group"
                    >
                      <div className="contact-icon">
                        <item.icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <p className="text-[#f5f0e6]/50 text-sm">{item.label}</p>
                        <p className="text-[#f5f0e6] font-medium text-lg">{item.value}</p>
                        <p className="text-[#f5f0e6]/50 text-sm">{item.subvalue}</p>
                      </div>
                      {item.action.startsWith('http') && (
                        <ExternalLink className="w-5 h-5 text-[#c9a962] opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </a>
                  ) : (
                    <div className="contact-item">
                      <div className="contact-icon">
                        <item.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-[#f5f0e6]/50 text-sm">{item.label}</p>
                        <p className="text-[#f5f0e6] font-medium text-lg">{item.value}</p>
                        <p className="text-[#f5f0e6]/50 text-sm">{item.subvalue}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-8 pt-8 border-t border-[#c9a962]/20">
              <a
                href="tel:+79118570756"
                className="btn-gold w-full flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Позвонить сейчас
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="relative rounded-3xl overflow-hidden h-[400px] lg:h-auto min-h-[400px]">
            <iframe
              src="https://yandex.ru/map-widget/v1/-/CDX4z0O7"
              width="100%"
              height="100%"
              frameBorder="0"
              allowFullScreen
              className="absolute inset-0"
              style={{ filter: 'grayscale(30%) contrast(1.1)' }}
            />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#1a3d2e]/40 to-transparent" />
            
            {/* Map overlay card */}
            <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-4 pointer-events-auto">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#c9a962] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#1a3d2e]" />
                </div>
                <div>
                  <p className="text-[#f5f0e6] font-medium">Шляпный бутик</p>
                  <p className="text-[#f5f0e6]/60 text-sm">Черняховского, 31</p>
                </div>
                <a
                  href="https://yandex.ru/maps/-/CDX4z0O7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto btn-outline py-2 px-4 text-sm"
                >
                  Маршрут
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
