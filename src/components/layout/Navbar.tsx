import React, { useState } from 'react';
import { Menu, X, Globe, Truck, ShoppingBag, HelpCircle, PhoneCall } from 'lucide-react';
import type { Language } from '../../types';
import { translations } from '../../data';

interface NavbarProps {
  lang: Language;
  setLang: (l: Language) => void;
  currentPage: string;
  setCurrentPage: (p: string) => void;
  onOpenAdmin: () => void;
}

export default function Navbar({ lang, setLang, currentPage, setCurrentPage, onOpenAdmin }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const t = translations[lang];

  const handleNavClick = (page: string) => {
    setCurrentPage(page);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { id: 'home', label: t.home },
    { id: 'shop', label: t.shop },
    { id: 'why-us', label: t.whyUs },
    { id: 'testimonials', label: t.testimonials },
    { id: 'faq', label: t.faq },
    { id: 'blog', label: t.blog },
    { id: 'contact', label: t.contact },
  ];

  return (
    <header id="app-navbar" className="sticky top-0 z-50 bg-slate-900/95 text-white shadow-md backdrop-blur-sm border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Brand */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="bg-gradient-to-r from-emerald-500 to-teal-400 p-2 rounded-lg text-slate-950 font-black mr-2 text-sm shadow">
              FSP
            </div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-teal-300 bg-clip-text text-transparent font-sans">
              {t.appName}
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex space-x-1 items-center">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? 'text-teal-400 bg-slate-800'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right utility buttons: Tracking, Bilingual Language-Toggle, WhatsApp */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Admin trigger (secret node) */}
            <button 
              onClick={onOpenAdmin}
              className="text-xs text-slate-500 hover:text-slate-300 font-mono px-2 py-1 border border-slate-800 hover:border-slate-700 rounded transition-colors"
            >
              Console
            </button>

            {/* Tracking Link */}
            <button
              onClick={() => handleNavClick('track-order')}
              className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                currentPage === 'track-order'
                  ? 'bg-teal-500 text-slate-950 border-teal-500'
                  : 'border-slate-700 bg-slate-800 text-teal-300 hover:bg-slate-700'
              }`}
            >
              <Truck size={14} />
              <span>{t.trackOrder}</span>
            </button>

            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-md bg-slate-800 border border-slate-700 text-xs text-slate-200 hover:bg-slate-700 transition-colors"
            >
              <Globe size={14} className="text-teal-400" />
              <span className="font-semibold">{t.languageToggle}</span>
            </button>

            {/* Help Quick action */}
            <a
              href="https://wa.me/923334824822"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-1.5 px-3.5 rounded-md text-xs transition duration-150"
            >
              <PhoneCall size={13} />
              <span>Helpline</span>
            </a>
          </div>

          {/* Hamburger Menu Toggler */}
          <div className="flex xl:hidden items-center space-x-2">
            {/* Quick Translation */}
            <button
              onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
              className="px-2 py-1.5 rounded bg-slate-850 border border-slate-700 text-xs text-teal-400 font-bold"
            >
              {t.languageToggle}
            </button>

            {/* Quick Tracking Button */}
            <button
              onClick={() => handleNavClick('track-order')}
              className="p-2 rounded-full text-teal-400 hover:bg-slate-800"
              title={t.trackOrder}
            >
              <Truck size={18} />
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isOpen && (
        <div className="xl:hidden bg-slate-950 border-t border-slate-800 text-slate-100">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-3 py-2.5 rounded-md text-base font-medium transition-colors ${
                  currentPage === item.id
                    ? 'text-teal-400 bg-slate-850'
                    : 'text-slate-300 hover:text-white hover:bg-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            {/* Quick action buttons for Mobile view */}
            <div className="mt-4 pt-4 border-t border-slate-800 px-3 space-y-2">
              <button
                onClick={() => handleNavClick('track-order')}
                className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-md bg-teal-500 text-slate-950 font-bold text-sm"
              >
                <Truck size={16} />
                <span>{t.trackOrder}</span>
              </button>

              <button
                onClick={onOpenAdmin}
                className="block text-center w-full text-slate-500 hover:text-slate-300 font-mono text-xs py-1.5 border border-slate-800 hover:border-slate-700 rounded transition-colors"
              >
                Console
              </button>

              <a
                href="https://wa.me/923334824822"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-md bg-emerald-600 text-white font-bold text-sm"
              >
                <PhoneCall size={16} />
                <span>WhatsApp Live Support</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
