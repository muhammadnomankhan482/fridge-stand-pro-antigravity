import React, { useState } from 'react';
import { Mail, CheckCircle, Smartphone, User, MessageSquare, Briefcase, FileCheck, ShieldAlert } from 'lucide-react';
import type { Language } from '../types';
import { translations } from '../data';

interface ContactFormProps {
  lang: Language;
}

export default function ContactForm({ lang }: ContactFormProps) {
  const t = translations[lang];

  // Tab switching between General Contact and Wholesale Application
  const [activeTab, setActiveTab] = useState<'contact' | 'dealer'>('contact');

  // Fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [wholesaleBusiness, setWholesaleBusiness] = useState('');
  const [wholesaleQuantity, setWholesaleQuantity] = useState('50-100');

  // Math Spam
  const [spamAnswer, setSpamAnswer] = useState('');
  const [spamError, setSpamError] = useState(false);

  // States
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = t.requiredField;
    if (!phone.trim() || phone.length < 10) {
      errs.phone = lang === 'en' ? 'Enter a valid Pakistani phone number' : 'درست فون نمبر لکھیں';
    }
    if (parseInt(spamAnswer) !== 8) {
      errs.spam = lang === 'en' ? 'Anti-spam answer is incorrect' : 'تصدیق کا حساب غلط ہے';
    }
    setValidationErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    try {
      const payload = {
        formType: activeTab,
        customerName: name,
        phoneNumber: phone,
        email: email,
        message: activeTab === 'dealer' 
          ? `Wholesale Application details: \nBusiness/Shop: ${wholesaleBusiness}\nExpected monthly purchase volume: ${wholesaleQuantity}\nCustom notes: ${message}`
          : message,
        orderDetails: activeTab === 'dealer' ? 'Business Partnership Application' : 'Customer Support Care ticket'
      };

      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setStatus('success');
        setName('');
        setPhone('');
        setEmail('');
        setMessage('');
        setWholesaleBusiness('');
        setSpamAnswer('');
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <div id="contact-panel-card" className="bg-white border border-slate-250 shadow-xl rounded-xl overflow-hidden max-w-2xl mx-auto">
      {/* Tab Selectors */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => { setActiveTab('contact'); setStatus('idle'); }}
          className={`flex-1 py-4 text-center font-bold text-sm tracking-tight transition-colors flex items-center justify-center space-x-2 ${
            activeTab === 'contact' 
              ? 'bg-white text-teal-600 border-b-2 border-teal-500' 
              : 'bg-slate-50 text-slate-500 hover:text-slate-900 border-b border-transparent'
          }`}
        >
          <MessageSquare size={16} />
          <span>{lang === 'en' ? 'General Support Inquiries' : 'رابطہ برائے معلومات'}</span>
        </button>
        <button
          onClick={() => { setActiveTab('dealer'); setStatus('idle'); }}
          className={`flex-1 py-4 text-center font-bold text-sm tracking-tight transition-colors flex items-center justify-center space-x-2 ${
            activeTab === 'dealer' 
              ? 'bg-white text-teal-600 border-b-2 border-teal-500' 
              : 'bg-slate-50 text-slate-500 hover:text-slate-900 border-b border-transparent'
          }`}
        >
          <Briefcase size={16} />
          <span>{t.wholesaleForm}</span>
        </button>
      </div>

      <div className="p-6 md:p-8">
        {status === 'success' ? (
          <div className="text-center py-6">
            <div className="inline-flex p-3 bg-emerald-100 text-emerald-600 rounded-full mb-3">
              <CheckCircle size={40} />
            </div>
            <h4 className="text-xl font-black text-slate-950">{t.successLabelMessage}</h4>
            <p className="text-sm text-slate-500 mt-2">
              {lang === 'en' 
                ? 'Your form has been processed and and sent to: muhammadnomankhan482@gmail.com. We will respond within 24 hours.' 
                : 'آپ کی معلومات ای میل کر دی گئی ہیں۔ ہماری ٹیم چوبیس گھنٹے میں آپ سے رابطہ کرے گی۔'}
            </p>
            <button
              onClick={() => setStatus('idle')}
              className="mt-6 px-6 py-2.5 bg-slate-900 hover:bg-slate-850 text-white font-bold text-xs rounded transition duration-150"
            >
              {lang === 'en' ? 'Send Another Inquiry' : 'نیا پیغام بھیجیں'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Name */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.fullName} *
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full text-sm border rounded-md py-2.5 pl-9 pr-3 bg-white focus:outline-none focus:border-teal-500 ${validationErrors.name ? 'border-rose-400' : 'border-slate-200'}`}
                  placeholder={lang === 'en' ? 'e.g., Noman Anwar' : 'مثال: نعمان انور'}
                  required
                />
                <User size={16} className="absolute left-3 top-3.5 text-slate-400" />
              </div>
              {validationErrors.name && (
                <p className="text-[10px] text-rose-500 font-medium mt-1">✓ {validationErrors.name}</p>
              )}
            </div>

            {/* Phone & Email Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  {t.phoneNumber} *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/[^\d+-\s]/g, ''))}
                    className={`w-full text-sm border rounded-md py-2.5 pl-9 pr-3 bg-white focus:outline-none focus:border-teal-500 ${validationErrors.phone ? 'border-rose-400' : 'border-slate-200'}`}
                    placeholder="e.g., 0333 4824822"
                    required
                  />
                  <Smartphone size={16} className="absolute left-3 top-3.5 text-slate-400" />
                </div>
                {validationErrors.phone && (
                  <p className="text-[10px] text-rose-500 font-medium mt-1">✓ {validationErrors.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  {t.emailAddress}
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-sm border border-slate-200 rounded-md py-2.5 pl-9 pr-3 bg-white focus:outline-none focus:border-teal-500"
                    placeholder="e.g., business@example.com"
                  />
                  <Mail size={16} className="absolute left-3 top-3.5 text-slate-400" />
                </div>
              </div>
            </div>

            {/* Conditional Dealer Wholesale Fields */}
            {activeTab === 'dealer' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 border border-slate-100 p-4 rounded-lg">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    {lang === 'en' ? 'Shop / Company Name' : 'دکان یا کاروباری ادارہ کا نام'} *
                  </label>
                  <input
                    type="text"
                    value={wholesaleBusiness}
                    onChange={(e) => setWholesaleBusiness(e.target.value)}
                    className="w-full text-sm border border-slate-200 rounded-md py-2 bg-white px-3 focus:outline-none focus:border-teal-500"
                    placeholder="e.g., Al-Makkah Electronics"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    {lang === 'en' ? 'Expected Stand Volume Monthly' : 'ماہانہ مطلوبہ مقدار'}
                  </label>
                  <select
                    value={wholesaleQuantity}
                    onChange={(e) => setWholesaleQuantity(e.target.value)}
                    className="w-full text-sm border border-slate-200 rounded-md py-2 bg-white px-2 focus:outline-none focus:border-teal-500 font-medium"
                  >
                    <option value="20-50">20 - 50 {lang === 'en' ? 'Units' : 'پیس'}</option>
                    <option value="50-100">50 - 100 {lang === 'en' ? 'Units' : 'پیس'}</option>
                    <option value="100-500">100 - 500 {lang === 'en' ? 'Units' : 'پیس'}</option>
                    <option value="500+">500+ {lang === 'en' ? 'Units' : 'پیس'}</option>
                  </select>
                </div>
              </div>
            )}

            {/* Message inquiry */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.customerMsg} *
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className="w-full text-sm border border-slate-200 rounded-md py-2 px-3 bg-white focus:outline-none focus:border-teal-500"
                placeholder={lang === 'en' ? 'Please describe your request or question in detail...' : 'اپنا مسئلہ یا معلومات تفصیل سے درج کریں...'}
                required
              />
            </div>

            {/* Anti Spam Check */}
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  {t.antiSpamHelper}
                </span>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {t.antiSpamPlaceholder}
                </p>
              </div>
              <div className="w-full sm:w-32">
                <input
                  type="number"
                  value={spamAnswer}
                  onChange={(e) => setSpamAnswer(e.target.value)}
                  className={`w-full text-center text-sm border rounded-md py-2 bg-white font-black text-slate-900 focus:outline-none focus:border-teal-500 ${validationErrors.spam ? 'border-rose-400' : 'border-slate-200'}`}
                  placeholder="?"
                  required
                />
                {validationErrors.spam && (
                  <p className="text-[10px] text-rose-500 text-center font-semibold mt-1">✗ {validationErrors.spam}</p>
                )}
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full py-3 bg-slate-900 hover:bg-slate-850 text-white font-extrabold uppercase tracking-widest text-xs rounded-md transition duration-150 flex items-center justify-center space-x-2 cursor-pointer"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>{t.submittingBtn}</span>
                </>
              ) : (
                <>
                  <FileCheck size={16} />
                  <span>{activeTab === 'dealer' ? (lang === 'en' ? 'Submit Business Application' : 'درخواست جمع کروائیں') : t.submitFormBtn}</span>
                </>
              )}
            </button>

            {status === 'error' && (
              <div className="flex items-center space-x-2 text-rose-600 bg-rose-50 border border-rose-100 p-3 rounded text-xs">
                <ShieldAlert size={16} />
                <span>{t.errorLabelMessage}</span>
              </div>
            )}

          </form>
        )}
      </div>
    </div>
  );
}
