"use client";

import React from 'react';
import Image from 'next/image';
import { HiLocationMarker } from 'react-icons/hi';
import { motion, Variants } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';

interface CardDestinationProps {
  image: string;
  name: string;
  location: string;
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

const CardDestination: React.FC<CardDestinationProps> = ({ image, name, location }) => {
  const { t } = useLanguage();
  return (
    <motion.div 
      variants={itemVariants}
      className="group relative overflow-hidden rounded-[2rem] bg-white shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl h-[300px] flex flex-col"
    >
      {/* Image Container - Adjusted to be more landscape-friendly within the flex column if needed, or keeping it as is but reducing height */}
      <div className="relative h-full w-full overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />
        
        {/* Content Overlay */}
        <div className="absolute bottom-0 left-0 w-full p-8 text-white">
          <div className="flex items-center gap-2 mb-2 translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
            <HiLocationMarker className="text-accent text-lg" />
            <span className="text-sm font-medium tracking-wider opacity-90">{location}</span>
          </div>
          <h3 className="text-2xl font-bold tracking-tight translate-y-4 transition-transform duration-500 group-hover:translate-y-0 delay-75">
            {name}
          </h3>
          
          <div className="mt-4 flex items-center gap-2 opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 delay-150">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{t.destinations.exploreNow}</span>
            <div className="h-[1px] w-8 bg-accent" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CardDestination;
