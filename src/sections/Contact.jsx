import React from "react";
import { motion } from "framer-motion";
import {
  Mail, Github, Linkedin, Instagram,
  MapPin, Send, ArrowRight
} from "lucide-react";
import { personalData } from "../data";
import { useLanguage } from "../context/LanguageContext";

const Contact = () => {
  const { language } = useLanguage();

  const t = {
    id: {
      badge: "Tersedia untuk proyek baru",
      title: "Mari Berkolaborasi",
      desc: "Punya ide, proyek, atau sekadar ingin berkenalan? Saya selalu terbuka untuk diskusi. Kirim pesan dan saya akan segera merespons!",
      contactInfo: "Informasi Kontak",
      followMe: "Temukan Saya",
      location: "Lampung, Indonesia",
      ctaTitle: "Siap Memulai?",
      ctaDesc: "Klik tombol di bawah — template pesan sudah disiapkan, Anda tinggal menambahkan detail yang ingin dibahas.",
      ctaBtn: "Kirim Pesan via Email",
      ctaNote: "Biasanya merespons dalam 1×24 jam",
    },
    en: {
      badge: "Available for new projects",
      title: "Let's Collaborate",
      desc: "Have an idea, a project, or just want to say hello? I'm always open for a conversation. Send a message and I'll get back to you soon!",
      contactInfo: "Contact Info",
      followMe: "Find Me On",
      location: "Lampung, Indonesia",
      ctaTitle: "Ready to Start?",
      ctaDesc: "Click the button below — a message template is ready for you, just add the details you'd like to discuss.",
      ctaBtn: "Send Email Message",
      ctaNote: "Usually responds within 24 hours",
    },
  };

  const text = t[language];

  const emailHref =
    language === "id"
      ? `https://mail.google.com/mail/?view=cm&fs=1` +
        `&to=hafisyulianto540@gmail.com` +
        `&su=Halo%20Hafis%20-%20Perkenalan%20%26%20Diskusi` +
        `&body=Halo%20Hafis%2C%0A%0APerkenalkan%2C%20nama%20saya%20%5BNama%20Anda%5D%20dari%20%5BInstansi%2FPerusahaan%5D.%0A%0ASaya%20menemukan%20portofolio%20Anda%20dan%20tertarik%20untuk%20terhubung.%0A%0ASaya%20ingin%20mendiskusikan%3A%0A%E2%80%BA%20%5BTuliskan%20topik%20yang%20ingin%20dibahas%5D%0A%0ATerima%20kasih%20atas%20waktunya%2C%20Hafis.%0A%0ASalam%20hangat%2C%0A%5BNama%20Anda%5D%0A%5BKontak%20%2F%20Nomor%20Telepon%5D`
      : `https://mail.google.com/mail/?view=cm&fs=1` +
        `&to=hafisyulianto540@gmail.com` +
        `&su=Hello%20Hafis%20-%20Introduction%20%26%20Discussion` +
        `&body=Hello%20Hafis%2C%0A%0AMy%20name%20is%20%5BYour%20Name%5D%20from%20%5BCompany%2FOrganization%5D.%0A%0AI%20came%20across%20your%20portfolio%20and%20would%20love%20to%20connect.%0A%0AI%27d%20like%20to%20discuss%3A%0A%E2%80%BA%20%5BDescribe%20what%20you%27d%20like%20to%20talk%20about%5D%0A%0AThank%20you%20for%20your%20time%2C%20Hafis.%0A%0ABest%20regards%2C%0A%5BYour%20Name%5D%0A%5BContact%20%2F%20Phone%20Number%5D`;

  const socials = [
    { name: "GitHub",    url: "https://github.com/hafisyulianto",      icon: Github,    color: "hover:border-white/40 hover:text-white hover:bg-white/8" },
    { name: "LinkedIn",  url: "https://linkedin.com/in/hafisyulianto", icon: Linkedin,  color: "hover:border-blue-400/40 hover:text-blue-400 hover:bg-blue-400/8" },
    { name: "Instagram", url: "https://instagram.com/hafisyulianto_",  icon: Instagram, color: "hover:border-pink-400/40 hover:text-pink-400 hover:bg-pink-400/8" },
  ];

  return (
    <footer
      id="contact"
      className="relative pt-24 pb-10 bg-gradient-to-b from-zinc-950 to-black text-white scroll-mt-24 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-indigo-700/8 blur-[140px] pointer-events-none rounded-full" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-6xl">

        {/* ── SECTION HEADER (tengah) ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-green-400 bg-green-400/10 border border-green-400/20 rounded-full px-4 py-1.5 mb-5">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            {text.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            {text.title}
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-5" />
          <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            {text.desc}
          </p>
        </motion.div>

        {/* ── BODY: 2 KOLOM ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 items-start">

          {/* KIRI — Info Kontak + Sosial */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Info Kontak */}
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">
                {text.contactInfo}
              </p>
              <div className="space-y-4">
                {/* Email */}
                <div className="flex items-center gap-4 group">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <Mail size={18} className="text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">Email</p>
                    <p className="text-sm sm:text-base text-gray-200 font-medium">
                      hafisyulianto540@gmail.com
                    </p>
                  </div>
                </div>
                {/* Lokasi */}
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                    <MapPin size={18} className="text-purple-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">{text.location.split(",")[1] ? (language === "id" ? "Lokasi" : "Location") : "Location"}</p>
                    <p className="text-sm sm:text-base text-gray-200 font-medium">{text.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sosial */}
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">
                {text.followMe}
              </p>
              <div className="flex flex-wrap gap-3">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center gap-2 text-gray-400 border border-white/10 bg-white/5 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${s.color}`}
                  >
                    <s.icon size={16} />
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* KANAN — CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-8 sm:p-10 overflow-hidden"
          >
            {/* Glow dalam kartu */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600/15 blur-[60px] rounded-full pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-600/10 blur-[60px] rounded-full pointer-events-none" />

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-500/20 flex items-center justify-center mb-6">
                <Send size={22} className="text-blue-400" />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                {text.ctaTitle}
              </h3>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-8">
                {text.ctaDesc}
              </p>

              {/* Tombol utama */}
              <a
                href={emailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 shadow-[0_0_30px_rgba(37,99,235,0.3)] hover:shadow-[0_0_50px_rgba(37,99,235,0.5)] hover:-translate-y-0.5 group"
              >
                <Mail size={18} />
                {text.ctaBtn}
                <ArrowRight size={16} className="ml-auto group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Catatan kecil */}
              <p className="text-center text-xs text-gray-600 mt-4">
                {text.ctaNote}
              </p>
            </div>
          </motion.div>
        </div>

        {/* ── FOOTER BAWAH ── */}
        <div className="border-t border-white/5 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()}{" "}
              <span className="text-blue-400 font-medium">{personalData.name}</span>.{" "}
              {language === "id" ? "Hak cipta dilindungi." : "All rights reserved."}
            </p>
            <div className="flex gap-2">
              {personalData.socials.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  title={social.name}
                  className="text-gray-500 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/5"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Contact;
