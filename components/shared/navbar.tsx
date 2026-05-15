"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { HiMenuAlt3, HiX, HiArrowNarrowRight } from "react-icons/hi";
import { useLanguage } from "../../hooks/useLanguage";
import LanguageSwitcher from "./languageSwitcher";

const Navbar = () => {
    const { t } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const navLinks = [
        { name: t.navbar.home, href: "#" },
        { name: t.navbar.destinations, href: "#destinations" },
        { name: t.navbar.benefits, href: "#benefits" },
        { name: t.navbar.pricing, href: "#pricing" },
        { name: t.navbar.contact, href: "#contact" },
    ];

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        setIsOpen(false);

        if (href === "#") {
            window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
            const targetId = href.replace("#", "");
            const elem = document.getElementById(targetId);
            if (elem) {
                const offset = 80; // Adjust for navbar height
                const elementPosition = elem.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        }
    };

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${scrolled
                ? "bg-sky-white/80 backdrop-blur-lg py-3 shadow-sm border-b border-primary/10"
                : "bg-transparent py-5"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-3 items-center">
                    {/* Logo - Pojok Kiri */}
                    <div className="flex justify-start">
                        <Link href="#" className="group flex items-center space-x-2">
                            <span className={`text-3xl font-bold transition-colors duration-300 font-latin ${scrolled ? "text-primary" : "text-white"
                                }`}>
                                Veyora
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Menu - Tengah */}
                    <div className="hidden md:flex justify-center items-center space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => handleScroll(e, link.href)}
                                className={`text-base font-bold transition-colors duration-300 relative group ${scrolled
                                    ? "text-secondary hover:text-primary"
                                    : "text-white/90 hover:text-white"
                                    }`}
                            >
                                {link.name}
                                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${scrolled ? "bg-primary" : "bg-accent"
                                    }`} />
                            </a>
                        ))}
                    </div>

                    {/* Booking Button - Pojok Kanan */}
                    <div className="flex justify-end items-center space-x-2 md:space-x-4">
                        <div className="hidden sm:block">
                            <LanguageSwitcher scrolled={scrolled} />
                        </div>
                        <div className="hidden md:block">
                            <a
                                href="https://wa.me/6281234567890"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center px-8 py-2.5 font-black rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl ${scrolled
                                    ? "bg-accent text-primary hover:bg-primary hover:text-accent shadow-accent/20"
                                    : "bg-accent text-primary hover:bg-white hover:text-primary shadow-accent/30"
                                    }`}
                            >
                                {t.common.bookingNow}
                            </a>
                        </div>

                        {/* Mobile menu button */}
                        <div className="md:hidden flex items-center">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className={`inline-flex items-center justify-center p-2 rounded-md focus:outline-none transition-colors z-[60] ${isOpen
                                    ? "text-primary"
                                    : scrolled
                                        ? "text-primary hover:text-secondary"
                                        : "text-white hover:text-accent"
                                    }`}
                                aria-expanded="false"
                            >
                                <span className="sr-only">Open main menu</span>
                                {isOpen ? (
                                    <HiX className="block h-7 w-7" />
                                ) : (
                                    <HiMenuAlt3 className="block h-7 w-7" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay & Sidebar */}
            <div
                className={`md:hidden fixed inset-0 z-40 transition-opacity duration-300 ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                    }`}
            >
                {/* Backdrop */}
                <div
                    className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                    onClick={() => setIsOpen(false)}
                />

                {/* Sidebar */}
                <div
                    className={`absolute top-0 right-0 h-full w-[300px] bg-sky-white shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? "translate-x-0" : "translate-x-full"
                        }`}
                >
                    {/* Mobile Menu Header */}
                    <div className="flex items-center justify-between p-6 border-b border-sand-beige">
                        <span className="text-2xl font-bold font-latin text-primary">Veyora</span>
                    </div>

                    <div className="flex-grow overflow-y-auto pt-4 pb-6 px-4">
                        <div className="space-y-2">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => handleScroll(e, link.href)}
                                    className="block px-4 py-3 text-lg font-bold text-primary hover:bg-sand-beige rounded-xl transition-all"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="p-6 border-t border-sand-beige bg-sky-white/50 space-y-4">
                        <div className="flex justify-center sm:hidden">
                            <LanguageSwitcher scrolled={true} />
                        </div>
                        <a
                            href="https://wa.me/6281234567890"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsOpen(false)}
                            className="block w-full text-center px-6 py-4 text-base font-black text-primary bg-accent rounded-2xl shadow-xl shadow-accent/20 hover:scale-105 active:scale-95 transition-all"
                        >
                            {t.common.bookingNow}
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
