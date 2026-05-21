import React, { useState } from 'react';
import { Mail, ShieldCheck, Truck, Sparkles, Send, Check } from 'lucide-react';
import type { Language } from '../../types';
import { translations } from '../../data';

interface FooterProps {
  lang: Language;
  setCurrentPage: (p: string) => void;
}

export default function Footer({ lang, setCurrentPage }: FooterProps) {
  const t = translations[lang];
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handlePageClick = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'newsletter',
          customerName: 'Newsletter Subscriber',
          phoneNumber: 'N/A (Email Subscriber)',
          email: email,
          message: 'Subscribed to FridgeStand Pro premium newsletter updates.'
        })
      });

      if (response.ok) {
        setStatus('success');
        setEmail('');
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <footer id="app-footer" className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Column 1: App Info */}
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="bg-teal-500 p-1.5 rounded-md text-slate-950 font-black mr-2 text-xs">
                FSP
              </div>
              <span className="font-bold text-lg text-white">
                {t.appName}
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
              {t.footerText}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded text-xs bg-slate-900 border border-slate-800 text-teal-400 font-mono">
                <Truck size={12} />
                <span>Pakistan Delivery</span>
              </span>
              <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded text-xs bg-slate-900 border border-slate-800 text-emerald-400 font-mono">
                <ShieldCheck size={12} />
                <span>Secure COD</span>
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider font-sans">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handlePageClick('home')} className="hover:text-white hover:underline transition-colors block text-left">
                  {t.home}
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('shop')} className="hover:text-white hover:underline transition-colors block text-left">
                  {t.shop}
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('why-us')} className="hover:text-white hover:underline transition-colors block text-left">
                  {t.whyUs}
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('track-order')} className="hover:text-teal-300 text-teal-400 hover:underline transition-colors block text-left font-bold flex items-center space-x-1">
                  <Truck size={12} />
                  <span>{t.trackOrder}</span>
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('testimonials')} className="hover:text-white hover:underline transition-colors block text-left">
                  {t.testimonials}
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('faq')} className="hover:text-white hover:underline transition-colors block text-left">
                  {t.faq}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Support */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider font-sans">
              Support Center
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handlePageClick('contact')} className="hover:text-white hover:underline transition-colors block text-left">
                  {t.contact}
                </button>
              </li>
              <li>
                <a href="https://wa.me/923334824822" target="_blank" rel="noreferrer" className="hover:text-emerald-400 hover:underline transition-colors block text-left">
                  WhatsApp Support Helpline
                </a>
              </li>
              <li>
                <span className="block text-slate-400 mt-2 font-mono text-[10px]">
                  Email inquiries:<br/>
                  muhammadnomankhan482@gmail.com
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Localized Interactive Newsletter Form */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider font-sans">
              {lang === 'en' ? 'Kitchen Upgrades Guide' : 'باورچی خانہ تجاویز'}
            </h4>
            <p className="text-xs text-slate-400">
              {lang === 'en' ? 'Get monthly tips on floor safety and appliance layout guides' : 'قیمتی ٹائلز بچانے کی ترکیبیں اور ڈسکاؤنٹ حاصل کریں'}
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex rounded-md overflow-hidden bg-slate-900 border border-slate-800 focus-within:border-teal-500">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.newsletterPlaceholder}
                  className="w-full bg-transparent px-3 py-2 text-xs text-white focus:outline-none"
                  disabled={status === 'submitting' || status === 'success'}
                  required
                />
                <button
                  type="submit"
                  className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-3 py-2 transition-colors flex items-center justify-center"
                  disabled={status === 'submitting' || status === 'success'}
                >
                  {status === 'submitting' ? (
                    <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                  ) : status === 'success' ? (
                    <Check size={14} />
                  ) : (
                    <Send size={12} />
                  )}
                </button>
              </div>

              {/* Status messaging */}
              {status === 'success' && (
                <p className="text-[10px] text-emerald-400 font-medium">
                  {lang === 'en' ? '✓ Registered! Notification sent.' : '✓ ای میل رجسٹر ہو گئی۔ شکریہ!'}
                </p>
              )}
              {status === 'error' && (
                <p className="text-[10px] text-rose-400 font-medium">
                  {lang === 'en' ? '✗ Try entering a valid email.' : '✗ ای میل درست درج کریں۔'}
                </p>
              )}
            </form>
          </div>

        </div>

        <div className="mt-8 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400">
          <p>© 2026 {t.appName} Pakistan. All Rights Reserved. Engineered for Extreme Load.</p>
          <div className="flex space-x-4 mt-4 md:mt-0 font-semibold text-[10px] sm:text-xs">
            <span>Cash on Delivery (COD)</span>
            <span>•</span>
            <span>EasyPaisa</span>
            <span>•</span>
            <span>JazzCash</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
