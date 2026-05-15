"use client";

import React from "react";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { useLanguage } from "../../hooks/useLanguage";

const Footer = () => {
    const { t } = useLanguage();
    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        if (href.startsWith("#")) {
            e.preventDefault();
            const targetId = href.replace("#", "");
            if (targetId === "") {
                window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
                const elem = document.getElementById(targetId);
                if (elem) {
                    const offset = 80;
                    const elementPosition = elem.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - offset;
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: "smooth"
                    });
                }
            }
        }
    };

    return (
        <footer className="bg-sky-white border-t border-sand-beige">
            <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="text-3xl font-bold tracking-tight text-primary font-latin">
                            Veyora
                        </Link>
                        <p className="mt-4 text-secondary/80 max-w-xs font-medium">
                            {t.footer.description}
                        </p>
                        <div className="flex space-x-5 mt-6">
                            <Link href="#" className="text-secondary/60 hover:text-primary transition-colors">
                                <FaFacebook size={20} />
                            </Link>
                            <Link href="#" className="text-secondary/60 hover:text-primary transition-colors">
                                <FaInstagram size={20} />
                            </Link>
                            <Link href="#" className="text-secondary/60 hover:text-primary transition-colors">
                                <FaTwitter size={20} />
                            </Link>
                            <Link href="#" className="text-secondary/60 hover:text-primary transition-colors">
                                <FaYoutube size={20} />
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-primary uppercase tracking-wider">{t.footer.quickLinks}</h3>
                        <ul className="mt-4 space-y-4">
                            <li>
                                <a href="#" onClick={(e) => handleScroll(e, "#")} className="text-base text-secondary/70 hover:text-primary font-medium transition-colors">
                                    {t.navbar.home}
                                </a>
                            </li>
                            <li>
                                <a href="#destinations" onClick={(e) => handleScroll(e, "#destinations")} className="text-base text-secondary/70 hover:text-primary font-medium transition-colors">
                                    {t.navbar.destinations}
                                </a>
                            </li>
                            <li>
                                <a href="#benefits" onClick={(e) => handleScroll(e, "#benefits")} className="text-base text-secondary/70 hover:text-primary font-medium transition-colors">
                                    {t.navbar.benefits}
                                </a>
                            </li>
                            <li>
                                <a href="#pricing" onClick={(e) => handleScroll(e, "#pricing")} className="text-base text-secondary/70 hover:text-primary font-medium transition-colors">
                                    {t.navbar.pricing}
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-primary uppercase tracking-wider">{t.footer.contactUs}</h3>
                        <ul className="mt-4 space-y-4">
                            <li>
                                <a href="#contact" onClick={(e) => handleScroll(e, "#contact")} className="text-base text-secondary/70 hover:text-primary font-medium transition-colors">
                                    {t.navbar.contact}
                                </a>
                            </li>
                            <li>
                                <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="text-base text-secondary/70 hover:text-primary font-medium transition-colors">
                                    WhatsApp Support
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-sand-beige pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-base text-secondary/60 font-medium">&copy; {new Date().getFullYear()} Veyora Inc. {t.footer.rightsReserved}</p>
                    <p className="text-base text-secondary/60 font-medium mt-4 md:mt-0">Designed for premium travelers.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
