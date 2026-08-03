import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download, Mail, Code, Briefcase, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const expRef = useRef(null);
  const skillsRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animations
      gsap.fromTo('.hero-elem', 
        { y: 40, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: 'power3.out', delay: 0.2 }
      );

      // About Animations
      gsap.fromTo('.about-elem',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out', scrollTrigger: {
            trigger: aboutRef.current,
            start: 'top 80%',
        }}
      );

      // Experience Timeline Animations
      const cards = gsap.utils.toArray('.exp-card');
      cards.forEach((card, i) => {
        gsap.fromTo(card,
          { x: i % 2 === 0 ? -50 : 50, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            onEnter: () => {
              gsap.fromTo(card.querySelector('.timeline-dot'), 
                { scale: 0.5, opacity: 0.5 }, 
                { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' }
              );
            }
          }}
        );
      });

      // Skills Animations
      const skillCards = gsap.utils.toArray('.skill-card');
      skillCards.forEach(card => {
        const percent = card.getAttribute('data-percent');
        const circle = card.querySelector('.progress-ring__circle');
        const counter = card.querySelector('.skill-counter');
        const radius = circle.r.baseVal.value;
        const circumference = radius * 2 * Math.PI;
        const offset = circumference - (percent / 100) * circumference;

        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        circle.style.strokeDashoffset = circumference;

        ScrollTrigger.create({
          trigger: card,
          start: 'top 90%',
          onEnter: () => {
            gsap.to(circle, {
              strokeDashoffset: offset,
              duration: 1.5,
              ease: 'power2.inOut'
            });
            gsap.to(counter, {
              textContent: percent,
              duration: 1.5,
              snap: { textContent: 1 },
              ease: 'power2.inOut',
              onUpdate: function() {
                counter.textContent = Math.round(this.targets()[0].textContent) + '%';
              }
            });
          }
        });
      });

      // Contact Animations
      gsap.fromTo('.contact-elem',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: {
          trigger: contactRef.current,
          start: 'top 80%'
        }}
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-background min-h-screen text-primary overflow-hidden">
      
      {/* A. NAVBAR */}
      <nav className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ease-in-out ${isScrolled ? 'bg-secondary/60 backdrop-blur-xl shadow-lg shadow-accent/5 border border-accent/20 rounded-full py-2 px-6' : 'bg-transparent py-4 px-6 rounded-full'}`}>
        <div className="flex items-center justify-between gap-8">
          <span className="font-sans font-bold text-lg tracking-tight text-primary drop-shadow-[0_0_10px_rgba(123,97,255,0.8)]">WB</span>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#about" className="hover:-translate-y-[1px] transition-transform text-primary/80 hover:text-accent">À propos</a>
            <a href="#experience" className="hover:-translate-y-[1px] transition-transform text-primary/80 hover:text-accent">Expérience</a>
            <a href="#skills" className="hover:-translate-y-[1px] transition-transform text-primary/80 hover:text-accent">Compétences</a>
            <a href="#contact" className="hover:-translate-y-[1px] transition-transform text-primary/80 hover:text-accent">Contact</a>
          </div>
          <a href="#" download className="hidden md:flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-full text-sm font-medium hover:scale-[1.03] transition-transform duration-300 shadow-[0_0_15px_rgba(123,97,255,0.4)] hover:shadow-[0_0_25px_rgba(123,97,255,0.6)]">
            <Download size={16} /> CV
          </a>
        </div>
      </nav>

      {/* B. SECTION HERO */}
      <section className="relative h-[100dvh] flex flex-col items-center justify-center px-4" ref={heroRef}>
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/80 to-background z-10"></div>
          {/* Unsplash image representing abstract digital/neon vibe */}
          <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" alt="Futuristic Background" className="w-full h-full object-cover opacity-60" />
        </div>

        <div className="z-20 flex flex-col items-center">
          <div className="hero-elem w-32 h-32 md:w-40 md:h-40 rounded-full bg-secondary border-2 border-accent mb-8 flex items-center justify-center overflow-hidden shadow-[0_0_30px_rgba(123,97,255,0.4)]">
            <span className="text-3xl font-serif text-primary/50 italic">WB</span>
          </div>
          
          <h1 className="hero-elem font-sans font-extrabold text-5xl md:text-7xl lg:text-8xl tracking-tighter text-center text-primary leading-none mb-4 drop-shadow-[0_0_25px_rgba(123,97,255,0.6)]">
            Williams<br/>BIAMOU
          </h1>
          
          <h2 className="hero-elem font-serif italic text-2xl md:text-3xl text-primary/80 mb-8 text-center max-w-2xl">
            Développeur Web & Interfaces Interactives
          </h2>
          
          <div className="hero-elem flex flex-wrap justify-center items-center gap-4 text-mono text-sm md:text-base text-primary/70 mb-12">
            <span>[3] ans d'expérience</span>
            <span className="hidden md:inline text-accent/50">|</span>
            <span>[15]+ projets</span>
            <span className="hidden md:inline text-accent/50">|</span>
            <span>[Paris]</span>
          </div>
          
          <div className="hero-elem flex gap-4">
            <a href="#" download className="flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-[2rem] font-medium hover:scale-[1.03] transition-transform duration-300 shadow-[0_0_20px_rgba(123,97,255,0.4)] hover:shadow-[0_0_35px_rgba(123,97,255,0.6)]">
              Télécharger CV <Download size={18} />
            </a>
            <a href="#contact" className="flex items-center gap-2 border border-accent/40 text-primary px-6 py-3 rounded-[2rem] font-medium hover:scale-[1.03] hover:border-accent transition-all duration-300 hover:bg-accent/5">
              Me contacter
            </a>
          </div>
        </div>
      </section>

      {/* C. A PROPOS */}
      <section id="about" className="py-24 px-6 md:px-12 lg:px-24 bg-secondary relative z-10" ref={aboutRef}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 md:gap-24">
          <div className="md:w-1/3 flex-shrink-0">
            <h2 className="about-elem font-serif italic text-5xl md:text-6xl text-primary leading-tight">Le <br/><span className="text-accent drop-shadow-[0_0_15px_rgba(123,97,255,0.5)]">Manifeste.</span></h2>
          </div>
          <div className="md:w-2/3 border-l-2 border-accent/30 pl-8 md:pl-12 py-2">
            <p className="about-elem font-sans text-lg md:text-xl text-primary/80 leading-relaxed text-balance">
              Je suis un développeur passionné par le web, spécialisé dans les interfaces riches et performantes. Je transforme des idées en expériences interactives mémorables, avec un souci du détail pixel-perfect.
            </p>
          </div>
        </div>
      </section>

      {/* D. EXPERIENCE */}
      <section id="experience" className="py-24 px-6 md:px-12 lg:px-24 bg-background relative z-10" ref={expRef}>
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif italic text-4xl md:text-5xl text-center mb-20 text-primary drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">La Timeline Vivante</h2>
          
          <div className="relative">
            {/* Center Line on Desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-accent/30 -translate-x-1/2"></div>
            
            {/* Experience Cards */}
            <div className="space-y-12">
              {[
                { period: "2020 - 2023", role: "Lead Dev", company: "Entreprise X", desc: "Pilotage d'équipe, conception d'architectures web robustes et développement de features complexes avec React." },
                { period: "2018 - 2020", role: "Développeur Fullstack", company: "Entreprise Y", desc: "Création d'applications complètes, du backend Node.js à l'intégration fluide frontend." },
                { period: "2015 - 2018", role: "Développeur Indépendant", company: "Freelance", desc: "Accompagnement de divers clients dans la numérisation de leurs services. Focus sur l'UI/UX et la performance." }
              ].map((exp, i) => (
                <div key={i} className={`exp-card relative flex flex-col md:flex-row ${i % 2 === 0 ? 'md:flex-row-reverse' : ''} items-center w-full`}>
                  <div className="md:w-1/2 w-full md:px-8 mb-4 md:mb-0">
                    <div className="bg-secondary p-8 rounded-[2rem] border border-white/5 hover:border-accent/30 shadow-lg hover:shadow-[0_8px_32px_-12px_rgba(123,97,255,0.3)] hover:scale-[1.01] transition-all duration-300 group">
                      <div className="font-mono text-accent text-sm mb-2 font-medium">{exp.period}</div>
                      <h3 className="font-sans font-bold text-xl text-primary mb-1 group-hover:text-accent transition-colors">{exp.role}</h3>
                      <div className="font-sans text-primary/60 mb-4">{exp.company}</div>
                      <p className="font-sans text-sm text-primary/80 leading-relaxed">{exp.desc}</p>
                    </div>
                  </div>
                  {/* Timeline Dot Desktop */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-background border-2 border-accent rounded-full z-10 timeline-dot shadow-[0_0_10px_rgba(123,97,255,0.8)]"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* E. COMPETENCES */}
      <section id="skills" className="py-24 px-6 md:px-12 lg:px-24 bg-secondary relative z-10" ref={skillsRef}>
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif italic text-4xl md:text-5xl text-center mb-16 text-primary">Le Tableau de Bord</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { name: "React", percent: 90 },
              { name: "TypeScript", percent: 85 },
              { name: "Node.js", percent: 80 },
              { name: "GSAP", percent: 75 },
              { name: "TailwindCSS", percent: 95 }
            ].map((skill, i) => (
              <div key={i} className="skill-card bg-background rounded-[2rem] border border-white/5 p-6 flex flex-col items-center justify-center shadow-sm hover:shadow-[0_0_20px_rgba(123,97,255,0.2)] hover:border-accent/30 hover:scale-[1.03] transition-all duration-300" data-percent={skill.percent}>
                <div className="relative w-24 h-24 mb-4">
                  <svg className="w-24 h-24 transform -rotate-90 drop-shadow-[0_0_8px_rgba(123,97,255,0.4)]">
                    <circle className="text-white/5" strokeWidth="6" stroke="currentColor" fill="transparent" r="40" cx="48" cy="48" />
                    <circle className="progress-ring__circle text-accent" strokeWidth="6" strokeDasharray="251.2 251.2" strokeDashoffset="251.2" strokeLinecap="round" stroke="currentColor" fill="transparent" r="40" cx="48" cy="48" />
                  </svg>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-mono font-medium text-lg text-primary skill-counter">0%</div>
                </div>
                <h3 className="font-sans font-bold text-primary/90">{skill.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* F. FORMATION */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-background relative z-10">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif italic text-4xl md:text-5xl text-center mb-16 text-primary">Les Fondations</h2>
          <div className="space-y-6">
            {[
              { year: "2015", degree: "Master Ingénierie Web", school: "Université Paris-Saclay" },
              { year: "2013", degree: "Licence Informatique", school: "Université Paris-Saclay" }
            ].map((edu, i) => (
              <div key={i} className="about-elem bg-secondary p-6 md:p-8 rounded-[2rem] border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-accent/30 hover:shadow-[0_0_20px_rgba(123,97,255,0.15)] transition-all">
                <div>
                  <h3 className="font-sans font-bold text-xl text-primary mb-1">{edu.degree}</h3>
                  <div className="font-sans text-primary/60">{edu.school}</div>
                </div>
                <div className="font-mono text-accent bg-accent/10 px-4 py-2 rounded-full self-start md:self-auto text-sm border border-accent/20">{edu.year}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. CONTACT */}
      <section id="contact" className="py-32 px-6 md:px-12 lg:px-24 bg-secondary relative z-10" ref={contactRef}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="contact-elem font-serif italic text-5xl md:text-7xl text-primary mb-12 drop-shadow-[0_0_15px_rgba(123,97,255,0.3)]">Travaillons ensemble</h2>
          
          <div className="contact-elem flex flex-wrap justify-center gap-6 mb-16">
            <a href="#" className="group flex items-center gap-2 font-mono text-sm text-primary/70 hover:text-accent transition-colors">
              <Mail size={18} className="group-hover:-translate-y-1 transition-transform" />
              <span className="relative overflow-hidden">
                Email
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-accent -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>
              </span>
            </a>
            <a href="#" className="group flex items-center gap-2 font-mono text-sm text-primary/70 hover:text-accent transition-colors">
              <Briefcase size={18} className="group-hover:-translate-y-1 transition-transform" />
              <span className="relative overflow-hidden">
                LinkedIn
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-accent -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>
              </span>
            </a>
            <a href="#" className="group flex items-center gap-2 font-mono text-sm text-primary/70 hover:text-accent transition-colors">
              <Code size={18} className="group-hover:-translate-y-1 transition-transform" />
              <span className="relative overflow-hidden">
                GitHub
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-accent -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>
              </span>
            </a>
          </div>
          
          <button className="contact-elem bg-accent text-white px-10 py-5 rounded-[3rem] font-sans font-bold text-lg hover:scale-[1.03] transition-transform duration-300 shadow-[0_0_20px_rgba(123,97,255,0.5)] hover:shadow-[0_0_35px_rgba(123,97,255,0.8)] flex items-center gap-3 mx-auto">
            Envoyer un message <ExternalLink size={20} />
          </button>
        </div>
      </section>

      {/* H. FOOTER */}
      <footer className="bg-background text-primary pt-16 pb-8 px-6 md:px-12 rounded-t-[4rem] relative z-20 border-t border-white/5 -mt-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-sans text-xl font-bold text-primary/90">Williams BIAMOU</div>
          <div className="font-sans text-sm text-primary/50">Fait avec le vibe coding © {new Date().getFullYear()}</div>
          <div className="flex items-center gap-2 font-mono text-xs text-primary/70 bg-secondary px-4 py-2 rounded-full border border-white/5 shadow-[0_0_10px_rgba(123,97,255,0.1)]">
            <span className="w-2 h-2 rounded-full bg-[#00FF00] animate-pulse shadow-[0_0_5px_#00FF00]"></span>
            En ligne
          </div>
        </div>
      </footer>
    </div>
  );
}
