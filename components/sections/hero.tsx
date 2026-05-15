"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { HiArrowRight, HiStar, HiSparkles } from "react-icons/hi";
import { motion, Variants } from "framer-motion";
import { useLanguage } from "../../hooks/useLanguage";

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.3
        }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94]
        }
    }
};

const Hero = () => {
    const { t } = useLanguage();
    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const href = e.currentTarget.getAttribute('href');
        if (href?.startsWith('#')) {
            const targetId = href.replace('#', '');
            const elem = document.getElementById(targetId);
            if (elem) {
                const offset = 80;
                const elementPosition = elem.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    };

    return (
    <section className="relative w-full h-screen min-h-[700px] flex items-center lg:items-center overflow-hidden bg-background pt-24 lg:pt-30">
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 z-[1] grid-pattern opacity-30" />
      
      {/* Background Image with Overlay */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/assets/images/hero/hero.jpeg"
          alt="Adventure Travel Hero"
          fill
          priority
          className="object-cover object-center"
        />
        {/* INI BAGIAN YANG MENGATUR COLOR EFEK / OVERLAY */}
        <div className="absolute inset-0 bg-primary/40 md:bg-transparent md:bg-gradient-to-r md:from-primary/80 md:via-primary/40 md:to-transparent" />
        {/* Top gradient for navbar readability */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/70 to-transparent z-[2]" />
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto p-6 lg:p-8 w-full py-12 lg:py-0"
      >
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-6">
            {/* Left Side: Content */}
            <div className="w-full lg:w-3/5 text-left">

                <motion.h1 
                    variants={itemVariants}
                    className="text-5xl md:text-7xl lg:text-6xl font-bold text-white leading-tight mb-4 tracking-tight drop-shadow-2xl"
                >
                    <span className="block mb-1">{t.hero.title1}</span>
                    <span className="block text-white font-latin italic py-2 md:py-3">
                        {t.hero.title2}
                    </span>
                    <span className="block mt-1">{t.hero.title3}</span>
                </motion.h1>

                <motion.p 
                    variants={itemVariants}
                    className="text-lg md:text-xl text-white/90 mb-6 leading-relaxed max-w-2xl font-medium opacity-90"
                >
                    {t.hero.description}
                </motion.p>

                <motion.div variants={itemVariants} className="flex items-center space-x-4 mb-8">
                    <a
                        href="#destinations"
                        onClick={handleScroll}
                        className="inline-flex items-center justify-center px-8 py-4 bg-accent text-primary font-black rounded-full shadow-[0_20px_50px_rgba(255,195,0,0.3)] hover:bg-white hover:text-primary transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                        {t.common.exploreMore}
                        <HiArrowRight className="ml-2 w-5 h-5" />
                    </a>
                </motion.div>

                {/* User Ratings / Social Proof */}
                <motion.div 
                    variants={itemVariants}
                    className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 mt-6 border-t border-white/10 pt-6"
                >

                    <div className="flex -space-x-3">
                        {[
                            "/assets/images/users/user-9.png",
                            "/assets/images/users/user-5.png",
                            "/assets/images/users/user-6.png",
                            "/assets/images/users/user-7.png"
                        ].map((src, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 1 + (i * 0.1) }}
                                className="w-11 h-11 rounded-full border-2 border-white/20 overflow-hidden relative shadow-xl"
                            >
                                <Image
                                    src={src}
                                    alt={`User ${i + 1}`}
                                    fill
                                    className="object-cover"
                                />
                            </motion.div>
                        ))}

                        <motion.div 
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1.4 }}
                            className="w-11 h-11 rounded-full border-2 border-white/20 bg-accent flex items-center justify-center text-[10px] font-black text-primary shadow-xl"
                        >
                            +12k
                        </motion.div>
                    </div>

                    <div className="flex flex-col">
                        <div className="flex items-center space-x-1">
                            {[1, 2, 3, 4, 5].map((s) => (
                                <HiStar key={s} className="w-5 h-5 text-accent" />
                            ))}
                            <span className="ml-2 text-white text-lg font-black">4.9</span>
                        </div>
                        <p className="text-sm text-white/70 font-medium">
                            {t.hero.trustedBy}
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
