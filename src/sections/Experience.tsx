import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string[];
  highlights: string[];
}

const Experience = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const experiences: Experience[] = [
    {
      role: 'Software Engineer',
      company: 'Craftsman Automation Limited',
      period: 'Mar 2025 – Present',
      location: 'Coimbatore, India',
      description: [
        'Analyzing software requirements in coordination with functional departments using Agile methodology.',
        'Managing the full SDLC including design, coding, alpha validation, beta release, and final production release.',
        'Ensuring consistent on-time delivery of software and reports while adhering to project deadlines.',
        'Maintaining regular backups of in-house developed software to ensure data security.',
      ],
      highlights: ['Agile', 'SDLC', 'Data Security'],
    },
    {
      role: 'Software Developer',
      company: 'Janatics India Pvt Ltd',
      period: '2022 – 2025',
      location: 'Coimbatore, India',
      description: [
        'Participated in software requirement analysis and Agile sprint planning.',
        'Executed design, development, validation, and production deployment of software applications.',
        'Developed and supported external publishing software tailored to specific business needs.',
        'Created and maintained comprehensive documentation for software and project activities.',
        'Automated tasks to ensure consistency in task completion within Agile sprints.',
      ],
      highlights: ['React', '.NET Core', 'Automation'],
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section header animation
      gsap.fromTo(
        '.experience-header',
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Timeline line grow animation
      gsap.fromTo(
        '.timeline-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 80%',
          },
        }
      );

      // Experience cards animation
      const cards = document.querySelectorAll('.experience-card');
      const nodes = document.querySelectorAll('.timeline-node');

      cards.forEach((card, index) => {
        const isLeft = index % 2 === 0;
        
        // Node pop animation
        gsap.fromTo(
          nodes[index],
          { scale: 0 },
          {
            scale: 1,
            duration: 0.4,
            ease: 'elastic.out(1, 0.5)',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
            },
          }
        );

        // Card slide animation
        gsap.fromTo(
          card,
          { 
            x: isLeft ? 100 : -100, 
            rotateY: isLeft ? 30 : -30,
            opacity: 0 
          },
          {
            x: 0,
            rotateY: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00d4ff]/5 to-transparent pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="experience-header text-center mb-20">
          <span className="text-[#00d4ff] text-sm font-semibold tracking-widest uppercase">
            Journey
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            My professional journey building enterprise solutions and industrial automation systems
          </p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative" style={{ perspective: '1000px' }}>
          {/* Center Line (Desktop) */}
          <div className="timeline-line hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#00d4ff] via-[#00a8cc] to-[#00d4ff] transform -translate-x-1/2 origin-top"></div>

          {/* Mobile Line */}
          <div className="md:hidden absolute left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-[#00d4ff] via-[#00a8cc] to-[#00d4ff]"></div>

          {/* Experience Cards */}
          <div className="space-y-12 md:space-y-0">
            {experiences.map((exp, index) => (
              <div
                key={exp.company}
                className={`relative md:grid md:grid-cols-2 md:gap-8 ${
                  index > 0 ? 'md:mt-12' : ''
                }`}
              >
                {/* Timeline Node */}
                <div
                  className={`timeline-node absolute left-4 md:left-1/2 top-0 w-5 h-5 bg-[#00d4ff] rounded-full border-4 border-[#1a1a1a] transform md:-translate-x-1/2 z-10 shadow-lg shadow-[#00d4ff]/50`}
                ></div>

                {/* Card */}
                <div
                  className={`experience-card ml-12 md:ml-0 ${
                    index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:col-start-2 md:pl-12'
                  }`}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="group relative p-6 sm:p-8 bg-[#2a2a2a] rounded-xl border border-[#4a4a4a] hover:border-[#00d4ff] transition-all duration-500 hover:shadow-xl hover:shadow-[#00d4ff]/10 hover:-translate-y-2">
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff]/0 via-[#00d4ff]/5 to-[#00d4ff]/0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    <div className="relative">
                      {/* Header */}
                      <div className={`flex items-start gap-4 mb-4 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                        <div className="p-3 bg-[#00d4ff]/10 rounded-lg text-[#00d4ff]">
                          <Briefcase className="w-6 h-6" />
                        </div>
                        <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                          <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#00d4ff] transition-colors duration-300">
                            {exp.role}
                          </h3>
                          <p className="text-lg text-[#00d4ff] font-medium">{exp.company}</p>
                        </div>
                      </div>

                      {/* Meta Info */}
                      <div className={`flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-400 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <ul className={`space-y-2 mb-4 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                        {exp.description.map((item, i) => (
                          <li key={i} className={`flex items-start gap-2 text-gray-400 text-sm leading-relaxed ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                            <ChevronRight className="w-4 h-4 text-[#00d4ff] flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Highlights */}
                      <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                        {exp.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="px-3 py-1 text-xs font-medium bg-[#00d4ff]/10 text-[#00d4ff] rounded-full border border-[#00d4ff]/30"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
