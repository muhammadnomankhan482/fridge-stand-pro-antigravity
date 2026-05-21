import type { Product, Review, BlogPost, FAQItem } from './types';

export const products: Product[] = [
  {
    id: 'stand-standard',
    name: {
      en: 'FridgeStand Pro - Standard Stable Stand',
      ur: 'فریج سٹینڈ پرو - معیاری پائیدار سٹینڈ'
    },
    price: 2499,
    originalPrice: 3499,
    image: 'https://raw.githubusercontent.com/muhammadnomankhan482/fridgestand-pro/main/artifacts/fridge-stand/src/assets/images/product-standard.png',
    description: {
      en: 'A high-load bearing stable base designed to raise your appliance and protect your floors from direct load markings, moisture, and rust. Fully adjustable length and width.',
      ur: 'ایک اعلی بوجھ برداشت کرنے والا مستحکم بیس جو آپ کے آلات کو اونچا کرنے اور آپ کے فرش کو نمی اور زنگ سے بچانے کے لیے ڈیزائن کیا گیا ہے۔ لمبائی اور چوڑائی میں مکمل طور پر ایڈجسٹ۔'
    },
    features: {
      en: [
        'Premium high-grade stainless steel shafts',
        'Reinforced heavy-duty plastic corner panels',
        'Rubber shock cushions & anti-slip pads on corner legs',
        'Load bearing capacity up to 400 lbs (180 kg)',
        'Resistant to water, corrosion, and extreme kitchen floor humidity'
      ],
      ur: [
        'پریمیم ہائی گریڈ سٹینلیس سٹیل پائپ',
        'مضبوط ہیوی ڈیوٹی کارنر پینلز',
        'کارنر پینلز پر ربڑ شاک کشن اور اینٹی سلپ پیڈز',
        '400 پاؤنڈز (180 کلوگرام) تک بوجھ برداشت کرنے کی صلاحیت',
        'پانی، زنگ، اور باورچی خانے کے فرش کی نمی سے محفوظ'
      ]
    },
    specifications: {
      en: [
        { label: 'Shaft Material', value: '304 Stainless Steel' },
        { label: 'Corner Base Material', value: 'High Density Polypropylene' },
        { label: 'Leg Height Options', value: '3.5 inches up to 5 inches' },
        { label: 'Adjustability Weight Limit', value: '400 lbs (Approx 180 kg)' }
      ],
      ur: [
        { label: 'پائپ کا مٹیریل', value: '304 سٹینلیس سٹیل' },
        { label: 'کارنر بیس مٹیریل', value: 'ہائی ڈینسٹی پولی پروپیلین' },
        { label: 'ٹانگوں کی اونچائی', value: '3.5 انچ سے 5 انچ تک' },
        { label: 'وزن برداشت کرنے کی حد', value: '400 پاؤنڈز (تقریباً 180 کلوگرام)' }
      ]
    },
    dimensions: {
      en: '45 cm to 65 cm (Adjustable length & width square)',
      ur: '45 سینٹی میٹر سے 65 سینٹی میٹر (ایڈجسٹ ہونے والی لمبائی اور چوڑائی)'
    },
    maxWeight: {
      en: '400 lbs / 180 kg',
      ur: '400 پاؤنڈز / 180 کلوگرام'
    },
    material: {
      en: 'Stainless Steel & Solid PVC Block base',
      ur: 'سٹینلیس سٹیل اور ٹھوس پی وی سی بلاک بیس'
    }
  },
  {
    id: 'stand-premium-xl',
    name: {
      en: 'FridgeStand Pro - Premium Adjustable Roller Stand',
      ur: 'فریج سٹینڈ پرو - پریمیم ایڈجسٹ ہونے والا رولر سٹینڈ'
    },
    price: 3499,
    originalPrice: 4999,
    image: 'https://raw.githubusercontent.com/muhammadnomankhan482/fridgestand-pro/main/artifacts/fridge-stand/src/assets/images/product-premium-xl.png',
    description: {
      en: 'Equipped with heavy-duty dual-casters with lockable brakes. Move and clean under a heavy 500L refrigerator or fully loaded deep freezer with absolute ease and quiet movement.',
      ur: 'ہیوی ڈیوٹی ڈبل وہیلز اور لاک ایبل بریکس سے لیس۔ 500 لیٹر سے بڑے فریج یا ڈیپ فریزر کو صفائی کے لیے آسانی اور خاموشی سے حرکت دیں۔'
    },
    features: {
      en: [
        '4 Solid lockable swivel dual wheels (360-degree rotation)',
        'Fully anti-vibration rubber sound dampening blocks',
        'Reinforced double-layered stainless steel support tubes',
        'Exceptional load capacity up to 600 lbs (270 kg)',
        'Safety lock mechanism for stable anchoring once positioned'
      ],
      ur: [
        '4 ٹھوس لاک ایبل گھومنے والے ڈبل وہیلز (360 ڈگری حرکت)',
        'اینٹی وائبریشن ربڑ ساؤنڈ ڈیمپنگ بلاکس',
        'مضبوط ڈبل تہہ دار سٹینلیس سٹیل سپورٹ پائپ',
        '600 پاؤنڈز (270 کلوگرام) تک شاندار وزن برداشت کی صلاحیت',
        'سٹینڈ کو اپنی جگہ جامد رکھنے کے لیے لاکنگ میکانزم'
      ]
    },
    specifications: {
      en: [
        { label: 'Wheel Type', value: 'Heavy Duty 360° Industrial Casters with Dual Locks' },
        { label: 'Shaft Material', value: 'Thickened Stainless Steel Grade 304' },
        { label: 'Height Clearance', value: '4.3 inches' },
        { label: 'Load Limit', value: '600 lbs (Approx 270 kg)' }
      ],
      ur: [
        { label: 'پہیوں کی قسم', value: 'ہیوی ڈیوٹی 360 ڈگری گھومنے والے ڈبل لاک کا سٹرز' },
        { label: 'پائپ مٹیریل', value: 'موٹا سٹینلیس سٹیل گریڈ 304' },
        { label: 'زمین سے اونچائی', value: '4.3 انچ' },
        { label: 'وزن برداشت کرنے کی حد', value: '600 پاؤنڈز (تقریباً 270 کلوگرام)' }
      ]
    },
    dimensions: {
      en: '50 cm to 70 cm (Adjustable length & width)',
      ur: '50 سینٹی میٹر سے 70 سینٹی میٹر (ایڈجسٹ ہونے والی لمبائی اور چوڑائی)'
    },
    maxWeight: {
      en: '600 lbs / 270 kg',
      ur: '600 پاؤنڈز / 270 کلوگرام'
    },
    material: {
      en: 'Ultra-tough Industrial PVC & Double Steel Shafts',
      ur: 'انتہائی پائیدار انڈسٹریل پی وی سی اور ڈبل سٹیل پائپس'
    }
  },
  {
    id: 'stand-heavy-duty',
    name: {
      en: 'FridgeStand Pro - Super-Load Heavy Duty Multi-functional Base',
      ur: 'فریج سٹینڈ پرو - ہیوی ڈیوٹی ملٹی فنکشنل بیس سٹینڈ'
    },
    price: 4499,
    originalPrice: 6499,
    image: 'https://raw.githubusercontent.com/muhammadnomankhan482/fridgestand-pro/main/artifacts/fridge-stand/src/assets/images/product-heavy-duty.png',
    description: {
      en: 'The ultimate base stand utilizing 8 heavy-duty static legs paired with 4 secure locking dual wheels. Perfect for industrial refrigerators, double-door side-by-side units, and large deep freezers.',
      ur: '8 ہیوی ڈیوٹی مضبوط ٹانگوں اور 4 گھومنے والے ڈبل لاک پہیوں کا بہترین ملاپ۔ بڑے سائیڈ بائی سائیڈ فریجز اور بڑے ڈیپ فریزر کے لیے بہترین انتخاب۔'
    },
    features: {
      en: [
        '8 Height-adjustable steady pillars to support heavy static weight',
        '4 Dual industrial rubber wheels to move easily when cleaning',
        'Biaxial level meters embedded for accurate level adjustment on uneven floors',
        'Extreme heavy-duty structural build supporting up to 850 lbs (400 kg)',
        'Unmatched stability and noise prevention for large cooling units'
      ],
      ur: [
        'اونچائی ایڈجسٹ کرنے والے 8 ٹھوس کالم بھاری جامد وزن سنبھالنے کے لیے',
        'صفائی کے وقت آسانی سے گھسیٹنے کے لیے 4 ربڑ کے ڈبل وہیلز',
        'ناہموار فرش پر توازن جانچنے کے لیے توازن پیما (Level Meters)',
        '850 پاؤنڈز (400 کلوگرام) بوجھ برداشت کرنے والا انتہائی پائیدار ڈیزائن',
        'بڑے الیکٹرانکس کے لیے بے مثال توازن اور شور کی روک تھام'
      ]
    },
    specifications: {
      en: [
        { label: 'Leg Count / Wheel Count', value: '8 Heavy Duty Adjustable Feet + 4 Swivel Dual Casters' },
        { label: 'Leveling Indicators', value: '4 Horizon Bubble Levels Built-in' },
        { label: 'Height Adjustment Range', value: '4.5 inches to 5.7 inches' },
        { label: 'Ultra Capacity Limit', value: '850 lbs (approx 400 kg)' }
      ],
      ur: [
        { label: 'ٹانگوں اور پہیوں کی تعداد', value: '8 ہیوی ڈیوٹی ایڈجسٹ ایڈجسٹ ایبل کالمز + 4 کا سٹرز' },
        { label: 'توازن پیما', value: 'کارنر میں نصب 4 ببل لیولز' },
        { label: 'اونچائی کی حدود', value: '4.5 انچ سے 5.7 انچ تک' },
        { label: 'کل وزن گنجائش', value: '850 پاؤنڈز (تقریباً 400 کلوگرام)' }
      ]
    },
    dimensions: {
      en: '52 cm to 76 cm (Widest dynamic expansion square)',
      ur: '52 سینٹی میٹر سے 76 سینٹی میٹر (حد درجہ ایڈجسٹ ہونے والی لمبائی اور چوڑائی)'
    },
    maxWeight: {
      en: '850 lbs / 400 kg',
      ur: '850 پاؤنڈز / 400 کلوگرام'
    },
    material: {
      en: 'Polyurethane Heavy-Duty Support Corners & 304 Grade Bold Square Tubing',
      ur: 'پولی یوریتھین ہیوی ڈیوٹی کارنر پینلز اور 304 گریڈ موٹے چوکور سٹیل پائپ'
    }
  },
  {
    id: 'stand-washing-machine',
    name: {
      en: 'Universal Anti-Vibration Washing Machine & Stand',
      ur: 'یونیورسل اینٹی وائبریشن واشنگ مشین اور فریج سٹینڈ'
    },
    price: 3999,
    originalPrice: 5499,
    image: 'https://raw.githubusercontent.com/muhammadnomankhan482/fridgestand-pro/main/artifacts/fridge-stand/src/assets/images/product-washing-machine.png',
    description: {
      en: 'Specially engineered for front-load and top-load washing machines. Equipped with extra thick dampening rubber feet that absorb extreme spin-cycle shock and eliminate rattle noise completely.',
      ur: 'خصوصی طور پر فرنٹ لوڈ اور ٹاپ لوڈ واشنگ مشینوں کے لیے ڈیزائن کیا گیا۔spin سائیکل پر مشین کو ہلنے اور شور کرنے سے بچانے کے لیے موٹے اینٹی سلپ ربڑ پیڈز۔'
    },
    features: {
      en: [
        'Deep shock-absorbing suction cup rubber feet',
        'Extra thick anti-slip texture panels preventing appliance drift',
        'Stainless steel rust-free reinforcement beams',
        'Load capacity up to 500 lbs (230 kg) static and high spin vibration tolerance',
        'Easy lock adjustable width to match all popular brands (Dawlance, Haier, Kenwood)'
      ],
      ur: [
        'جھٹکا جذب کرنے والے گہرے سکشن کپ ربڑ پیڈز',
        'اسپن ہوتے وقت مشین کو پھسلنے سے بچانے کے لیے اینٹی سلپ ٹیکسچر کارنرز',
        'سٹینلیس سٹیل زنگ سے پاک مضبوط بیلز',
        '500 پاؤنڈز (230 کلوگرام) بوجھ اور انتہائی تیز اسپن تھرتھراہٹ برداشت کرنے کی صلاحیت',
        'تمام مشہور برینڈز (Dawlance, Haier, Kenwood) کے سائز کے مطابق ایڈجسٹ ایبل'
      ]
    },
    specifications: {
      en: [
        { label: 'Shock Absorption Tech', value: 'Vibra-STOP Friction Suction Corner Cushion Pads' },
        { label: 'Adjustable Span', value: '45-72 cm' },
        { label: 'Rattle Isolation Rate', value: '98% spin cycle rattle reduction' },
        { label: 'Base Height', value: '4 inches' }
      ],
      ur: [
        { label: 'تھرتھراہٹ روکنے کی ٹیکنالوجی', value: 'وائبریشن سٹاپ رگڑ سکشن کارنر کشنز' },
        { label: 'ایڈجسٹمنٹ کا دائرہ', value: '45 سے 72 سینٹی میٹر' },
        { label: 'شور میں کمی کا تناسب', value: '98 فیصد اسپن سائیکل شور کی روک تھام' },
        { label: 'بیس اونچائی', value: '4 انچ' }
      ]
    },
    dimensions: {
      en: '45 cm to 72 cm (Adjustable)',
      ur: '45 سینٹی میٹر سے 72 سینٹی میٹر (ایڈجسٹ ہونے والا)'
    },
    maxWeight: {
      en: '500 lbs / 230 kg',
      ur: '500 پاؤنڈز / 230 کلوگرام'
    },
    material: {
      en: 'Vibration absorbing rubber polymer corners & steel supports',
      ur: 'وائبریشن جذب کرنے والی ربڑ پولیمر کارنرز اور سٹیل پائپز'
    }
  }
];

export const reviews: Review[] = [
  {
    id: 'rev-1',
    name: { en: 'Bilal Ahmed', ur: 'بلال احمد' },
    location: { en: 'Karachi, Sindh', ur: 'کراچی، سندھ' },
    rating: 5,
    text: {
      en: 'I bought the Premium Adjustable Roller Stand for my double door fridge. Karachi floor moisture was starting to rust the bottom corners of my fridge. Now it is safely elevated, and sweeping water underneath is so easy. Highly recommend!',
      ur: 'میں نے اپنے ڈبل ڈور فریز کے لیے پریمیم ایڈجسٹ وہیلز وال سٹینڈ خریدا۔ کراچی کے نم فرش کی وجہ سے میرے فریج کے نیچے زنگ لگنا شروع ہو گیا تھا۔ اب یہ محفوظ بلندی پر ہے اور نیچے سے فرش دھونا بہت آسان ہوگیا ہے۔ زبردست چیز ہے!'
    },
    date: '2026-04-12'
  },
  {
    id: 'rev-2',
    name: { en: 'Zainab Bibi', ur: 'زینب بی بی' },
    location: { en: 'Lahore, Punjab', ur: 'لاہور، پنجاب' },
    rating: 5,
    text: {
      en: 'We ordered the anti-vibration stand for our front-load automatic washing machine. Previously it used to make a massive drumming noise during the spin cycle and practically jump around. This stand has absorbed all that vibration. Best investment!',
      ur: 'ہم نے اپنی فرنٹ لوڈ آٹومیٹک واشنگ مشین کے لیے اینٹی وائبریشن سٹینڈ آرڈر کیا تھا۔ پہلے اسپن کے وقت مشین اتنی آواز کرتی تھی اور ہلتی تھی۔ اس سٹینڈ نے ساری تھرتھراہٹ ختم کر دی ہے۔ بہترین سرمایہ کاری ہے!'
    },
    date: '2026-05-01'
  },
  {
    id: 'rev-3',
    name: { en: 'Engr. Noman Khan', ur: 'انجینئر نعمان خان' },
    location: { en: 'Islamabad, Capital', ur: 'اسلام آباد، وفاقی دارالحکومت' },
    rating: 5,
    text: {
      en: 'Extremely durable. Corner connectors are thick and the stainless steel piping has solid walls. It easily handles my deep freezer that weighs over 300 kg when fully stocked. Order generation is instant and WhatsApp coordination is top grade.',
      ur: 'انتہائی مضبوط اور پائیدار سٹینڈ ہے۔ پائپ موٹے ہیں اور گریڈ 304 سٹیل کے بنے ہیں۔ یہ سٹینڈ میرے بھاری بھرکم ڈیپ فریزر کا وزن (جو مکمل بھرے جانے پر 300 کلو سے زائد ہو جاتا ہے) بہت آسانی سے اٹھائے ہوئے ہے۔ '
    },
    date: '2026-05-18'
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'the-unsung-hero-of-kitchen-organization',
    title: {
      en: 'The Unsung Hero of Kitchen Organization',
      ur: 'باورچی خانے کی تنظیم کا گمنام ہیرو: فریز سٹینڈ'
    },
    summary: {
      en: 'Why a heavy-duty, elevated fridge stand is one of the most cost-effective protective improvements you can make to your kitchen layout.',
      ur: 'کیوں ایک ہیوی ڈیوٹی، اونچا فریج سٹینڈ آپ کے باورچی خانے کے فرش اور آلات کی حفاظت کے لیے سب سے سستا اور بہترین حل ہے۔'
    },
    content: {
      en: `When upgrading a kitchen, most homeowners think about cabinets, countertops, or new appliances. But one of the most practical and protective investments you can make costs a fraction of the price: a heavy-duty fridge stand.

### 1. Supreme Floor Protection
Refrigerators are incredibly heavy. Over time, the static weight and minor vibrations can leave permanent dents, rust stains, or scratches on your beautiful tile or marble floors. A fridge stand distributes this weight evenly and uses anti-slip, non-marking pads to keep your floors pristine.

### 2. Effortless Cleaning
Have you ever looked under a fridge that has not been moved in three years? It is a nightmare of dust, lost items, and grime. A stand elevates your appliance just enough to sweep and mop underneath easily. If you get a model with wheels, you can roll the entire unit out with zero effort.

### 3. Protection from Water Damage
Kitchen floors are prone to spills and damp cleaning. Elevating your fridge keeps its delicate lower electrical components, starter, and compressor safely above minor water accumulation, saving you from expensive circuit boards shorting.

### 4. Improved Airflow
Appliances need to breathe to operate efficiently. A stand provides better clearance beneath the fridge, improving air circulation around the compressor at the bottom base, which can help your fridge run cooler and use less electricity.`,

      ur: `جب کچن کو نئے سرے سے سجایا جاتا ہے، تو اکثر لوگ الماریوں، ماربل یا نئے آلات کے بارے میں سوچتے ہیں۔ لیکن کچن کی حفاظت اور آرام کے لیے سب سے بہترین اور سستا ترین حل ایک ہیوی ڈیوٹی فریج سٹینڈ ہے۔

### 1. فرش کی مکمل حفاظت
ریفریجریٹرز بہت وزنی ہوتے ہیں۔ وقت کے ساتھ فرش پر دباؤ اور ہلکی تھرتھراہٹ کی وجہ سے ماربل یا ٹائلز پر مستقل گڑھے، پیلے زنگ کے داغ، یا کھرونچیں بن جاتی ہیں۔ ایک معیاری سٹینڈ اس بوجھ کو برابر تقسیم کرتا ہے اور فرش کو خراب نہیں ہونے دیتا۔

### 2. صفائی میں ناقابل یقین حد تک آسانی
کیا آپ نے کبھی ایسے فریج کے نیچے دیکھا ہے جو سالوں سے اپنی جگہ سے ہلایا نہ گیا ہو؟ وہاں مٹی، کچرے اور گندگی کا ڈھیر ہوتا ہے۔ فریج سٹینڈ اسے فرش سے تھوڑا اونچا کرتا ہے جس سے برش یا جھاڑو مارنا انتہائی آسان ہو جاتا ہے۔ پہیوں والے سٹینڈ پر تو بغیر زور لگائے فریج کو ہلایا جا سکتا ہے۔

### 3. پانی اور زنگ سے بچاؤ
کچن کا فرش دھوتے وقت یا پانی گرنے کی صورت میں فریج کی نیچے کی چادر اور موٹر کو خطرہ رہتا ہے۔ اونچائی کی وجہ سے بجلی کا کرنٹ لگنے کا خطرہ اور نیچے کے پینلز پر زنگ لگنے کا امکان مکمل ختم ہو جاتا ہے۔

### 4. ہوا کا بہترین بہاؤ (Ventilation)
فریج کی موٹر/کمپریسر کو گرم ہوا خارج کرنے کی ضرورت ہوتی ہے۔ سٹینڈ کے نیچے سے ہوا کا بہاؤ بہتر ہوتا ہے جس سے کمپریسر جلدی ٹھنڈا ہوتا ہے اور بجلی کا بل بھی کم آتا ہے۔`
    },
    date: '2026-05-15',
    image: 'https://raw.githubusercontent.com/muhammadnomankhan482/fridgestand-pro/main/artifacts/fridge-stand/src/assets/images/blog-1.png',
    readTime: { en: '3 min read', ur: '3 منٹ مطالعہ' }
  },
  {
    id: 'blog-2',
    slug: 'avoiding-appliance-floor-damage',
    title: {
      en: "Your Floor's Worst Enemy: Built-in Rollers",
      ur: 'آپ کے خوبصورت فرش کا سب سے بڑا دشمن: پلاسٹک پہیے'
    },
    summary: {
      en: 'The shocking reality of how raw refrigerator feet crush expensive ceramic tile, and how a rubber-based system safeguards your tiles.',
      ur: 'کیسے ریفریجریٹر کے اپنے نیچے نصب سخت پلاسٹک کے پہیے مہنگے ماربل اور ٹائلز کو توڑتے ہیں، اور ربڑ کشننگ ان کی حفاظت کرتی ہے۔'
    },
    content: {
      en: `Moving a refrigerator is often a terrifying experience for homeowners. One wrong slide and your expensive marble, ceramic tile, or wood surface has a deep, unfixable gouge.

### The Problem with Built-in Rollers
Most modern fridges come with tiny plastic roll-feet or flat metal adjusters. These are not designed to protect your floor; they are designed purely to get the fridge into place exactly once during installation in factories. The hard plastic concentrates the massive weight (200-300 kg when fully stocked with water bottles, food, and ice) into four tiny contact points, easily causing stress fractures in kitchen tiles.

### The Solution: A Proper Appliance Stand
The most effective way to prevent floor damage is never letting the fridge rest directly on the tiles. An adjustable steel stand like the FridgeStand Pro sits as an intermediate layer.
- **Wide Base Support**: The feet or dual casters of a quality stand are much wider, distributing weight safely.
- **Rubberized Non-slip Contacts**: High-quality stands use thick, shock-absorbing rubber pads that damp vibration and will not scratch or mark.
- **Dual Safety Locks**: Once pushed in place, clamping down the wheel locks ensures the appliance remains locked during heavy door swings.`,

      ur: `فریج کو جگہ سے ہلانا عام طور پر ایک مشکل تجربہ ہوتا ہے۔ ذرا سی لاپرواہی سے ماربل یا ٹائلز پر گہرا سکریچ پڑ جاتا ہے جس کی مرمت پر ہزاروں روپے کا خرچہ آسکتا ہے۔

### بلٹ ان پلاسٹک وہیلز کا نقصان
بیشتر جدید فریجز کے نیچے چھوٹے چھوٹے پلاسٹک کے گول رولر لگے ہوتے ہیں۔ یہ فرش بچانے کے لیے نہیں بلکہ صرف فیکٹری پیکنگ کے دوران ہلانے کے لیے ہوتے ہیں۔ جب آپ فریج کو پانی، پھل اور کھانے سے بھر دیتے ہیں تو اس کا وزن 200 سے 300 کلو ہو جاتا ہے۔ یہ سخت پلاسٹک ٹائلوں پر اتنا دباؤ ڈالتا ہے کہ وہ تڑخ جاتی ہیں۔

### حل: ایک مناسب ہیوی ڈیوٹی سٹینڈ
فرش کی خرابی سے بچنے کا واحد طریقہ یہ ہے کہ فریج براہ راست ٹائلز پر نہ کھڑا ہو۔
- **چوڑا وزن ڈسٹریبیوشن**: ہمارے فریمز کا وسیع اور چوڑا بیس بوجھ کو ایک جگہ مرکوز کرنے کی جگہ برابر تقسیم کرتا ہے۔
- **ربڑ کے نرم کشنز**: فرش پر مارکنگز اور داغ روکنے کے لیے موٹے نان مارکنگ ربڑ گرپس استعمال کیے گئے ہیں۔
- **سوئول لاکس**: ایک بار فریج جگہ پر پش کرنے کے بعد پہیوں کا لاک دبا دیں، جس سے فریج کھولنے اور بند کرتے وقت ذرا سا بھی نہیں ہلے گا۔`
    },
    date: '2026-05-19',
    image: 'https://raw.githubusercontent.com/muhammadnomankhan482/fridgestand-pro/main/artifacts/fridge-stand/src/assets/images/blog-2.png',
    readTime: { en: '4 min read', ur: '4 منٹ مطالعہ' }
  }
];

export const faqs: FAQItem[] = [
  {
    question: {
      en: 'Will these stands fit any model and size of refrigerator?',
      ur: 'کیا یہ سٹینڈز ہر برانڈ اور سائز کے فریج کے لیے فٹ ائیں گے؟'
    },
    answer: {
      en: 'Yes! All FridgeStand Pro models feature fully adjustable connecting bars. You can easily modify the length and width (from 45cm up to 76cm depending on the model) to match refrigerators of any brand in Pakistan including Dawlance, Haier, Pel, LG, and Waves.',
      ur: 'جی ہاں! فریج سٹینڈ پرو کی تمام مصنوعات ایڈجسٹ ہونے والی لمبی سٹیل سلاخوں کے ساتھ آتی ہیں۔ آپ اس کی لمبائی اور چوڑائی (سائز کے مطابق 45 سے 76 سینٹی میٹر تک) نہایت آسانی سے ایڈجسٹ کر کے پاکستان کے تمام مشہور برانڈز جیسے کہ Dawlance, Haier, Pel, Waves وغیرہ کے ساتھ فٹ کر سکتے ہیں۔'
    }
  },
  {
    question: {
      en: 'Can a single person slide a heavy fridge on the wheels?',
      ur: 'کیا ایک اکیلا شخص پہیوں پر بھاری فریج کو آسانی سے دھکیل سکتا ہے؟'
    },
    answer: {
      en: 'Absolutely. The Premium Adjustable base features industrial dual-wheels with 360-degree rotation. It makes moving a 400 lbs completely full refrigerator effortless, allowing you to sweep and clean underneath with one hand.',
      ur: 'بالکل! ہمارے پریمیم رولر سٹینڈز میں 360 ڈگری گھومنے والے بال بیرنگ اور انڈسٹریل ڈبل وہیلز لگے ہیں۔ یہ بھاری فریج کو بھی ہلکا بنا دیتے ہیں، جس سے کوئی بھی خاتون یا اکیلا فرد بہت آرام سے فرش صاف کر سکتا ہے۔'
    }
  },
  {
    question: {
      en: 'Does the stand cause noise when the fridge runs?',
      ur: 'کیا فریج چلتے وقت سٹینڈ سے کسی قسم کا شور پیدا ہوتا ہے؟'
    },
    answer: {
      en: 'No, our stands actually reduce noise! Refrigerator compressor vibrations are absorbed by the thick rubber pads embedded on the corner panels and the steady adjustable legs, isolating vibration sounds from echoing off hard kitchen floors.',
      ur: 'جی نہیں، درحقیقت ہمارے سٹینڈز شور کو کم کرتے ہیں! فریج کی کمپریسر سے پیدا ہونے والی تھرتھراہٹ کو سٹینڈ کے کارنر ربڑ پیڈز اور ٹھوس کالم جذب کر لیتے ہیں جس سے کمرے میں فریج کی آواز نہ ہونے کے برابر ہو جاتی ہے۔'
    }
  },
  {
    question: {
      en: 'How do you deliver and what are the shipping charges in Pakistan?',
      ur: 'آپ کیسے ڈیلیور کرتے ہیں اور پاکستان بھر میں ڈیلیوری چارجز کیا ہیں؟'
    },
    answer: {
      en: 'We ship nationwide including Karachi, Lahore, Islamabad, Faisalabad, and Peshawar. Shipping is flat Rs. 250 across Pakistan with Cash on Delivery (COD). Delivery typically takes 2-4 working days.',
      ur: 'ہم پورے پاکستان بشمول کراچی، لاہور، اسلام آباد، پشاور اور فیصل آباد فاسٹ کوریئر کے ذریعے ڈیلیور کرتے ہیں۔ پورے پاکستان میں کیش آن ڈیلیوری (COD) کی سہولت موجود ہے اور ڈیلیوری چارجز صرف 250 روپے ہیں۔ آرڈر عام طور پر 2 سے 4 دن میں کسٹمر تک پہنچ جاتا ہے۔'
    }
  }
];

export const translations = {
  en: {
    appName: 'FridgeStand Pro',
    home: 'Home',
    shop: 'Shop',
    whyUs: 'Why FridgeStand Pro?',
    testimonials: 'Testimonials',
    faq: 'FAQ',
    blog: 'Blog',
    contact: 'Contact Us',
    trackOrder: 'Track Your Order',
    languageToggle: 'اردو',
    orderWhatsApp: 'Order via WhatsApp',
    addToCart: 'Order Now with Delivery',
    premiumQuality: 'Premium Home Logistics',
    guaranteeTitle: 'Lifetime Load Guarantee',
    reviewHeading: 'What Pakistani Homeowners Say',
    checkoutTitle: 'Delivery Details',
    fullName: 'Full Name',
    phoneNumber: 'Phone Number (WhatsApp)',
    emailAddress: 'Email Address (Optional)',
    shippingAddress: 'Complete Delivery Address',
    selectProduct: 'Select Stand Type',
    quantity: 'Quantity',
    extraNotes: 'Add details (optional)',
    orderSuccess: 'Order Placed Successfully!',
    orderSuccessDesc: 'We have generated your Order Tracking ID and sent a confirmation message. Our logistics agent will call you within 24 hours.',
    trackYourOrderTitle: 'Order Tracking System',
    trackBoxPlaceholder: 'Enter Order ID (e.g., FPS-2026-6819) or Phone Number...',
    trackButton: 'Search Tracking',
    trackingResultTitle: 'Real-time Shipping Status',
    orderIdText: 'Order Tracking ID',
    statusText: 'Status',
    dispatchDateText: 'Dispatch Date',
    estDeliveryDateText: 'Estimated Delivery Date',
    progressTimeline: 'Shipping Progress Timeline',
    bilingualNotice: ' Urdu and English translation supported.',
    confirmed: 'Order Confirmed',
    processing: 'Processing',
    packed: 'Packed & Secure',
    shipped: 'Shipped (In Transit)',
    out_for_delivery: 'Out for Delivery',
    delivered: 'Delivered',
    confirmed_desc: 'Your order is recorded and verified by our support desk.',
    processing_desc: 'We are sizing the heavy-duty steel shafts based on regular appliance dimensions.',
    packed_desc: 'Corner stabilizer pads and double steel pipes placed in heavy corrugated boxes.',
    shipped_desc: 'Dispatched through Leopards/TCS Courier with Cash On Delivery manifest.',
    out_for_delivery_desc: 'Consignment reached your local station and is with the delivery rider.',
    delivered_desc: 'Package handed over and payment received. Thank you for choosing FridgeStand Pro!',
    noTrackingFound: 'No dispatch details found for this ID. Please review your Order ID or contact support.',
    successLabelMessage: 'Message Sent Successfully',
    errorLabelMessage: 'Form Submission Failed. Please complete all fields with accurate details.',
    footerText: 'FridgeStand Pro - Premium household platform for extreme load-bearing solutions in Pakistan. Elevating hygiene and protecting kitchen floors built with industrial grade stainless steel.',
    submitFormBtn: 'Submit Inquiry',
    newsletterPlaceholder: 'Enter email for monthly guides',
    subscribeBtn: 'Subscribe',
    wholesaleTitle: 'Wholesale & Dealer Inquiries',
    wholesaleForm: 'Wholesale Application Form',
    antiSpamPlaceholder: 'Anti-Spam Verification: What is 5 + 3 ?',
    antiSpamHelper: 'Solve this simple math to send form',
    requiredField: 'This field is required',
    contactFormTitle: 'Contact Our Support',
    customerName: 'Customer Name',
    customerMsg: 'Your Inquiry / Message',
    submittingBtn: 'Sending...',
    backToHome: 'Back to Home',
    checkoutHeader: 'Fast Cash On Delivery Form (Pakistan)',
    totalPriceText: 'Total Cash On Delivery (COD) Amount',
    cityText: 'Your City',
    karachi: 'Karachi',
    lahore: 'Lahore',
    islamabad: 'Islamabad / Rawalpindi',
    otherCity: 'Other Punjab/Sindh/KPK City (+Rs. 250 Flat delivery)',
    productDetailsText: 'Product Specifications',
    specLabel: 'Material Specification',
    limitLabel: 'Weight Barrier'
  },
  ur: {
    appName: 'فریج سٹینڈ پرو',
    home: 'ہوم',
    shop: 'پروڈکٹس',
    whyUs: 'ہمارا معیار؟',
    testimonials: 'کسٹمرز کے تاثرات',
    faq: 'سوالات',
    blog: 'بلاگز',
    contact: 'رابطہ کریں',
    trackOrder: 'آرڈر ٹریک کریں',
    languageToggle: 'English',
    orderWhatsApp: 'واٹس ایپ پر آرڈر کریں',
    addToCart: 'آرڈر فارم پُر کریں',
    premiumQuality: 'شاندار گھریلو لاجسٹکس',
    guaranteeTitle: 'لائف ٹائم بوجھ برداشت گارنٹی',
    reviewHeading: 'پاکستانی کسٹمرز کی زبانی',
    checkoutTitle: 'ڈیلیوری کی تفصیلات',
    fullName: 'پورا نام',
    phoneNumber: 'فون نمبر (واٹس ایپ)',
    emailAddress: 'ای میل ایڈریس (آپشنل)',
    shippingAddress: 'ڈیلیوری کا پتہ (مکمل ایڈریس)',
    selectProduct: 'سٹینڈ کی قسم منتخب کریں',
    quantity: 'تعداد (کتنے عدد چاہییں)',
    extraNotes: 'اضافی تفصیلات (آپشنل)',
    orderSuccess: 'آرڈر کامیابی سے درج ہو گیا ہے!',
    orderSuccessDesc: 'ہم نے آپ کا آرڈر درج کر کے ٹریکنگ آئی ڈی بنا لی ہے۔ ہماری ٹیم چوبیس گھنٹے میں آپ کو کال کر کے آرڈر کنفرم کرے گی۔ شکریہ۔',
    trackYourOrderTitle: 'آرڈر ٹریکنگ سسٹم',
    trackBoxPlaceholder: 'آرڈر ٹریکنگ آئی ڈی (مثلاً FPS-2026-6819) یا فون نمبر لکھیں...',
    trackButton: 'ٹریکنگ تلاش کریں',
    trackingResultTitle: 'رن ٹائم ڈیلیوری سٹیٹس',
    orderIdText: 'آرڈر ٹریکنگ نمبر',
    statusText: 'موجودہ حالت (سٹیٹس)',
    dispatchDateText: 'آرڈر روانگی کی تاریخ',
    estDeliveryDateText: 'ممکنہ ڈیلیوری کی تاریخ',
    progressTimeline: 'آرڈر کی لاجسٹک ٹائم لائن',
    bilingualNotice: 'اردو اور انگلش زبان سپورٹڈ ہے۔',
    confirmed: 'آرڈر کنفرم کر دیا گیا',
    processing: 'تیاری کا عمل جاری',
    packed: 'آرڈر پیک کر دیا گیا ہے',
    shipped: 'روانہ کر دیا گیا (ان ٹرانزٹ)',
    out_for_delivery: 'ڈیلیوری رائیڈر کے پاس ہے',
    delivered: 'کسٹمر کو ڈیلیور ہو گیا',
    confirmed_desc: 'آرڈر موصول ہو چکا ہے اور کسٹمر کیئر ڈیسک نے اس کی تصدیق کر دی ہے۔',
    processing_desc: 'ہم آپ کی پروڈکٹ کے پائپوں کو فریج کے باقاعدہ سائز کے مطابق ایڈجسٹ کر رہے ہیں۔',
    packed_desc: 'کارنر گریپرز اور پائپوں کو مضبوط ڈبے میں ببل ریپ کے ساتھ پیک کر دیا گیا ہے۔',
    shipped_desc: 'لیپرڈز یا ٹی سی ایس کوریئر کے ذریعے کیش آن ڈیلیوری رسید کے ساتھ روانہ کر دیا گیا ہے۔',
    out_for_delivery_desc: 'کھپت آپ کے قریبی کوریئر برانچ تک پہنچ چکی ہے اور رائیڈر ڈیلیوری کے لیے نکل چکا ہے۔',
    delivered_desc: 'پیکج کسٹمر کو دے کر رقم وصول کر لی گئی ہے۔ فریج سٹینڈ پرو منتخب کرنے کا بے حد شکریہ!',
    noTrackingFound: 'اس آرڈر نمبر کی کوئی تفصیل موجود نہیں ہے۔ براہِ مہربانی اپنا آرڈر آئی ڈی دوبارہ چیک کریں یا ہیلپ لائن پر رابطہ کریں۔',
    successLabelMessage: 'پیغام کامیابی سے موصول ہوا',
    errorLabelMessage: 'معلومات درست درج کریں۔ فارم جمع نہیں ہوسکا۔',
    footerText: 'فریج سٹینڈ پرو - پاکستان کا بہترین اور مضبوط ترین واشنگ مشین اور فریج سٹینڈز بنانے والا ادارہ۔ یہ آپ کے قیمتی ماربل کے فرش کو کھرچنے، نمی اور زنگ سے بچاتا ہے۔',
    submitFormBtn: 'رابطہ فارم بھیجیں',
    newsletterPlaceholder: 'ماہانہ آفرز کے لیے ای میل درج کریں',
    subscribeBtn: 'سبسکرائب کریں',
    wholesaleTitle: 'ہول سیل اور ڈیلر معلومات',
    wholesaleForm: 'ہول سیل ڈیلر درخواست فارم',
    antiSpamPlaceholder: 'تصدیقی سوال: 5 + 3 کتنے ہوتے ہیں؟',
    antiSpamHelper: 'فارم بھیجنے کے لیے حساب کا جواب لکھیں',
    requiredField: 'یہ خانہ پُر کرنا لازمی ہے',
    contactFormTitle: 'کسٹمر کیئر ڈیسک سے رابطہ',
    customerName: 'صارف یا کسٹمر کا نام',
    customerMsg: 'آپ کا پیغام یا مسئلہ',
    submittingBtn: 'بھیجا جا رہا ہے...',
    backToHome: 'ہوم پیج پر جائیں',
    checkoutHeader: 'فاسٹ کیش آن ڈیلیوری آرڈر فارم (پاکستان)',
    totalPriceText: 'کل کیش آن ڈیلیوری (COD) رقم بشمول چارجز',
    cityText: 'آپ کا شہر',
    karachi: 'کراچی',
    lahore: 'لاہور',
    islamabad: 'اسلام آباد / راولپنڈی',
    otherCity: 'دیگر شہر (+250 روپے فلیٹ کوریئر چارجز)',
    productDetailsText: 'پروڈکٹ کی خصوصیات',
    specLabel: 'مٹیریل کی تفصیلات',
    limitLabel: 'وزن کی گنجائش'
  }
};
