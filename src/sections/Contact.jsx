import React from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Instagram, MapPin, Phone, Send, ExternalLink } from "lucide-react";
import { personalData } from "../data";
import { useLanguage } from "../context/LanguageContext";

const Contact = () => {
  const { language } = useLanguage();

  const t = {
    id: {
      title: "Mari Terhubung",
      subtitle: "Tertarik Bekerja Sama?",
      desc: "Saya selalu terbuka untuk mendiskusikan project baru, ide kreatif, atau peluang kolaborasi. Jangan ragu untuk menghubungi saya kapan saja!",
      emailLabel: "Email",
      locationLabel: "Lokasi",
      location: "Lampung, Indonesia",
      followLabel: "Ikuti Saya",
      contactBtn: "Kirim Pesan",
      availableTag: "Tersedia untuk proyek baru",
      orText: "atau hubungi langsung via",
      cards: [
        { label: "Email", value: "hafisyulianto540@gmail.com", href: "https://mail.google.com/mail/?view=cm&fs=1&to=hafisyulianto540@gmail.com&su=Tawaran%20Kerjasama&body=Halo%20Hafis,%20saya%20tertarik%20untuk%20mendiskusikan%20project..." },
        { label: "Lokasi", value: "Lampung, Indonesia", href: null },
      ],
    },
    en: {
      title: "Let's Connect",
      subtitle: "Interested in Working Together?",
      desc: "I am always open to discussing new projects, creative ideas, or collaboration opportunities. Feel free to reach out to me anytime!",
      emailLabel: "Email",
      locationLabel: "Location",
      location: "Lampung, Indonesia",
      followLabel: "Follow Me",
      contactBtn: "Send Message",
      availableTag: "Available for new projects",
      orText: "or reach me directly via",
      cards: [
        { label: "Email", value: "hafisyulianto540@gmail.com", href: "https://mail.google.com/mail/?view=cm&fs=1&to=hafisyulianto540@gmail.com&su=Job%20Opportunity&body=Hello%20Hafis,%20I%20am%20interested%20in%20discussing%20a%20project..." },
        { label: "Location", value: "Lampung, Indonesia", href: null },
      ],
    },
  };

  const text = t[language];

  // Template email — umum, siap kirim, tinggal isi detail
  const emailHref = language === 'id'
    ? `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=hafisyulianto540@gmail.com` +
      `&su=Halo%20Hafis%20-%20Perkenalan%20%26%20Diskusi` +
      `&body=Halo%20Hafis%2C%0A%0APerkenalkan%2C%20nama%20saya%20%5BNama%20Anda%5D%20dari%20%5BInstansi%2FPerusahaan%5D.%0A%0ASaya%20menemukan%20portofolio%20Anda%20dan%20tertarik%20untuk%20terhubung.%0A%0ASaya%20ingin%20mendiskusikan%3A%0A%E2%80%BA%20%5BTuliskan%20topik%20yang%20ingin%20dibahas%2C%20misalnya%3A%20proyek%20website%2C%20kolaborasi%2C%20peluang%20kerja%2C%20dll.%5D%0A%0AMohon%20informasi%20lebih%20lanjut%20jika%20Anda%20tertarik.%0A%0ATerima%20kasih%20atas%20waktunya%2C%20Hafis.%20Saya%20menantikan%20balasan%20dari%20Anda.%0A%0ASalam%20hangat%2C%0A%5BNama%20Anda%5D%0A%5BKontak%20%2F%20Nomor%20Telepon%5D`
    : `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=hafisyulianto540@gmail.com` +
      `&su=Hello%20Hafis%20-%20Introduction%20%26%20Discussion` +
      `&body=Hello%20Hafis%2C%0A%0AMy%20name%20is%20%5BYour%20Name%5D%20from%20%5BCompany%2FOrganization%5D.%0A%0AI%20came%20across%20your%20portfolio%20and%20would%20love%20to%20connect.%0A%0AI%27d%20like%20to%20discuss%3A%0A%E2%80%BA%20%5BDescribe%20what%20you%27d%20like%20to%20talk%20about%2C%20e.g.%20a%20web%20project%2C%20collaboration%2C%20job%20opportunity%2C%20etc.%5D%0A%0APlease%20let%20me%20know%20if%20you%27re%20interested.%0A%0AThank%20you%20for%20your%20time%2C%20Hafis.%20Looking%20forward%20to%20hearing%20from%20you.%0A%0ABest%20regards%2C%0A%5BYour%20Name%5D%0A%5BContact%20%2F%20Phone%20Number%5D`;

  const socialLinks = [
    { name: "GitHub",    url: "https://github.com/hafisyulianto",    icon: Github,    color: "hover:text-white hover:border-white/40 hover:bg-white/10" },
    { name: "LinkedIn",  url: "https://linkedin.com/in/hafisyulianto", icon: Linkedin, color: "hover:text-blue-400 hover:border-blue-400/40 hover:bg-blue-400/10" },
    { name: "Instagram", url: "https://instagram.com/hafisyulianto_", icon: Instagram, color: "hover:text-pink-400 hover:border-pink-400/40 hover:bg-pink-400/10" },
  ];

  return (
    <footer id="contact" className="relative pt-20 pb-10 bg-gradient-to-b from-zinc-950 to-black text-white scroll-mt-24 overflow-hidden">
      {/* Dekorasi background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">

        {/* === HEADER === */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          {/* Badge tersedia */}
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-green-400 bg-green-400/10 border border-green-400/20 rounded-full px-4 py-1.5 mb-5">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            {text.availableTag}
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            {text.subtitle}
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-5" />
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            {text.desc}
          </p>
        </motion.div>

        {/* === KARTU INFO + SOSIAL === */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto mb-12">
          {/* Kartu Email */}
          <motion.a
            href={emailHref}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            viewport={{ once: true }}
            className="group flex flex-col gap-3 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/40 hover:bg-blue-500/5 transition-all duration-300 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/25 transition-colors">
              <Mail size={18} className="text-blue-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-0.5">{text.emailLabel}</p>
              <p className="text-sm text-gray-200 font-medium break-all">hafisyulianto540@gmail.com</p>
            </div>
            <ExternalLink size={13} className="text-gray-600 group-hover:text-blue-400 transition-colors self-end mt-auto" />
          </motion.a>

          {/* Kartu Lokasi */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col gap-3 p-5 rounded-2xl bg-white/5 border border-white/10 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/20 flex items-center justify-center">
              <MapPin size={18} className="text-purple-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-0.5">{text.locationLabel}</p>
              <p className="text-sm text-gray-200 font-medium">{text.location}</p>
            </div>
          </motion.div>

          {/* Kartu Media Sosial */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-col gap-3 p-5 rounded-2xl bg-white/5 border border-white/10 sm:col-span-2 lg:col-span-1"
          >
            <p className="text-xs text-gray-500 font-medium">{text.followLabel}</p>
            <div className="flex gap-3 flex-wrap">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  title={s.name}
                  className={`flex items-center gap-2 text-gray-400 border border-white/10 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200 ${s.color}`}
                >
                  <s.icon size={15} />
                  {s.name}
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* === TOMBOL UTAMA === */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <a
            href={emailHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-8 sm:px-10 py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 shadow-[0_0_30px_rgba(37,99,235,0.35)] hover:shadow-[0_0_50px_rgba(37,99,235,0.55)] hover:-translate-y-1 border border-blue-400/20"
          >
            <Send size={20} />
            {text.contactBtn}
          </a>
        </motion.div>

        {/* === FOOTER BAWAH === */}
        <div className="border-t border-white/5 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            {/* Copyright */}
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()}{" "}
              <span className="text-blue-400 font-medium">{personalData.name}</span>.{" "}
              {language === 'id' ? "Hak cipta dilindungi." : "All rights reserved."}
            </p>

            {/* Social Icons Kecil */}
            <div className="flex gap-3">
              {personalData.socials.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  title={social.name}
                  className="text-gray-500 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5"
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
