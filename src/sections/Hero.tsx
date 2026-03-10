import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDown, Code2, Database, Server, Layers } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const codeElementsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Shader background fade in
      gsap.fromTo(
        '.hero-shader',
        { opacity: 0 },
        { opacity: 1, duration: 1.5, ease: 'power2.out' }
      );

      // Headline animations with 3D flip
      gsap.fromTo(
        '.hero-line-1',
        { rotateX: 90, y: 100, opacity: 0 },
        { rotateX: 0, y: 0, opacity: 1, duration: 1, delay: 0.3, ease: 'expo.out' }
      );

      gsap.fromTo(
        '.hero-line-2',
        { rotateX: 90, y: 100, opacity: 0 },
        { rotateX: 0, y: 0, opacity: 1, duration: 1, delay: 0.5, ease: 'expo.out' }
      );

      // Subheadline typewriter effect
      const subheadline = document.querySelector('.hero-subheadline');
      if (subheadline) {
        const text = subheadline.textContent || '';
        subheadline.textContent = '';
        
        gsap.to(subheadline, {
          duration: text.length * 0.03,
          delay: 1,
          ease: 'none',
          onUpdate: function() {
            const progress = Math.floor(this.progress() * text.length);
            subheadline.textContent = text.substring(0, progress);
          },
          onComplete: () => {
            subheadline.textContent = text;
          }
        });
      }

      // Description fade in
      gsap.fromTo(
        '.hero-description',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 1.4, ease: 'expo.out' }
      );

      // CTA buttons pop in
      gsap.fromTo(
        '.hero-cta-primary',
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, delay: 1.7, ease: 'elastic.out(1, 0.5)' }
      );

      gsap.fromTo(
        '.hero-cta-secondary',
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, delay: 1.85, ease: 'elastic.out(1, 0.5)' }
      );

      // Code floaters fade and scatter
      gsap.fromTo(
        '.code-floater',
        { opacity: 0, scale: 0.5 },
        { 
          opacity: 0.2, 
          scale: 1, 
          duration: 1.2, 
          delay: 0.8, 
          stagger: 0.1,
          ease: 'expo.out' 
        }
      );

      // Scroll indicator
      gsap.fromTo(
        '.scroll-indicator',
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 2.2, ease: 'power2.out' }
      );

      // Parallax on scroll
      gsap.to('.hero-content', {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        y: -100,
        opacity: 0,
      });

      gsap.to('.code-floater', {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        scale: 1.5,
        opacity: 0,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToWork = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated Gradient Background */}
      <div className="hero-shader absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#1a1a1a] to-[#0d2b36]"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00d4ff] rounded-full filter blur-[150px] animate-pulse-glow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#00a8cc] rounded-full filter blur-[120px] animate-pulse-glow" style={{ animationDelay: '1.5s' }}></div>
        </div>
        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        ></div>
      </div>

      {/* Floating Code Elements */}
      <div ref={codeElementsRef} className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="code-floater absolute top-[15%] left-[10%] text-[#00d4ff] animate-code-float" style={{ animationDelay: '0s' }}>
          <Code2 className="w-12 h-12 opacity-20" />
        </div>
        <div className="code-floater absolute top-[25%] right-[15%] text-[#00d4ff] animate-code-float" style={{ animationDelay: '0.5s' }}>
          <Database className="w-10 h-10 opacity-15" />
        </div>
        <div className="code-floater absolute bottom-[30%] left-[15%] text-[#00d4ff] animate-code-float" style={{ animationDelay: '1s' }}>
          <Server className="w-14 h-14 opacity-20" />
        </div>
        <div className="code-floater absolute top-[60%] right-[10%] text-[#00d4ff] animate-code-float" style={{ animationDelay: '1.5s' }}>
          <Layers className="w-11 h-11 opacity-15" />
        </div>
        {/* Code snippets */}
        <div className="code-floater absolute top-[20%] left-[5%] text-[#00d4ff] text-sm font-mono opacity-10 animate-float" style={{ animationDelay: '0.3s' }}>
          {'<React />'}
        </div>
        <div className="code-floater absolute top-[40%] right-[8%] text-[#00d4ff] text-sm font-mono opacity-10 animate-float" style={{ animationDelay: '0.8s' }}>
          {'C#.NET'}
        </div>
        <div className="code-floater absolute bottom-[25%] left-[8%] text-[#00d4ff] text-sm font-mono opacity-10 animate-float" style={{ animationDelay: '1.2s' }}>
          {'SQL >>'}
        </div>
        <div className="code-floater absolute top-[70%] right-[12%] text-[#00d4ff] text-sm font-mono opacity-10 animate-float" style={{ animationDelay: '1.7s' }}>
          {'API {}'}
        </div>
      </div>

      {/* Main Content */}
      <div className="hero-content relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-6">
          {/* Headline */}
          <div className="space-y-2" style={{ perspective: '1000px' }}>
            <h1 className="hero-line-1 text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-wider text-white">
              SOFTWARE
            </h1>
            <h1 className="hero-line-2 text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-wider text-gradient">
              DEVELOPER
            </h1>
          </div>

          {/* Subheadline */}
          <p className="hero-subheadline text-lg sm:text-xl md:text-2xl text-[#00d4ff] font-medium tracking-wide">
            .NET Core | C# | React | SQL Server
          </p>

          {/* Description */}
          <p className="hero-description max-w-2xl mx-auto text-gray-400 text-base sm:text-lg leading-relaxed">
            Crafting scalable enterprise solutions with 4+ years of experience in full-stack development 
            and industrial automation. Building digital solutions that matter.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <button
              onClick={handleScrollToWork}
              className="hero-cta-primary px-8 py-4 bg-[#00d4ff] text-[#1a1a1a] rounded-full font-semibold text-base hover:bg-[#00a8cc] hover:scale-105 transition-all duration-300 glow-accent"
            >
              View My Work
            </button>
            <button
              onClick={handleScrollToContact}
              className="hero-cta-secondary px-8 py-4 border-2 border-[#00d4ff] text-[#00d4ff] rounded-full font-semibold text-base hover:bg-[#00d4ff] hover:text-[#1a1a1a] transition-all duration-300"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown className="w-5 h-5 animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;
