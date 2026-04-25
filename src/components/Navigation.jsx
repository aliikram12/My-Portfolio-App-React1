import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Briefcase, FileText, Contact2Icon, Link, Menu, ChevronUp } from 'lucide-react';

const navItems = [
  { id: 'home', label: 'ME', icon: User },
  { id: 'about', label: 'About', icon: Briefcase },
  { id: 'portfolio', label: 'Portfolio', icon: FileText },
  { id: 'contact', label: 'Contact', icon: Contact2Icon },
  { id: 'links', label: 'Links', icon: Link },
];

function Navigation({ activeSection, setActiveSection }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileHidden, setIsMobileHidden] = useState(false);

  useEffect(() => {
    const isDesktop = window.innerWidth >= 768;

    // DESKTOP AUTO-HIDE (Unchanged)
    if (!isHovered && isDesktop) {
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 3000);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(true);
    }

    // MOBILE AUTO-HIDE (New Logic)
    if (!isDesktop) {
      const mobileTimer = setTimeout(() => {
        setIsMobileHidden(true);
      }, 4000); // Hides after 4 seconds of inactivity
      return () => clearTimeout(mobileTimer);
    }
  }, [isHovered, activeSection]); // Reset timer when user changes section

  const navVariants = {
    hidden: {
      width: 60,
      height: 60,
      borderRadius: 30,
      opacity: 0.6,
      scale: 0.9,
      y: 0
    },
    visible: {
      width: 'auto',
      height: 'auto',
      borderRadius: 9999,
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 260,
        damping: 20
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <>
      {/* MOBILE TOGGLE BUTTON (White color as requested) */}
      <div className="fixed md:hidden top-6 right-6 z-[110]">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="w-12 h-12 bg-gradient-red-yellow rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,0,0,0.4)] border border-white/20"
        >
          {isMobileMenuOpen ? (
            <ChevronUp size={24} className="text-white rotate-90" />
          ) : (
            <Menu size={24} className="text-white" />
          )}
        </motion.button>
      </div>

      {/* MOBILE SIDE DRAWER */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[105] md:hidden"
            />
            
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 w-[80%] max-w-[300px] h-full bg-[#0a0a0a] z-[108] md:hidden border-l border-white/10 p-8 pt-24 shadow-[-20px_0_50px_rgba(0,0,0,0.5)]"
            >
              <div className="flex flex-col gap-6">
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.4em] mb-4">Navigation</p>
                {navItems.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      initial={{ x: 50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      onClick={() => {
                        setActiveSection(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className="flex items-center gap-4 group text-left"
                    >
                      <div className={`p-3 rounded-2xl transition-all duration-300 ${isActive ? 'bg-gradient-red-yellow text-white shadow-lg' : 'bg-white/5 text-gray-500 group-hover:text-white'}`}>
                        <item.icon size={22} />
                      </div>
                      <div>
                        <span className={`text-sm font-bold uppercase tracking-widest block ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>
                          {item.label}
                        </span>
                        {isActive && <motion.div layoutId="mobile-indicator" className="h-0.5 w-4 bg-accent mt-1 rounded-full" />}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Drawer Footer Branding */}
              <div className="absolute bottom-10 left-8">
                <h4 className="font-['Oswald'] text-xl font-bold text-white/20 uppercase tracking-tighter">IKRAM.</h4>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* DESKTOP FLOATING PILL (Hidden on mobile) */}
      <motion.nav
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        initial="hidden"
        animate={isVisible || isHovered ? "visible" : "hidden"}
        variants={navVariants}
        className="fixed z-50 bottom-auto top-8 left-1/2 -translate-x-1/2 shadow-[0_20px_50px_rgba(0,0,0,0.5)] cursor-pointer hidden md:block"
      >
        <div className="relative flex items-center justify-center gap-3 p-2 bg-black/80 backdrop-blur-2xl border border-white/10 rounded-full h-full w-full">
          
          <AnimatePresence>
            {(!isVisible && !isHovered) && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Menu className="text-white" size={24} />
              </motion.div>
            )}
          </AnimatePresence>

          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <motion.button
                key={item.id}
                variants={itemVariants}
                onClick={() => setActiveSection(item.id)}
                className={`relative flex items-center justify-center gap-2 px-6 py-3 rounded-full transition-all duration-300
                  ${isActive ? 'text-white' : 'text-gray-400 hover:text-white'}
                `}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 bg-gradient-red-yellow rounded-full shadow-[0_0_20px_rgba(255,0,0,0.3)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}

                <item.icon size={20} className="relative z-10" />

                <span className={`relative z-10 font-bold text-xs uppercase tracking-widest
                  ${(isVisible || isHovered) ? 'block' : 'hidden'}
                `}>
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </motion.nav>
    </>
  );
}

export default Navigation;