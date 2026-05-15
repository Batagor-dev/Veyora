"use client";

import React from 'react';
import CardDestination from '../shared/cardDestination';
import { motion, Variants } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';

const destinationsData = [
    {
        id: 1,
        name: "Labuan Bajo",
        location: "Flores, Indonesia",
        image: "/assets/images/destination/labuan-bajo.jpeg"
    },
    {
        id: 2,
        name: "Raja Ampat",
        location: "Papua, Indonesia",
        image: "/assets/images/destination/raja-ampat.jpeg"
    },
    {
        id: 3,
        name: "Banda Neira",
        location: "Maluku, Indonesia",
        image: "/assets/images/destination/banda-neira.jpeg"
    }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const Destinations = () => {
  const { t } = useLanguage();
  return (
    <section id="destinations" className="py-24 px-6 md:px-12 lg:px-24 bg-sky-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={headerVariants}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
            <div className="max-w-2xl">
                <span className="text-secondary font-black uppercase tracking-widest text-sm mb-3 block">
                    {t.destinations.badge}
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-primary text-balance">
                    {t.destinations.title}
                </h2>
            </div>
            <p className="text-secondary/70 text-lg max-w-md font-medium">
                {t.destinations.subtitle}
            </p>
        </motion.div>


        {/* Grid - 3 Columns */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {destinationsData.map((dest) => (
            <CardDestination
              key={dest.id}
              name={dest.name}
              location={dest.location}
              image={dest.image}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Destinations;
