import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ExternalLink, 
  Code2, 
  Database, 
  Server, 
  Cpu, 
  Layers,
  TrendingUp,
  CheckCircle
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  title: string;
  tech: string[];
  description: string;
  results: string[];
  icon: React.ReactNode;
  color: string;
}

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const projects: Project[] = [
    {
      title: 'Automated Invoice Management & Printing System',
      tech: ['.NET Core Web API', 'C#', 'React.js', 'TypeScript', 'SQL Server'],
      description: 'Web-based invoice generation and printing system that automated order billing workflows. Implemented REST APIs for invoice processing and built a React.js dashboard for instant invoice generation and printing.',
      results: ['Reduced billing errors through automated tax calculations', 'Streamlined invoice generation workflow', 'Real-time invoice preview and printing'],
      icon: <Layers className="w-8 h-8" />,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'QR Code Label Printing & Management System',
      tech: ['.NET Core', 'C#', 'React.js', 'SQL Server'],
      description: 'Automated QR code label generation system with real-time preview and printing workflows. Implemented centralized label template management for manufacturing operations.',
      results: ['Reduced label preparation time by 60%', 'Centralized template management', 'Real-time label preview capability'],
      icon: <Code2 className="w-8 h-8" />,
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Automated Storage & Retrieval System (ASRS)',
      tech: ['C#', 'Windows Forms', 'SQL Server', 'Siemens S7 PLC'],
      description: 'Automation software controlling warehouse storage and retrieval operations. Implemented Siemens S7 PLC communication protocol and Windows Services for background processes.',
      results: ['Improved warehouse operational efficiency', 'Automated pallet movement', 'Real-time machine interaction'],
      icon: <Server className="w-8 h-8" />,
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Automated Component Verification System',
      tech: ['VB.NET', 'Oracle Database', 'RS232 Serial Communication'],
      description: 'Automated component verification system integrating weighing scale hardware via RS232 serial communication. Implemented validation logic for detecting incorrect entries.',
      results: ['Reduced inward inspection time by 70%', 'Automated validation logic', 'Complete traceability with Oracle storage'],
      icon: <Cpu className="w-8 h-8" />,
      color: 'from-orange-500 to-red-500',
    },
    {
      title: 'Metrology Calibration Management System',
      tech: ['ASP.NET Web Forms', 'C#', 'Oracle'],
      description: 'Web-based system for instrument tracking and calibration scheduling with automated alerts and maintenance reminders.',
      results: ['Optimized database queries for faster retrieval', 'Automated calibration alerts', 'Maintenance scheduling system'],
      icon: <Database className="w-8 h-8" />,
      color: 'from-indigo-500 to-blue-500',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section header animation
      gsap.fromTo(
        '.projects-header',
        { y: 50, opacity: 0 },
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

      // Project cards 3D rise animation
      gsap.fromTo(
        '.project-card',
        { y: 100, rotateX: 20, opacity: 0 },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00d4ff]/30 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00d4ff]/30 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="projects-header text-center mb-16">
          <span className="text-[#00d4ff] text-sm font-semibold tracking-widest uppercase">
            Portfolio
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            A showcase of enterprise applications and industrial automation systems I've built
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid grid md:grid-cols-2 gap-6 lg:gap-8" style={{ perspective: '1000px' }}>
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`project-card group ${index === 2 ? 'md:col-span-2' : ''} ${
                index % 2 === 1 && index !== 2 ? 'md:mt-12' : ''
              }`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="relative h-full p-6 sm:p-8 bg-[#2a2a2a] rounded-xl border border-[#4a4a4a] overflow-hidden hover:border-[#00d4ff] transition-all duration-500 hover:shadow-xl hover:shadow-[#00d4ff]/10">
                {/* Background gradient */}
                <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${project.color} opacity-5 rounded-full filter blur-3xl transform translate-x-1/2 -translate-y-1/2 group-hover:opacity-10 transition-opacity duration-500`}></div>

                {/* Content */}
                <div className="relative">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 bg-gradient-to-br ${project.color} rounded-lg text-white`}>
                      {project.icon}
                    </div>
                    <button className="p-2 text-gray-500 hover:text-[#00d4ff] transition-colors duration-300">
                      <ExternalLink className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-[#00d4ff] transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs font-medium bg-[#1a1a1a] text-gray-400 rounded border border-[#4a4a4a] group-hover:border-[#00d4ff]/50 group-hover:text-[#00d4ff] transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Results */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-[#00d4ff]">
                      <TrendingUp className="w-4 h-4" />
                      <span className="font-medium">Key Results</span>
                    </div>
                    <ul className="space-y-1">
                      {project.results.map((result, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-500">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
