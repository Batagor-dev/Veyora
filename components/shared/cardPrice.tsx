"use client";

import React from 'react';
import Link from "next/link";
import { motion, Variants } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';

interface CardPriceProps {
  title: string;
  price: string;
  features: string[];
  imageSrc: string;
  imageAlt: string;
}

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

const CardPrice: React.FC<CardPriceProps> = ({ title, price, features, imageSrc, imageAlt }) => {
    const { language, t } = useLanguage();
    // Replace with the actual Veyora WhatsApp number
    const whatsappNumber = "6281234567890";

    // Default message based on language
    const messageText = language === 'id' 
      ? `Halo tim Veyora, saya tertarik dengan paket ${title} dan ingin mendapatkan informasi lebih lanjut.`
      : `Hello Veyora team, I am interested in the ${title} package and would like to get more information.`;

    const whatsappMessage = encodeURIComponent(messageText);

  return (
    <motion.div 
      variants={itemVariants}
      className="relative overflow-hidden rounded-[32px] group h-[520px] w-full flex flex-col justify-end p-8 shadow-xl shadow-slate-200/50"
    >
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          src={imageSrc} 
          alt={imageAlt}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Gradient Overlay: very dark at bottom, transitioning to transparent */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/50 to-primary/10 opacity-100" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col gap-6">
        <div>
          <h4 className="text-3xl font-bold text-white mb-2 leading-tight pr-4">{title}</h4>
          <p className="text-lg font-medium text-white/90">{t.pricing.startsFrom} {price}</p>
        </div>

        <ul className="flex flex-col gap-3 text-white/90 text-sm font-medium">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-sm bg-white" />
              {feature}
            </li>
          ))}
        </ul>

              <Link
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 bg-accent text-primary font-black rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_15px_30px_rgba(255,195,0,0.3)] hover:bg-white"
              >
                  {t.common.bookingNow}
              </Link>
      </div>
    </motion.div>
  );
};

export default CardPrice;
