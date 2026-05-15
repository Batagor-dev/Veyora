"use client";

import React, { useState, useRef, useEffect } from "react";
import { useLanguage } from "../../hooks/useLanguage";
import { HiChevronDown } from "react-icons/hi";
import { RiTranslate2 } from "react-icons/ri";
import { motion, AnimatePresence } from "framer-motion";

const LanguageSwitcher = ({ scrolled }: { scrolled: boolean }) => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const languages = [
    { code: "en", name: "EN" },
    { code: "id", name: "ID" },
  ];

  const currentLang = languages.find((lang) => lang.code === language);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center space-x-2 px-3 py-2 rounded-full transition-all duration-300 ${
          scrolled 
            ? "text-primary hover:bg-primary/5" 
            : "text-white hover:bg-white/10"
        }`}
      >
        <RiTranslate2 className="w-5 h-5" />
        <span className="font-bold text-sm tracking-wider">{currentLang?.name}</span>
        <HiChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-32 bg-white rounded-2xl shadow-2xl py-2 z-[100] border border-primary/5 overflow-hidden"
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  setLanguage(lang.code as any);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 hover:bg-primary/5 transition-colors ${
                  language === lang.code ? "text-primary font-bold bg-primary/5" : "text-slate-600"
                }`}
              >
                <span className="text-sm font-medium">{lang.code === "en" ? "English" : "Indonesia"}</span>
                {language === lang.code && (
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSwitcher;
