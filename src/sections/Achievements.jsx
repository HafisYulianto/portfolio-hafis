import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Award, ExternalLink, Eye, X } from "lucide-react";
import { achievements, certifications } from "../data"; 
import { useLanguage } from "../context/LanguageContext";

const Achievements = () => {
  const { language } = useLanguage();
  const [selectedItem, setSelectedItem] = useState(null);

  // Close modal on Escape key press and manage scroll locking
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    if (selectedItem) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem]);

  return (
    <section id="achievements" className="py-20 bg-zinc-950 border-t border-white/5 text-white relative z-10 scroll-mt-24">
      <div className="container mx-auto px-6">
        
        {/* === PRESTASI SECTION === */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-yellow-300 to-amber-500 bg-clip-text text-transparent inline-block">
            {language === 'id' ? "Prestasi" : "Achievements"}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-yellow-300 to-amber-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Grid / Flex Prestasi */}
        <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto mb-20">
          {achievements[language].map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="w-full md:w-[calc(50%-0.75rem)] bg-white/[0.02] backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-white/[0.05] shadow-xl flex flex-col hover:border-yellow-500/50 hover:bg-white/[0.04] hover:-translate-y-1 transition-all duration-300 group"
            >
              {/* Foto / Thumbnail jika ada */}
              {item.image && (
                <div 
                  onClick={() => setSelectedItem({ ...item, type: 'achievement' })}
                  className="relative h-44 sm:h-48 w-full rounded-xl overflow-hidden mb-4 border border-white/10 bg-zinc-900 cursor-pointer group/img shrink-0"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="px-3.5 py-1.5 bg-yellow-500/90 text-zinc-950 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-lg">
                      <Eye size={14} />
                      {language === 'id' ? "Pratinjau Foto" : "Preview Photo"}
                    </span>
                  </div>
                </div>
              )}

              {/* Konten Card */}
              <div className="flex items-start gap-3.5 mb-2">
                <div className="p-2.5 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-yellow-500 shrink-0">
                  <Trophy size={22} />
                </div>
                <div className="w-full">
                  <h3 className="text-base sm:text-lg font-bold text-white mb-1 group-hover:text-yellow-400 transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-yellow-400/90 text-xs sm:text-sm font-medium">
                    {item.issuer} • {item.year}
                  </p>
                </div>
              </div>

              {/* Deskripsi */}
              <p className="text-gray-400 text-sm text-justify leading-relaxed mb-4 flex-grow">
                {item.desc}
              </p>

              {/* Tombol Aksi (Foto & Link) */}
              {(item.image || item.link) && (
                <div className="mt-auto pt-3 border-t border-white/5 flex flex-wrap items-center gap-2">
                  {item.image && (
                    <button
                      onClick={() => setSelectedItem({ ...item, type: 'achievement' })}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10 transition-all cursor-pointer"
                    >
                      <Eye size={13} />
                      {language === 'id' ? "Lihat Foto" : "View Photo"}
                    </button>
                  )}

                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-yellow-500/10 text-yellow-400 border border-yellow-500/30 hover:bg-yellow-500/20 hover:border-yellow-500/50 transition-all cursor-pointer"
                    >
                      <ExternalLink size={13} />
                      {language === 'id' ? "Lihat Kredensial" : "View Credential"}
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* === SERTIFIKASI SECTION === */}
        <div id="certifications" className="scroll-mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-sky-300 to-blue-500 bg-clip-text text-transparent inline-block">
            {language === 'id' ? "Sertifikasi" : "Certifications"}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-sky-300 to-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Grid / Flex Sertifikasi */}
        <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
          {certifications[language].map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="w-full md:w-[calc(50%-0.75rem)] bg-white/[0.02] backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-white/[0.05] shadow-xl flex flex-col hover:border-blue-500/50 hover:bg-white/[0.04] hover:-translate-y-1 transition-all duration-300 group"
            >
              {/* Foto / Thumbnail jika ada */}
              {item.image && (
                <div 
                  onClick={() => setSelectedItem({ ...item, type: 'certification' })}
                  className="relative h-44 sm:h-48 w-full rounded-xl overflow-hidden mb-4 border border-white/10 bg-zinc-900 cursor-pointer group/img shrink-0"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="px-3.5 py-1.5 bg-blue-600 text-white rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-lg">
                      <Eye size={14} />
                      {language === 'id' ? "Pratinjau Sertifikat" : "Preview Certificate"}
                    </span>
                  </div>
                </div>
              )}

              {/* Konten Card */}
              <div className="flex items-start gap-3.5 mb-2">
                <div className="p-2.5 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-500 shrink-0">
                  <Award size={22} />
                </div>
                <div className="w-full">
                  <h3 className="text-base sm:text-lg font-bold text-white mb-1 group-hover:text-blue-400 transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-blue-400/90 text-xs sm:text-sm font-medium">
                    {item.issuer} • {item.year}
                  </p>
                </div>
              </div>

              {/* Deskripsi */}
              <p className="text-gray-400 text-sm text-justify leading-relaxed mb-4 flex-grow">
                {item.desc}
              </p>

              {/* Tombol Aksi (Foto & Link) */}
              {(item.image || item.link) && (
                <div className="mt-auto pt-3 border-t border-white/5 flex flex-wrap items-center gap-2">
                  {item.image && (
                    <button
                      onClick={() => setSelectedItem({ ...item, type: 'certification' })}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10 transition-all cursor-pointer"
                    >
                      <Eye size={13} />
                      {language === 'id' ? "Lihat Sertifikat" : "View Certificate"}
                    </button>
                  )}

                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/30 hover:bg-blue-500/20 hover:border-blue-500/50 transition-all cursor-pointer"
                    >
                      <ExternalLink size={13} />
                      {language === 'id' ? "Verifikasi Kredensial" : "Verify Credential"}
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        </div>

      </div>

      {/* === MODAL LIGHTBOX DETAIL FOTO & LINK === */}
      <AnimatePresence>
        {selectedItem && (
          <div 
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              {/* Header Modal */}
              <div className="flex items-center justify-between p-4 border-b border-white/10 bg-zinc-950/80">
                <div className="flex items-center gap-2.5 overflow-hidden pr-2">
                  <span className={`p-1.5 rounded-lg shrink-0 ${selectedItem.type === 'achievement' ? 'bg-yellow-500/10 text-yellow-400' : 'bg-blue-500/10 text-blue-400'}`}>
                    {selectedItem.type === 'achievement' ? <Trophy size={18} /> : <Award size={18} />}
                  </span>
                  <h4 className="font-semibold text-white text-sm sm:text-base truncate">
                    {selectedItem.title}
                  </h4>
                </div>
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer shrink-0"
                  aria-label="Tutup modal"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Isi Modal: Gambar Foto & Info */}
              <div className="p-4 sm:p-6 overflow-y-auto modal-scrollbar flex flex-col items-center">
                {selectedItem.image && (
                  <div className="w-full flex justify-center mb-4 bg-black/40 p-2 rounded-xl border border-white/5">
                    <img
                      src={selectedItem.image}
                      alt={selectedItem.title}
                      className="max-h-[55vh] w-auto max-w-full object-contain rounded-lg shadow-lg"
                    />
                  </div>
                )}

                {/* Deskripsi dan Info */}
                <div className="w-full bg-white/[0.03] p-4 rounded-xl border border-white/5">
                  <p className={`text-xs sm:text-sm font-semibold mb-1.5 ${selectedItem.type === 'achievement' ? 'text-yellow-400' : 'text-blue-400'}`}>
                    {selectedItem.issuer} • {selectedItem.year}
                  </p>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed text-justify">
                    {selectedItem.desc}
                  </p>
                </div>
              </div>

              {/* Footer Modal dengan Link (jika tersedia) */}
              <div className="p-4 border-t border-white/10 bg-zinc-950/80 flex items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="px-4 py-2 text-xs sm:text-sm text-gray-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  {language === 'id' ? "Tutup" : "Close"}
                </button>

                {selectedItem.link ? (
                  <a
                    href={selectedItem.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      selectedItem.type === 'achievement'
                        ? "bg-yellow-500 text-zinc-950 hover:bg-yellow-400 shadow-lg shadow-yellow-500/20"
                        : "bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-600/20"
                    }`}
                  >
                    <ExternalLink size={16} />
                    {language === 'id' ? "Buka Tautan Kredensial" : "Open Credential Link"}
                  </a>
                ) : null}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Achievements;