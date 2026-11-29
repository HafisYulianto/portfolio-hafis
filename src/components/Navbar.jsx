import React, { useState, useEffect, useRef } from "react";
import { Menu, X, Volume2, VolumeX } from "lucide-react";
import bgMusic from '../assets/bg-music.mp3';
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from '../context/LanguageContext';

const Navbar = () => {
  const { language, toggleLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Tutup menu mobile saat resize ke layar besar
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navLinks = language === 'id' ? [
    { name: "Beranda",     href: "#home" },
    { name: "Tentang",     href: "#about" },
    { name: "Keahlian",    href: "#skills" },
    { name: "Pengalaman",  href: "#experience" },
    { name: "Prestasi",    href: "#achievements" },
    { name: "Sertifikasi", href: "#certifications" },
    { name: "Proyek",      href: "#projects" },
    { name: "Kontak",      href: "#contact" },
  ] : [
    { name: "Home",           href: "#home" },
    { name: "About",          href: "#about" },
    { name: "Skills",         href: "#skills" },
    { name: "Experience",     href: "#experience" },
    { name: "Achievements",   href: "#achievements" },
    { name: "Certifications", href: "#certifications" },
    { name: "Projects",       href: "#projects" },
    { name: "Contact",        href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 flex flex-col items-center px-3 sm:px-4 ${
        scrolled ? "pt-3 sm:pt-4" : "pt-4 sm:pt-6"
      }`}
    >
      <div
        className={`flex justify-between items-center transition-all duration-500 relative z-50 w-full ${
          scrolled
            ? "max-w-7xl bg-[#030712]/85 backdrop-blur-2xl border border-white/10 rounded-2xl px-4 sm:px-5 py-2.5 shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
            : "container px-3 sm:px-4 py-2 bg-transparent"
        }`}
      >
        {/* Logo */}
        <a
          href="#"
          className="text-2xl sm:text-3xl font-extrabold tracking-tighter bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 bg-clip-text text-transparent hover:scale-105 transition-transform flex items-center shrink-0"
        >
          H<span className="text-white">y</span>
        </a>

        {/* Menu Desktop — tampil di layar ≥ lg (1024px) */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-400 hover:text-white transition-all text-[11px] xl:text-xs 2xl:text-sm font-medium tracking-wide relative group px-2 xl:px-2.5 py-1.5 rounded-lg hover:bg-white/5"
            >
              {link.name}
              <span className="absolute bottom-0.5 left-2 right-2 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
            </a>
          ))}
        </nav>

        {/* Tombol Kanan */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={toggleLanguage}
            className="font-bold text-xs text-gray-300 hover:text-white transition-colors rounded-full border border-white/10 bg-white/5 hover:bg-white/10 w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center cursor-pointer"
            title={language === 'id' ? 'Ganti Bahasa' : 'Toggle Language'}
          >
            {language.toUpperCase()}
          </button>

          <button
            onClick={toggleMusic}
            className="text-gray-300 hover:text-white transition-colors rounded-full border border-white/10 bg-white/5 hover:bg-white/10 w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center cursor-pointer"
            title={language === 'id' ? 'Putar/Hentikan Musik' : 'Play/Pause Music'}
          >
            {isPlaying ? <Volume2 size={16} className="text-blue-400" /> : <VolumeX size={16} />}
          </button>

          {/* Hamburger — tampil di layar < lg */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white p-1.5 focus:outline-none cursor-pointer rounded-lg hover:bg-white/5 transition-colors"
            aria-label={isOpen
              ? (language === 'id' ? 'Tutup menu' : 'Close menu')
              : (language === 'id' ? 'Buka menu' : 'Open menu')}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Menu Mobile / Tablet (Dropdown) */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed inset-0 bg-black/50 z-30 lg:hidden"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              className="relative z-40 w-full max-w-sm mt-2 lg:hidden bg-[#030712]/98 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] overflow-hidden"
            >
              <div className="grid grid-cols-2 p-3 gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-gray-300 hover:text-white hover:bg-white/8 text-sm font-medium tracking-wide transition-all rounded-xl px-4 py-3 text-center border border-transparent hover:border-white/10 cursor-pointer"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <audio ref={audioRef} src={bgMusic} loop />
    </header>
  );
};

export default Navbar;
