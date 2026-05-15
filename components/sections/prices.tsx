"use client";

import React from "react";
import CardPrice from "../shared/cardPrice";
import { motion, Variants } from "framer-motion";
import { useLanguage } from "../../hooks/useLanguage";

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

const Prices = () => {
  const { t } = useLanguage();
  const packages = [
    {
      id: 1,
      title: t.pricing.packages[0].title,
      price: t.pricing.packages[0].price,
      features: t.pricing.packages[0].features,
      imageSrc: "/assets/images/price/bajo.jpeg",
      imageAlt: "Labuan Bajo Adventure"
    },
    {
      id: 2,
      title: t.pricing.packages[1].title,
      price: t.pricing.packages[1].price,
      features: t.pricing.packages[1].features,
      imageSrc: "/assets/images/price/raja.jpeg",
      imageAlt: "Raja Ampat Paradise"
    },
    {
      id: 3,
      title: t.pricing.packages[2].title,
      price: t.pricing.packages[2].price,
      features: t.pricing.packages[2].features,
      imageSrc: "/assets/images/price/banda.jpeg",
      imageAlt: "Banda Neira History"
    }
  ];

  return (
    <section className="py-24 bg-sky-white relative" id="pricing">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={headerVariants}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-black tracking-widest text-secondary uppercase mb-3">
            {t.pricing.badge}
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-primary mb-6 text-balance">
            {t.pricing.title}
          </h3>
          <p className="text-lg text-secondary/70 max-w-2xl mx-auto font-medium">
            {t.pricing.subtitle}
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {packages.map((pkg) => (
            <CardPrice
              key={pkg.id}
              title={pkg.title}
              price={pkg.price}
              features={pkg.features}
              imageSrc={pkg.imageSrc}
              imageAlt={pkg.imageAlt}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Prices;
