import React, { useState } from 'react';
import { ShoppingBag, HelpCircle, FileText, CheckCircle, Smartphone, Truck, ShieldAlert } from 'lucide-react';
import type { Language, Product } from '../types';
import { translations, products } from '../data';

interface OrderFormProps {
  lang: Language;
  preSelectedProductId?: string;
  onOrderSuccess: (orderId: string) => void;
}

export default function OrderForm({ lang, preSelectedProductId, onOrderSuccess }: OrderFormProps) {
  const t = translations[lang];

  // Form states
  const [selectedProductId, setSelectedProductId] = useState(preSelectedProductId || products[0].id);
  const [selectedVariantId, setSelectedVariantId] = useState('standard');
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Karachi');
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');

  const variants = [
    { id: 'standard', name: { en: 'Standard Blue Anti-Slip Corner Base', ur: 'معیاری نیلا اینٹی سلپ کارنر بیس' } },
    { id: 'reinforced', name: { en: 'Reinforced Steel Double Shaft Link', ur: 'مضبوط سٹیل کبل شافٹ مٹیریل' } },
    { id: 'premium', name: { en: 'Premium Heavy-Cargo Silent Castor Wheels', ur: 'پریمیم ہیوی کارگو خاموش گھومنے والے پہیے' } }
  ];
  
  // Math Spam Protection
  const [spamAnswer, setSpamAnswer] = useState('');
  const [spamError, setSpamError] = useState(false);
  
  // Submission Statuses
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle');
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const chosenProduct = products.find(p => p.id === selectedProductId) || products[0];
  const unitPrice = chosenProduct.price;
  const deliveryCharge = 250; // Flat 250 fee in PK
  const totalPrice = (unitPrice * quantity) + deliveryCharge;

  const handlePhoneChange = (val: string) => {
    // Basic phone helper
    setPhoneNumber(val.replace(/[^\d+-\s]/g, ''));
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!customerName.trim()) errors.name = t.requiredField;
    if (!phoneNumber.trim() || phoneNumber.length < 10) {
      errors.phone = lang === 'en' ? 'Enter a valid Pakistani phone number' : 'درست فون نمبر لکھیں';
    }
    if (!address.trim()) errors.address = t.requiredField;
    if (parseInt(spamAnswer) !== 8) {
      errors.spam = lang === 'en' ? 'Anti-spam answer is incorrect' : 'تصدیقی سوال کا جواب غلط ہے';
    }
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setStatus('submitting');
    try {
      const chosenVariantName = variants.find(v => v.id === selectedVariantId)?.name.en || 'Standard Blue Anti-Slip Corner Base';
      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'order',
          customerName: customerName,
          phoneNumber: phoneNumber,
          email: emailAddress,
          productName: chosenProduct.name.en,
          productVariant: chosenVariantName,
          quantity: quantity,
          message: note,
          address: address,
          city: city,
          orderDetails: `Product: ${chosenProduct.name.en} (${chosenVariantName}), Qty: ${quantity}, Price: Rs. ${totalPrice} (Flat delivery Rs.250 included)`
        })
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setStatus('idle');
        onOrderSuccess(data.orderId);
        // Clear state
        setCustomerName('');
        setPhoneNumber('');
        setEmailAddress('');
        setAddress('');
        setNote('');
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
    <div id="cod-order-box" className="bg-white text-slate-900 border border-slate-200 shadow-xl rounded-xl p-6 md:p-8">
      <div className="flex items-center space-x-3 mb-6 border-b border-slate-100 pb-4">
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-2.5 rounded-lg text-white shadow shadow-emerald-200">
          <ShoppingBag size={22} />
        </div>
        <div>
          <h3 className="font-extrabold text-xl text-slate-950 font-sans tracking-tight">
            {t.checkoutHeader}
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            {lang === 'en' ? 'Cash on Delivery (COD) all over Pakistan. Pay on receiving.' : 'پورے پاکستان میں کیش آن ڈیلیوری۔ رقم پارسل وصول کرتے وقت ادا کریں۔'}
          </p>
        </div>
      </div>

      <form onSubmit={handleOrderSubmit} className="space-y-5">
        
        {/* Row 1: Product Specs Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              {t.selectProduct}
            </label>
            <select
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="w-full text-sm border border-slate-200 rounded-md py-2.5 px-3 bg-slate-50 font-medium text-slate-800 focus:outline-none focus:border-teal-500"
            >
              {products.map(p => (
                <option key={p.id} value={p.id}>
                  {p.name[lang]} - Rs. {p.price.toLocaleString()}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              {lang === 'en' ? 'Select Design Variant' : 'ماڈل ڈیزائن منتخب کریں'}
            </label>
            <select
              value={selectedVariantId}
              onChange={(e) => setSelectedVariantId(e.target.value)}
              className="w-full text-sm border border-slate-200 rounded-md py-2.5 px-3 bg-slate-50 font-medium text-slate-800 focus:outline-none focus:border-teal-500"
            >
              {variants.map(v => (
                <option key={v.id} value={v.id}>
                  {v.name[lang]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              {t.quantity}
            </label>
            <select
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value))}
              className="w-full text-sm border border-slate-200 rounded-md py-2.5 px-3 bg-slate-50 font-medium text-slate-800 focus:outline-none focus:border-teal-500"
            >
              {[1, 2, 3, 4, 5, 10].map(n => (
                <option key={n} value={n}>{n} {lang === 'en' ? 'Unit(s)' : 'عدد'}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="border border-slate-100 bg-slate-50/50 p-4 rounded-lg flex justify-between items-center text-sm">
          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase">{t.totalPriceText}</span>
            <div className="text-lg font-black text-slate-950 mt-0.5">
              Rs. {unitPrice.toLocaleString()} × {quantity} + Rs. 250 = 
              <span className="text-emerald-600 ml-1.5">Rs. {totalPrice.toLocaleString()}</span>
            </div>
          </div>
          <div className="hidden sm:block text-right text-[11px] text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100 uppercase">
            {lang === 'en' ? 'Cash On Delivery' : 'کیش آن ڈیلیوری'}
          </div>
        </div>

        {/* Customer Info */}
        <div className="space-y-4 pt-2">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              {t.fullName} *
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className={`w-full text-sm border rounded-md py-2 px-3 bg-white focus:outline-none focus:border-teal-500 ${validationErrors.name ? 'border-rose-400' : 'border-slate-200'}`}
              placeholder={lang === 'en' ? 'e.g., Bilal Ahmed' : 'مثال: بلال احمد'}
              required
            />
            {validationErrors.name && (
              <p className="text-[10px] text-rose-500 font-medium mt-1">✓ {validationErrors.name}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.phoneNumber} *
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={phoneNumber}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  className={`w-full text-sm border rounded-md py-2 pl-9 pr-3 bg-white focus:outline-none focus:border-teal-500 ${validationErrors.phone ? 'border-rose-400' : 'border-slate-200'}`}
                  placeholder="e.g., 0333 4824822"
                  required
                />
                <Smartphone size={16} className="absolute left-3 top-2.5 text-slate-400" />
              </div>
              {validationErrors.phone && (
                <p className="text-[10px] text-rose-500 font-medium mt-1">✓ {validationErrors.phone}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.emailAddress}
              </label>
              <input
                type="email"
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target.value)}
                className="w-full text-sm border border-slate-200 rounded-md py-2 px-3 bg-white focus:outline-none focus:border-teal-500"
                placeholder="e.g., customer@example.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.shippingAddress} *
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className={`w-full text-sm border rounded-md py-2 px-3 bg-white focus:outline-none focus:border-teal-500 ${validationErrors.address ? 'border-rose-400' : 'border-slate-200'}`}
                placeholder={lang === 'en' ? 'House / Flat Number, Street, Sector' : 'گھر نمبر، گلی، سیکٹر، علاقہ لکھیں'}
                required
              />
              {validationErrors.address && (
                <p className="text-[10px] text-rose-500 font-medium mt-1">✓ {validationErrors.address}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.cityText} *
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full text-sm border border-slate-200 rounded-md py-2 px-3 bg-white focus:outline-none focus:border-teal-500"
              >
                <option value="Karachi">{t.karachi}</option>
                <option value="Lahore">{t.lahore}</option>
                <option value="Islamabad">{t.islamabad}</option>
                <option value="Faisalabad">Faisalabad</option>
                <option value="Multan">Multan</option>
                <option value="Peshawar">Peshawar</option>
                <option value="Quetta">Quetta</option>
                <option value="Other Area">{t.otherCity}</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              {t.extraNotes}
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              className="w-full text-sm border border-slate-200 rounded-md py-2 px-3 bg-white focus:outline-none focus:border-teal-500"
              placeholder={lang === 'en' ? 'Special instructions (e.g., Call before arrival, leave with security guard)' : 'آرڈر کی اضافی ہدایات لکھیں'}
            />
          </div>
        </div>

        {/* Anti-Spam protection */}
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

        {/* Action Button */}
        <div>
          <button
            type="submit"
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white text-base font-extrabold uppercase tracking-wide rounded-md transition duration-150 flex items-center justify-center space-x-2 shadow cursor-pointer"
            disabled={status === 'submitting'}
          >
            {status === 'submitting' ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>{t.submittingBtn}</span>
              </>
            ) : (
              <>
                <ShoppingBag size={18} />
                <span>{lang === 'en' ? 'Confirm Order (Pay on Delivery)' : 'آرڈر کنفرم کریں (کیش آن ڈیلیوری)'}</span>
              </>
            )}
          </button>
        </div>

        {status === 'error' && (
          <div className="flex items-center space-x-2 text-rose-600 bg-rose-50 border border-rose-100 p-3 rounded text-xs font-medium">
            <ShieldAlert size={16} />
            <span>{t.errorLabelMessage}</span>
          </div>
        )}

      </form>
    </div>
  );
}
