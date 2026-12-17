/* EMO Beauty — catalogue content (EN / AR).
   Product facts come from EMO Beauty's own published descriptions.
   To use real packshots later, add  img: 'assets/products/name.webp'  to any product. */

window.EMO = window.EMO || {};

EMO.contacts = {
  intl:  { wa: '249115200957', label: '+249 11 520 0957' },
  cairo: { wa: '971558332679', label: '+971 55 833 2679' }
};

/* shape: pump | bottle | tube | jar | vial */
EMO.products = [
  {
    id: 'glow', cat: ['face'], shape: 'pump', color: '#F5C3CF', label: ['GLOW'],
    name: { en: 'Glow', ar: 'Glow' },
    tag: { en: 'Even-tone & dark-spot serum', ar: 'سيروم توحيد اللون وعلاج التصبغات' },
    desc: {
      en: 'The heart of the EMO ritual. Glow brightens and evens out skin tone while working on the marks that make skin look uneven: pigmentation, melasma and sun damage.',
      ar: 'قلب روتين ايمو. Glow بيفتّح ويوحّد لون البشرة، ويشتغل على كل ما يسبب عدم توحّد اللون: التصبغات، الكلف وآثار الشمس.'
    },
    benefits: {
      en: ['Brightens and evens skin tone', 'Fades pigmentation and melasma', 'Repairs the look of sun damage', 'Softens post-blemish marks'],
      ar: ['يفتّح ويوحّد لون البشرة', 'يخفّف التصبغات والكلف', 'يعالج آثار ضربة الشمس', 'يخفّف الآثار والبقع']
    },
    concerns: { en: ['Dark spots', 'Melasma', 'Sun damage'], ar: ['البقع الداكنة', 'الكلف', 'ضربة الشمس'] }
  },
  {
    id: 'glow-intense', cat: ['face'], shape: 'pump', color: '#E9C8DE', label: ['GLOW', 'INTENSE'],
    name: { en: 'Glow Intense', ar: 'Glow Intense' },
    tag: { en: 'Radiance & nourishment boost', ar: 'للنضارة والتغذية والنعومة' },
    desc: {
      en: 'For skin that looks tired or dull. Glow Intense nourishes, softens and brings back a clear, healthy-looking radiance, so you can step out without foundation.',
      ar: 'للبشرة الباهتة والمرهقة. Glow Intense بيغذّي وينعّم ويرجّع للبشرة صفاءها ونضارتها الصحية، عشان تطلعي من غير كريم أساس.'
    },
    benefits: {
      en: ['Restores radiance and removes dullness', 'Deeply nourishes and softens', 'Clearer, healthier-looking skin'],
      ar: ['يرجّع النضارة ويخلّصك من البهتان', 'تغذية ونعومة عميقة', 'بشرة أصفى وأكثر صحة']
    },
    concerns: { en: ['Dullness', 'Dry texture'], ar: ['البهتان', 'الخشونة'] }
  },
  {
    id: 'bright', cat: ['face', 'mama'], shape: 'pump', color: '#F2DCC7', label: ['BRIGHT'],
    name: { en: 'Bright', ar: 'Bright' },
    tag: { en: 'Under-eye rescue', ar: 'لعلاج الهالات ومحيط العين' },
    desc: {
      en: 'Made for the delicate eye area. Bright lightens dark circles, softens fine lines and visibly fills hollows for a rested, lifted look.',
      ar: 'مخصّص لمنطقة حول العين الحساسة. Bright بيخفّف الهالات والتجاعيد الدقيقة ويملأ التجويف بشكل واضح لعيون مرتاحة ومشرقة.'
    },
    benefits: {
      en: ['Lightens dark circles and pigmentation', 'Softens fine lines around the eyes', 'Visibly fills hollows', 'Reduces puffiness and signs of fatigue'],
      ar: ['يخفّف الهالات واسمرار حول العين', 'يخفّف التجاعيد حول العين', 'يملأ التجويف بشكل واضح', 'يقلّل الانتفاخ وآثار التعب والإرهاق']
    },
    concerns: { en: ['Dark circles', 'Puffiness', 'Fine lines'], ar: ['الهالات', 'الانتفاخ', 'التجاعيد'] }
  },
  {
    id: 'day-glow-fix', cat: ['face', 'mama'], shape: 'pump', color: '#F6C2C6', label: ['DAY', 'GLOW FIX'], badge: { en: 'In focus', ar: 'الأكثر طلباً' },
    name: { en: 'Day Glow Fix', ar: 'Day Glow Fix' },
    tag: { en: 'All-in-one day treatment', ar: 'روتين نهاري متكامل في خطوة' },
    desc: {
      en: 'A full morning routine in one step for oily, combination and sensitive skin. It fights the dull, greyish cast of oxidised skin, balances oil and keeps breakouts in check.',
      ar: 'روتين صباحي كامل في خطوة واحدة للبشرة الدهنية والمختلطة والحساسة. بيعالج أكسدة البشرة وقلبة اللون، يوازن الدهون ويحميك من الحبوب.'
    },
    benefits: {
      en: ['Regulates oil, reduces blackheads & whiteheads', 'Minimises pores and refines texture', 'Evens tone and restores radiance', 'Calms redness and irritation', 'Antioxidant daily protection'],
      ar: ['ينظّم إفراز الدهون ويقلّل الرؤوس السوداء والبيضاء', 'يصغّر المسام ويحسّن ملمس البشرة', 'يوحّد اللون ويدي نضارة', 'يهدّي الاحمرار والتهيّج', 'غني بمضادات الأكسدة لحماية يومية']
    },
    actives: { en: 'Azelaic acid, zinc PCA, glutathione, kojic acid, allantoin, niacinamide, green tea', ar: 'الأزيليك أسيد، زنك PCA، الجلوتاثيون، الكوجيك أسيد، الألانتوين، النياسيناميد، الشاي الأخضر' },
    concerns: { en: ['Oily skin', 'Pores', 'Breakouts'], ar: ['البشرة الدهنية', 'المسام', 'الحبوب'] }
  },
  {
    id: 'heal', cat: ['face', 'mama'], shape: 'pump', color: '#D5E6DD', label: ['HEAL'],
    name: { en: 'Heal', ar: 'Heal' },
    tag: { en: 'Deep hydration & barrier repair', ar: 'ترطيب عميق وترميم حاجز البشرة' },
    desc: {
      en: 'Comfort for stressed skin. Heal hydrates deeply, soothes and helps rebuild the skin barrier, the foundation every other result depends on.',
      ar: 'راحة للبشرة المجهدة. Heal بيرطّب بعمق، يهدّي البشرة ويساعد في ترميم حاجزها، الأساس اللي بتعتمد عليه كل نتيجة.'
    },
    benefits: {
      en: ['Deep, lasting hydration', 'Soothes sensitised skin', 'Repairs the skin barrier'],
      ar: ['ترطيب عميق وطويل', 'يهدّي البشرة الحساسة', 'يرمّم حاجز البشرة']
    },
    concerns: { en: ['Dryness', 'Sensitivity'], ar: ['الجفاف', 'الحساسية'] }
  },
  {
    id: 'glow-body', cat: ['body'], shape: 'bottle', color: '#F1CBC0', label: ['GLOW', 'BODY'],
    name: { en: 'Glow Body', ar: 'Glow Body' },
    tag: { en: 'Even tone & smooth texture', ar: 'لتوحيد وتفتيح ونعومة الجسم' },
    desc: {
      en: 'Your body deserves the same attention as your face. Glow Body evens and brightens tone, smooths bumpy "goose skin" and exfoliates for a soft, polished finish.',
      ar: 'جسمك يستاهل نفس اهتمام وشّك. Glow Body بيوحّد ويفتّح لون الجسم، يخفّف جلد الوزّة ويقشّر بلطف لنعومة واضحة.'
    },
    benefits: {
      en: ['Evens and brightens body tone', 'Smooths "goose skin" bumps', 'Gently exfoliates for softness', 'Reduces body breakouts and marks'],
      ar: ['يوحّد ويفتّح لون الجسم', 'يخفّف جلد الوزّة', 'يقشّر بلطف وينعّم', 'يخفّف حبوب الجسم والآثار']
    },
    concerns: { en: ['Uneven body tone', 'Bumpy skin'], ar: ['عدم توحّد لون الجسم', 'جلد الوزّة'] }
  },
  {
    id: 'glow-sensitive', cat: ['body'], shape: 'tube', color: '#E6D3E8', label: ['GLOW', 'SENSITIVE'],
    name: { en: 'Glow Sensitive', ar: 'Glow Sensitive' },
    tag: { en: 'Underarms & sensitive areas', ar: 'للمناطق الحساسة والإبطين' },
    desc: {
      en: 'Gentle, targeted care for the areas that darken most easily. Glow Sensitive evens and softens tone on the underarms and intimate areas.',
      ar: 'عناية لطيفة ومركّزة للمناطق الأكثر عرضة للاسمرار. Glow Sensitive بيوحّد وينعّم اللون في الإبطين والمناطق الحساسة.'
    },
    benefits: {
      en: ['Evens tone in sensitive areas', 'Softens and smooths', 'Gentle enough for delicate skin'],
      ar: ['يوحّد لون المناطق الحساسة', 'ينعّم ويليّن', 'لطيف على البشرة الرقيقة']
    },
    concerns: { en: ['Dark underarms', 'Sensitive areas'], ar: ['اسمرار الإبطين', 'المناطق الحساسة'] }
  },
  {
    id: 'keratines', cat: ['body'], shape: 'jar', color: '#E8C6B2', label: ['KERATINES', 'PLUS'],
    name: { en: 'Glow Keratines Plus', ar: 'Glow Keratines Plus' },
    tag: { en: 'Knees, elbows & knuckles', ar: 'للمفاصل والأكواع والركب' },
    desc: {
      en: 'For rough, darker joints. Keratines Plus evens tone and smooths roughness on elbows, knees, knuckles and hands.',
      ar: 'للمفاصل الخشنة والداكنة. Keratines Plus بيوحّد اللون وينعّم خشونة الأكواع والركب والمفاصل والكفوف.'
    },
    benefits: {
      en: ['Evens darkness on joints', 'Smooths rough texture', 'For elbows, knees, knuckles and hands'],
      ar: ['يعالج اسمرار المفاصل', 'ينعّم الخشونة', 'للأكواع والركب والمفاصل والكفوف']
    },
    concerns: { en: ['Dark knees & elbows', 'Roughness'], ar: ['اسمرار الركب والأكواع', 'الخشونة'] }
  },
  {
    id: 'glow-mama', cat: ['mama', 'face'], shape: 'pump', color: '#F5E6AE', label: ['GLOW', 'MAMA'],
    name: { en: 'Glow Mama', ar: 'Glow Mama' },
    tag: { en: 'Brightening for mums & mums-to-be', ar: 'تفتيح للحوامل والمرضعات' },
    desc: {
      en: 'Created for pregnancy and breastfeeding, when melasma and pigmentation often appear. Glow Mama brightens and evens tone, fading dark patches and sun damage.',
      ar: 'مصمَّم لفترة الحمل والرضاعة، وقت ظهور الكلف والتصبغات. Glow Mama بيفتّح ويوحّد اللون ويخفّف البقع الداكنة وآثار الشمس.'
    },
    benefits: {
      en: ['Brightens and evens tone', 'Fades melasma and pigmentation', 'Repairs the look of sun damage'],
      ar: ['يفتّح ويوحّد اللون', 'يخلّصك من الكلف والتصبغات', 'يعالج آثار ضربة الشمس']
    },
    concerns: { en: ['Pregnancy melasma', 'Pigmentation'], ar: ['كلف الحمل', 'التصبغات'] }
  },
  {
    id: 'mama-toner', cat: ['mama', 'face'], shape: 'bottle', color: '#F3EAD2', cap: '#1B1416', script: true, label: ['Glow up', 'Mama toner'],
    name: { en: 'Glow Up Mama Toner', ar: 'Glow Up Mama Toner' },
    tag: { en: 'Clarifying toner', ar: 'تونر منظّف ومنقّي' },
    desc: {
      en: 'A clarifying step for mums and mums-to-be. Cleanses deeply, clears blackheads and whiteheads, and keeps oil and pores in balance.',
      ar: 'خطوة تنقية للحوامل والمرضعات. بينظّف بعمق ويخلّصك من الرؤوس السوداء والبيضاء ويقلّل الدهون وحجم المسام.'
    },
    benefits: {
      en: ['Deep, gentle cleansing', 'Clears blackheads & whiteheads', 'Reduces oil and pore size'],
      ar: ['تنظيف عميق ولطيف', 'يخلّصك من الرؤوس السوداء والبيضاء', 'يقلّل الدهون وحجم المسام']
    },
    concerns: { en: ['Blackheads', 'Oiliness'], ar: ['الرؤوس السوداء', 'الدهون'] }
  },
  {
    id: 'glow-mama-body', cat: ['mama', 'body'], shape: 'bottle', color: '#F1E1A6', label: ['GLOW', 'MAMA BODY'],
    name: { en: 'Glow Mama Body', ar: 'Glow Mama Body' },
    tag: { en: 'Body glow for mums-to-be', ar: 'لتفتيح وترطيب جسم الحامل والمرضع' },
    desc: {
      en: 'Body care for pregnancy and breastfeeding. Glow Mama Body brightens, hydrates and evens out body tone.',
      ar: 'عناية بالجسم لفترة الحمل والرضاعة. Glow Mama Body بيفتّح ويرطّب ويوحّد لون الجسم.'
    },
    benefits: {
      en: ['Brightens body tone', 'Deeply hydrates', 'Evens out uneven areas'],
      ar: ['يفتّح لون الجسم', 'ترطيب عميق', 'يوحّد المناطق غير المتجانسة']
    },
    concerns: { en: ['Body tone', 'Dryness'], ar: ['لون الجسم', 'الجفاف'] }
  },
  {
    id: 'hilo-mor', cat: ['lips', 'mama'], shape: 'vial', color: '#B4505A', label: ['HILO MOR'],
    name: { en: 'Hilo Mor Lip Oil', ar: 'زيت شفايف حلومر' },
    tag: { en: 'Tinting & brightening lip oil', ar: 'زيت شفايف للتوريد والتفتيح' },
    desc: {
      en: 'Named after the much-loved Sudanese Ramadan drink. Hilo Mor hydrates, adds a natural rosy tint, brightens lip tone and smooths fine lines.',
      ar: 'اسمه من مشروب رمضان السوداني المحبوب. حلومر بيرطّب، يدي الشفايف توريد طبيعي، يفتّح لونها ويخلّصك من الخطوط الصغيرة.'
    },
    benefits: {
      en: ['Hydrates and softens', 'Natural rosy tint', 'Brightens lip tone', 'Smooths fine lines'],
      ar: ['ترطيب ونعومة', 'توريد طبيعي', 'يفتّح لون الشفايف', 'يخلّصك من الخطوط الصغيرة']
    },
    concerns: { en: ['Dark lips', 'Dry lips'], ar: ['اسمرار الشفايف', 'جفاف الشفايف'] }
  },
  {
    id: 'haboba', cat: ['lips', 'mama'], shape: 'vial', color: '#D49A55', label: ['HABOBA'],
    name: { en: 'Haboba Lip Oil', ar: 'زيت شفايف حبوبة' },
    tag: { en: 'Nourishing lip oil', ar: 'زيت شفايف مغذّي' },
    desc: {
      en: 'Named for the haboba, the grandmother at the heart of every Sudanese home. Haboba hydrates, tints and brightens the lips and smooths away fine lines.',
      ar: 'اسمه على الحبوبة، ست البيت وروحه. حبوبة بيرطّب ويورّد ويفتّح الشفايف ويخلّصك من الخطوط الصغيرة.'
    },
    benefits: {
      en: ['Deep nourishment', 'Soft natural tint', 'Brightens lip tone', 'Smooths fine lines'],
      ar: ['تغذية عميقة', 'توريد ناعم وطبيعي', 'يفتّح لون الشفايف', 'يخلّصك من الخطوط الصغيرة']
    },
    concerns: { en: ['Dry lips', 'Fine lines'], ar: ['جفاف الشفايف', 'الخطوط الدقيقة'] }
  }
];

EMO.kits = [
  {
    id: 'bridal', tone: 'red', img: null,
    name: { en: 'Full Bridal Habsa', ar: 'حبسة العروس الكاملة' },
    kicker: { en: '7 products · face & body', ar: '٧ منتجات · وجه وجسم' },
    desc: {
      en: 'The complete pre-wedding regimen, shipped anywhere in the world.',
      ar: 'روتين التجهيز الكامل قبل الزواج، بيوصلك في أي مكان في العالم.'
    },
    items: ['glow', 'glow-intense', 'bright', 'day-glow-fix', 'glow-body', 'keratines', 'glow-sensitive']
  },
  {
    id: 'nomakeup', tone: 'pink', img: 'assets/pack-trio.jpg',
    name: { en: 'The No-Makeup Kit', ar: 'Who needs makeup kit' },
    kicker: { en: '3 products · face', ar: '٣ منتجات · للوجه' },
    desc: {
      en: 'Step out bare-faced, even on special occasions.',
      ar: 'عشان تطلعي من غير مكياج حتى في المناسبات.'
    },
    items: ['glow', 'glow-intense', 'bright']
  },
  {
    id: 'body', tone: 'nude', img: null,
    name: { en: 'Body Habsa', ar: 'حبسة الجسم' },
    kicker: { en: '3 products · body', ar: '٣ منتجات · للجسم' },
    desc: {
      en: 'Even, smooth skin from shoulders to toes, including the areas no one talks about.',
      ar: 'جسم موحّد اللون وناعم، حتى في المناطق اللي ما بنتكلم عنها.'
    },
    items: ['glow-body', 'glow-sensitive', 'keratines']
  },
  {
    id: 'mama', tone: 'butter', img: 'assets/pack-mama.jpg',
    name: { en: 'New Mama Collection', ar: 'مجموعة New Mama' },
    kicker: { en: 'Pregnancy & breastfeeding', ar: 'للحوامل والمرضعات' },
    desc: {
      en: 'Glow care made for pregnancy and breastfeeding, from face to lips.',
      ar: 'عناية بالنضارة مصمَّمة لفترة الحمل والرضاعة، من الوجه للشفايف.'
    },
    items: ['glow-mama', 'mama-toner', 'day-glow-fix', 'heal', 'bright', 'glow-mama-body', 'hilo-mor', 'haboba']
  }
];

/* Bridal habsa line-up (purpose of each product inside the kit) */
EMO.habsa = [
  { id: 'glow',           en: 'Brightens, evens tone, treats pigmentation and sun damage', ar: 'لتفتيح وتوحيد اللون وعلاج التصبغات وضربة الشمس' },
  { id: 'glow-intense',   en: 'Radiance, nourishment and clarity', ar: 'للنضارة والتغذية والنعومة وصفاء البشرة' },
  { id: 'bright',         en: 'Dark circles, hollows and fine lines around the eyes', ar: 'لعلاج الهالات والتجويف والتجاعيد حول العين' },
  { id: 'day-glow-fix',   en: 'Fights oxidation, oil, pores and breakouts', ar: 'للتخلص من أكسدة البشرة والدهون والمسام والحبوب' },
  { id: 'glow-body',      en: 'Evens, brightens and softens the body', ar: 'لتوحيد وتفتيح ونعومة الجسم' },
  { id: 'keratines',      en: 'Darkness and roughness on joints, elbows and knees', ar: 'لعلاج اسمرار وخشونة المفاصل والأكواع والركب' },
  { id: 'glow-sensitive', en: 'Care for sensitive areas and underarms', ar: 'للعناية بالمناطق الحساسة والإبطين' }
];

/* Day Glow Fix actives */
EMO.ingredients = [
  { en: 'Azelaic acid', ar: 'الأزيليك أسيد', den: 'Targets dark spots, post-acne marks and redness.', dar: 'يستهدف البقع الداكنة وآثار الحبوب والاحمرار.' },
  { en: 'Zinc PCA', ar: 'زنك PCA', den: 'Balances oil and keeps pores clearer.', dar: 'يوازن إفراز الدهون ويحافظ على نقاء المسام.' },
  { en: 'Glutathione', ar: 'الجلوتاثيون', den: 'Antioxidant that helps restore an even, luminous tone.', dar: 'مضاد أكسدة يساعد على توحيد اللون وإشراقه.' },
  { en: 'Kojic acid', ar: 'الكوجيك أسيد', den: 'Helps fade pigmentation and uneven patches.', dar: 'يساعد على تفتيح التصبغات والبقع غير المتجانسة.' },
  { en: 'Allantoin', ar: 'الألانتوين', den: 'Soothes and softens sensitive skin.', dar: 'يهدّئ البشرة الحساسة ويمنحها نعومة.' },
  { en: 'Niacinamide', ar: 'النياسيناميد', den: 'Refines pores, evens tone and supports the barrier.', dar: 'يصغّر مظهر المسام، يوحّد اللون ويدعم حاجز البشرة.' },
  { en: 'Green tea', ar: 'الشاي الأخضر', den: 'An antioxidant shield that calms redness.', dar: 'درع مضاد للأكسدة يهدّئ الاحمرار.' }
];

/* Ritual finder: concern -> products (regular / pregnancy-breastfeeding) */
EMO.concerns = [
  { id: 'pigment',  en: 'Dark spots & melasma', ar: 'بقع داكنة وكلف', pick: ['glow'], mama: ['glow-mama'] },
  { id: 'dull',     en: 'Dull, tired skin', ar: 'بشرة باهتة ومرهقة', pick: ['glow-intense'], mama: ['glow-mama'] },
  { id: 'eyes',     en: 'Dark circles & puffiness', ar: 'هالات وانتفاخ', pick: ['bright'], mama: ['bright'] },
  { id: 'oily',     en: 'Oily skin, pores & breakouts', ar: 'دهون ومسام وحبوب', pick: ['day-glow-fix'], mama: ['day-glow-fix', 'mama-toner'] },
  { id: 'dry',      en: 'Dryness & sensitivity', ar: 'جفاف وحساسية', pick: ['heal'], mama: ['heal'] },
  { id: 'body',     en: 'Uneven body tone & bumps', ar: 'عدم توحّد لون الجسم', pick: ['glow-body'], mama: ['glow-mama-body'] },
  { id: 'intimate', en: 'Underarms & sensitive areas', ar: 'الإبطين والمناطق الحساسة', pick: ['glow-sensitive'], mama: [] },
  { id: 'joints',   en: 'Dark knees, elbows & knuckles', ar: 'اسمرار الركب والأكواع', pick: ['keratines'], mama: [] },
  { id: 'lips',     en: 'Dark or dry lips', ar: 'شفايف داكنة أو جافة', pick: ['hilo-mor', 'haboba'], mama: ['hilo-mor', 'haboba'] },
  { id: 'bride',    en: "I'm getting married", ar: 'أنا عروس', pick: [], mama: [], kit: 'bridal' }
];

/* Interface strings for dynamic UI */
EMO.ui = {
  en: {
    add: 'Add to bag', added: 'Added to your bag', details: 'Details', addKit: 'Add ritual to bag', includes: 'Includes',
    benefits: 'What it does', actives: 'Key actives', bestFor: 'Best for', ask: 'Ask about it on WhatsApp',
    emptyBag: 'Your bag is empty.', emptyHint: 'Start with the No-Makeup Trio or find your ritual.', shop: 'Shop now',
    qty: 'Quantity', remove: 'Remove', increase: 'Increase quantity', decrease: 'Decrease quantity', kit: 'Ritual',
    finderEmpty: 'Select a concern to build your ritual.', finderTitle: 'Your ritual', addAll: 'Add my ritual to bag',
    finderMama: 'Showing only our pregnancy & breastfeeding collection.', finderNoMama: 'For this concern, ask us on WhatsApp for advice during pregnancy.',
    bridalKit: 'Plus the Full Bridal Habsa for your big day', viewKit: 'View',
    msgHello: 'Hello EMO Beauty! I would like to order:', msgName: 'Name', msgCity: 'City / country', msgRegion: 'Delivery',
    msgIntl: 'Worldwide', msgCairo: 'Cairo, Egypt', msgThanks: 'Please confirm prices and delivery. Thank you!',
    msgAsk: 'Hello EMO Beauty! I would like to know more about', msgBridal: 'Hello EMO Beauty! I would like to ask about a bridal habsa that suits my budget.',
    msgSkin: 'Hello EMO Beauty! I would like to book the Bridal Skin Consultation with Dr. Eman Omara (160 AED).',
    msgMind: 'Hello EMO Beauty! I would like to book the Bridal Mental Wellness Consultation with Dr. Anne Omara (150 AED).',
    msgBoth: 'Hello EMO Beauty! I would like to book the Bridal Wellness Experience combined package (290 AED).',
    langLabel: 'Switch to Arabic', items: 'items'
  },
  ar: {
    add: 'أضيفي للسلة', added: 'تمت الإضافة لسلتك', details: 'التفاصيل', addKit: 'أضيفي الروتين للسلة', includes: 'يشمل',
    benefits: 'فوائده', actives: 'المكونات الفعّالة', bestFor: 'مناسب لـ', ask: 'اسألي عنه على واتساب',
    emptyBag: 'سلتك فاضية.', emptyHint: 'ابدئي بثلاثي Who needs makeup أو اكتشفي روتينك.', shop: 'تسوّقي الآن',
    qty: 'الكمية', remove: 'إزالة', increase: 'زيادة الكمية', decrease: 'تقليل الكمية', kit: 'روتين',
    finderEmpty: 'اختاري مشكلة عشان نبني روتينك.', finderTitle: 'روتينك', addAll: 'أضيفي روتيني للسلة',
    finderMama: 'بنعرض ليك منتجات مجموعة الحوامل والمرضعات فقط.', finderNoMama: 'للمشكلة دي، اسألينا على واتساب عن الأنسب ليك وقت الحمل.',
    bridalKit: 'ومعاها حبسة العروس الكاملة ليومك الكبير', viewKit: 'عرض',
    msgHello: 'مرحباً ايمو بيوتي! حابة أطلب:', msgName: 'الاسم', msgCity: 'المدينة / الدولة', msgRegion: 'التوصيل',
    msgIntl: 'دولي', msgCairo: 'القاهرة، مصر', msgThanks: 'ممكن تأكدوا لي الأسعار والتوصيل؟ شكراً!',
    msgAsk: 'مرحباً ايمو بيوتي! حابة أعرف أكتر عن', msgBridal: 'مرحباً ايمو بيوتي! حابة أسأل عن حبسة عروس تناسب ميزانيتي.',
    msgSkin: 'مرحباً ايمو بيوتي! حابة أحجز استشارة العناية بالبشرة للعروس مع د. إيمان عمارة (160 درهم).',
    msgMind: 'مرحباً ايمو بيوتي! حابة أحجز استشارة الصحة النفسية للعروس مع د. آن عمارة (150 درهم).',
    msgBoth: 'مرحباً ايمو بيوتي! حابة أحجز باقة Bridal Wellness Experience المشتركة (290 درهم).',
    langLabel: 'Switch to English', items: 'منتجات'
  }
};

/* Consultation booking: hours are in clinic time (UAE, GMT+4, no daylight saving) */
EMO.booking = {
  utcOffset: 4,
  openDays: [0, 1, 2, 3, 4, 6],   // Sun–Thu + Sat (closed Friday)
  startMin: 12 * 60,              // first slot 12:00
  endMin: 21 * 60,                // sessions finish by 21:00
  stepMin: 30,
  leadHours: 24,                  // earliest booking: 24 h from now
  horizonDays: 60,
  services: [
    { id: 'skin', dur: 20, price: 160,
      name: { en: 'Bridal Skin Consultation', ar: 'استشارة العناية ببشرة العروس' },
      who: { en: 'Dr. Eman Omara', ar: 'د. إيمان عمارة' } },
    { id: 'both', dur: 50, price: 290, was: 310,
      name: { en: 'The Combined Package', ar: 'الباقة المشتركة' },
      who: { en: 'Dr. Eman Omara & Dr. Anne Omara', ar: 'د. إيمان عمارة ود. آن عمارة' } },
    { id: 'mind', dur: 30, price: 150,
      name: { en: 'Bridal Mental Wellness', ar: 'استشارة الصحة النفسية للعروس' },
      who: { en: 'Dr. Anne Omara', ar: 'د. آن عمارة' } }
  ]
};

EMO.bk = {
  en: {
    title: 'Book a consultation', steps: ['Consultation', 'Date & time', 'Your details', 'Review'],
    stepOf: 'Step {n} of 4', min: 'min', aed: 'AED', with: 'with',
    pickService: 'Please choose a consultation.', pickDate: 'Please choose a date.', pickTime: 'Please choose a time.',
    tz: 'Times shown in UAE time (GMT+4).', yourTime: 'That is {t} in your time.',
    noSlots: 'No times left on this day. Please pick another date.', closed: 'Closed',
    prevMonth: 'Previous month', nextMonth: 'Next month', chooseDay: 'Choose a day to see available times.',
    name: 'Full name', phone: 'WhatsApp number', phoneHint: 'Include your country code, e.g. +971 50 123 4567',
    email: 'Email (optional)', wedding: 'Wedding date (optional)', city: 'City / country (optional)', notes: 'Anything we should know? (optional)',
    errName: 'Please enter your full name.', errPhone: 'Please enter a valid number with country code.', errEmail: 'Please enter a valid email address.',
    back: 'Back', next: 'Continue', edit: 'Edit',
    rService: 'Consultation', rWhen: 'Date & time', rYou: 'Your details', total: 'Total',
    payNote: 'No payment now. Our team confirms your slot and payment details with you.',
    send: 'Send booking request', sendNote: 'Opens WhatsApp with your booking ready to send to our team.',
    doneTitle: 'Your request is ready', doneText: 'Press send in WhatsApp to deliver it. Our team will confirm your slot and session details with you there.',
    ref: 'Reference', addCal: 'Add to calendar', gcal: 'Google Calendar', reopen: 'Open WhatsApp again', close: 'Done',
    msgTitle: 'New consultation booking', mService: 'Consultation', mWith: 'With', mDate: 'Date', mTime: 'Time',
    mName: 'Name', mPhone: 'WhatsApp', mEmail: 'Email', mWedding: 'Wedding date', mCity: 'Location', mNotes: 'Notes', mPrice: 'Price',
    mThanks: 'Please confirm my booking. Thank you!', calNote: 'Booking request {ref}. Awaiting confirmation from EMO Beauty.',
    requested: 'requested'
  },
  ar: {
    title: 'احجزي استشارة', steps: ['الاستشارة', 'التاريخ والوقت', 'بياناتك', 'المراجعة'],
    stepOf: 'الخطوة {n} من 4', min: 'دقيقة', aed: 'درهم', with: 'مع',
    pickService: 'اختاري الاستشارة من فضلك.', pickDate: 'اختاري التاريخ من فضلك.', pickTime: 'اختاري الوقت من فضلك.',
    tz: 'الأوقات بتوقيت الإمارات (GMT+4).', yourTime: 'يعني {t} بتوقيتك.',
    noSlots: 'مافي مواعيد متاحة في اليوم ده. اختاري يوم تاني.', closed: 'مغلق',
    prevMonth: 'الشهر السابق', nextMonth: 'الشهر التالي', chooseDay: 'اختاري يوم عشان تشوفي المواعيد المتاحة.',
    name: 'الاسم الكامل', phone: 'رقم الواتساب', phoneHint: 'اكتبي الرقم مع مفتاح الدولة، مثلاً ‎+971 50 123 4567',
    email: 'الإيميل (اختياري)', wedding: 'تاريخ الزواج (اختياري)', city: 'المدينة / الدولة (اختياري)', notes: 'في حاجة حابة نعرفها؟ (اختياري)',
    errName: 'اكتبي اسمك الكامل من فضلك.', errPhone: 'اكتبي رقم صحيح مع مفتاح الدولة.', errEmail: 'اكتبي إيميل صحيح من فضلك.',
    back: 'رجوع', next: 'متابعة', edit: 'تعديل',
    rService: 'الاستشارة', rWhen: 'التاريخ والوقت', rYou: 'بياناتك', total: 'المجموع',
    payNote: 'ما في دفع هسه. فريقنا بيأكد معاك الموعد وتفاصيل الدفع.',
    send: 'أرسلي طلب الحجز', sendNote: 'بيفتح واتساب وطلبك جاهز للإرسال لفريقنا.',
    doneTitle: 'طلبك جاهز', doneText: 'اضغطي إرسال في واتساب عشان يوصلنا. فريقنا بيأكد معاك الموعد وتفاصيل الجلسة هناك.',
    ref: 'رقم الحجز', addCal: 'أضيفي للتقويم', gcal: 'تقويم Google', reopen: 'افتحي واتساب تاني', close: 'تم',
    msgTitle: 'حجز استشارة جديد', mService: 'الاستشارة', mWith: 'مع', mDate: 'التاريخ', mTime: 'الوقت',
    mName: 'الاسم', mPhone: 'واتساب', mEmail: 'الإيميل', mWedding: 'تاريخ الزواج', mCity: 'المكان', mNotes: 'ملاحظات', mPrice: 'السعر',
    mThanks: 'أرجو تأكيد الحجز. شكراً!', calNote: 'طلب حجز {ref}. في انتظار التأكيد من ايمو بيوتي.',
    requested: 'طلب'
  }
};
