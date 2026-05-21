import React, { useState, useEffect } from 'react';
import { Search, Truck, Clock, Calendar, ShieldCheck, MapPin, CheckCircle2, Circle, HelpCircle, FileText, AlertCircle, RefreshCw, MessageSquare } from 'lucide-react';
import type { Language, Order, TrackingStatus } from '../types';
import { translations } from '../data';

interface TrackOrderProps {
  lang: Language;
  initialQuery?: string;
  onClearInitialQuery?: () => void;
}

export default function TrackOrder({ lang, initialQuery, onClearInitialQuery }: TrackOrderProps) {
  const t = translations[lang];
  const [query, setQuery] = useState(initialQuery || '');
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const statusProgressValue: Record<TrackingStatus, number> = {
    confirmed: 15,
    processing: 35,
    packed: 55,
    shipped: 75,
    out_for_delivery: 90,
    delivered: 100
  };

  const statusColors: Record<TrackingStatus, string> = {
    confirmed: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    processing: 'bg-amber-100 text-amber-800 border-amber-200',
    packed: 'bg-blue-100 text-blue-800 border-blue-200',
    shipped: 'bg-purple-100 text-purple-800 border-purple-200',
    out_for_delivery: 'bg-sky-100 text-sky-800 border-sky-200',
    delivered: 'bg-emerald-100 text-emerald-800 border-emerald-200'
  };

  const handleTrackQuery = async (searchval: string) => {
    if (!searchval.trim()) return;
    setLoading(true);
    setErrorMsg('');
    try {
      const response = await fetch(`/api/orders/track?query=${encodeURIComponent(searchval.trim())}`);
      if (response.ok) {
        const data = await response.json();
        setOrder(data);
      } else {
        setOrder(null);
        setErrorMsg(t.noTrackingFound);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('No connection to local database. Please check your network.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
      handleTrackQuery(initialQuery);
      if (onClearInitialQuery) onClearInitialQuery();
    }
  }, [initialQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleTrackQuery(query);
  };

  return (
    <div id="track-order-interface" className="max-w-4xl mx-auto px-4 py-8">
      
      {/* Page Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center justify-center space-x-2">
          <Truck size={30} className="text-teal-600 animate-pulse" />
          <span>{t.trackYourOrderTitle}</span>
        </h2>
        <p className="text-xs text-slate-500 mt-2 font-medium">
          {lang === 'en' 
            ? 'Track your real-time FridgeStand shipment status with automated Urdu/English milestones.' 
            : 'اپنے آرڈر کی موجودہ حالت اور لائیو ڈیلیوری سٹیٹس فوری معلوم کریں۔'}
        </p>
      </div>

      {/* Tracker Search Box */}
      <div className="bg-slate-900 text-white rounded-xl p-6 shadow-xl border border-slate-800 mb-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-xs font-bold uppercase tracking-wider text-teal-400">
            {lang === 'en' ? 'Search Requisition or Consignment' : 'آرڈر ٹریکنگ نمبر درج کریں'}
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.trackBoxPlaceholder}
                className="w-full text-sm bg-slate-950 border border-slate-850 focus:border-teal-400 rounded-lg py-3.5 pl-11 pr-4 focus:outline-none text-white font-medium"
                required
              />
              <Search size={18} className="absolute left-4 top-4 text-slate-400" />
            </div>
            
            <button
              type="submit"
              className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-xs uppercase tracking-widest px-6 py-4 sm:py-3.5 rounded-lg flex items-center justify-center space-x-2 transition cursor-pointer"
              disabled={loading}
            >
              {loading ? (
                <RefreshCw size={16} className="animate-spin" />
              ) : (
                <>
                  <Search size={16} />
                  <span>{t.trackButton}</span>
                </>
              )}
            </button>
          </div>
          <div className="flex justify-between items-center text-[10px] sm:text-xs text-slate-400 pt-1">
            <span>{t.bilingualNotice}</span>
            <div className="flex space-x-2">
              <button 
                type="button"
                onClick={() => { setQuery('FPS-2026-1002'); handleTrackQuery('FPS-2026-1002'); }}
                className="text-teal-400 hover:underline font-mono"
              >
                Sample 1002
              </button>
              <span>•</span>
              <button 
                type="button"
                onClick={() => { setQuery('FPS-2026-1003'); handleTrackQuery('FPS-2026-1003'); }}
                className="text-teal-400 hover:underline font-mono"
              >
                Sample 1003 (Delivered)
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Error messages */}
      {errorMsg && (
        <div className="bg-rose-50 border border-rose-100 text-rose-800 p-4 rounded-xl flex items-start space-x-3 text-sm mb-8 animate-fade-in">
          <AlertCircle size={18} className="text-rose-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-extrabold">{lang === 'en' ? 'Tracking Search Failed' : 'ٹریکنگ نہ مل سکی'}</p>
            <p className="text-xs text-rose-600 mt-1">{errorMsg}</p>
          </div>
        </div>
      )}

      {/* Real-time Shipping Details card */}
      {order && (
        <div className="space-y-6 animate-fade-in">
          
          {/* Bento Block 1: Main Status Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-md">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-100 pb-4 mb-4 gap-3">
              <div>
                <span className="text-xs text-slate-500 font-bold uppercase">{t.orderIdText}</span>
                <h4 className="text-xl font-black text-slate-950 font-mono tracking-tight">{order.id}</h4>
              </div>
              
              <div className="flex space-x-2">
                <span className={`px-3.5 py-1.5 rounded-full text-xs font-black border uppercase tracking-wider ${statusColors[order.shippingStatus]}`}>
                  {t[order.shippingStatus]}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm mt-4">
              <div>
                <span className="text-xs text-slate-400 block font-semibold uppercase">{lang === 'en' ? 'Customer Name' : 'خریدار کا نام'}</span>
                <span className="font-extrabold text-slate-900 mt-0.5 block">{order.customerName}</span>
                <span className="text-xs text-slate-500 font-mono">{order.phoneNumber}</span>
              </div>
              
              <div>
                <span className="text-xs text-slate-400 block font-semibold uppercase">{t.dispatchDateText}</span>
                <span className="font-extrabold text-slate-900 mt-0.5 block flex items-center space-x-1">
                  <Calendar size={14} className="text-slate-400" />
                  <span>{order.dispatchDate || 'Pending dispatch'}</span>
                </span>
              </div>

              <div>
                <span className="text-xs text-slate-400 block font-semibold uppercase">{t.estDeliveryDateText}</span>
                <span className="font-extrabold text-indigo-600 mt-0.5 block flex items-center space-x-1">
                  <Calendar size={14} className="text-indigo-400" />
                  <span>{order.estimatedDeliveryDate || 'Processing schedule'}</span>
                </span>
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-100 text-xs mt-5">
              <span className="text-slate-500 font-bold uppercase block">{lang === 'en' ? 'Product Specifications Selected' : 'منتخب کردہ مصنوعات کی تفصیل'}</span>
              <span className="font-extrabold text-slate-850 mt-1 block">{order.productName} (Qty: {order.quantity})</span>
              {order.productVariant && (
                <span className="inline-block mt-1 font-bold text-teal-600 bg-teal-50 border border-teal-100 px-2 py-0.5 rounded text-[10px]">
                  {lang === 'en' ? 'Design Variant' : 'ماڈل ڈیزائن'}: {order.productVariant}
                </span>
              )}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-3 pt-3 border-t border-slate-200 gap-3">
                <span className="text-slate-500 font-semibold">{lang === 'en' ? 'Delivery Address' : 'ڈیلیوری کا پتہ'}: {order.address}, {order.city}</span>
                <span className="font-black text-emerald-600 self-end sm:self-auto">COD Rs. {order.totalPrice.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <a
                href={`https://api.whatsapp.com/send?phone=923334824822&text=${encodeURIComponent(
                  `Assalam-o-Alaikum, I am checking my order on FridgeStand Pro:\nOrder ID: ${order.id}\nCustomer: ${order.customerName}\nPhone: ${order.phoneNumber}\nProduct: ${order.productName}\nVariant: ${order.productVariant || 'Standard'}\nNotes: ${order.message || 'None'}\n\nPlease verify delivery dispatcher.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-[11px] uppercase tracking-wider py-2 px-4 rounded-lg shadow-sm transition-all duration-150"
              >
                <MessageSquare size={13} className="fill-current text-white" />
                <span>{lang === 'en' ? 'Verify Dispatch via WhatsApp' : 'واٹس ایپ پر آرڈر کی تصدیق کریں'}</span>
              </a>
            </div>
          </div>

          {/* Bento Block 2: Professional Loading Status Progress Indicator */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-md">
            <h5 className="font-extrabold text-sm text-slate-950 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
              {lang === 'en' ? 'Delivery Progress Analytics' : 'ڈیلیوری پروگریس انالیسس'}
            </h5>
            
            <div className="relative pt-1 mb-2">
              <div className="flex mb-2 items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-teal-600 uppercase">
                    {lang === 'en' ? 'Carrier Status' : 'کوریئر موجودہ حالت'}
                  </span>
                </div>
                <div className="text-right">
                  <span className="font-mono font-black text-slate-900">
                    {statusProgressValue[order.shippingStatus]}%
                  </span>
                </div>
              </div>
              <div className="overflow-hidden h-3.5 text-xs flex rounded-full bg-slate-100">
                <div 
                  style={{ width: `${statusProgressValue[order.shippingStatus]}%` }}
                  className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-teal-500 to-indigo-600 rounded-full transition-all duration-1000 animate-pulse"
                ></div>
              </div>
            </div>
          </div>

          {/* Bento Block 3: Dynamic Steps Timeline */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-md">
            <h5 className="font-extrabold text-sm text-slate-950 uppercase tracking-wider mb-6 border-b border-slate-100 pb-2 flex items-center space-x-1.5">
              <Clock size={16} className="text-slate-400" />
              <span>{t.progressTimeline}</span>
            </h5>

            <div className="relative pl-6 border-l border-slate-100 space-y-8 pb-4">
              {order.stages.map((stage, idx) => {
                const isCurrent = order.shippingStatus === stage.status;
                const isDone = stage.isCompleted;

                return (
                  <div key={stage.status} className="relative">
                    {/* Circle Indicator on vertical line */}
                    <div className="absolute -left-10 top-0.5">
                      {isDone ? (
                        <div className="bg-emerald-500 p-1.5 rounded-full text-white ring-4 ring-emerald-50 shadow-sm flex items-center justify-center">
                          <CheckCircle2 size={16} />
                        </div>
                      ) : isCurrent ? (
                        <div className="bg-amber-500 p-2 rounded-full text-white ring-4 ring-amber-100 animate-bounce flex items-center justify-center">
                          <Circle size={10} fill="white" />
                        </div>
                      ) : (
                        <div className="bg-slate-100 p-2 rounded-full text-slate-400 border border-slate-200 flex items-center justify-center">
                          <Circle size={10} />
                        </div>
                      )}
                    </div>

                    {/* Step Content */}
                    <div className={`p-4 rounded-lg border transition-colors ${
                      isCurrent 
                        ? 'bg-amber-50/50 border-amber-200 text-amber-950' 
                        : isDone 
                          ? 'bg-emerald-50/10 border-slate-150 text-slate-800' 
                          : 'bg-slate-50/30 border-transparent text-slate-400'
                    }`}>
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <span className={`text-sm font-extrabold tracking-tight block ${
                          isCurrent ? 'text-amber-700' : isDone ? 'text-emerald-700 font-bold' : 'text-slate-500'
                        }`}>
                          {stage.label[lang]}
                        </span>
                        {stage.timestamp && (
                          <span className="text-[10px] font-mono bg-slate-100 border border-slate-200/50 text-slate-600 px-2.5 py-0.5 rounded-full">
                            {stage.timestamp}
                          </span>
                        )}
                      </div>
                      <p className="text-xs mt-1.5 leading-relaxed">
                        {stage.description[lang]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Secure Logistic Info Notice */}
          <div className="p-4 rounded-lg bg-teal-50 border border-teal-100 flex items-start space-x-3">
            <ShieldCheck size={20} className="text-teal-600 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-teal-850">
              <p className="font-bold">Authorized Dispatch Center</p>
              <p className="mt-0.5 text-teal-700">
                This order is dispatched via Cash on Delivery securely managed for Pakistan regions. If you face any delivery issues, contact our support helpline on WhatsApp (+92 333 4824822) referencing your Order ID.
              </p>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
