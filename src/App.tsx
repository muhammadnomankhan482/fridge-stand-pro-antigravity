import React, { useState, useEffect } from 'react';
import { 
  Truck, ShieldCheck, ArrowRight, Star, ChevronRight, HelpCircle, 
  HelpCircle as HelpIcon, Award, FileText, CheckCircle, PhoneCall, Check, Phone,
  Zap, ShieldAlert
} from 'lucide-react';

import type { Language, Product, BlogPost } from './types';
import { products, reviews, blogPosts, faqs, translations } from './data';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import OrderForm from './components/OrderForm';
import ContactForm from './components/ContactForm';
import TrackOrder from './components/TrackOrder';
import AdminPanel from './components/AdminPanel';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeBlogPost, setActiveBlogPost] = useState<BlogPost | null>(null);

  // Success Order popup context
  const [createdOrderId, setCreatedOrderId] = useState<string | null>(null);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);

  // Admin secret panel
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const t = translations[lang];

  // Helper to trigger view of specific product details
  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Helper to view blog post details
  const handleViewBlogPost = (post: BlogPost) => {
    setActiveBlogPost(post);
    setCurrentPage('blog-post');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Triggered when a new order is completed securely from the form
  const handleOrderSuccess = (orderId: string) => {
    setCreatedOrderId(orderId);
    setShowInvoiceModal(true);
  };

  const handleTrackOrderedItem = () => {
    setShowInvoiceModal(false);
    setCurrentPage('track-order');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Prepopulate specific product in detail page on initial mount
  useEffect(() => {
    if (products.length > 0) {
      setSelectedProduct(products[1]); // Premium adjustable default
    }
  }, []);

  return (
    <div id="app-root-container" className="flex flex-col min-h-screen bg-slate-50 font-sans text-slate-900 transition-colors duration-350">
      
      {/* Top Banner Offer */}
      <div className="bg-emerald-600 text-white py-1.5 px-4 text-center text-xs font-bold leading-relaxed flex items-center justify-center space-x-1.5 shadow-inner">
        <span className="bg-emerald-800 text-white rounded px-2 py-0.5 text-[10px] uppercase font-black">
          {lang === 'en' ? 'Limited Launch Deal' : 'محدود آفر'}
        </span>
        <span>
          {lang === 'en' 
            ? '🚀 Flat Rs. 250 Shipping All Over Pakistan — Order Now & Pay on Delivery!' 
            : '🚀 پورے پاکستان میں صرف 250 کوریئر چارجز — ابھی آرڈر کریں اور رقم کسٹمر کوریئر کو ادا کریں!'}
        </span>
      </div>

      <Navbar 
        lang={lang} 
        setLang={setLang} 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Main Content Node */}
      <main className="flex-1">

        {/* 1. HOME PAGE VIEW */}
        {currentPage === 'home' && (
          <div id="home-view" className="space-y-16 pb-16">
            
            {/* HERO MODULE */}
            <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 text-white py-16 md:py-24 px-4 sm:px-6 lg:px-8">
              <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
                <Truck size={400} />
              </div>
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  {/* Localized badging */}
                  <span className="inline-flex items-center space-x-2 px-3 py-1 bg-slate-800 text-teal-400 font-bold text-xs rounded-full border border-slate-700">
                    <Award size={14} />
                    <span>{t.premiumQuality}</span>
                  </span>
                  
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-sans tracking-tight leading-none">
                    {lang === 'en' ? (
                      <>
                        Engineered to Protect <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-300 to-white">Your Kitchen Floor</span>
                      </>
                    ) : (
                      <>
                        قیمتی ماربل کے فرش کو <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-300">زنگ اور دباؤ سے بچائیں</span>
                      </>
                    )}
                  </h1>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-lg">
                    {lang === 'en' 
                      ? 'FridgeStand Pro provides military-grade structural bases designed to hold refrigerators and washing machines up to 850 lbs. Raise high, clean underneath, and run quietly.'
                      : 'فریج سٹینڈ پرو پاکستان کا مقبول ترین بیس فریم ہے جو بھاری ریفریجریٹر اور آٹومیٹک واشنگ مشین کا بوجھ آسانی سے سنبھالتا ہے۔ زنگ اور تھرتھراہٹ دور کرنے کا پائیدار ترین حل۔'}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      onClick={() => setCurrentPage('shop')}
                      className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-sm uppercase tracking-wider py-4 px-8 rounded-lg shadow-lg hover:shadow-teal-500/20 transition cursor-pointer"
                    >
                      {lang === 'en' ? 'Shop Premium Stands' : 'خریداری کے لیے یہاں کلک کریں'}
                    </button>
                    
                    <button
                      onClick={() => setCurrentPage('track-order')}
                      className="flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-sm tracking-wider py-4 px-6 rounded-lg transition"
                    >
                      <Truck size={17} className="text-teal-400" />
                      <span>{t.trackOrder}</span>
                    </button>
                  </div>

                  {/* Trust factors */}
                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800 text-xs text-slate-400">
                    <div>
                      <span className="font-extrabold text-white block">Grade 304</span>
                      <span>{lang === 'en' ? 'Stainless Steel' : 'پریمیم سٹینلیس سٹیل'}</span>
                    </div>
                    <div>
                      <span className="font-extrabold text-white block">850 lbs Limit</span>
                      <span>{lang === 'en' ? 'Extreme Load Capacity' : 'حد درجہ وزنی حد'}</span>
                    </div>
                    <div>
                      <span className="font-extrabold text-emerald-400 block">Cash On Delivery</span>
                      <span>{lang === 'en' ? 'Flat Rs. 250 shipping' : 'پورے پاکستان میں'}</span>
                    </div>
                  </div>
                </div>

                {/* Right Hero Image Wrapper containing raw assets fallback */}
                <div className="relative mx-auto max-w-md lg:max-w-none flex items-center justify-center">
                  <div className="absolute inset-0 bg-teal-500/10 rounded-full blur-3xl"></div>
                  <img 
                    src="https://raw.githubusercontent.com/muhammadnomankhan482/fridgestand-pro/main/artifacts/fridge-stand/src/assets/images/hero.png" 
                    alt="FridgeStand Pro Hero Base" 
                    className="relative max-h-[420px] object-contain drop-shadow-2xl animate-fade-in filter saturate-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </section>

            {/* CORE VALUE BENEFITS BENTO */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-xl mx-auto mb-10">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight font-sans">
                  {lang === 'en' ? 'Engineered for Pakistani Kitchens' : 'جدید باورچی خانوں کے لیے ڈیزائن کردہ'}
                </h2>
                <p className="text-xs text-slate-500 mt-2 font-medium">
                  {lang === 'en' 
                    ? 'Our stands solve the most common appliance challenges faced on marble, tile, and concrete floors.'
                    : 'ہماری ٹیکنالوجی فریج کے وزن کو برابر پھیلا کر باورچی خانے کے فرش کو ٹوٹنے سے بچاتی ہے۔'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Benefit 1 */}
                <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm hover:shadow-md transition">
                  <div className="text-teal-600 bg-teal-50 inline-block p-3 rounded-lg mb-4 font-black">
                    <ShieldCheck size={24} />
                  </div>
                  <h4 className="font-extrabold text-slate-900 border-b border-slate-100 pb-1 text-base">
                    {lang === 'en' ? 'Supreme Floor Care' : 'ٹائلوں اور فرش کی حفاظت'}
                  </h4>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {lang === 'en' 
                      ? 'Refrigerator vibrations leave nasty black rust stains and scrapes. Raised anti-slip buffers halt all direct marks.'
                      : 'فریج کے مسلسل دباؤ کی وجہ سے فرش سیاہ ہو جاتا ہے اور ماربل تڑخ جاتا ہے۔ اینٹی سلپ ربڑ داغ نہیں پڑنے دیتے۔'}
                  </p>
                </div>

                {/* Benefit 2 */}
                <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm hover:shadow-md transition">
                  <div className="text-teal-600 bg-teal-50 inline-block p-3 rounded-lg mb-4 font-black text-slate-900">
                    <Truck size={24} />
                  </div>
                  <h4 className="font-extrabold text-slate-900 border-b border-slate-100 pb-1 text-base">
                    {lang === 'en' ? 'Effortless Clean-ups' : 'کچن کی آسان صفائی'}
                  </h4>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {lang === 'en' 
                      ? 'Accumulated dust and water under refrigerators breed germs. Smooth wheels help roll appliances with one hand.'
                      : 'فریج کے نیچے سالوں پرانی کثافت جمع رہتی ہے۔ رولر پہیوں کی مدد سے آپ اکیلے ہی اسے پش کر کے نیچے صفائی کر سکتے ہیں۔'}
                  </p>
                </div>

                {/* Benefit 3 */}
                <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm hover:shadow-md transition">
                  <div className="text-teal-600 bg-teal-50 inline-block p-3 rounded-lg mb-4 font-black text-slate-900">
                    <Zap size={24} />
                  </div>
                  <h4 className="font-extrabold text-slate-900 border-b border-slate-100 pb-1 text-base">
                    {lang === 'en' ? 'Anti-Vibration Silent Ride' : 'سائلنٹ موڈ پوزیشن'}
                  </h4>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {lang === 'en' 
                      ? 'Strong compressor speed creates excessive shaking. Suction bases trap motor resonance and reduce hum noise.'
                      : 'تیز کمپریسر کی وجہ سے مشین یا فریج تھرتھراتا اور شور مچاتا ہے۔ ربڑ کشنز تھرتھراہٹ جذب کر کے شور ختم کرتے ہیں۔'}
                  </p>
                </div>

                {/* Benefit 4 */}
                <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm hover:shadow-md transition">
                  <div className="text-emerald-600 bg-emerald-50 inline-block p-3 rounded-lg mb-4 font-black text-slate-900">
                    <CheckCircle size={24} />
                  </div>
                  <h4 className="font-extrabold text-slate-900 border-b border-slate-100 pb-1 text-base">
                    {lang === 'en' ? 'Water/Moisture Shield' : 'زنگ اور کرنٹ سے حفاظت'}
                  </h4>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {lang === 'en' 
                      ? 'Flooding or wet tile washing ruins electronic circuits. Elevation keeps the appliance base pristine.'
                      : 'دیوار یا فرش کی نمی فریج کی نیچے کی چادر گلا دیتی ہے۔ اونچائی پر ہونے سے کرنٹ لگنے کا خطرہ اور زنگ مکمل دور ہو جاتا ہے۔'}
                  </p>
                </div>

              </div>
            </section>

            {/* KITCHEN CLEANING ILLUSTRATIVE BANNER */}
            <section className="bg-slate-100 py-12 px-4 shadow-inner">
              <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <img 
                    src="https://raw.githubusercontent.com/muhammadnomankhan482/fridgestand-pro/main/artifacts/fridge-stand/src/assets/images/demo-cleaning.png" 
                    alt="Cleaning with FridgeStand" 
                    className="rounded-xl shadow-lg border border-slate-200 max-h-[280px] w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-4">
                  <span className="text-xs font-bold text-teal-600 uppercase tracking-widest">{t.guaranteeTitle}</span>
                  <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                    {lang === 'en' ? 'Stop Struggling with Kitchen Cleaning' : 'باورچی خانے کی صفائی اب کوئی مسئلہ نہیں'}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {lang === 'en' 
                      ? "Moving massive, 300 kg cooling units to clear wet corners normally takes two strong men and leaves permanent flooring fractures. FridgeStand Pro lets any member of the family roll appliances forward with a featherweight push, wipe wet floors, and roll back safely."
                      : "بھاری اور بڑے ریفریجریٹر کو صفائی کر لیے حرکت دینا ہمیشہ ایک دباؤ والا مرحلہ ہوتا تھا۔ ہماری فریم وہیلز کی زبردست رگشن فورس کی بدولت اب صفائی کریں اکیلے، منٹوں میں۔"}
                  </p>
                  <div>
                    <button
                      onClick={() => handleViewProduct(products[1])}
                      className="inline-flex items-center space-x-1 text-teal-600 text-xs font-bold uppercase tracking-wider hover:text-teal-700 hover:underline"
                    >
                      <span>{lang === 'en' ? 'Explore Roller Base Features' : 'پہیوں والے ماڈل کی تفصیلات دیکھیں'}</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* PRODUCT CATALOG SELECTION HIGHLIGHTS */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-xl mx-auto mb-10">
                <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                  {lang === 'en' ? 'Featured Load-Bearing Frames' : 'مشہور لوڈ بیئرنگ ٹرانسپورٹرز'}
                </h3>
                <p className="text-xs text-slate-500 mt-2 font-medium">
                  {lang === 'en' ? 'Choose the appropriate steel base configuration for your appliance.' : 'اپنے گھریلو سامان کے سائز کے مطابق بہترین سٹینڈ منتخب کریں۔'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map(product => {
                  const saved = product.originalPrice - product.price;

                  return (
                    <div key={product.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col">
                      <div className="relative bg-slate-100 p-4 pt-6 h-56 flex items-center justify-center">
                        <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] uppercase font-black px-2 py-0.5 rounded shadow">
                          Save Rs. {saved.toLocaleString()}
                        </span>
                        <img 
                          src={product.image} 
                          alt={product.name[lang]} 
                          className="max-h-full max-w-full object-contain filter saturate-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div className="space-y-2">
                          <h4 className="font-extrabold text-sm text-slate-900 font-sans tracking-tight leading-snug line-clamp-2">
                            {product.name[lang]}
                          </h4>
                          
                          <div className="flex items-baseline space-x-2">
                            <span className="text-base font-black text-slate-900">Rs. {product.price.toLocaleString()}</span>
                            <span className="text-xs text-slate-400 line-through">Rs. {product.originalPrice.toLocaleString()}</span>
                          </div>

                          <span className="text-[10px] text-slate-500 bg-slate-50 border border-slate-150 px-2 py-0.5 rounded-full inline-block font-medium">
                            {product.dimensions[lang]}
                          </span>

                          <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-3 pt-1">
                            {product.description[lang]}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-slate-100 mt-4">
                          <button
                            onClick={() => handleViewProduct(product)}
                            className="w-full text-center py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-extrabold uppercase tracking-widest text-[10px] rounded transition cursor-pointer"
                          >
                            {lang === 'en' ? 'Customize & Order' : 'آرڈر فارم کھولیں'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* TESTIMONIAL FEEDBACKS */}
            <section className="bg-slate-900 text-white py-16 px-4">
              <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-xl mx-auto mb-10">
                  <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                    {t.reviewHeading}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 font-medium">
                    {lang === 'en' 
                      ? 'Verified Cash on Delivery buyers sharing feedback from Karachi, Lahore, and Islamabad.' 
                      : 'سندھ اور پنجاب کے بڑے شہروں سے کسٹمرز کوریئر موصول ہونے کے بعد تاثرات شیئر کر رہے ہیں'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {reviews.map(rev => (
                    <div key={rev.id} className="bg-slate-950 p-6 rounded-xl border border-slate-850 space-y-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="font-extrabold block text-sm">{rev.name[lang]}</span>
                          <span className="text-[10px] text-teal-400 font-medium">{rev.location[lang]}</span>
                        </div>
                        <div className="flex text-amber-400 space-x-0.5">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} size={12} fill="currentColor" />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-slate-350 leading-relaxed italic">
                        "{rev.text[lang]}"
                      </p>
                      <span className="text-[9px] text-slate-500 block font-mono text-right">{rev.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* BLOG FEED SUMMARY */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-xl mx-auto mb-10">
                <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                  {lang === 'en' ? 'Kitchen Maintenance Insights' : 'باورچی خانہ کی صفائی کالمز'}
                </h3>
                <p className="text-xs text-slate-500 mt-2 font-medium">
                  {lang === 'en' ? 'Scientific guides written by home layout professionals.' : 'ماربل فرش اور آلات کی لائف بڑھانے کی تدابیر۔'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {blogPosts.map(post => (
                  <div key={post.id} className="bg-white border border-slate-250 rounded-xl overflow-hidden shadow-sm flex flex-col sm:flex-row">
                    <div className="w-full sm:w-44 h-48 sm:h-auto bg-slate-100 flex-shrink-0">
                      <img 
                        src={post.image} 
                        alt={post.title[lang]} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-6 flex flex-col justify-between space-y-2">
                      <span className="text-[10px] text-teal-600 font-bold uppercase font-mono">{post.readTime[lang]}</span>
                      <h4 className="font-black text-slate-900 text-sm leading-snug line-clamp-2">
                        {post.title[lang]}
                      </h4>
                      <p className="text-xs text-slate-500 line-clamp-3">
                        {post.summary[lang]}
                      </p>
                      <button
                        onClick={() => handleViewBlogPost(post)}
                        className="inline-flex items-center space-x-1 text-slate-900 font-extrabold text-[10px] uppercase hover:underline pt-2 cursor-pointer"
                      >
                        <span>{lang === 'en' ? 'Read Full Article' : 'مکمل کالم پڑھیں'}</span>
                        <ChevronRight size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>
        )}

        {/* 2. SHOP LIST VIEW */}
        {currentPage === 'shop' && (
          <div id="shop-view" className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="border-b border-slate-200 pb-5 mb-8">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">{t.shop}</h2>
              <p className="text-xs text-slate-500 mt-1">
                {lang === 'en' ? 'Professional-grade heavy hardware designed for appliances.' : 'ہماری تمام پراڈکٹس پاکستان بھر میں فاسٹ کوریئر ڈیلیوری کے ساتھ دستیاب ہیں۔'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map(product => {
                const saved = product.originalPrice - product.price;

                return (
                  <div key={product.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
                    <div className="relative bg-slate-100 p-4 h-48 flex items-center justify-center">
                      <span className="absolute top-3 left-3 bg-amber-500 text-slate-950 text-[10px] uppercase font-black px-2 py-0.5 rounded shadow">
                        Save Rs. {saved.toLocaleString()}
                      </span>
                      <img 
                        src={product.image} 
                        alt={product.name[lang]} 
                        className="max-h-full max-w-full object-contain filter saturate-105"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-1.5">
                        <h3 className="font-extrabold text-sm text-slate-950 font-sans tracking-tight leading-snug line-clamp-2">
                          {product.name[lang]}
                        </h3>
                        
                        <div className="flex items-baseline space-x-2">
                          <span className="text-base font-black text-slate-900">Rs. {product.price.toLocaleString()}</span>
                          <span className="text-xs text-slate-400 line-through">Rs. {product.originalPrice.toLocaleString()}</span>
                        </div>

                        <div className="text-[10px] text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full inline-block font-bold">
                          {lang === 'en' ? 'Max Load' : 'بوجھ کی حد'}: {product.maxWeight[lang]}
                        </div>

                        <p className="text-xs text-slate-500 leading-relaxed pt-1">
                          {product.description[lang]}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100">
                        <button
                          onClick={() => handleViewProduct(product)}
                          className="w-full py-2.5 bg-slate-950 hover:bg-slate-900 text-white font-extrabold uppercase tracking-wider text-[10px] rounded transition cursor-pointer"
                        >
                          {lang === 'en' ? 'Select & Place Order' : 'آرڈر کرنے کے لیے کلک کریں'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. PRODUCT DETAIL & CHECKOUT EMBED VIEW */}
        {currentPage === 'product-detail' && selectedProduct && (
          <div id="product-detail-view" className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <button
              onClick={() => setCurrentPage('shop')}
              className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-500 uppercase tracking-widest hover:text-slate-900 bg-white border border-slate-200/85 px-3 py-1.5 rounded mb-8 transition"
            >
              <span>← Back to Products List</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              
              {/* Left Column: Product Spec Showcase */}
              <div className="space-y-6">
                <div className="bg-slate-100 p-8 rounded-xl border border-slate-250 flex items-center justify-center min-h-[350px]">
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name[lang]} 
                    className="max-h-[300px] object-contain filter saturate-105"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm space-y-4">
                  <h3 className="font-extrabold text-slate-950 text-base border-b border-slate-100 pb-2">
                    {t.productDetailsText}
                  </h3>
                  
                  {/* Localized specifications */}
                  <table className="w-full text-xs text-slate-600 border-collapse">
                    <tbody>
                      <tr className="border-b border-slate-100">
                        <td className="py-2 font-bold text-slate-500 uppercase">{selectedProduct.specifications[lang][0].label}</td>
                        <td className="py-2 text-slate-900 font-medium text-right">{selectedProduct.specifications[lang][0].value}</td>
                      </tr>
                      <tr className="border-b border-slate-100">
                        <td className="py-2 font-bold text-slate-500 uppercase">{t.specLabel}</td>
                        <td className="py-2 text-slate-900 font-medium text-right">{selectedProduct.material[lang]}</td>
                      </tr>
                      <tr className="border-b border-slate-100">
                        <td className="py-2 font-bold text-slate-500 uppercase">{lang === 'en' ? 'Adjustable Width Span' : 'لمبائی چوڑائی ایڈجسٹمنٹ'}</td>
                        <td className="py-2 text-slate-900 font-medium text-right">{selectedProduct.dimensions[lang]}</td>
                      </tr>
                      <tr className="border-b border-slate-100">
                        <td className="py-2 font-bold text-slate-500 uppercase">{t.limitLabel}</td>
                        <td className="py-2 text-emerald-600 font-bold text-right">{selectedProduct.maxWeight[lang]}</td>
                      </tr>
                    </tbody>
                  </table>

                  {/* Highlights Bullet List */}
                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-bold uppercase text-slate-700 block">{lang === 'en' ? 'Core Features Included' : 'خصوصی خصوصیات'}</span>
                    <ul className="space-y-1.5 text-xs text-slate-500">
                      {selectedProduct.features[lang].map((f, i) => (
                        <li key={i} className="flex items-start">
                          <Check size={14} className="text-emerald-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right Column: Checkout Ordering Form Directly Integrated! */}
              <div className="space-y-6">
                <div className="bg-slate-900 text-white p-6 rounded-xl border border-slate-850 shadow-lg">
                  <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest font-mono">Bestseller Appliance Node</span>
                  <h1 className="text-2xl font-black mt-1 leading-snug">{selectedProduct.name[lang]}</h1>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">{selectedProduct.description[lang]}</p>
                  
                  <div className="mt-4 flex items-baseline space-x-3">
                    <span className="text-2xl font-black text-teal-400">Rs. {selectedProduct.price.toLocaleString()}</span>
                    <span className="text-sm text-slate-400 line-through">Rs. {selectedProduct.originalPrice.toLocaleString()}</span>
                    <span className="bg-red-500/25 border border-red-500 text-red-100 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                      COD flat shipping Rs. 250
                    </span>
                  </div>
                </div>

                <OrderForm 
                  lang={lang} 
                  preSelectedProductId={selectedProduct.id} 
                  onOrderSuccess={handleOrderSuccess}
                />
              </div>

            </div>
          </div>
        )}

        {/* 4. WHY CHOOSE US VIEW */}
        {currentPage === 'why-us' && (
          <div id="why-us-view" className="max-w-4xl mx-auto px-4 py-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight flex justify-center items-center space-x-2">
                <Award size={28} className="text-teal-600" />
                <span>{lang === 'en' ? 'Why Choose FridgeStand Pro?' : 'ہمارا ہی کیوں انتخاب کریں؟'}</span>
              </h2>
              <p className="text-xs text-slate-500 mt-2">
                {lang === 'en' ? 'The deep comparison between solid structural frames versus cheap unbranded plastic blocks.' : 'سستی لوکل مصنوعات اور ہمارے پریمیم برینڈ کے معیار میں واضع فرق'}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow border border-slate-200 p-6 md:p-8 space-y-8">
              <div className="prose prose-slate max-w-none text-sm text-slate-600 leading-relaxed font-sans space-y-4">
                <p>
                  {lang === 'en' 
                    ? "In Pakistan, most households place their expensive Rs. 150,000+ double door refrigerators directly on the kitchen floor or use weak, single-joint plastic wheels. Over time, moisture from regular washing causes the bottom steel panels of refrigerators to rot. Furthermore, hard plastic rollers damage tiles."
                    : "پاکستان بھر میں اکثر گھروں میں ڈیڑھ لاکھ سے زائد مالیت کے ریفریجریٹر یا آٹومیٹک واشنگ مشین کو بغیر کسی حفاظتی بیس کے کچن کے فرش پر رکھ دیا جاتا ہے۔ دھلائی کے دوران جمع ہونے والا پانی اس کی موٹر اور چادر گلانے کا سبب بنتا ہے۔"}
                </p>
              </div>

              {/* Graphical Comparsion Matrix */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-slate-100">
                <div className="p-5 rounded-lg bg-teal-50 border border-teal-150 space-y-2">
                  <h4 className="font-extrabold text-teal-800 flex items-center space-x-1">
                    <CheckCircle size={16} />
                    <span>FridgeStand Pro Genuine Base</span>
                  </h4>
                  <ul className="text-xs text-teal-900 space-y-1.5 list-disc pl-4 leading-relaxed">
                    <li>304 Solid Stainless Steel connecting tubes (25% thicker walls).</li>
                    <li>Premium non-slip virgin polypropylene corners that do not warp or degrade.</li>
                    <li>Built-in bubble spirit levels to secure perfect balancing.</li>
                    <li>Full shock suction pads damp motor rotation noise.</li>
                  </ul>
                </div>

                <div className="p-5 rounded-lg bg-red-50/50 border border-red-100 space-y-2 text-slate-650">
                  <h4 className="font-extrabold text-red-800 flex items-center space-x-1">
                    <ShieldAlert size={16} />
                    <span>Cheap Brittle Local Alternatives</span>
                  </h4>
                  <ul className="text-xs text-red-900 space-y-1.5 list-disc pl-4 leading-relaxed">
                    <li>Recycled brittle plastic parts that easily snap under pressure.</li>
                    <li>Extremely thin iron pipes that rust in humid floors within 3 months.</li>
                    <li>Unstable wheels that do not lock, allowing appliances to shake off during spinning.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5. TESTIMONIALS VIEW */}
        {currentPage === 'testimonials' && (
          <div id="testimonials-view" className="max-w-4xl mx-auto px-4 py-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">{t.reviewHeading}</h2>
              <p className="text-xs text-slate-500 mt-2">
                {lang === 'en' ? 'Stories from real buyers about home aesthetics and silent kitchen upgrades.' : 'پاکستان بھر سے مطمئن کسٹمرز کوریئر موصول ہونے کے بعد اپنی قیمتی رائے سے نواز رہے ہیں۔'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {reviews.map((rev, index) => (
                <div key={rev.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-extrabold text-slate-900 text-sm">{rev.name[lang]}</span>
                      <span className="text-[10px] bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-slate-500 font-mono">{rev.location[lang]}</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans italic">
                      "{rev.text[lang]}"
                    </p>
                  </div>
                  <div className="flex flex-col sm:items-end flex-shrink-0">
                    <div className="flex text-amber-500 space-x-0.5 mb-1">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} size={13} fill="currentColor" />
                      ))}
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">{rev.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. FAQ ACCORDIONS VIEW */}
        {currentPage === 'faq' && (
          <div id="faq-view" className="max-w-3xl mx-auto px-4 py-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight flex justify-center items-center space-x-2">
                <HelpIcon size={28} className="text-teal-600" />
                <span>{lang === 'en' ? 'Frequently Asked Questions' : 'عام طور پر پوچھے گئے سوالات'}</span>
              </h2>
              <p className="text-xs text-slate-500 mt-2">
                {lang === 'en' ? 'Answers to questions about dimensions, balancing, delivery, and guarantees.' : 'سائز کی پیمائش، ڈیلیوری کے اوقات اور پروڈکٹ کے مٹیریل سے متعلق تمام تفصیلات۔'}
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-md divide-y divide-slate-100 overflow-hidden">
              {faqs.map((faq, idx) => (
                <div key={idx} className="p-6 space-y-2">
                  <h4 className="font-extrabold text-slate-900 text-sm flex items-start">
                    <span className="text-teal-600 font-black mr-2">Q:</span>
                    <span>{faq.question[lang]}</span>
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed pl-5 font-sans">
                    {faq.answer[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. BLOG LIST VIEW */}
        {currentPage === 'blog' && (
          <div id="blog-view" className="max-w-4xl mx-auto px-4 py-12">
            <div className="border-b border-slate-100 pb-5 mb-8">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">{lang === 'en' ? 'Our Maintenance Blog' : 'ہمارا معلوماتی بلاگ'}</h2>
              <p className="text-xs text-slate-500 mt-1">
                {lang === 'en' ? 'Helpful tips for kitchen organization, appliance maintenance, and tile care.' : 'باورچی خانے کی آرائش اور قیمتی ٹائلز بچانے کے لیے آسان گائیڈز۔'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {blogPosts.map(post => (
                <div key={post.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow flex flex-col md:flex-row">
                  <img 
                    src={post.image} 
                    alt={post.title[lang]} 
                    className="w-full md:w-56 h-48 md:h-auto object-cover flex-shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-6 flex flex-col justify-between flex-1 space-y-3">
                    <div className="space-y-1">
                      <span className="text-[10px] text-teal-600 font-extrabold uppercase font-mono">{post.readTime[lang]} — {post.date}</span>
                      <h3 className="text-lg font-black text-slate-950 font-sans tracking-tight leading-snug">
                        {post.title[lang]}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans line-clamp-3">
                      {post.summary[lang]}
                    </p>
                    <button
                      onClick={() => handleViewBlogPost(post)}
                      className="inline-flex items-center space-x-1 text-slate-950 font-black text-[10px] uppercase tracking-wider hover:underline pt-1 cursor-pointer"
                    >
                      <span>{lang === 'en' ? 'Read Guide' : 'گائیڈ پڑھیں'}</span>
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 8. SINGLE BLOG POST READ VIEW */}
        {currentPage === 'blog-post' && activeBlogPost && (
          <div id="blog-post-view" className="max-w-3xl mx-auto px-4 py-12">
            <button
              onClick={() => setCurrentPage('blog')}
              className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-500 uppercase tracking-widest hover:text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded mb-8 transition"
            >
              <span>← Back to Blog list</span>
            </button>

            <article className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-md">
              <div className="h-64 sm:h-80 bg-slate-100 overflow-hidden relative">
                <img 
                  src={activeBlogPost.image} 
                  alt={activeBlogPost.title[lang]} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="p-6 md:p-8 space-y-6">
                <div>
                  <span className="text-[10px] text-teal-600 font-extrabold uppercase font-mono">{activeBlogPost.readTime[lang]} — {activeBlogPost.date}</span>
                  <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight leading-snug mt-1 font-sans">
                    {activeBlogPost.title[lang]}
                  </h1>
                </div>

                <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-650 leading-relaxed font-sans space-y-4 whitespace-pre-line border-t border-slate-100 pt-6">
                  {activeBlogPost.content[lang]}
                </div>
              </div>
            </article>
          </div>
        )}

        {/* 9. CONTACT US VIEW */}
        {currentPage === 'contact' && (
          <div id="contact-view" className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-10">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">{t.contactFormTitle}</h2>
              <p className="text-xs text-slate-500 mt-2 font-medium">
                {lang === 'en' 
                  ? 'Submit your inquiry below. All data automatically notifies muhammadnomankhan482@gmail.com' 
                  : 'رابطہ کرنے کے لیے نیچے دیا گیا فارم پُر کریں۔ متبادل ای میل فوری ارسال ہو جائے گی۔'}
              </p>
            </div>

            <ContactForm lang={lang} />
          </div>
        )}

        {/* 10. PRODUCT TRACK ORDER SEARCH VIEW */}
        {currentPage === 'track-order' && (
          <div id="track-order-view">
            <TrackOrder 
              lang={lang} 
              initialQuery={createdOrderId || undefined}
              onClearInitialQuery={() => setCreatedOrderId(null)}
            />
          </div>
        )}

      </main>

      <Footer lang={lang} setCurrentPage={setCurrentPage} />

      {/* ADMIN CONTROL PANEL MODAL (floatingsecret) */}
      {isAdminOpen && (
        <AdminPanel 
          lang={lang} 
          onClose={() => setIsAdminOpen(false)} 
          onTrackIdCreated={(id) => {
            setCreatedOrderId(id);
            setCurrentPage('track-order');
            setIsAdminOpen(false);
          }}
        />
      )}

      {/* LOCAL SUCCESS INVOICE OVERLAY POPUP */}
      {showInvoiceModal && createdOrderId && (
        <div id="invoice-success-overlay" className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-xl shadow-2xl p-6 w-full max-w-md text-center max-h-[85vh] overflow-y-auto">
            <div className="inline-flex p-3 bg-emerald-100 text-emerald-600 rounded-full mb-3 shadow shadow-emerald-50">
              <CheckCircle size={36} />
            </div>
            
            <h4 className="text-xl font-black text-slate-950 tracking-tight">
              {t.orderSuccess}
            </h4>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              {t.orderSuccessDesc}
            </p>

            <div className="bg-slate-50 p-4 border border-slate-100 rounded-lg text-left text-xs space-y-2 font-sans my-4">
              <div className="flex justify-between border-b border-dashed border-slate-200 pb-1.5 font-bold">
                <span className="text-slate-500">{t.orderIdText}:</span>
                <span className="text-slate-950 font-mono text-sm tracking-wide bg-amber-100 rounded px-1.5 py-0.5">{createdOrderId}</span>
              </div>
              <div className="flex justify-between font-mono">
                <span className="text-slate-500">Log notification to:</span>
                <span className="text-slate-950">muhammadnomankhan482@gmail.com</span>
              </div>
              <div className="flex justify-between font-mono">
                <span className="text-slate-500">Method:</span>
                <span className="text-emerald-600 font-bold">Cash on Delivery (COD)</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-slate-100 font-bold text-slate-950 text-sm">
                <span>Shipping Status:</span>
                <span className="text-indigo-600 uppercase">{t.confirmed}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={handleTrackOrderedItem}
                className="w-full bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-xs uppercase tracking-widest py-3 rounded-md shadow-sm transition cursor-pointer"
              >
                {lang === 'en' ? 'Track Order Chronology' : 'آرڈر لائیو ٹریک کریں'}
              </button>

              <button
                onClick={() => setShowInvoiceModal(false)}
                className="w-full bg-slate-150 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2 rounded-md transition"
              >
                {lang === 'en' ? 'Close and Continue Shopping' : 'فارم بند کریں'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
