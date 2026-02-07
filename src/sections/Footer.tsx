import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Instagram, 
  MessageCircle,
  Phone,
  Mail,
  Heart
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const quickLinks = [
  { label: 'О бутике', href: '#about' },
  { label: 'Галерея', href: '#gallery' },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'Контакты', href: '#contacts' },
];

const socialLinks = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/79118570756' },
  { icon: Phone, label: 'Телефон', href: 'tel:+79118570756' },
  { icon: Mail, label: 'Email', href: 'mailto:info@hatboutique.ru' },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const trigger = ScrollTrigger.create({
      trigger: content,
      start: 'top 90%',
      onEnter: () => {
        gsap.fromTo(
          content.children,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
        );
      },
      once: true,
    });

    return () => trigger.kill();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative pt-24 pb-8 border-t border-[#c9a962]/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={contentRef}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16"
        >
          {/* Brand */}
          <div className="lg:col-span-2 opacity-0">
            <h3 className="text-3xl font-bold text-gold-gradient mb-4">
              Шляпный бутик
            </h3>
            <p className="text-[#f5f0e6]/70 mb-6 max-w-md">
              Магазин головных уборов премиум-класса в Калининграде. 
              Мы предлагаем широкий ассортимент шляп, кепок, шапок и аксессуаров 
              для тех, кто ценит стиль и качество.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="w-10 h-10 rounded-full bg-[#c9a962]/10 hover:bg-[#c9a962] flex items-center justify-center text-[#c9a962] hover:text-[#1a3d2e] transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="opacity-0">
            <h4 className="text-[#f5f0e6] font-semibold mb-4">Навигация</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-[#f5f0e6]/70 hover:text-[#c9a962] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="opacity-0">
            <h4 className="text-[#f5f0e6] font-semibold mb-4">Контакты</h4>
            <ul className="space-y-3 text-[#f5f0e6]/70">
              <li>Калининград, Черняховского, 31</li>
              <li>2 этаж, Центральный район</li>
              <li>
                <a 
                  href="tel:+79118570756" 
                  className="hover:text-[#c9a962] transition-colors"
                >
                  +7 911 857-07-56
                </a>
              </li>
              <li>Ежедневно 11:00–19:00</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#c9a962]/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#f5f0e6]/50 text-sm text-center md:text-left">
              © 2024 Шляпный бутик. Все права защищены.
            </p>
            <p className="text-[#f5f0e6]/50 text-sm flex items-center gap-1">
              Сделано с <Heart className="w-4 h-4 text-[#c9a962] fill-[#c9a962]" /> в Калининграде
            </p>
          </div>
        </div>
      </div>

      {/* Decorative gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a962]/30 to-transparent" />
    </footer>
  );
}
