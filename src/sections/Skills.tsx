import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Code2, 
  Server, 
  Database, 
  Cpu, 
  Layers,
  FileCode,
  Globe,
  Settings,
  GitBranch,
  Terminal,
  Box
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Skill {
  name: string;
  icon: React.ReactNode;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const skillCategories: SkillCategory[] = [
    {
      title: 'Languages & Frontend',
      icon: <Code2 className="w-6 h-6" />,
      skills: [
        { name: 'C#', icon: <FileCode className="w-5 h-5" /> },
        { name: 'JavaScript', icon: <Code2 className="w-5 h-5" /> },
        { name: 'TypeScript', icon: <FileCode className="w-5 h-5" /> },
        { name: 'HTML5', icon: <Globe className="w-5 h-5" /> },
        { name: 'CSS3', icon: <Layers className="w-5 h-5" /> },
        { name: 'React.js', icon: <Box className="w-5 h-5" /> },
        { name: 'VB.NET', icon: <FileCode className="w-5 h-5" /> },
      ],
    },
    {
      title: 'Backend Development',
      icon: <Server className="w-6 h-6" />,
      skills: [
        { name: '.NET Core', icon: <Server className="w-5 h-5" /> },
        { name: 'ASP.NET Core', icon: <Globe className="w-5 h-5" /> },
        { name: 'ASP.NET MVC', icon: <Layers className="w-5 h-5" /> },
        { name: 'RESTful API', icon: <Terminal className="w-5 h-5" /> },
        { name: 'Entity Framework', icon: <Database className="w-5 h-5" /> },
        { name: 'LINQ', icon: <Code2 className="w-5 h-5" /> },
        { name: 'Dependency Injection', icon: <Settings className="w-5 h-5" /> },
      ],
    },
    {
      title: 'Database',
      icon: <Database className="w-6 h-6" />,
      skills: [
        { name: 'SQL Server', icon: <Database className="w-5 h-5" /> },
        { name: 'Oracle', icon: <Database className="w-5 h-5" /> },
        { name: 'Stored Procedures', icon: <Terminal className="w-5 h-5" /> },
        { name: 'Query Optimization', icon: <Settings className="w-5 h-5" /> },
        { name: 'Database Design', icon: <Layers className="w-5 h-5" /> },
      ],
    },
    {
      title: 'Automation & Tools',
      icon: <Cpu className="w-6 h-6" />,
      skills: [
        { name: 'Siemens S7 PLC', icon: <Cpu className="w-5 h-5" /> },
        { name: 'RS232 Serial', icon: <Terminal className="w-5 h-5" /> },
        { name: 'Windows Services', icon: <Settings className="w-5 h-5" /> },
        { name: 'Git', icon: <GitBranch className="w-5 h-5" /> },
        { name: 'Visual Studio', icon: <Code2 className="w-5 h-5" /> },
        { name: 'VS Code', icon: <FileCode className="w-5 h-5" /> },
        { name: 'Postman', icon: <Terminal className="w-5 h-5" /> },
      ],
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section header animation
      gsap.fromTo(
        '.skills-header',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Category headers stagger
      gsap.fromTo(
        '.category-header',
        { y: -30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 80%',
          },
        }
      );

      // Skill cards stagger pop
      gsap.fromTo(
        '.skill-card',
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 75%',
          },
        }
      );

      // Scroll rotation effect
      gsap.to('.skill-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
        rotateX: -5,
        stagger: 0.02,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #00d4ff 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="skills-header text-center mb-16">
          <span className="text-[#00d4ff] text-sm font-semibold tracking-widest uppercase">
            Expertise
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            A comprehensive toolkit built over 4+ years of professional development experience
          </p>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid grid md:grid-cols-2 gap-8 lg:gap-12">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className={`category-container ${categoryIndex % 2 === 1 ? 'md:mt-12' : ''}`}
            >
              {/* Category Header */}
              <div className="category-header flex items-center gap-3 mb-6">
                <div className="p-3 bg-[#00d4ff]/10 rounded-lg text-[#00d4ff]">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skill.name}
                    className="skill-card group flex items-center gap-2 px-4 py-3 bg-[#2a2a2a] border border-[#4a4a4a] rounded-lg hover:border-[#00d4ff] hover:-translate-y-2 hover:shadow-lg hover:shadow-[#00d4ff]/20 transition-all duration-300"
                    style={{ 
                      animationDelay: `${(categoryIndex * 7 + skillIndex) * 50}ms`,
                      transformStyle: 'preserve-3d'
                    }}
                  >
                    <span className="text-[#00d4ff] group-hover:scale-125 transition-transform duration-300">
                      {skill.icon}
                    </span>
                    <span className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Connection Lines (decorative) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10" style={{ zIndex: -1 }}>
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00d4ff" stopOpacity="0" />
              <stop offset="50%" stopColor="#00d4ff" stopOpacity="1" />
              <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
};

export default Skills;
