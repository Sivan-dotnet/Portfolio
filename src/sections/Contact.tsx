import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Linkedin, 
  Download,
  ArrowRight
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      label: 'Phone',
      value: '+91 7502375082',
      href: 'tel:+917502375082',
    },
    {
      icon: <Mail className="w-6 h-6" />,
      label: 'Email',
      value: 'sivan0593@gmail.com',
      href: 'mailto:sivan0593@gmail.com',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      label: 'Location',
      value: 'Coimbatore, India',
      href: '#',
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      label: 'LinkedIn',
      value: 'linkedin.com/in/sivan-a-',
      href: 'https://linkedin.com/in/sivan-a-',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section header animation
      gsap.fromTo(
        '.contact-header',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Subheading fade in
      gsap.fromTo(
        '.contact-subheading',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.5,
          delay: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Contact cards stagger pop
      gsap.fromTo(
        '.contact-card',
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.4,
          stagger: 0.1,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: '.contact-grid',
            start: 'top 85%',
          },
        }
      );

      // CTA button bounce in
      gsap.fromTo(
        '.contact-cta',
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          delay: 0.6,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: '.contact-cta-container',
            start: 'top 90%',
          },
        }
      );

      // Diagonal line draw
      gsap.fromTo(
        '.diagonal-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.8,
          delay: 0.3,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Diagonal line decoration */}
      <div className="diagonal-line absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00d4ff]/50 to-transparent origin-left"></div>

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#00d4ff]/5 via-transparent to-[#00d4ff]/5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Section Header */}
            <div className="contact-header">
              <span className="text-[#00d4ff] text-sm font-semibold tracking-widest uppercase">
                Let's Connect
              </span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-4">
                Get In <span className="text-gradient">Touch</span>
              </h2>
            </div>

            {/* Subheading */}
            <p className="contact-subheading text-gray-400 text-lg leading-relaxed">
              Have a project in mind or want to discuss opportunities? I'd love to hear from you. 
              Let's build something amazing together.
            </p>

            {/* CTA */}
            <div className="contact-cta-container">
              <a
                href="/Sivan_A_CV.pdf"
                download
                className="contact-cta inline-flex items-center gap-3 px-8 py-4 bg-[#00d4ff] text-[#1a1a1a] rounded-full font-semibold text-base hover:bg-[#00a8cc] hover:scale-105 transition-all duration-300 glow-accent group"
              >
                <Download className="w-5 h-5" />
                Download CV
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
            </div>
          </div>

          {/* Right Column - Contact Cards */}
          <div className="contact-grid grid sm:grid-cols-2 gap-4">
            {contactInfo.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="contact-card group p-6 bg-[#2a2a2a] rounded-xl border border-[#4a4a4a] hover:border-[#00d4ff] hover:-translate-y-2 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#00d4ff]/10 rounded-lg text-[#00d4ff] group-hover:bg-[#00d4ff] group-hover:text-[#1a1a1a] transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">{item.label}</p>
                    <p className="text-white font-medium group-hover:text-[#00d4ff] transition-colors duration-300">
                      {item.value}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
