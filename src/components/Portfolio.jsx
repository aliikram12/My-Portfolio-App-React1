import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Search } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'National College of Tech',
    category: 'Website',
    tech: 'React • Tailwind • Framer',
    description: 'A premium educational platform featuring dynamic course management and modern UI.',
    link: '#',
    image: '/college.png'
  },
  {
    id: 2,
    title: 'Chand Caterers',
    category: 'Website',
    tech: 'HTML • CSS • Bootstrap',
    description: 'Elegant landing page for a luxury catering service with integrated menu booking.',
    link: '#',
    image: '/catering.png'
  },
  {
    id: 3,
    title: 'MALoon Finance',
    category: 'Web App',
    tech: 'React • Redux • Chart.js',
    description: 'Modern fintech dashboard with real-time analytics and financial tracking.',
    link: '#',
    image: '/fintech.png'
  },
  {
    id: 4,
    title: 'SESS Project',
    category: 'Full Stack',
    tech: 'Node.js • MongoDB • React',
    description: 'Advanced admin portal with user management and complex data visualization.',
    link: '#',
    image: '/admin.png'
  },
  {
    id: 5,
    title: 'Learning Portal',
    category: 'Web App',
    tech: 'Next.js • Firebase • Tailwind',
    description: 'Robust e-learning system with video streaming and student progress tracking.',
    link: '#',
    image: '/learning.png'
  },
  {
    id: 6,
    title: 'Admin Suite Pro',
    category: 'Tools',
    tech: 'PHP • MySQL • jQuery',
    description: 'Complete management system for operations, records, and administrative tasks.',
    link: '#',
    image: '/management.png'
  },
];


const filters = ['All', 'Web App', 'Full Stack', 'Website', 'Tools'];

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  // Track which project is tapped on mobile
  const [tappedId, setTappedId] = useState(null);

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  const handleProjectClick = (id) => {
    // If user taps the same project again, hide overlay
    // If they tap a new project, show that overlay
    setTappedId(tappedId === id ? null : id);
  };

  return (
    <section className="bg-black text-white py-16 md:py-24 min-h-screen w-[98.9vw] relative overflow-x-hidden font-['Poppins'] selection:bg-accent selection:text-white">
      
      {/* Premium Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-highlight/10 rounded-full blur-[120px]"></div>
      </div>

      {/* Background Decorative Text */}
      <div className="absolute top-10 md:top-20 text-center w-full overflow-hidden pointer-events-none opacity-[0.03] select-none">
        <h1 className="text-[6rem] md:text-[15rem] font-bold uppercase whitespace-nowrap leading-none tracking-tighter">
          PROJECTS
        </h1>
      </div>

      <div className="container mx-auto px-4 md:px-12 max-w-7xl relative z-10">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-8">
          <div className="space-y-4">
            <div className="flex items-center border w-fit px-4 py-1.5 text-white rounded-full bg-black gap-3 shadow-lg">
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute h-full w-full rounded-full bg-white opacity-50"></span>
                <div className="rounded-full h-2 w-2 bg-white"></div>
              </div>
              <span className="text-[9px] md:text-[10px] font-bold tracking-widest uppercase">My Showcase</span>
            </div>
            <h2 className="font-bold text-5xl lg:text-8xl uppercase leading-[0.9] tracking-tighter text-white">
              FEATURED <br /> <span className="text-gradient-red-yellow">CREATIONS</span>
            </h2>

          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-3 w-full md:w-auto">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => {
                  setActiveFilter(filter);
                  setTappedId(null);
                }}
                className={`px-6 py-2.5 rounded-full border text-[10px] md:text-[11px] font-bold uppercase tracking-widest transition-all duration-500 whitespace-nowrap
                  ${activeFilter === filter
                    ? 'bg-gradient-red-yellow text-white border-transparent shadow-[0_0_20px_rgba(255,0,0,0.3)]'
                    : 'border-white/10 text-gray-400 hover:border-accent hover:text-white hover:bg-white/5'}
                `}
              >
                {filter}
              </button>
            ))}
          </div>

        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project, index) => {
              const isTapped = tappedId === project.id;

              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, ease: "circOut" }}
                  className="group relative cursor-pointer"
                  onClick={() => handleProjectClick(project.id)}
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-white/5 backdrop-blur-sm shadow-2xl border border-white/10 group-hover:border-accent/50 transition-all duration-700 group-hover:shadow-[0_0_30px_rgba(255,0,0,0.15)]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className={`w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 
                        ${isTapped ? 'grayscale-0 scale-105' : ''}`}
                    />

                    {/* Overlay - Triggers on group-hover (PC) or isTapped (Mobile) */}
                    <div className={`absolute inset-0 bg-black/80 transition-all duration-500 backdrop-blur-[2px] flex flex-col justify-end p-6 md:p-8
                      ${isTapped ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                      
                      <div className="flex justify-between items-start mb-4">
                        <div className="space-y-1">
                          <span className={`text-highlight text-[9px] md:text-[10px] font-bold tracking-[0.3em] uppercase block transform transition-all duration-500
                            ${isTapped ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'}`}>
                            {project.category}
                          </span>
                          <h3 className={`text-2xl md:text-3xl font-bold text-white uppercase leading-none tracking-tighter transform transition-all duration-500 delay-100
                            ${isTapped ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'}`}>
                            {project.title}
                          </h3>

                        </div>
                        
                        <div className="flex gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(project.link, '_blank');
                            }}
                            className="p-3 md:p-4 bg-white/10 rounded-full hover:bg-gradient-red-yellow transition-all duration-300 text-white shadow-lg"
                          >
                            <ExternalLink size={18} />
                          </button>

                        </div>
                      </div>

                      <p className={`text-gray-300 text-xs mb-4 line-clamp-2 font-sans transition-opacity duration-500 delay-150
                        ${isTapped ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                          {project.description}
                      </p>

                      <div className={`pt-4 border-t border-white/10 flex items-center justify-between transition-opacity duration-500 delay-200
                        ${isTapped ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                        <span className="font-sans text-[10px] md:text-[11px] text-gray-500 italic">{project.tech}</span>
                        <div className="h-2 w-2 rounded-full bg-accent animate-pulse"></div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-between items-center px-1">
                    <span className="text-[9px] md:text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                      {index + 1 < 10 ? `0${index + 1}` : index + 1} / Project
                    </span>
                    <div className="h-[1px] flex-grow mx-4 bg-white/5"></div>
                    <Search size={14} className={isTapped ? "text-accent" : "text-gray-600"} />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
      
      <div className="h-24 md:hidden" />
    </section>
  );
};

export default Portfolio;