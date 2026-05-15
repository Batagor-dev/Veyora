"use client";

import React from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { motion, Variants } from "framer-motion";
import { useLanguage } from "../../hooks/useLanguage";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94]
    },
  },
};

const Cta = () => {
  const { language, t } = useLanguage();
  // Replace with the actual Veyora WhatsApp number
  const whatsappNumber = "6281234567890"; 
  
  // Default message based on language
  const messageText = language === 'id' 
    ? "Halo tim Veyora, saya tertarik dengan paket liburan Anda dan ingin mendapatkan informasi lebih lanjut."
    : "Hello Veyora team, I am interested in your holiday packages and would like to get more information.";
    
  const whatsappMessage = encodeURIComponent(messageText);

  return (
    <section className="py-24 relative overflow-hidden" id="contact">
      {/* Background Image with Overlay */}
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true }}
        className="absolute inset-0 w-full h-full"
      >
        <img
          src="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=2000&auto=format&fit=crop"
          alt="Beautiful beach sunset"
          className="w-full h-full object-cover"
        />
        {/* Dark Navy Overlay */}
        <div className="absolute inset-0 bg-primary/70" />
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10 text-center"
      >
        <motion.h2 
          variants={itemVariants}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
        >
          {t.cta.title} <span className="font-latin italic text-accent">{t.cta.titleAccent}</span>
        </motion.h2>
        <motion.p 
          variants={itemVariants}
          className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 font-medium"
        >
          {t.cta.description}
        </motion.p>

        <motion.div variants={itemVariants} className="flex items-center justify-center">
          <Link
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-10 py-4 bg-accent text-primary font-black rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(255,195,0,0.3)] hover:bg-white"
          >
            <FaWhatsapp className="w-6 h-6 mr-2" />
            {t.cta.whatsappChat}
          </Link>
        </motion.div>
      </motion.div>

      {/* Decorative Elements with floating animations */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
          x: [0, 20, 0],
          y: [0, -20, 0]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute -top-32 -right-32 w-96 h-96 bg-accent rounded-full blur-[120px] pointer-events-none" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [0, -30, 0],
          y: [0, 30, 0]
        }}
        transition={{ 
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute -bottom-32 -left-32 w-96 h-96 bg-secondary rounded-full blur-[120px] pointer-events-none" 
      />
    </section>
  );
};

export default Cta;
