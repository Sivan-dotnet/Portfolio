import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section label animation
      gsap.fromTo(
        '.about-label',
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Heading word-by-word reveal
      gsap.fromTo(
        '.about-heading span',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );

      // Profile image 3D entrance
      gsap.fromTo(
        '.about-image',
        { rotateY: -30, x: -100, opacity: 0 },
        {
          rotateY: 0,
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Body paragraphs line reveal
      gsap.fromTo(
        '.about-text p',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.about-text',
            start: 'top 80%',
          },
        }
      );

      // Stats counter animation
      const statElements = statsRef.current?.querySelectorAll('.stat-number');
      statElements?.forEach((stat) => {
        const target = parseInt(stat.getAttribute('data-target') || '0');
        gsap.fromTo(
          stat,
          { innerText: 0, scale: 0.8, opacity: 0 },
          {
            innerText: target,
            scale: 1,
            opacity: 1,
            duration: 1.5,
            ease: 'expo.out',
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 85%',
            },
          }
        );
      });

      // Parallax effect on scroll
      gsap.to('.about-image', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
        y: -50,
      });

      gsap.to('.about-content', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
        y: 50,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const headingWords = 'Building Digital Solutions That Matter'.split(' ');

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#00d4ff]/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Image */}
          <div className="about-image relative" style={{ perspective: '1000px' }}>
            <div className="relative group">
              {/* Image frame decoration */}
              <div className="absolute -inset-4 border-2 border-[#00d4ff]/30 rounded-lg transform rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
              <div className="absolute -inset-4 border-2 border-[#00d4ff]/20 rounded-lg transform -rotate-3 group-hover:-rotate-6 transition-transform duration-500"></div>
              
              {/* Main image */}
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src="/profile.jpg"
                  alt="Sivan A - Software Developer"
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/60 via-transparent to-transparent"></div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-6 bg-[#2a2a2a] border border-[#4a4a4a] rounded-lg p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-gray-300">Available for work</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="about-content space-y-8">
            {/* Section Label */}
            <div className="about-label inline-block">
              <span className="text-[#00d4ff] text-sm font-semibold tracking-widest uppercase">
                About Me
              </span>
              <div className="h-0.5 w-full bg-gradient-to-r from-[#00d4ff] to-transparent mt-1"></div>
            </div>

            {/* Heading */}
            <h2 className="about-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              {headingWords.map((word, index) => (
                <span key={index} className="inline-block mr-3">
                  {word}
                </span>
              ))}
            </h2>

            {/* Body Text */}
            <div className="about-text space-y-4 text-gray-400 leading-relaxed">
              <p>
                I'm a Software Developer with <span className="text-[#00d4ff] font-semibold">4+ years of experience</span> building 
                scalable enterprise applications using C#, .NET Core, ASP.NET MVC, RESTful APIs, and React.js with TypeScript.
              </p>
              <p>
                My expertise spans database-driven systems, API integrations, and performance optimization using 
                SQL Server and Oracle. I'm particularly passionate about industrial automation software, having 
                developed solutions integrating Siemens S7 PLC communication and Windows Services.
              </p>
              <p>
                I believe in writing clean, maintainable code and delivering production-ready solutions using 
                Agile development methodologies. Every line of code I write is focused on solving real business problems.
              </p>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="grid grid-cols-3 gap-6 pt-6">
              <div className="stat-item text-center p-4 bg-[#2a2a2a] rounded-lg border border-[#4a4a4a] hover:border-[#00d4ff] transition-colors duration-300 group">
                <div className="stat-number text-3xl sm:text-4xl font-bold text-[#00d4ff] group-hover:scale-110 transition-transform duration-300" data-target="4">
                  0
                </div>
                <div className="text-xs sm:text-sm text-gray-500 mt-1">Years Exp.</div>
              </div>
              <div className="stat-item text-center p-4 bg-[#2a2a2a] rounded-lg border border-[#4a4a4a] hover:border-[#00d4ff] transition-colors duration-300 group">
                <div className="stat-number text-3xl sm:text-4xl font-bold text-[#00d4ff] group-hover:scale-110 transition-transform duration-300" data-target="15">
                  0
                </div>
                <div className="text-xs sm:text-sm text-gray-500 mt-1">Projects</div>
              </div>
              <div className="stat-item text-center p-4 bg-[#2a2a2a] rounded-lg border border-[#4a4a4a] hover:border-[#00d4ff] transition-colors duration-300 group">
                <div className="stat-number text-3xl sm:text-4xl font-bold text-[#00d4ff] group-hover:scale-110 transition-transform duration-300" data-target="5">
                  0
                </div>
                <div className="text-xs sm:text-sm text-gray-500 mt-1">Tech Stack</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
