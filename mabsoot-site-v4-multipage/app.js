/* Mabsoot Gift Store — Updated Interactive Logic (AR / EN) */
const STORE_CONFIG = {
  phoneDisplay: '01287153133',
  whatsappNumber: '201287153133',
  transferNumber: '01287153133', // عدّل هذا الرقم إن كان رقم إنستاباي/فودافون كاش مختلفاً
  wrapFee: 35,
  shippingFee: 50
};

const I18N = {
  ar: {
    pageTitle: 'Mabsoot | متجر هدايا عيد الحب والكريسماس والمناسبات',
    navHome: 'الرئيسية',
    pageTitleHome: 'Mabsoot | متجر هدايا عيد الحب والكريسماس والمناسبات',
    pageTitleShop: 'المتجر | Mabsoot للهدايا',
    pageTitleOccasions: 'المناسبات | Mabsoot للهدايا',
    pageTitleFinder: 'أفكار هدايا | Mabsoot للهدايا',
    pageTitleWishlist: 'المفضلة | Mabsoot للهدايا',
    pageTitleOrders: 'طلباتي | Mabsoot للهدايا',
    shopPageDesc: 'تصفح كل الهدايا المختارة بعناية حسب القسم أو المناسبة أو السعر.',
    occPageDesc: 'اختار المناسبة وهنوديك مباشرة لأنسب الهدايا الجاهزة ليها.',
    finderPageDesc: 'محتار تجيب إيه؟ حدد الشخص والميزانية وخلي مساعد مبسوط يرشحلك.',
    wishPageDesc: 'كل الهدايا اللي عجبتك وحفظتها للرجوع ليها في أي وقت.',
    ordersPageDesc: 'سجل طلباتك المحفوظة مع إمكانية إعادة فتح رسالة واتساب بضغطة.',
    sortLabel: 'ترتيب:',
    sortDefault: 'الافتراضي',
    sortPriceAsc: 'السعر: من الأقل للأعلى',
    sortPriceDesc: 'السعر: من الأعلى للأقل',
    clearOrdersBtn: 'مسح السجل',
    clearOrdersConfirm: 'متأكد إنك عايز تمسح سجل الطلبات المحفوظة؟',
    toastOrdersCleared: 'تم مسح سجل الطلبات',
    viewAllShopBtn: 'تصفح المتجر الآن',
    goToOrdersLink: 'عرض صفحة طلباتي',
    wishCountSuffix: 'محفوظة',
    ordersCountSuffix: 'طلب',

    navCategories: 'التصنيفات', navOccasions: 'المناسبات', navShop: 'المتجر', navFinder: 'أفكار هدايا', navOrders: 'طلباتي', cartLabel: 'السلة',
    heroEyebrow: 'مبسوط للهدايا • تشكيلة عيد الحب والكريسماس', heroTitle: 'اختار هديتك وخلي اللحظة تتعاش',
    heroSubtitle: 'بوكسات جاهزة، عطور، إكسسوارات وهدايا محفورة بالاسم بتغليف فاخر وكارت مكتوب مخصوص — توصيل مفاجأة بدون سعر وطلب مباشر عبر واتساب.',
    heroCtaPrimary: 'تصفح الهدايا', heroCtaSecondary: 'محتار تجيب إيه؟',
    trustCod: 'الدفع عند الاستلام', trustInstapay: 'إنستاباي', trustVfc: 'فودافون كاش', trustHours: 'يومياً 9 ص – 8 م',
    statFast: 'توصيل سريع', statCurated: 'هدية منتقاة', statSurprise: 'تغليف مفاجأة',
    mq1: 'عيد الحب', mq2: 'الكريسماس', mq3: 'بوكسات جاهزة', mq4: 'عطور فاخرة', mq5: 'هدايا مخصصة بالاسم', mq6: 'كارت مكتوب', mq7: 'توصيل بدون سعر',
    storyEyebrow: 'عن مبسوط', storyTitle: 'أكتر من مجرد هدية. ذكرى بتعيش.',
    storyDesc: 'في مبسوط بنجمعلك أحلى هدايا عيد الحب والكريسماس والمناسبات السعيدة في مكان واحد. بنجهزلك التغليف الأنيق، بنكتب رسالتك على الكارت بخط مرتب، وبنوصلها في الميعاد اللي تختاره سواء ليك أو مباشرة للشخص التاني بدون إظهار السعر.',
    metricCats: 'أقسام متخصصة', metricOcc: 'مناسبة جاهزة', metricHrs: 'ساعات العمل يومياً', metricPay: 'طرق دفع مرنة',
    storyBtn: 'استكشف المناسبات', storyBadgeTitle: 'خيار المفاجأة', storyBadgeDesc: 'توصيل لشخص تاني مع إخفاء السعر وإضافة كارت إهداء مكتوب.',
    catEyebrow: 'الأقسام', catTitle: 'اختار بالطريقة اللي تحبها', catNote: 'اضغط على أي قسم لاستكشاف تفاصيله والانتقال المباشر لمنتجاته.',
    spotEyebrow: 'مختارات الموسم', viewDetails: 'تفاصيل وخيارات الهدية',
    occEyebrow: 'المناسبات', occTitle: 'اختار المناسبة', occSubtitle: 'واحنا نرشحلك هدايا مناسبة ليها فوراً',
    customOccTitle: 'مش لاقي مناسبتك؟', customOccDesc: 'اكتبها واحنا نرشحلك هدايا مناسبة ليها',
    customOccPlaceholder: 'مثال: ترقية شغل، صلح، رأس السنة، عودة من السفر...', customOccBtn: 'رشحلي الآن',
    shopEyebrow: 'المتجر', shopTitle: 'تصفح كل الهدايا', searchPlaceholder: 'دور على هدية، عطر، بوكس، أو مناسبة...', resetFilters: 'مسح التصفية',
    finderEyebrow: 'مساعد مبسوط الذكي', finderTitle: 'محتار تجيب إيه؟', finderSubtitle: 'قولنا لمين وبكام وهنرشحلك أنسب الهدايا فوراً',
    finderWho: 'الهدية لمين؟', finderBudget: 'الميزانية', finderBtn: 'رشحلي أفكار',
    trendingTitle: 'أفكار رايجة', trendingSub: 'الأكثر اختياراً هذا الموسم',
    revEyebrow: 'آراء العملاء', revTitle: 'لحظات حقيقية. فرحة حقيقية.',
    ctaEyebrow: 'اطلب الآن', ctaTitle: 'جاهز تفرح حد بتحبه؟', ctaSubtitle: 'اختار هديتك، اكتب الكارت، وابعت طلبك في ثواني عبر واتساب.',
    ctaBtn: 'ساعدني أختار', ctaWaBtn: 'تواصل واتساب',
    footerTagline: 'متجر هدايا مختار بعناية لعيد الحب والكريسماس وكل المناسبات السعيدة، مع تغليف أنيق وكارت إهداء وتوصيل مفاجأة بدون سعر.',
    footerLinksTitle: 'روابط سريعة', footerContactTitle: 'التواصل والطلب', footerWaLabel: 'واتساب للطلبات المباشرة',
    footerPayments: 'عند الاستلام • إنستاباي • فودافون كاش', footerHoursTitle: 'مواعيد العمل',
    footerHoursVal: 'يومياً من 9 صباحاً إلى 8 مساءً', footerHoursNote: 'تجهيز فوري لطلبات نفس اليوم',
    footerCopy: '© 2026 مبسوط Mabsoot. جميع الحقوق محفوظة.', backToTop: 'العودة للأعلى',
    cartTitle: 'سلة الهدايا', checkoutHeading: 'بيانات الطلب والتوصيل',
    surpriseAddrHint: 'لديك هدية بخيار المفاجأة: اكتب عنوان التوصيل الخاص بالمستلم.',
    lblCustName: 'الاسم بالكامل *', phCustName: 'اكتب اسمك', lblCustPhone: 'رقم الموبايل *',
    phonePatternTitle: 'أدخل رقم موبايل مصري صحيح مكون من 11 رقم',
    lblCustAddress: 'عنوان التوصيل بالتفصيل *', phCustAddress: 'المحافظة، المنطقة، الشارع، العمارة، الدور...',
    lblPaymentMethod: 'طريقة الدفع', payCod: 'عند الاستلام', payInstapay: 'إنستاباي', payVodafone: 'فودافون كاش', copyBtn: 'نسخ',
    lblNotes: 'ملاحظات إضافية (اختياري)', phNotes: 'مثال: رن قبل الوصول بربع ساعة', sendWaOrderBtn: 'تأكيد وإرسال الطلب عبر واتساب',
    waModalTitle: 'تم تجهيز طلبك بنجاح', waModalDesc: 'تم حفظ الطلب في صفحة طلباتي. راجع نص رسالة الواتساب واضغط إرسال.',
    copyMsgBtn: 'نسخ الرسالة', openWaBtn: 'فتح واتساب وإرسال',
    ordersEyebrow: 'سجل الطلبات', ordersTitle: 'طلباتي', wishEyebrow: 'المحفوظات', wishTitle: 'المفضلة',
    currency: 'ج.م', addQuick: 'تفاصيل / إضافة', allLabel: 'الكل', itemsCountSuffix: 'هدية',
    emptyProducts: 'مفيش هدايا مطابقة لبحثك حالياً. جرب كلمة تانية أو امسح التصفية.',
    filterByOccPrefix: 'تصفية حسب المناسبة:', filterByCatPrefix: 'تصفية حسب القسم:', customOccReply: 'دي أنسب ترشيحات مبسوط لمناسبة:',
    finderMatchPrefix: 'رشحنالك أفضل', finderMatchSuffix: 'هدايا مطابقة لاختيارك:', finderFallback: 'مفيش تطابق حرفي في الشريحة دي، بس دي أقرب هدايا مناسبة:',
    pmCardLabel: 'كارت مكتوب مع الهدية', pmCardPh: 'اكتب رسالتك للشخص ده...',
    pmCustomNameLabel: 'الاسم أو الجملة المطلوب حفرها', pmCustomNamePh: 'مثال: اسمك أو تاريخ مميز',
    pmWrapTitle: 'تغليف هدية فاخر', pmWrapDescPrefix: 'ورق كرافت وشريط ساتان',
    pmDeliveryLabel: 'ميعاد التوصيل', pmDayToday: 'النهارده', pmDayTomorrow: 'بكرة', pmDayPick: 'اختار يوم',
    pmSlotMorning: 'صباحاً', pmSlotAfternoon: 'بعد الظهر', pmSlotEvening: 'مساءً',
    pmSurpriseTitle: 'توصيل لشخص تاني (مفاجأة)', pmSurpriseDesc: 'هنخفي السعر ونغلفها كمفاجأة جاهزة',
    pmRecNamePh: 'اسم المستلم', pmRecPhonePh: 'رقم المستلم', pmAddToCart: 'أضف للسلة',
    pmFootNote: 'الدفع عند الاستلام أو إنستاباي أو فودافون كاش', pmFromLabel: 'من متجر مبسوط',
    pmSizeLabel: 'المحتوى / المقاس:', pmMatLabel: 'الخامة:', pmPickDateWarn: 'اختار تاريخ توصيل صحيح الأول',
    emptyCartTitle: 'السلة فاضية حالياً', emptyCartDesc: 'اختار هدية من المتجر أو جرب أداة "محتار تجيب إيه؟"',
    cartItemsLabel: 'عناصر في السلة', removeLabel: 'حذف', subtotalLabel: 'إجمالي الهدايا والتغليف',
    shippingLabel: 'مصاريف التوصيل (تقديرية)', shippingNote: 'يتم تأكيد تكلفة التوصيل النهائية حسب المحافظة عبر واتساب.',
    totalLabel: 'الإجمالي الكلي',
    instapayNote: 'حوّل عبر إنستاباي على الرقم التالي وارفق الإيصال على واتساب:',
    vfcNote: 'حوّل عبر فودافون كاش على الرقم التالي وارفق سكرين التحويل على واتساب:',
    emptyOrdersTitle: 'مفيش طلبات سابقة لسه', emptyOrdersDesc: 'أول ما تأكد طلب، هتلاقيه محفوظ هنا بكل تفاصيله.',
    emptyWishTitle: 'قائمة المفضلة فاضية', emptyWishDesc: 'اضغط على القلب فوق أي هدية لحفظها والرجوع لها بسهولة.',
    orderStatusNew: 'جاهز للإرسال / قيد المراجعة', orderResendWa: 'فتح رسالة واتساب',
    toastAdded: 'تمت إضافة الهدية للسلة', toastCopied: 'تم النسخ بنجاح', toastFavOn: 'اتحفظت في المفضلة', toastFavOff: 'اتشالت من المفضلة',
    toastCartNeedItem: 'ضيف هدية واحدة على الأقل الأول', wrapNo: 'بدون تغليف إضافي',
    surpriseYes: 'نعم (إخفاء السعر)', surpriseNo: 'لا (توصيل عادي)', startingFrom: 'ابتداءً من'
  },
  en: {
    pageTitle: 'Mabsoot | Valentine, Christmas & Occasion Gifts',
    navHome: 'Home',
    pageTitleHome: 'Mabsoot | Valentine, Christmas & Occasion Gifts',
    pageTitleShop: 'Shop | Mabsoot Gifts',
    pageTitleOccasions: 'Occasions | Mabsoot Gifts',
    pageTitleFinder: 'Gift Ideas | Mabsoot Gifts',
    pageTitleWishlist: 'Wishlist | Mabsoot Gifts',
    pageTitleOrders: 'My Orders | Mabsoot Gifts',
    shopPageDesc: 'Browse all curated gifts by category, occasion, or price.',
    occPageDesc: 'Pick an occasion to jump straight to matching ready-to-gift picks.',
    finderPageDesc: 'Not sure what to get? Choose who it is for and your budget for instant picks.',
    wishPageDesc: 'Every gift you saved to come back to anytime.',
    ordersPageDesc: 'Your saved order history with one-tap WhatsApp message resend.',
    sortLabel: 'Sort:',
    sortDefault: 'Featured',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    clearOrdersBtn: 'Clear History',
    clearOrdersConfirm: 'Are you sure you want to clear your saved order history?',
    toastOrdersCleared: 'Order history cleared',
    viewAllShopBtn: 'Browse Shop Now',
    goToOrdersLink: 'View My Orders Page',
    wishCountSuffix: 'saved',
    ordersCountSuffix: 'orders',

    navCategories: 'Categories', navOccasions: 'Occasions', navShop: 'Shop', navFinder: 'Gift Ideas', navOrders: 'My Orders', cartLabel: 'Cart',
    heroEyebrow: 'Mabsoot Gifts • Valentine & Christmas Collection', heroTitle: 'Pick the gift. Keep the moment.',
    heroSubtitle: 'Curated boxes, perfumes, accessories, and engraved keepsakes with luxury wrapping, handwritten cards, surprise price-free delivery, and instant WhatsApp checkout.',
    heroCtaPrimary: 'Browse Gifts', heroCtaSecondary: 'Need Gift Ideas?',
    trustCod: 'Cash on Delivery', trustInstapay: 'InstaPay', trustVfc: 'Vodafone Cash', trustHours: 'Daily 9 AM – 8 PM',
    statFast: 'Fast Delivery', statCurated: 'Curated Gifts', statSurprise: 'Surprise Wrap',
    mq1: 'Valentine', mq2: 'Christmas', mq3: 'Gift Boxes', mq4: 'Perfumes', mq5: 'Custom Engraved', mq6: 'Gift Card', mq7: 'Price-Free Delivery',
    storyEyebrow: 'About Mabsoot', storyTitle: 'More than a gift. A memory that stays.',
    storyDesc: 'Mabsoot brings Valentine, Christmas, and milestone gifts into one curated space. We handle premium wrapping, write your card note neatly, and deliver on your chosen slot—directly to you or as a price-free surprise.',
    metricCats: 'Curated Categories', metricOcc: 'Ready Occasions', metricHrs: 'Daily Working Hours', metricPay: 'Payment Options',
    storyBtn: 'Explore Occasions', storyBadgeTitle: 'Surprise Mode', storyBadgeDesc: 'Deliver to someone else with the price hidden and a handwritten card.',
    catEyebrow: 'Categories', catTitle: 'Shop the way you feel', catNote: 'Click any category to preview it and jump straight to its gifts.',
    spotEyebrow: 'Seasonal Spotlight', viewDetails: 'Details & Options',
    occEyebrow: 'Occasions', occTitle: 'Pick the Occasion', occSubtitle: 'And we will instantly match the best gifts for it',
    customOccTitle: 'Cannot find your occasion?', customOccDesc: 'Type it in and we will recommend matching gifts',
    customOccPlaceholder: 'e.g. promotion, apology, New Year, welcome back...', customOccBtn: 'Suggest Now',
    shopEyebrow: 'Store', shopTitle: 'Browse All Gifts', searchPlaceholder: 'Search a gift, perfume, box, or occasion...', resetFilters: 'Reset Filters',
    finderEyebrow: 'Mabsoot Helper', finderTitle: 'Not sure what to get?', finderSubtitle: 'Tell us who it is for and your budget for instant picks',
    finderWho: 'Who is it for?', finderBudget: 'Budget', finderBtn: 'Suggest Ideas',
    trendingTitle: 'Trending Ideas', trendingSub: 'Most picked this season',
    revEyebrow: 'Reviews', revTitle: 'Real moments. Real smiles.',
    ctaEyebrow: 'Order Now', ctaTitle: 'Ready to make someone smile?', ctaSubtitle: 'Choose your gift, write your note, and send via WhatsApp in seconds.',
    ctaBtn: 'Help Me Choose', ctaWaBtn: 'Chat on WhatsApp',
    footerTagline: 'A curated gift store for Valentine, Christmas, and every celebration—with elegant wrapping, custom cards, and surprise price-free delivery.',
    footerLinksTitle: 'Quick Links', footerContactTitle: 'Contact & Orders', footerWaLabel: 'Direct WhatsApp Orders',
    footerPayments: 'COD • InstaPay • Vodafone Cash', footerHoursTitle: 'Working Hours',
    footerHoursVal: 'Daily from 9 AM to 8 PM', footerHoursNote: 'Same-day preparation available',
    footerCopy: '© 2026 Mabsoot. All rights reserved.', backToTop: 'Back to top',
    cartTitle: 'Gift Cart', checkoutHeading: 'Order & Delivery Details',
    surpriseAddrHint: 'Surprise gift in cart: enter the recipient delivery address below.',
    lblCustName: 'Full Name *', phCustName: 'Enter your name', lblCustPhone: 'Mobile Number *',
    phonePatternTitle: 'Enter a valid 11-digit Egyptian mobile number',
    lblCustAddress: 'Full Delivery Address *', phCustAddress: 'City, area, street, building, floor...',
    lblPaymentMethod: 'Payment Method', payCod: 'Cash on Delivery', payInstapay: 'InstaPay', payVodafone: 'Vodafone Cash', copyBtn: 'Copy',
    lblNotes: 'Extra Notes (optional)', phNotes: 'e.g. call 15 mins before arrival', sendWaOrderBtn: 'Confirm & Send via WhatsApp',
    waModalTitle: 'Order Ready to Send', waModalDesc: 'Your order is saved in My Orders. Review the WhatsApp message and tap send.',
    copyMsgBtn: 'Copy Message', openWaBtn: 'Open WhatsApp & Send',
    ordersEyebrow: 'Order History', ordersTitle: 'My Orders', wishEyebrow: 'Saved Gifts', wishTitle: 'Wishlist',
    currency: 'EGP', addQuick: 'Options / Add', allLabel: 'All', itemsCountSuffix: 'gifts',
    emptyProducts: 'No gifts match your search yet. Try another keyword or reset filters.',
    filterByOccPrefix: 'Filtered by occasion:', filterByCatPrefix: 'Filtered by category:', customOccReply: 'Top Mabsoot picks for:',
    finderMatchPrefix: 'Here are the top', finderMatchSuffix: 'picks matching your choice:', finderFallback: 'No exact match in that bracket—here are the closest picks:',
    pmCardLabel: 'Handwritten Gift Card', pmCardPh: 'Write your message for them...',
    pmCustomNameLabel: 'Name or Date to Engrave', pmCustomNamePh: 'e.g. Sarah or 14.02.2026',
    pmWrapTitle: 'Premium Gift Wrapping', pmWrapDescPrefix: 'Textured paper & satin ribbon',
    pmDeliveryLabel: 'Delivery Slot', pmDayToday: 'Today', pmDayTomorrow: 'Tomorrow', pmDayPick: 'Pick date',
    pmSlotMorning: 'Morning', pmSlotAfternoon: 'Afternoon', pmSlotEvening: 'Evening',
    pmSurpriseTitle: 'Deliver to Someone Else (Surprise)', pmSurpriseDesc: 'We hide the price tag and wrap it as a surprise',
    pmRecNamePh: 'Recipient name', pmRecPhonePh: 'Recipient phone', pmAddToCart: 'Add to Cart',
    pmFootNote: 'Pay via Cash on Delivery, InstaPay, or Vodafone Cash', pmFromLabel: 'From Mabsoot Store',
    pmSizeLabel: 'Contents / Size:', pmMatLabel: 'Material:', pmPickDateWarn: 'Please select a valid delivery date first',
    emptyCartTitle: 'Your cart is empty', emptyCartDesc: 'Pick a gift from the shop or try our Gift Finder.',
    cartItemsLabel: 'items in cart', removeLabel: 'Remove', subtotalLabel: 'Gifts & Wrapping',
    shippingLabel: 'Delivery Fee (estimated)', shippingNote: 'Final delivery fee by governorate is confirmed on WhatsApp.',
    totalLabel: 'Grand Total',
    instapayNote: 'Transfer via InstaPay to the number below and share the receipt on WhatsApp:',
    vfcNote: 'Transfer via Vodafone Cash to the number below and share the screenshot on WhatsApp:',
    emptyOrdersTitle: 'No past orders yet', emptyOrdersDesc: 'Once you confirm an order, it will be saved right here.',
    emptyWishTitle: 'Your wishlist is empty', emptyWishDesc: 'Tap the heart on any gift to save it here.',
    orderStatusNew: 'Ready / Pending Review', orderResendWa: 'Open WhatsApp Message',
    toastAdded: 'Gift added to cart', toastCopied: 'Copied to clipboard', toastFavOn: 'Saved to wishlist', toastFavOff: 'Removed from wishlist',
    toastCartNeedItem: 'Add at least one gift first', wrapNo: 'Standard (no extra wrap)',
    surpriseYes: 'Yes (hide price)', surpriseNo: 'No (regular delivery)', startingFrom: 'Starting from'
  }
};

const CATEGORIES = [
  { id: 'perfumes', num: '01', bg: 'var(--pastel-lavender)', artBg: '#ece7f6', accent: '#64537e', name: { ar: 'عطور', en: 'Perfumes' }, desc: { ar: 'عطور ثابتة وزجاجات أنيقة جاهزة للإهداء مع كارت باسم الشخص.', en: 'Long-lasting scents in gift-ready glass bottles with personalized cards.' } },
  { id: 'boxes', num: '02', bg: 'var(--pastel-rose)', artBg: '#fbe6ea', accent: '#b65b73', name: { ar: 'بوكسات جاهزة', en: 'Gift Boxes' }, desc: { ar: 'تشكيلات عيد الحب والكريسماس المجهزة بشرائط ساتان ومحتوى متناسق.', en: 'Curated Valentine and Christmas boxes with satin ribbons and matching keepsakes.' } },
  { id: 'accessories', num: '03', bg: 'var(--pastel-butter)', artBg: '#fcf5dc', accent: '#b6891f', name: { ar: 'إكسسوارات', en: 'Accessories' }, desc: { ar: 'أساور وسلاسل وإكسسوارات راقية تناسب الاستخدام اليومي والمناسبات.', en: 'Refined bracelets, pendants, and timeless keepsake pieces.' } },
  { id: 'bags', num: '04', bg: 'var(--pastel-sage)', artBg: '#e2efe5', accent: '#487a59', name: { ar: 'شنط', en: 'Bags' }, desc: { ar: 'شنط كروس وتوت باج جلدية عملية بتصميم عصري يناسب كل الأذواق.', en: 'Structured crossbody and leather tote bags made for everyday elegance.' } },
  { id: 'decor', num: '05', bg: 'var(--pastel-sky)', artBg: '#e4edf6', accent: '#4a6f92', name: { ar: 'ديكور', en: 'Decor' }, desc: { ar: 'شموع معطرة وأباجورات خشبية تضيف دفء وجمال لأي ركن في البيت.', en: 'Scented candles and warm wooden lamps for cozy corners.' } },
  { id: 'custom', num: '06', bg: 'var(--pastel-peach)', artBg: '#fbf0df', accent: '#a96c3e', name: { ar: 'هدايا مخصصة بالاسم', en: 'Custom Named' }, desc: { ar: 'هدايا محفورة بالاسم أو التاريخ المميز لتتحول لذكرى شخصية لا تتكرر.', en: 'Engraved names and meaningful dates turned into lasting personal gifts.' } }
];

const OCCASIONS = [
  { id: 'valentine', bg: 'var(--pastel-rose)', name: { ar: 'عيد الحب', en: 'Valentine Day' }, icon: 'heart' },
  { id: 'christmas', bg: 'var(--pastel-sage)', name: { ar: 'الكريسماس', en: 'Christmas' }, icon: 'star' },
  { id: 'birthday', bg: 'var(--pastel-butter)', name: { ar: 'عيد ميلاد', en: 'Birthday' }, icon: 'cake' },
  { id: 'engagement', bg: 'var(--pastel-lavender)', name: { ar: 'خطوبة', en: 'Engagement' }, icon: 'ring' },
  { id: 'mothersday', bg: 'var(--pastel-peach)', name: { ar: 'عيد الأم', en: "Mother's Day" }, icon: 'flower' },
  { id: 'graduation', bg: 'var(--pastel-sky)', name: { ar: 'تخرج', en: 'Graduation' }, icon: 'cap' },
  { id: 'wedding', bg: 'var(--pastel-butter)', name: { ar: 'زواج', en: 'Wedding' }, icon: 'rings' },
  { id: 'friends', bg: 'var(--pastel-lavender)', name: { ar: 'هدايا للأصحاب', en: 'For Friends' }, icon: 'users' },
  { id: 'anniversary', bg: 'var(--pastel-rose)', name: { ar: 'ذكرى سنوية', en: 'Anniversary' }, icon: 'calendar' },
  { id: 'newbaby', bg: 'var(--pastel-sage)', name: { ar: 'مولود جديد', en: 'New Baby' }, icon: 'spark' }
];

const RECIPIENTS = [
  { id: 'partner', label: { ar: 'خطيبي / خطيبتي', en: 'Partner' } },
  { id: 'mom', label: { ar: 'أمي', en: 'Mom' } },
  { id: 'friend', label: { ar: 'صديق', en: 'Friend' } },
  { id: 'sibling', label: { ar: 'أختي / أخويا', en: 'Sibling' } },
  { id: 'colleague', label: { ar: 'زميل', en: 'Colleague' } }
];

const BUDGETS = [
  { id: 'under300', label: { ar: 'أقل من 300 ج.م', en: 'Under 300 EGP' }, min: 0, max: 299 },
  { id: '300to700', label: { ar: 'من 300 لـ 700 ج.م', en: '300 – 700 EGP' }, min: 300, max: 700 },
  { id: 'over700', label: { ar: 'أكثر من 700 ج.م', en: 'Over 700 EGP' }, min: 701, max: 99999 }
];

const PRODUCTS = [
  { id: 'p1', category: 'boxes', price: 680, tag: { ar: 'الأكثر مبيعاً', en: 'Best Seller' }, name: { ar: 'بوكس عيد الحب المخملي', en: 'Velvet Valentine Box' }, short: { ar: 'بوكس أحمر هادئ مع شمعة ورد وشوكولاتة وكارت مكتوب.', en: 'Soft velvet box with rose candle, pralines & gift card.' }, desc: { ar: 'تنسيق جاهز ومميز لعيد الحب والذكرى السنوية، يحتوي على شمعة معطرة بالورد، علبة شوكولاتة مختارة، برواز ميني، وكارت إهداء مكتوب بخط أنيق.', en: 'A ready-to-gift box for Valentine or anniversaries featuring a rose candle, artisan pralines, mini photo frame, and handwritten card.' }, size: { ar: '26 × 22 × 10 سم', en: '26 × 22 × 10 cm' }, material: { ar: 'كارتون مقوى ملبس مخمل وشريط ساتان', en: 'Velvet-lined rigid box & satin ribbon' }, occasions: ['valentine', 'anniversary', 'engagement', 'wedding'], recipients: ['partner'], spotlight: true, palette: ['#fbe6ea', '#a6415b', '#e2b340'], art: 'box' },
  { id: 'p2', category: 'boxes', price: 760, tag: { ar: 'موسم الشتاء', en: 'Winter Special' }, name: { ar: 'بوكس كريسماس دافئ', en: 'Cozy Christmas Box' }, short: { ar: 'مج خزف، شمعة قرفة وفانيليا، وشال شتوي ناعم في بوكس خشبي.', en: 'Ceramic mug, cinnamon candle & cozy scarf in a wooden box.' }, desc: { ar: 'أجواء الكريسماس الكاملة داخل صندوق خشبي مبطن، يضم مج خزف مرسوم، شمعة قرفة وفانيليا طبيعية، كيس كاكاو فاخر، وزينة شجرة ذهبية.', en: 'Full holiday warmth in a keepsake box with a ceramic mug, cinnamon-vanilla candle, hot cocoa blend, and golden ornament.' }, size: { ar: '30 × 24 × 12 سم', en: '30 × 24 × 12 cm' }, material: { ar: 'بوكس خشب طبيعي مع صوف وقش زينة', en: 'Natural wood crate with paper filler' }, occasions: ['christmas', 'friends', 'birthday'], recipients: ['partner', 'mom', 'sibling', 'friend'], spotlight: true, palette: ['#e2efe5', '#2f6546', '#c64b5b'], art: 'xmas' },
  { id: 'p3', category: 'perfumes', price: 520, tag: { ar: 'ثبات عالي', en: 'Long Lasting' }, name: { ar: 'عطر فانيليا ودفء العنبر', en: 'Amber & Vanilla Eau de Parfum' }, short: { ar: 'زجاجة 50 مل بنوتات دافئة مع كارت إهداء مرفق.', en: '50 ml glass flacon with warm amber notes and card.' }, desc: { ar: 'عطر شتوي راقي يجمع الفانيليا الناعمة والعنبر الدافئ مع لمسة مسك خفيفة، يأتي داخل علبة بنفسجية جاهزة للتقديم كهدية لا تُنسى.', en: 'A cozy scent blending smooth vanilla, warm amber, and soft musk inside a presentation-ready plum box.' }, size: { ar: '50 مل Eau de Parfum', en: '50 ml Eau de Parfum' }, material: { ar: 'زجاج سميك بغطاء ذهبي مطفي', en: 'Heavy glass bottle with matte gold cap' }, occasions: ['valentine', 'mothersday', 'birthday', 'anniversary'], recipients: ['partner', 'mom', 'sibling'], spotlight: true, palette: ['#ece7f6', '#64537e', '#e2b340'], art: 'perfume' },
  { id: 'p4', category: 'custom', price: 390, tag: { ar: 'حفر بالاسم', en: 'Engraved' }, name: { ar: 'أباجورة أكريليك مضيئة بالاسم', en: 'Custom Engraved Glow Lamp' }, short: { ar: 'نحفر اسمك أو تاريخكم المميز على قاعدة خشب بإضاءة دافئة.', en: 'Custom name & date engraved over a warm wooden LED base.' }, desc: { ar: 'قطعة ديكور شخصية مثالية لعيد الحب والذكرى السنوية، تُصنع خصيصاً حسب الاسم والتاريخ الذي تكتبه في تفاصيل الطلب مع إضاءة LED مريحة للعين.', en: 'A personalized night lamp etched with your chosen name and date on a solid wood warm LED base.' }, size: { ar: 'ارتفاع 20 سم × عرض 15 سم', en: '20 cm H × 15 cm W' }, material: { ar: 'أكريليك شفاف + قاعدة خشب زان', en: 'Clear acrylic + solid beech wood base' }, occasions: ['valentine', 'anniversary', 'engagement', 'graduation', 'wedding', 'newbaby'], recipients: ['partner', 'sibling', 'friend'], spotlight: true, palette: ['#fbf0df', '#9c6835', '#e2b340'], art: 'lamp' },
  { id: 'p5', category: 'decor', price: 240, tag: { ar: 'تحت 300 ج.م', en: 'Under 300' }, name: { ar: 'شمعة صويا معطرة بالقرفة والورد', en: 'Spiced Rose Soy Candle' }, short: { ar: 'شمعة صويا طبيعية تشتغل حتى 35 ساعة بإطلالة أنيقة.', en: 'Natural soy wax candle burning up to 35 hours.' }, desc: { ar: 'شمعة يدوية الصنع داخل برطمان زجاجي مطفي، مناسبة كهدية لطيفة لأصحابك أو زملاء الشغل بتغليفها البسيط والأنيق.', en: 'Hand-poured soy candle in a frosted jar, perfect as a thoughtful token for friends or colleagues.' }, size: { ar: '200 جرام — حتى 35 ساعة', en: '200 g — up to 35 hours' }, material: { ar: 'شمع صويا طبيعي وفتيل قطن', en: 'Natural soy wax & cotton wick' }, occasions: ['christmas', 'friends', 'mothersday', 'birthday'], recipients: ['friend', 'colleague', 'mom', 'sibling'], spotlight: false, palette: ['#e4edf6', '#4a6f92', '#e2b340'], art: 'candle' },
  { id: 'p6', category: 'accessories', price: 270, tag: { ar: 'أنيق ويومي', en: 'Minimal' }, name: { ar: 'إسورة سلسلة مطلية ذهب ناعمة', en: 'Dainty Gold Chain Bracelet' }, short: { ar: 'تصميم رفيع يليق بكل الإطلالات داخل علبة قطيفة.', en: 'Minimalist bracelet delivered in a velvet keepsake pouch.' }, desc: { ar: 'إسورة ستانلس ستيل مطلي ذهب ثابت اللون، مناسبة كهدية عيد ميلاد أو تخرج أو مفاجأة لطيفة بسعر مناسب.', en: 'Tarnish-resistant gold-plated steel bracelet, ideal for birthdays, graduations, or sweet surprises.' }, size: { ar: 'طول قابل للتعديل 16–20 سم', en: 'Adjustable 16–20 cm length' }, material: { ar: 'ستانلس ستيل مقاوم للصدأ مطلي ذهب', en: 'Gold-plated stainless steel' }, occasions: ['birthday', 'graduation', 'valentine', 'friends'], recipients: ['partner', 'sibling', 'friend'], spotlight: false, palette: ['#fcf5dc', '#b6891f', '#64537e'], art: 'jewelry' },
  { id: 'p7', category: 'bags', price: 890, tag: { ar: 'فاخر', en: 'Premium' }, name: { ar: 'شنطة جلدية كروس بتفاصيل ذهبية', en: 'Structured Crossbody Bag' }, short: { ar: 'جلد ناعم عالي الجودة بحزام قابل للتعديل وتقسيم عملي.', en: 'Smooth vegan leather crossbody with gold hardware.' }, desc: { ar: 'شنطة كلاسيك تناسب الخروجات والمناسبات الرسمية، تأتي داخل كيس قماش حافظة مع تغليف فاخر وشريط مبسوط.', en: 'Classic structured bag for daily wear or events, packed inside a protective dust bag ready for gifting.' }, size: { ar: '24 × 17 × 8 سم', en: '24 × 17 × 8 cm' }, material: { ar: 'جلد نباتي فاخر وإكسسوار نحاسي', en: 'Premium vegan leather & brass clasp' }, occasions: ['mothersday', 'birthday', 'engagement', 'anniversary', 'valentine'], recipients: ['mom', 'partner', 'sibling'], spotlight: false, palette: ['#e2efe5', '#3d634a', '#e2b340'], art: 'bag' },
  { id: 'p8', category: 'custom', price: 220, tag: { ar: 'حفر بالاسم', en: 'Custom' }, name: { ar: 'ميدالية جلد طبيعي محفورة بالاسم', en: 'Engraved Leather Keychain' }, short: { ar: 'هدية عملية بحفر ليزر دقيق للاسم أو أول حرفين.', en: 'Laser-engraved leather tag keychain inside a mini gift box.' }, desc: { ar: 'اختيار ذكي وسريع للأصحاب وزملاء العمل أو كإضافة مرافقة لبوكس هدايا، تُنفذ بالاسم الذي تختاره قبل التغليف.', en: 'A sleek practical gift for friends or colleagues, custom-etched with initials or a full name before wrapping.' }, size: { ar: '8.5 × 2.5 سم', en: '8.5 × 2.5 cm' }, material: { ar: 'جلد طبيعي وحلقة معدن مطفي', en: 'Genuine leather & matte metal ring' }, occasions: ['graduation', 'friends', 'christmas', 'birthday'], recipients: ['friend', 'colleague', 'sibling'], spotlight: false, palette: ['#fbf0df', '#8f5a33', '#64537e'], art: 'keychain' },
  { id: 'p9', category: 'perfumes', price: 840, tag: { ar: 'مجموعة كاملة', en: 'Gift Set' }, name: { ar: 'مجموعة عطر وميني سبراي لعيد الأم', en: 'Signature Perfume Duo Set' }, short: { ar: 'زجاجة 100 مل مع عبوة جيب للسفر في بوكس أنيق.', en: '100 ml bottle paired with a travel spray inside a keepsake box.' }, desc: { ar: 'مجموعة متكاملة بنفحات الياسمين والأخشاب الدافئة، مصممة خصيصاً لمناسبات عيد الأم والخطوبة والزواج.', en: 'A complete duo blending jasmine blossom and warm cedarwood, curated for Mother’s Day, weddings, and engagements.' }, size: { ar: '100 مل + 15 مل ميني', en: '100 ml + 15 ml travel size' }, material: { ar: 'زجاج فاخر داخل علبة مبطنة', en: 'Luxury glass inside cushioned box' }, occasions: ['mothersday', 'wedding', 'engagement', 'valentine'], recipients: ['mom', 'partner'], spotlight: false, palette: ['#ece7f6', '#4a3c61', '#e2b340'], art: 'perfume' },
  { id: 'p10', category: 'accessories', price: 560, tag: { ar: 'حروف شخصية', en: 'Personalized' }, name: { ar: 'طقم قلادة وحلق لؤلؤ ناعم', en: 'Pearl Pendant & Stud Set' }, short: { ar: 'لمسة كلاسيك راقية للخطوبة والذكرى السنوية وعيد الحب.', en: 'Classic pearl pendant and matching studs in a gift box.' }, desc: { ar: 'طقم بسيط وملفت مناسب للمناسبات الهادئة والسهرات، يأتيك داخل علبة مخمل مبطنة جاهزة للإهداء المباشر.', en: 'Delicate pearl set suited for romantic evenings and celebrations, tucked inside a velvet presentation box.' }, size: { ar: 'سلسلة 42 سم + حلق 8 مم', en: '42 cm chain + 8 mm studs' }, material: { ar: 'لؤلؤ زراعي ناعم وفضة مطلية', en: 'Cultured pearl & coated sterling base' }, occasions: ['valentine', 'engagement', 'wedding', 'mothersday', 'anniversary'], recipients: ['partner', 'mom'], spotlight: false, palette: ['#fbe6ea', '#9c4e66', '#e2b340'], art: 'jewelry' },
  { id: 'p11', category: 'decor', price: 460, tag: { ar: 'ديكور بيت', en: 'Home Decor' }, name: { ar: 'فازة سيراميك مطفية مع ورد مجفف', en: 'Matte Ceramic Vase & Dried Florals' }, short: { ar: 'قطعة ديكور هادئة تدوم طويلاً ولا تحتاج عناية.', en: 'Minimalist ceramic vase styled with lasting dried stems.' }, desc: { ar: 'اختيار مختلف لعيد الأم أو الزواج أو المولود الجديد، يمنح البيت إحساساً بالهدوء والأناقة لفترة طويلة.', en: 'A serene home accent for weddings, new homes, Mother’s Day, or new baby gifts that stays fresh year-round.' }, size: { ar: 'ارتفاع الفازة 22 سم', en: '22 cm vase height' }, material: { ar: 'سيراميك مطفي وورد مجفف طبيعي', en: 'Matte stoneware & dried botanicals' }, occasions: ['wedding', 'mothersday', 'newbaby', 'christmas'], recipients: ['mom', 'colleague', 'friend'], spotlight: false, palette: ['#e4edf6', '#566d87', '#c7a46b'], art: 'vase' },
  { id: 'p12', category: 'bags', price: 490, tag: { ar: 'عملي للجامعة', en: 'Everyday' }, name: { ar: 'توت باج كانفاس مبطن مع جيب داخلي', en: 'Structured Canvas Tote Bag' }, short: { ar: 'خامة سميكة متينة مع تطريز أنيق للتخرج والأصحاب.', en: 'Heavyweight cotton canvas tote ideal for students & grads.' }, desc: { ar: 'شنطة عملية واسعة تكفي اللاب توب والكتب، بمقبض جلد مريح وقفل سحاب، ممتازة لهدايا التخرج والأصحاب وزملاء العمل.', en: 'Roomy everyday tote with zippered top and soft straps—great for graduations, colleagues, and friends.' }, size: { ar: '38 × 32 × 11 سم', en: '38 × 32 × 11 cm' }, material: { ar: 'قماش كانفاس سميك + تفاصيل جلد', en: 'Heavy canvas + faux-leather handles' }, occasions: ['graduation', 'friends', 'birthday', 'christmas'], recipients: ['friend', 'sibling', 'colleague'], spotlight: false, palette: ['#e2efe5', '#4b7a5e', '#d6a43e'], art: 'bag' }
];

const REVIEWS = [
  { initials: 'S.M', author: { ar: 'سلمى محمود', en: 'Salma Mahmoud' }, tag: { ar: 'طلبت بوكس عيد الحب المخملي', en: 'Ordered Velvet Valentine Box' }, text: { ar: 'أكتر حاجة عجبتني خيار التوصيل لشخص تاني من غير ما السعر يبان! البوكس وصل في الميعاد بالضبط والرسالة مكتوبة بشكل مرتب جداً.', en: 'My favorite part was the price-free surprise delivery option! It arrived right on time and the handwritten card looked so neat.' } },
  { initials: 'K.A', author: { ar: 'كريم عادل', en: 'Karim Adel' }, tag: { ar: 'طلب أباجورة مضيئة بالاسم', en: 'Ordered Custom Glow Lamp' }, text: { ar: 'كنت محتار أجيب إيه لخطيبتي، أداة محتار تجيب إيه رشحتلي الأباجورة بالاسم والتاريخ وكانت أحلى مفاجأة وصلتها في حياتها.', en: 'I had no idea what to buy until the Gift Finder suggested the engraved lamp. Easily the best surprise gift she has received.' } },
  { initials: 'N.H', author: { ar: 'ندى حسن', en: 'Nada Hassan' }, tag: { ar: 'طلبت بوكس كريسماس دافئ', en: 'Ordered Cozy Christmas Box' }, text: { ar: 'عملت الطلب في دقيقة واتبعتت رسالة واتساب فيها كل التفاصيل جاهزة، الدفع بإنستاباي كان سهل والتغليف يشرف جداً.', en: 'Checkout took a minute and generated a ready WhatsApp order with every detail. InstaPay transfer was smooth and the wrapping looked gorgeous.' } }
];

/* ---------- Safe Storage & Utilities ---------- */
let svgUid = 0;
function safeLoadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}
function safeGetStr(key, fallback) {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
}
function safeSetItem(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}
function getTodayLocalIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const state = {
  lang: safeGetStr('mabsoot_lang', 'ar') === 'en' ? 'en' : 'ar',
  theme: safeGetStr('mabsoot_theme', 'light') === 'dark' ? 'dark' : 'light',
  activeAccordion: 0, spotlightIdx: 0, reviewIdx: 0,
  activeCategory: 'all', activeOccasion: null, searchQuery: '', sortBy: 'default',
  finderRecipient: 'mom', finderBudget: '300to700', finderRan: false, lastCustomOccText: '',
  wishlist: safeLoadJson('mabsoot_wish', []),
  cart: safeLoadJson('mabsoot_cart', []),
  orders: safeLoadJson('mabsoot_orders', []),
  modalProductId: null,
  modalState: { wrap: false, surprise: false, day: 'tomorrow', customDate: '', slot: 'afternoon', cardText: '', customName: '', recName: '', recPhone: '' },
  lastOrderId: null, lastWaMessage: ''
};

const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || key;
const fmtPrice = (num) => `${Number(num).toLocaleString(state.lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US')} ${t('currency')}`;
const getCat = (id) => CATEGORIES.find((c) => c.id === id);
const getProd = (id) => PRODUCTS.find((p) => p.id === id);
const wrapYesLabel = () => state.lang === 'ar' ? `نعم (+${fmtPrice(STORE_CONFIG.wrapFee)})` : `Yes (+${fmtPrice(STORE_CONFIG.wrapFee)})`;
const escapeHtml = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const saveStorage = () => {
  safeSetItem('mabsoot_wish', JSON.stringify(state.wishlist));
  safeSetItem('mabsoot_cart', JSON.stringify(state.cart));
  safeSetItem('mabsoot_orders', JSON.stringify(state.orders));
};
const isVisible = (id) => { const el = document.getElementById(id); return el && !el.classList.contains('hidden'); };
function syncBodyScroll() {
  const anyOpen = ['productModal', 'ordersModal', 'waPreviewModal', 'wishlistModal'].some(isVisible) || document.getElementById('cartDrawer')?.classList.contains('open');
  document.body.style.overflow = anyOpen ? 'hidden' : '';
}
function showToast(msg) {
  const wrap = document.getElementById('toastContainer');
  if (!wrap) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .25s ease'; setTimeout(() => el.remove(), 260); }, 2400);
}

/* ---------- Vector Icons & Unique SVG Art ---------- */
function occasionIconSvg(type) {
  const icons = {
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>',
    star: '<path d="m12 2 2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/>',
    cake: '<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20M12 7v4M12 3v1"/>',
    ring: '<circle cx="12" cy="14" r="6"/><path d="M9 5h6l-3 3z"/>',
    flower: '<circle cx="12" cy="12" r="3"/><path d="M12 2a3 3 0 0 1 3 3c0 1.5-3 4-3 4s-3-2.5-3-4a3 3 0 0 1 3-3zm0 20a3 3 0 0 1-3-3c0-1.5 3-4 3-4s3 2.5 3 4a3 3 0 0 1-3 3zM2 12a3 3 0 0 1 3-3c1.5 0 4 3 4 3s-2.5 3-4 3a3 3 0 0 1-3-3zm20 0a3 3 0 0 1-3 3c-1.5 0-4-3-4-3s2.5-3 4-3a3 3 0 0 1 3 3z"/>',
    cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    rings: '<circle cx="9.5" cy="12" r="5"/><circle cx="14.5" cy="12" r="5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    spark: '<path d="M12 3l1.9 5.8h6.1l-4.9 3.6 1.9 5.8L12 14.6 7 18.2l1.9-5.8L4 8.8h6.1z"/>'
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icons[type] || icons.star}</svg>`;
}
const wishHeartSvg = () => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>';

function renderProductArt(kind, palette = ['#ece7f6', '#64537e', '#e2b340']) {
  const [bg, main, accent] = palette;
  const gid = `mab-g-${++svgUid}`;
  const shapes = {
    box: `<ellipse cx="160" cy="202" rx="76" ry="15" fill="${main}" opacity=".16"/><rect x="88" y="110" width="144" height="90" rx="14" fill="${main}"/><rect x="78" y="88" width="164" height="32" rx="10" fill="${main}" opacity=".88"/><rect x="148" y="88" width="24" height="112" fill="${accent}"/><rect x="78" y="99" width="164" height="12" fill="${accent}" opacity=".9"/><path d="M160 88 C134 52,102 68,128 88 Z" fill="none" stroke="${accent}" stroke-width="10" stroke-linejoin="round"/><path d="M160 88 C186 52,218 68,192 88 Z" fill="none" stroke="${accent}" stroke-width="10" stroke-linejoin="round"/><circle cx="160" cy="88" r="10" fill="${accent}"/>`,
    xmas: `<ellipse cx="160" cy="204" rx="78" ry="14" fill="${main}" opacity=".16"/><polygon points="160,36 106,122 214,122" fill="${main}"/><polygon points="160,76 92,164 228,164" fill="${main}" opacity=".9"/><rect x="148" y="164" width="24" height="34" rx="4" fill="#7c563a"/><circle cx="160" cy="36" r="10" fill="#e2b340"/><circle cx="140" cy="112" r="7" fill="${accent}"/><circle cx="182" cy="128" r="7" fill="#e2b340"/><circle cx="126" cy="148" r="7" fill="#e2b340"/><circle cx="186" cy="150" r="6" fill="${accent}"/>`,
    perfume: `<ellipse cx="160" cy="204" rx="56" ry="12" fill="${main}" opacity=".16"/><rect x="110" y="96" width="100" height="106" rx="22" fill="${main}" opacity=".92"/><rect x="122" y="114" width="76" height="58" rx="12" fill="#fff" opacity=".9"/><rect x="136" y="132" width="48" height="6" rx="3" fill="${main}" opacity=".7"/><rect x="142" y="146" width="36" height="5" rx="2.5" fill="${accent}"/><rect x="142" y="68" width="36" height="28" rx="5" fill="${accent}"/><rect x="132" y="46" width="56" height="24" rx="7" fill="${main}"/><circle cx="160" cy="58" r="4" fill="${accent}"/>`,
    lamp: `<ellipse cx="160" cy="204" rx="68" ry="12" fill="${main}" opacity=".16"/><circle cx="160" cy="112" r="64" fill="${accent}" opacity=".22"/><path d="M112 168 L112 96 A48 48 0 0 1 208 96 L208 168 Z" fill="#fff" opacity=".76" stroke="${accent}" stroke-width="4"/><path d="M160 116 C146 98,128 112,160 138 C192 112,174 98,160 116 Z" fill="${main}" opacity=".82"/><rect x="98" y="168" width="124" height="30" rx="10" fill="${main}"/><rect x="128" y="180" width="64" height="6" rx="3" fill="${accent}"/>`,
    candle: `<ellipse cx="160" cy="204" rx="58" ry="12" fill="${main}" opacity=".16"/><rect x="112" y="96" width="96" height="104" rx="18" fill="${main}" opacity=".9"/><ellipse cx="160" cy="96" rx="48" ry="12" fill="#fff" opacity=".85"/><rect x="157" y="76" width="6" height="20" rx="3" fill="#463854"/><path d="M160 40 C174 58,174 74,160 80 C146 74,146 58,160 40 Z" fill="${accent}"/><rect x="128" y="128" width="64" height="44" rx="10" fill="#fff" opacity=".92"/><rect x="138" y="142" width="44" height="5" rx="2.5" fill="${main}"/><rect x="145" y="154" width="30" height="4" rx="2" fill="${accent}"/>`,
    jewelry: `<ellipse cx="160" cy="202" rx="64" ry="12" fill="${main}" opacity=".15"/><rect x="96" y="120" width="128" height="78" rx="18" fill="${main}" opacity=".9"/><rect x="108" y="132" width="104" height="54" rx="12" fill="#fff" opacity=".22"/><circle cx="160" cy="108" r="40" fill="none" stroke="${accent}" stroke-width="8"/><polygon points="160,52 174,70 160,84 146,70" fill="${accent}"/><polygon points="160,58 168,70 160,77 152,70" fill="#fff" opacity=".85"/>`,
    bag: `<ellipse cx="160" cy="204" rx="70" ry="13" fill="${main}" opacity=".16"/><path d="M126 104 C126 56,194 56,194 104" fill="none" stroke="${main}" stroke-width="11" stroke-linecap="round"/><rect x="92" y="102" width="136" height="98" rx="20" fill="${main}"/><path d="M92 122 C132 148,188 148,228 122 L228 102 L92 102 Z" fill="#fff" opacity=".16"/><rect x="146" y="132" width="28" height="22" rx="6" fill="${accent}"/><circle cx="160" cy="143" r="4" fill="${main}"/>`,
    keychain: `<ellipse cx="160" cy="202" rx="54" ry="11" fill="${main}" opacity=".15"/><circle cx="160" cy="68" r="24" fill="none" stroke="${accent}" stroke-width="9"/><rect x="144" y="88" width="32" height="16" rx="5" fill="${accent}"/><rect x="130" y="100" width="60" height="94" rx="22" fill="${main}"/><rect x="142" y="114" width="36" height="66" rx="14" fill="none" stroke="${accent}" stroke-width="2.5" stroke-dasharray="4 4"/><circle cx="160" cy="147" r="7" fill="${accent}" opacity=".9"/>`,
    vase: `<ellipse cx="160" cy="206" rx="52" ry="11" fill="${main}" opacity=".16"/><path d="M158 108 L138 56 M162 108 L184 52 M160 108 L160 40" stroke="${accent}" stroke-width="5" stroke-linecap="round"/><circle cx="136" cy="54" r="10" fill="${accent}" opacity=".85"/><circle cx="184" cy="50" r="11" fill="#fff" opacity=".92"/><circle cx="160" cy="40" r="12" fill="${accent}"/><path d="M138 104 L182 104 L198 168 C202 190,186 204,160 204 C134 204,118 190,122 168 Z" fill="${main}"/><rect x="132" y="96" width="56" height="12" rx="6" fill="${main}" opacity=".9"/>`
  };
  return `<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${kind}"><defs><radialGradient id="${gid}" cx="30%" cy="20%" r="80%"><stop offset="0%" style="stop-color:#fff;stop-opacity:.72"/><stop offset="100%" style="stop-color:${bg};stop-opacity:1"/></radialGradient></defs><rect width="320" height="240" fill="url(#${gid})"/><circle cx="52" cy="44" r="28" fill="${accent}" opacity=".14"/><circle cx="272" cy="196" r="42" fill="${main}" opacity=".1"/>${shapes[kind] || shapes.box}</svg>`;
}

/* ---------- Theme & Language ---------- */
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  safeSetItem('mabsoot_theme', theme);
}
function applyLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  const pageKeyMap = {
    home: 'pageTitleHome',
    shop: 'pageTitleShop',
    occasions: 'pageTitleOccasions',
    finder: 'pageTitleFinder',
    wishlist: 'pageTitleWishlist',
    orders: 'pageTitleOrders'
  };
  const pageId = document.body?.dataset?.page || 'home';
  document.title = t(pageKeyMap[pageId] || 'pageTitle');
  safeSetItem('mabsoot_lang', lang);
  const langBtn = document.getElementById('langToggleText');
  if (langBtn) langBtn.textContent = lang === 'ar' ? 'EN' : 'عربي';
  const phoneEl = document.getElementById('custPhone');
  if (phoneEl) phoneEl.title = t('phonePatternTitle');

  document.querySelectorAll('[data-i18n]').forEach((el) => { if (I18N[lang][el.dataset.i18n]) el.textContent = I18N[lang][el.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { if (I18N[lang][el.dataset.i18nPlaceholder]) el.setAttribute('placeholder', I18N[lang][el.dataset.i18nPlaceholder]); });

  renderAll();
  if (state.finderRan) runGiftFinder();
  if (state.lastCustomOccText) renderCustomOccasionSuggestions(state.lastCustomOccText);
  if (isVisible('productModal') && state.modalProductId) renderProductModal();
  if (isVisible('ordersModal')) renderOrders();
  if (isVisible('wishlistModal')) renderWishlistModal();
  renderWishlistPage();
  if (isVisible('waPreviewModal') && state.lastOrderId) {
    const ord = state.orders.find((o) => o.id === state.lastOrderId);
    if (ord) {
      const msg = buildWhatsAppOrderMessage(ord);
      state.lastWaMessage = msg;
      const box = document.getElementById('waMessagePreview');
      const link = document.getElementById('waSendLink');
      if (box) box.textContent = msg;
      if (link) link.href = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    }
  }
}

/* ---------- Render Sections ---------- */
function renderStoryArt() {
  const el = document.getElementById('storyArtBox');
  if (el) el.innerHTML = renderProductArt('box', ['#fbf0df', '#64537e', '#e2b340']);
}
function renderAccordion() {
  const track = document.getElementById('accordionTrack');
  if (!track) return;
  const artMap = { perfumes: 'perfume', boxes: 'box', accessories: 'jewelry', bags: 'bag', decor: 'vase', custom: 'lamp' };
  track.innerHTML = CATEGORIES.map((cat, idx) => `
    <div class="acc-panel ${idx === state.activeAccordion ? 'active' : ''}" data-acc="${idx}" data-cat="${cat.id}" style="background:${cat.bg};">
      <div class="acc-top">
        <span class="acc-index">${cat.num}</span>
        <button type="button" class="acc-go" data-go-cat="${cat.id}" aria-label="${escapeHtml(cat.name[state.lang])}"><svg class="arrow-flip" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg></button>
      </div>
      <div class="acc-art">${renderProductArt(artMap[cat.id], [cat.artBg, cat.accent, '#e2b340'])}</div>
      <div class="acc-bottom"><h3 class="acc-title">${escapeHtml(cat.name[state.lang])}</h3><p class="acc-desc">${escapeHtml(cat.desc[state.lang])}</p></div>
    </div>`).join('');
  track.querySelectorAll('.acc-panel').forEach((panel) => {
    panel.addEventListener('click', (e) => {
      const idx = Number(panel.dataset.acc);
      if (e.target.closest('[data-go-cat]') || idx === state.activeAccordion) { selectCategoryAndScroll(panel.dataset.cat); return; }
      state.activeAccordion = idx;
      renderAccordion();
    });
  });
}

const getSpotlights = () => PRODUCTS.filter((p) => p.spotlight);
function renderSpotlight() {
  const list = getSpotlights();
  if (!list.length) return;
  if (!document.getElementById('spotlightImage')) return;
  const p = list[state.spotlightIdx % list.length];
  document.getElementById('spotlightImage').innerHTML = renderProductArt(p.art, p.palette);
  document.getElementById('spotlightTag').textContent = p.tag[state.lang];
  document.getElementById('spotlightTitle').textContent = p.name[state.lang];
  document.getElementById('spotlightDesc').textContent = p.desc[state.lang];
  document.getElementById('spotlightPrice').textContent = fmtPrice(p.price);
  document.getElementById('spotlightSpecs').innerHTML = `
    <li><span>${escapeHtml(t('pmSizeLabel'))} <strong>${escapeHtml(p.size[state.lang])}</strong></span><span class="spec-dot"></span></li>
    <li><span>${escapeHtml(t('pmMatLabel'))} <strong>${escapeHtml(p.material[state.lang])}</strong></span><span class="spec-dot"></span></li>`;
  document.getElementById('spotlightCounter').textContent = `${String(state.spotlightIdx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
  const dots = document.getElementById('spotlightDots');
  dots.innerHTML = list.map((_, i) => `<button type="button" class="s-dot ${i === state.spotlightIdx ? 'active' : ''}" data-sdot="${i}" aria-label="Slide ${i + 1}"></button>`).join('');
  dots.querySelectorAll('[data-sdot]').forEach((d) => d.addEventListener('click', () => { state.spotlightIdx = Number(d.dataset.sdot); renderSpotlight(); }));
  document.getElementById('spotlightDetailsBtn').onclick = () => openProductModal(p.id);
}

function renderOccasions() {
  const grid = document.getElementById('occasionsGrid');
  if (!grid) return;
  grid.innerHTML = OCCASIONS.map((o) => {
    const count = PRODUCTS.filter((p) => p.occasions.includes(o.id)).length;
    return `<button type="button" class="occasion-card" data-occ="${o.id}" style="background:${o.bg};"><span class="occ-icon">${occasionIconSvg(o.icon)}</span><h3>${escapeHtml(o.name[state.lang])}</h3><span>${count} ${escapeHtml(t('itemsCountSuffix'))}</span></button>`;
  }).join('');
  grid.querySelectorAll('.occasion-card').forEach((btn) => btn.addEventListener('click', () => {
    const occId = btn.dataset.occ;
    if (!document.getElementById('productsGrid')) {
      window.location.href = `shop.html?occ=${encodeURIComponent(occId)}`;
      return;
    }
    state.activeOccasion = occId; state.activeCategory = 'all';
    syncShopUrl();
    renderCategoryChips(); renderProducts();
    document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
  }));
}

function renderCategoryChips() {
  const wrap = document.getElementById('categoryChips');
  if (!wrap) return;
  wrap.innerHTML = [{ id: 'all', name: { ar: t('allLabel'), en: t('allLabel') } }, ...CATEGORIES].map((c) => `<button type="button" class="chip-btn ${state.activeCategory === c.id ? 'active' : ''}" data-chip="${c.id}">${escapeHtml(c.name[state.lang])}</button>`).join('');
  wrap.querySelectorAll('.chip-btn').forEach((btn) => btn.addEventListener('click', () => {
    state.activeCategory = btn.dataset.chip; state.activeOccasion = null;
    syncShopUrl();
    renderCategoryChips(); renderProducts();
  }));
}

function syncShopUrl() {
  if ((document.body?.dataset?.page || '') !== 'shop') return;
  try {
    const params = new URLSearchParams();
    if (state.activeCategory && state.activeCategory !== 'all') params.set('cat', state.activeCategory);
    if (state.activeOccasion) params.set('occ', state.activeOccasion);
    if (state.searchQuery.trim()) params.set('q', state.searchQuery.trim());
    const qs = params.toString();
    const newUrl = window.location.pathname + (qs ? `?${qs}` : '');
    window.history.replaceState({}, '', newUrl);
  } catch {}
}

function loadShopParamsFromUrl() {
  if ((document.body?.dataset?.page || '') !== 'shop') return;
  try {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('cat');
    const occ = params.get('occ');
    const q = params.get('q');
    if (cat && (cat === 'all' || CATEGORIES.some((c) => c.id === cat))) {
      state.activeCategory = cat;
      state.activeOccasion = null;
    }
    if (occ && OCCASIONS.some((o) => o.id === occ)) {
      state.activeOccasion = occ;
      state.activeCategory = 'all';
    }
    if (q) {
      state.searchQuery = q;
      const si = document.getElementById('searchInput');
      if (si) si.value = q;
      document.getElementById('clearSearchBtn')?.classList.toggle('hidden', !q);
    }
  } catch {}
}

function getFilteredProducts() {
  const q = state.searchQuery.trim().toLowerCase();
  const list = PRODUCTS.filter((p) => {
    if (state.activeCategory !== 'all' && p.category !== state.activeCategory) return false;
    if (state.activeOccasion && !p.occasions.includes(state.activeOccasion)) return false;
    if (!q) return true;
    const cat = getCat(p.category);
    const occNames = p.occasions.map((oid) => OCCASIONS.find((o) => o.id === oid)).filter(Boolean).map((o) => `${o.name.ar} ${o.name.en}`).join(' ');
    return `${p.name.ar} ${p.name.en} ${p.short.ar} ${p.short.en} ${cat?.name.ar || ''} ${cat?.name.en || ''} ${occNames}`.toLowerCase().includes(q);
  });
  if (state.sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
  if (state.sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
  return list;
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const countEl = document.getElementById('productsCount');
  const banner = document.getElementById('activeFilterBanner');
  const bannerText = document.getElementById('activeFilterText');
  if (!grid) return;
  const list = getFilteredProducts();
  if (countEl) countEl.textContent = `${list.length} ${t('itemsCountSuffix')}`;
  if (banner && bannerText) {
    if (state.activeOccasion) {
      const occ = OCCASIONS.find((o) => o.id === state.activeOccasion);
      bannerText.textContent = `${t('filterByOccPrefix')} ${occ ? occ.name[state.lang] : state.activeOccasion}`;
      banner.classList.remove('hidden');
    } else if (state.activeCategory !== 'all') {
      const cat = getCat(state.activeCategory);
      bannerText.textContent = `${t('filterByCatPrefix')} ${cat ? cat.name[state.lang] : state.activeCategory}`;
      banner.classList.remove('hidden');
    } else { banner.classList.add('hidden'); }
  }
  if (!list.length) { grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><p>${escapeHtml(t('emptyProducts'))}</p></div>`; return; }

  grid.innerHTML = list.map((p) => {
    const cat = getCat(p.category);
    const wished = state.wishlist.includes(p.id);
    return `
      <article class="product-card" data-tilt>
        <div class="product-media" data-open-prod="${p.id}">
          ${renderProductArt(p.art, p.palette)}
          <span class="prod-tag">${escapeHtml(p.tag[state.lang])}</span>
          <button type="button" class="wish-btn ${wished ? 'active' : ''}" data-wish="${p.id}" aria-label="Wishlist">${wishHeartSvg()}</button>
        </div>
        <div class="product-body">
          <span class="product-cat">${escapeHtml(cat ? cat.name[state.lang] : '')}</span>
          <h3 class="product-title" data-open-prod="${p.id}">${escapeHtml(p.name[state.lang])}</h3>
          <p class="product-short">${escapeHtml(p.short[state.lang])}</p>
          <div class="product-footer">
            <span class="product-price">${Number(p.price).toLocaleString(state.lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US')} <small>${t('currency')}</small></span>
            <button type="button" class="btn-3d btn-primary btn-card-add" data-open-prod="${p.id}">${escapeHtml(t('addQuick'))}</button>
          </div>
        </div>
      </article>`;
  }).join('');
  bindCardEvents(grid);
  bindTiltCards();
}

function renderMiniIdeaCard(p) {
  const wished = state.wishlist.includes(p.id);
  return `
    <div class="mini-idea-card" data-open-prod="${p.id}">
      <div class="mini-idea-thumb">${renderProductArt(p.art, p.palette)}</div>
      <div class="mini-idea-info"><h4>${escapeHtml(p.name[state.lang])}</h4><p>${escapeHtml(p.short[state.lang])}</p><span class="mini-idea-price">${escapeHtml(t('startingFrom'))} ${fmtPrice(p.price)}</span></div>
      <button type="button" class="mini-wish ${wished ? 'active' : ''}" data-wish="${p.id}" aria-label="Wishlist">${wishHeartSvg()}</button>
    </div>`;
}

function renderFinder() {
  const recWrap = document.getElementById('finderRecipients');
  const budWrap = document.getElementById('finderBudgets');
  const trendWrap = document.getElementById('trendingIdeasGrid');
  if (recWrap) {
    recWrap.innerHTML = RECIPIENTS.map((r) => `<button type="button" class="chip-btn ${state.finderRecipient === r.id ? 'active' : ''}" data-frec="${r.id}">${escapeHtml(r.label[state.lang])}</button>`).join('');
    recWrap.querySelectorAll('[data-frec]').forEach((b) => b.addEventListener('click', () => { state.finderRecipient = b.dataset.frec; renderFinder(); }));
  }
  if (budWrap) {
    budWrap.innerHTML = BUDGETS.map((b) => `<button type="button" class="chip-btn ${state.finderBudget === b.id ? 'active' : ''}" data-fbud="${b.id}">${escapeHtml(b.label[state.lang])}</button>`).join('');
    budWrap.querySelectorAll('[data-fbud]').forEach((b) => b.addEventListener('click', () => { state.finderBudget = b.dataset.fbud; renderFinder(); }));
  }
  if (trendWrap) {
    trendWrap.innerHTML = [PRODUCTS[2], PRODUCTS[0], PRODUCTS[3], PRODUCTS[1]].map(renderMiniIdeaCard).join('');
    bindCardEvents(trendWrap);
  }
}

function runGiftFinder() {
  state.finderRan = true;
  const wrap = document.getElementById('finderResults');
  if (!wrap) return;
  const budget = BUDGETS.find((b) => b.id === state.finderBudget) || BUDGETS[1];
  let matches = PRODUCTS.filter((p) => p.recipients.includes(state.finderRecipient) && p.price >= budget.min && p.price <= budget.max);
  let note = `${t('finderMatchPrefix')} ${matches.length} ${t('finderMatchSuffix')}`;
  if (!matches.length) {
    matches = PRODUCTS.filter((p) => p.price >= budget.min && p.price <= budget.max).slice(0, 3);
    if (!matches.length) matches = PRODUCTS.slice(0, 3);
    note = t('finderFallback');
  }
  wrap.innerHTML = `<p class="finder-result-note">${escapeHtml(note)}</p>` + matches.slice(0, 4).map(renderMiniIdeaCard).join('');
  bindCardEvents(wrap);
}

function renderReviews() {
  const card = document.getElementById('reviewsCard');
  if (!card) return;
  const rev = REVIEWS[state.reviewIdx % REVIEWS.length];
  const starSvg = '<svg viewBox="0 0 24 24"><path d="m12 2 2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>';
  card.innerHTML = `
    <div class="reviewer-avatar">${escapeHtml(rev.initials)}</div>
    <div>
      <svg class="review-quote-mark" viewBox="0 0 24 24" fill="currentColor"><path d="M9.98 3v7.39c0 5.7-3.73 9.42-8.98 10.61l-.99-2.16c2.44-.92 3.99-3.2 4.19-5.84H0V3h9.98zm14.02 0v7.39c0 5.7-3.73 9.42-8.98 10.61l-.99-2.16c2.44-.92 3.99-3.2 4.19-5.84H14V3h10z"/></svg>
      <p class="review-text">${escapeHtml(rev.text[state.lang])}</p>
      <div class="review-meta">
        <div><div class="review-author">${escapeHtml(rev.author[state.lang])}</div><div class="review-tag">${escapeHtml(rev.tag[state.lang])}</div></div>
        <div class="review-stars" aria-label="5 stars">${starSvg.repeat(5)}</div>
      </div>
    </div>`;
  document.getElementById('reviewsCounter').textContent = `${String(state.reviewIdx + 1).padStart(2, '0')} / ${String(REVIEWS.length).padStart(2, '0')}`;
  const dots = document.getElementById('reviewsDots');
  dots.innerHTML = REVIEWS.map((_, i) => `<button type="button" class="s-dot ${i === state.reviewIdx ? 'active' : ''}" data-rdot="${i}" aria-label="Review ${i + 1}"></button>`).join('');
  dots.querySelectorAll('[data-rdot]').forEach((d) => d.addEventListener('click', () => { state.reviewIdx = Number(d.dataset.rdot); renderReviews(); }));
}

/* ---------- Wishlist & Card Events ---------- */
function toggleWishlist(prodId) {
  const idx = state.wishlist.indexOf(prodId);
  if (idx >= 0) { state.wishlist.splice(idx, 1); showToast(t('toastFavOff')); }
  else { state.wishlist.push(prodId); showToast(t('toastFavOn')); }
  saveStorage();
  updateBadges();
  renderProducts();
  renderFinder();
  if (state.finderRan) runGiftFinder();
  if (state.lastCustomOccText) renderCustomOccasionSuggestions(state.lastCustomOccText);
  if (isVisible('wishlistModal')) renderWishlistModal();
  renderWishlistPage();
}

function renderWishlistModal() {
  const listEl = document.getElementById('wishlistList');
  if (!listEl) return;
  const items = state.wishlist.map(getProd).filter(Boolean);
  if (!items.length) {
    listEl.innerHTML = `<div class="empty-state">${wishHeartSvg()}<h4 style="color:var(--text);margin-bottom:.35rem;">${escapeHtml(t('emptyWishTitle'))}</h4><p>${escapeHtml(t('emptyWishDesc'))}</p></div>`;
    return;
  }
  listEl.innerHTML = items.map(renderMiniIdeaCard).join('');
  bindCardEvents(listEl);
}
function openWishlistModal() { renderWishlistModal(); document.getElementById('wishlistModal')?.classList.remove('hidden'); syncBodyScroll(); }
function closeWishlistModal() { document.getElementById('wishlistModal')?.classList.add('hidden'); syncBodyScroll(); }

function bindCardEvents(container) {
  container.querySelectorAll('[data-wish]').forEach((btn) => btn.addEventListener('click', (e) => { e.stopPropagation(); toggleWishlist(btn.dataset.wish); }));
  container.querySelectorAll('[data-open-prod]').forEach((el) => el.addEventListener('click', (e) => {
    if (e.target.closest('[data-wish]')) return;
    if (isVisible('wishlistModal')) closeWishlistModal();
    openProductModal(el.dataset.openProd);
  }));
}
function selectCategoryAndScroll(catId) {
  const pageId = document.body?.dataset?.page || 'home';
  if (pageId !== 'shop' || !document.getElementById('productsGrid')) {
    window.location.href = `shop.html?cat=${encodeURIComponent(catId)}`;
    return;
  }
  state.activeCategory = catId; state.activeOccasion = null;
  syncShopUrl();
  renderCategoryChips(); renderProducts();
  document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
}

/* ---------- Product Detail Modal ---------- */
function openProductModal(prodId) {
  const prod = getProd(prodId);
  if (!prod) return;
  state.modalProductId = prod.id;
  state.modalState = { wrap: false, surprise: false, day: 'tomorrow', customDate: '', slot: 'afternoon', cardText: '', customName: '', recName: '', recPhone: '' };
  renderProductModal();
  document.getElementById('productModal')?.classList.remove('hidden');
  syncBodyScroll();
}
function closeProductModal() { document.getElementById('productModal')?.classList.add('hidden'); syncBodyScroll(); }
const getModalComputedPrice = (prod) => prod.price + (state.modalState.wrap ? STORE_CONFIG.wrapFee : 0);
function getDeliverySummary(opts) {
  const dayMap = { today: t('pmDayToday'), tomorrow: t('pmDayTomorrow'), pick: opts.customDate || t('pmDayPick') };
  const slotMap = { morning: t('pmSlotMorning'), afternoon: t('pmSlotAfternoon'), evening: t('pmSlotEvening') };
  return `${dayMap[opts.day] || opts.day} • ${slotMap[opts.slot] || opts.slot}`;
}

function renderProductModal() {
  const body = document.getElementById('productModalBody');
  const prod = getProd(state.modalProductId);
  if (!body || !prod) return;
  const ms = state.modalState;
  const total = getModalComputedPrice(prod);
  const todayIso = getTodayLocalIso();
  const wrapDesc = `${t('pmWrapDescPrefix')} (+${fmtPrice(STORE_CONFIG.wrapFee)})`;

  body.innerHTML = `
    <div class="pm-grid">
      <div class="pm-image">${renderProductArt(prod.art, prod.palette)}</div>
      <div>
        <div class="pm-head">
          <div><h3 class="pm-title">${escapeHtml(prod.name[state.lang])}</h3><span style="font-size:.82rem;color:var(--text-muted);font-weight:700;">${escapeHtml(t('pmFromLabel'))}</span></div>
          <span class="pm-price" id="pmDynamicPrice">${fmtPrice(total)}</span>
        </div>
        <p class="pm-desc">${escapeHtml(prod.desc[state.lang])}</p>
        <div class="pm-meta"><span>${escapeHtml(t('pmSizeLabel'))} ${escapeHtml(prod.size[state.lang])}</span><span>${escapeHtml(t('pmMatLabel'))} ${escapeHtml(prod.material[state.lang])}</span></div>
        ${prod.category === 'custom' ? `<div class="pm-field"><label for="pmCustomName">${escapeHtml(t('pmCustomNameLabel'))}</label><input type="text" id="pmCustomName" value="${escapeHtml(ms.customName)}" placeholder="${escapeHtml(t('pmCustomNamePh'))}" /></div>` : ''}
        <div class="pm-field"><label for="pmCardText">${escapeHtml(t('pmCardLabel'))}</label><textarea id="pmCardText" rows="2" placeholder="${escapeHtml(t('pmCardPh'))}">${escapeHtml(ms.cardText)}</textarea></div>
        <div class="toggle-row">
          <div class="toggle-text"><strong>${escapeHtml(t('pmWrapTitle'))}</strong><span>${escapeHtml(wrapDesc)}</span></div>
          <label class="switch"><input type="checkbox" id="pmWrapToggle" ${ms.wrap ? 'checked' : ''} /><span class="switch-slider"></span></label>
        </div>
        <div class="pm-field">
          <label>${escapeHtml(t('pmDeliveryLabel'))}</label>
          <div class="pm-pills" id="pmDayPills">
            <button type="button" class="pm-pill ${ms.day === 'today' ? 'active' : ''}" data-day="today">${escapeHtml(t('pmDayToday'))}</button>
            <button type="button" class="pm-pill ${ms.day === 'tomorrow' ? 'active' : ''}" data-day="tomorrow">${escapeHtml(t('pmDayTomorrow'))}</button>
            <button type="button" class="pm-pill ${ms.day === 'pick' ? 'active' : ''}" data-day="pick">${escapeHtml(t('pmDayPick'))}</button>
          </div>
          <input type="date" id="pmCustomDate" min="${todayIso}" class="${ms.day === 'pick' ? '' : 'hidden'}" value="${escapeHtml(ms.customDate)}" style="margin-bottom:.55rem;" />
          <div class="pm-pills" id="pmSlotPills">
            <button type="button" class="pm-pill ${ms.slot === 'morning' ? 'active' : ''}" data-slot="morning">${escapeHtml(t('pmSlotMorning'))}</button>
            <button type="button" class="pm-pill ${ms.slot === 'afternoon' ? 'active' : ''}" data-slot="afternoon">${escapeHtml(t('pmSlotAfternoon'))}</button>
            <button type="button" class="pm-pill ${ms.slot === 'evening' ? 'active' : ''}" data-slot="evening">${escapeHtml(t('pmSlotEvening'))}</button>
          </div>
        </div>
        <div class="toggle-row">
          <div class="toggle-text"><strong>${escapeHtml(t('pmSurpriseTitle'))}</strong><span>${escapeHtml(t('pmSurpriseDesc'))}</span></div>
          <label class="switch"><input type="checkbox" id="pmSurpriseToggle" ${ms.surprise ? 'checked' : ''} /><span class="switch-slider"></span></label>
        </div>
        <div class="surprise-box ${ms.surprise ? '' : 'hidden'}" id="pmSurpriseFields">
          <div class="field-row">
            <input type="text" id="pmRecName" value="${escapeHtml(ms.recName)}" placeholder="${escapeHtml(t('pmRecNamePh'))}" />
            <input type="tel" id="pmRecPhone" dir="ltr" value="${escapeHtml(ms.recPhone)}" placeholder="${escapeHtml(t('pmRecPhonePh'))}" />
          </div>
        </div>
        <button type="button" class="btn-3d btn-primary btn-full btn-lg" id="pmAddCartBtn">${escapeHtml(t('pmAddToCart'))} • <span id="pmBtnPrice">${fmtPrice(total)}</span></button>
        <p class="pm-foot-note">${escapeHtml(t('pmFootNote'))}</p>
      </div>
    </div>`;

  document.getElementById('pmCustomName')?.addEventListener('input', (e) => { ms.customName = e.target.value; });
  document.getElementById('pmCardText')?.addEventListener('input', (e) => { ms.cardText = e.target.value; });
  document.getElementById('pmWrapToggle')?.addEventListener('change', (e) => {
    ms.wrap = e.target.checked;
    const pStr = fmtPrice(getModalComputedPrice(prod));
    document.getElementById('pmDynamicPrice').textContent = pStr;
    document.getElementById('pmBtnPrice').textContent = pStr;
  });
  document.getElementById('pmSurpriseToggle')?.addEventListener('change', (e) => {
    ms.surprise = e.target.checked;
    document.getElementById('pmSurpriseFields')?.classList.toggle('hidden', !ms.surprise);
  });
  document.getElementById('pmRecName')?.addEventListener('input', (e) => { ms.recName = e.target.value; });
  document.getElementById('pmRecPhone')?.addEventListener('input', (e) => { ms.recPhone = e.target.value; });
  document.querySelectorAll('#pmDayPills .pm-pill').forEach((btn) => btn.addEventListener('click', () => {
    ms.day = btn.dataset.day;
    document.querySelectorAll('#pmDayPills .pm-pill').forEach((b) => b.classList.toggle('active', b === btn));
    document.getElementById('pmCustomDate')?.classList.toggle('hidden', ms.day !== 'pick');
  }));
  document.getElementById('pmCustomDate')?.addEventListener('change', (e) => { ms.customDate = e.target.value; });
  document.querySelectorAll('#pmSlotPills .pm-pill').forEach((btn) => btn.addEventListener('click', () => {
    ms.slot = btn.dataset.slot;
    document.querySelectorAll('#pmSlotPills .pm-pill').forEach((b) => b.classList.toggle('active', b === btn));
  }));
  document.getElementById('pmAddCartBtn')?.addEventListener('click', () => {
    if (ms.day === 'pick' && (!ms.customDate || ms.customDate < todayIso)) {
      showToast(t('pmPickDateWarn'));
      document.getElementById('pmCustomDate')?.focus();
      return;
    }
    addItemToCart(prod, { ...ms });
    closeProductModal();
    openCartDrawer();
  });
}

/* ---------- Cart & Badges ---------- */
function addItemToCart(prod, options) {
  state.cart.push({ cartId: `c_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, productId: prod.id, qty: 1, unitPrice: prod.price + (options.wrap ? STORE_CONFIG.wrapFee : 0), options });
  saveStorage(); updateBadges(); renderCart(); showToast(t('toastAdded'));
}
function updateBadges() {
  const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
  ['headerCartCount', 'mobileCartBadge'].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = String(totalQty); });
  const ordCount = state.orders.length;
  ['ordersCountBadge', 'mobileOrdersBadge'].forEach((id) => { const el = document.getElementById(id); if (!el) return; el.textContent = String(ordCount); el.classList.toggle('hidden', ordCount === 0); });
  const wBadge = document.getElementById('wishCountBadge');
  if (wBadge) { wBadge.textContent = String(state.wishlist.length); wBadge.classList.toggle('hidden', state.wishlist.length === 0); }
}
function openCartDrawer() { document.getElementById('cartDrawer')?.classList.add('open'); document.getElementById('cartBackdrop')?.classList.remove('hidden'); renderCart(); syncBodyScroll(); }
function closeCartDrawer() { document.getElementById('cartDrawer')?.classList.remove('open'); document.getElementById('cartBackdrop')?.classList.add('hidden'); syncBodyScroll(); }

function renderCart() {
  const listEl = document.getElementById('cartItemsList');
  const formEl = document.getElementById('cartCheckoutForm');
  if (!listEl || !formEl) return;
  const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartHeaderSubtitle').textContent = `${totalQty} ${t('cartItemsLabel')}`;
  document.getElementById('surpriseAddrHint')?.classList.toggle('hidden', !state.cart.some((i) => i.options?.surprise));

  if (!state.cart.length) {
    listEl.innerHTML = `<div class="empty-state"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg><h4 style="margin-bottom:.35rem;color:var(--text);">${escapeHtml(t('emptyCartTitle'))}</h4><p>${escapeHtml(t('emptyCartDesc'))}</p></div>`;
    formEl.classList.add('hidden');
    return;
  }
  formEl.classList.remove('hidden');
  listEl.innerHTML = state.cart.map((item) => {
    const prod = getProd(item.productId);
    if (!prod) return '';
    const opt = item.options;
    const meta = [`${t('pmDeliveryLabel')}: ${getDeliverySummary(opt)}`, opt.wrap ? wrapYesLabel() : t('wrapNo'), opt.customName ? `${t('pmCustomNameLabel')}: ${opt.customName}` : '', opt.cardText ? `${t('pmCardLabel')}: "${opt.cardText}"` : '', opt.surprise ? `${t('surpriseYes')}${opt.recName ? ` (${opt.recName})` : ''}` : ''].filter(Boolean).map(escapeHtml).join(' • ');
    return `
      <div class="cart-item">
        <div class="cart-item-thumb">${renderProductArt(prod.art, prod.palette)}</div>
        <div class="cart-item-main">
          <div class="cart-item-top"><span class="cart-item-title">${escapeHtml(prod.name[state.lang])}</span><button type="button" class="cart-remove" data-remove-cart="${item.cartId}">${escapeHtml(t('removeLabel'))}</button></div>
          <div class="cart-item-meta">${meta}</div>
          <div class="cart-item-bottom">
            <div class="qty-ctrl"><button type="button" data-qty-minus="${item.cartId}">-</button><span>${item.qty}</span><button type="button" data-qty-plus="${item.cartId}">+</button></div>
            <strong>${fmtPrice(item.unitPrice * item.qty)}</strong>
          </div>
        </div>
      </div>`;
  }).join('');

  listEl.querySelectorAll('[data-remove-cart]').forEach((b) => b.addEventListener('click', () => { state.cart = state.cart.filter((i) => i.cartId !== b.dataset.removeCart); saveStorage(); updateBadges(); renderCart(); }));
  listEl.querySelectorAll('[data-qty-minus]').forEach((b) => b.addEventListener('click', () => {
    const it = state.cart.find((i) => i.cartId === b.dataset.qtyMinus); if (!it) return;
    it.qty -= 1; if (it.qty <= 0) state.cart = state.cart.filter((i) => i.cartId !== it.cartId);
    saveStorage(); updateBadges(); renderCart();
  }));
  listEl.querySelectorAll('[data-qty-plus]').forEach((b) => b.addEventListener('click', () => {
    const it = state.cart.find((i) => i.cartId === b.dataset.qtyPlus); if (!it) return;
    it.qty += 1; saveStorage(); updateBadges(); renderCart();
  }));

  const subtotal = state.cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  document.getElementById('cartSummary').innerHTML = `
    <div class="summary-row"><span>${escapeHtml(t('subtotalLabel'))}</span><strong>${fmtPrice(subtotal)}</strong></div>
    <div class="summary-row"><span>${escapeHtml(t('shippingLabel'))}</span><strong>${fmtPrice(STORE_CONFIG.shippingFee)}</strong></div>
    <div class="summary-row total"><span>${escapeHtml(t('totalLabel'))}</span><span>${fmtPrice(subtotal + STORE_CONFIG.shippingFee)}</span></div>
    <p class="summary-note">${escapeHtml(t('shippingNote'))}</p>`;
}

/* ---------- Payment & WhatsApp Checkout ---------- */
function syncPaymentUI() {
  const checked = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'cod';
  document.querySelectorAll('#paymentOptions .pay-card').forEach((l) => l.classList.toggle('active', l.querySelector('input')?.value === checked));
  const box = document.getElementById('paymentTransferInfo');
  if (!box) return;
  if (checked === 'instapay' || checked === 'vodafone') {
    box.classList.remove('hidden');
    document.getElementById('paymentTransferNote').textContent = checked === 'instapay' ? t('instapayNote') : t('vfcNote');
    document.getElementById('paymentNumText').textContent = STORE_CONFIG.transferNumber;
  } else { box.classList.add('hidden'); }
}

function buildWhatsAppOrderMessage(order) {
  const isAr = state.lang === 'ar';
  const payLabels = { cod: isAr ? 'الدفع عند الاستلام' : 'Cash on Delivery', instapay: 'InstaPay', vodafone: isAr ? 'فودافون كاش' : 'Vodafone Cash' };
  const itemsText = order.items.map((item, idx) => {
    const o = item.options || {};
    const title = getProd(item.productId)?.name[state.lang] || item.name;
    return [
      `${idx + 1}) ${title} × ${item.qty} (${fmtPrice(item.unitPrice * item.qty)})`,
      o.customName ? `   - ${isAr ? 'الاسم/الحفر' : 'Engraving'}: ${o.customName}` : null,
      `   - ${isAr ? 'التغليف' : 'Wrapping'}: ${o.wrap ? (isAr ? `تغليف هدية فاخر (+${fmtPrice(STORE_CONFIG.wrapFee)})` : `Premium wrap (+${fmtPrice(STORE_CONFIG.wrapFee)})`) : (isAr ? 'بدون تغليف إضافي' : 'Standard')}`,
      `   - ${isAr ? 'الكارت المكتوب' : 'Gift card'}: ${o.cardText ? `"${o.cardText}"` : (isAr ? 'بدون رسالة' : 'None')}`,
      `   - ${isAr ? 'ميعاد التوصيل' : 'Delivery slot'}: ${getDeliverySummary(o)}`,
      `   - ${isAr ? 'توصيل مفاجأة' : 'Surprise delivery'}: ${o.surprise ? (isAr ? `نعم (إخفاء السعر)${o.recName ? ` — المستلم: ${o.recName}` : ''}${o.recPhone ? ` (${o.recPhone})` : ''}` : `Yes (hide price)${o.recName ? ` — To: ${o.recName}` : ''}${o.recPhone ? ` (${o.recPhone})` : ''}`) : (isAr ? 'لا' : 'No')}`
    ].filter(Boolean).join('\n');
  }).join('\n\n');

  return (isAr ? [
    `طلب جديد من متجر مبسوط Mabsoot`, `رقم الطلب: ${order.id}`, `------------------------`, `تفاصيل الهدايا:`, itemsText,
    `------------------------`, `العميل: ${order.customerName}`, `الموبايل: ${order.customerPhone}`, `العنوان: ${order.customerAddress}`,
    `طريقة الدفع: ${payLabels[order.paymentMethod] || order.paymentMethod}`, order.notes ? `ملاحظات: ${order.notes}` : null,
    `------------------------`, `إجمالي الهدايا والتغليف: ${fmtPrice(order.subtotal)}`, `مصاريف التوصيل (تقديرية): ${fmtPrice(order.shipping)}`, `الإجمالي الكلي: ${fmtPrice(order.total)}`
  ] : [
    `New Order from Mabsoot Gifts`, `Order ID: ${order.id}`, `------------------------`, `Gift Details:`, itemsText,
    `------------------------`, `Customer: ${order.customerName}`, `Phone: ${order.customerPhone}`, `Address: ${order.customerAddress}`,
    `Payment: ${payLabels[order.paymentMethod] || order.paymentMethod}`, order.notes ? `Notes: ${order.notes}` : null,
    `------------------------`, `Subtotal: ${fmtPrice(order.subtotal)}`, `Delivery (est.): ${fmtPrice(order.shipping)}`, `Grand Total: ${fmtPrice(order.total)}`
  ]).filter(Boolean).join('\n');
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  if (!state.cart.length) { showToast(t('toastCartNeedItem')); return; }
  const customerName = document.getElementById('custName').value.trim();
  const customerPhone = document.getElementById('custPhone').value.trim();
  const customerAddress = document.getElementById('custAddress').value.trim();
  const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'cod';
  const notes = document.getElementById('custNotes').value.trim();
  const subtotal = state.cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const order = {
    id: `MB-${String(Date.now()).slice(-6)}`,
    createdAt: new Date().toLocaleString(state.lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US'),
    customerName, customerPhone, customerAddress, paymentMethod, notes,
    subtotal, shipping: STORE_CONFIG.shippingFee, total: subtotal + STORE_CONFIG.shippingFee,
    items: state.cart.map((ci) => ({ productId: ci.productId, name: getProd(ci.productId)?.name[state.lang] || ci.productId, qty: ci.qty, unitPrice: ci.unitPrice, options: { ...ci.options } }))
  };
  order.waMessage = buildWhatsAppOrderMessage(order);
  state.lastOrderId = order.id;
  state.orders.unshift(order);
  state.cart = [];
  saveStorage(); updateBadges(); closeCartDrawer();
  e.target.reset(); syncPaymentUI();
  renderOrdersPage();
  openWaPreview(order.waMessage);
}

function openWaPreview(msg) {
  state.lastWaMessage = msg;
  document.getElementById('waMessagePreview').textContent = msg;
  document.getElementById('waSendLink').href = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  document.getElementById('waPreviewModal')?.classList.remove('hidden');
  syncBodyScroll();
}
function closeWaPreview() { document.getElementById('waPreviewModal')?.classList.add('hidden'); syncBodyScroll(); }

/* ---------- Orders Modal ---------- */
function openOrdersModal() { renderOrders(); document.getElementById('ordersModal')?.classList.remove('hidden'); syncBodyScroll(); }
function closeOrdersModal() { document.getElementById('ordersModal')?.classList.add('hidden'); syncBodyScroll(); }
function renderOrders() {
  const listEl = document.getElementById('ordersList');
  if (!listEl) return;
  if (!state.orders.length) {
    listEl.innerHTML = `<div class="empty-state"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/></svg><h4 style="color:var(--text);margin-bottom:.35rem;">${escapeHtml(t('emptyOrdersTitle'))}</h4><p>${escapeHtml(t('emptyOrdersDesc'))}</p></div>`;
    return;
  }
  const payNames = { cod: t('payCod'), instapay: t('payInstapay'), vodafone: t('payVodafone') };
  listEl.innerHTML = state.orders.map((ord) => {
    const msg = buildWhatsAppOrderMessage(ord);
    return `
      <div class="order-card">
        <div class="order-top"><span class="order-id">${escapeHtml(ord.id)}</span><span class="order-status">${escapeHtml(t('orderStatusNew'))}</span></div>
        <div class="order-meta">${escapeHtml(ord.createdAt)} • ${escapeHtml(payNames[ord.paymentMethod] || ord.paymentMethod)} • ${escapeHtml(ord.customerAddress)}</div>
        <div class="order-items-text">${ord.items.map((i) => `${escapeHtml(getProd(i.productId)?.name[state.lang] || i.name)} × ${i.qty}`).join(' | ')}</div>
        <div class="order-foot"><strong>${fmtPrice(ord.total)}</strong><a class="btn-3d btn-whatsapp" style="padding:.45rem .95rem;font-size:.82rem;" target="_blank" rel="noopener noreferrer" href="https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}">${escapeHtml(t('orderResendWa'))}</a></div>
      </div>`;
  }).join('');
}

/* ---------- Custom Occasion Matcher ---------- */
function renderCustomOccasionSuggestions(text) {
  const out = document.getElementById('customOccasionResult');
  if (!out || !text) return;
  const low = text.toLowerCase();
  let picks = [PRODUCTS[0], PRODUCTS[3], PRODUCTS[4]];
  if (/حب|فالنتين|زواج|خطوب|ذكرى|صلح|اعتذار|valentine|anniv|love|apology|wedding|ring/.test(low)) picks = [PRODUCTS[0], PRODUCTS[3], PRODUCTS[9]];
  else if (/كريسماس|رأس السنة|شتاء|سنة جديدة|christmas|new year|xmas/.test(low)) picks = [PRODUCTS[1], PRODUCTS[4], PRODUCTS[2]];
  else if (/ترقي|شغل|مدير|زميل|مكتب|promo|work|job|office|colleague/.test(low)) picks = [PRODUCTS[7], PRODUCTS[4], PRODUCTS[11]];
  else if (/تخرج|نجاح|سفر|عودة|grad|travel|success/.test(low)) picks = [PRODUCTS[11], PRODUCTS[5], PRODUCTS[3]];
  else if (/أم|ماما|ست الحبايب|mom|mother/.test(low)) picks = [PRODUCTS[8], PRODUCTS[6], PRODUCTS[10]];

  out.classList.remove('hidden');
  out.innerHTML = `<p style="font-weight:800;margin-bottom:.8rem;">${escapeHtml(t('customOccReply'))} <span style="color:var(--primary);">${escapeHtml(text)}</span></p><div style="display:grid;gap:.75rem;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));">${picks.map(renderMiniIdeaCard).join('')}</div>`;
  bindCardEvents(out);
}
function handleCustomOccasion(e) {
  e.preventDefault();
  const text = document.getElementById('customOccasionInput')?.value.trim();
  if (!text) return;
  state.lastCustomOccText = text;
  renderCustomOccasionSuggestions(text);
}

/* ---------- 3D Tilt & Clipboard ---------- */
function bindTiltCards() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll('[data-tilt]').forEach((el) => {
    if (el.dataset.tiltBound) return;
    el.dataset.tiltBound = '1';
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(1000px) rotateX(${(-y * 2.2).toFixed(2)}deg) rotateY(${(x * 2.2).toFixed(2)}deg) translateY(-2px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}
function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text; document.body.appendChild(ta); ta.select();
  document.execCommand('copy'); ta.remove(); showToast(t('toastCopied'));
}
function copyText(text) {
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(() => showToast(t('toastCopied'))).catch(() => fallbackCopy(text));
  else fallbackCopy(text);
}


/* ---------- Dedicated Pages: Wishlist & Orders ---------- */
function renderWishlistPage() {
  const grid = document.getElementById('wishlistPageGrid');
  const countEl = document.getElementById('wishlistPageCount');
  if (!grid) return;
  const items = state.wishlist.map(getProd).filter(Boolean);
  if (countEl) countEl.textContent = `${items.length} ${t('wishCountSuffix')}`;
  if (!items.length) {
    grid.innerHTML = `<div class="empty-page-card">${wishHeartSvg()}<h3 style="margin-bottom:.4rem;">${escapeHtml(t('emptyWishTitle'))}</h3><p style="color:var(--text-muted);">${escapeHtml(t('emptyWishDesc'))}</p><a href="shop.html" class="btn-3d btn-primary">${escapeHtml(t('viewAllShopBtn'))}</a></div>`;
    return;
  }
  grid.innerHTML = items.map((p) => {
    const cat = getCat(p.category);
    return `
      <article class="product-card" data-tilt>
        <div class="product-media" data-open-prod="${p.id}">
          ${renderProductArt(p.art, p.palette)}
          <span class="prod-tag">${escapeHtml(p.tag[state.lang])}</span>
          <button type="button" class="wish-btn active" data-wish="${p.id}" aria-label="Wishlist">${wishHeartSvg()}</button>
        </div>
        <div class="product-body">
          <span class="product-cat">${escapeHtml(cat ? cat.name[state.lang] : '')}</span>
          <h3 class="product-title" data-open-prod="${p.id}">${escapeHtml(p.name[state.lang])}</h3>
          <p class="product-short">${escapeHtml(p.short[state.lang])}</p>
          <div class="product-footer">
            <span class="product-price">${Number(p.price).toLocaleString(state.lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US')} <small>${t('currency')}</small></span>
            <button type="button" class="btn-3d btn-primary btn-card-add" data-open-prod="${p.id}">${escapeHtml(t('addQuick'))}</button>
          </div>
        </div>
      </article>`;
  }).join('');
  bindCardEvents(grid);
  bindTiltCards();
}

function renderOrdersPage() {
  const grid = document.getElementById('ordersPageGrid');
  const countEl = document.getElementById('ordersPageCount');
  const clearBtn = document.getElementById('clearOrdersBtn');
  if (!grid) return;
  if (countEl) countEl.textContent = `${state.orders.length} ${t('ordersCountSuffix')}`;
  if (clearBtn) clearBtn.classList.toggle('hidden', state.orders.length === 0);
  if (!state.orders.length) {
    grid.innerHTML = `<div class="empty-page-card"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:48px;height:48px;margin:0 auto .85rem;opacity:.5;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/></svg><h3 style="margin-bottom:.4rem;">${escapeHtml(t('emptyOrdersTitle'))}</h3><p style="color:var(--text-muted);">${escapeHtml(t('emptyOrdersDesc'))}</p><a href="shop.html" class="btn-3d btn-primary">${escapeHtml(t('viewAllShopBtn'))}</a></div>`;
    return;
  }
  const payNames = { cod: t('payCod'), instapay: t('payInstapay'), vodafone: t('payVodafone') };
  grid.innerHTML = state.orders.map((ord) => {
    const msg = buildWhatsAppOrderMessage(ord);
    return `
      <article class="order-card">
        <div class="order-top"><span class="order-id">${escapeHtml(ord.id)}</span><span class="order-status">${escapeHtml(t('orderStatusNew'))}</span></div>
        <div class="order-meta">${escapeHtml(ord.createdAt)} • ${escapeHtml(payNames[ord.paymentMethod] || ord.paymentMethod)} • ${escapeHtml(ord.customerAddress)}</div>
        <div class="order-items-text">${ord.items.map((i) => `${escapeHtml(getProd(i.productId)?.name[state.lang] || i.name)} × ${i.qty}`).join(' | ')}</div>
        <div class="order-foot"><strong>${fmtPrice(ord.total)}</strong><a class="btn-3d btn-whatsapp" style="padding:.45rem .95rem;font-size:.82rem;" target="_blank" rel="noopener noreferrer" href="https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}">${escapeHtml(t('orderResendWa'))}</a></div>
      </article>`;
  }).join('');
}

function updateActiveNav() {
  const pageId = document.body?.dataset?.page || 'home';
  document.querySelectorAll('[data-nav-page]').forEach((el) => {
    el.classList.toggle('active', el.dataset.navPage === pageId);
  });
}

/* ---------- Render All & Init ---------- */
function renderAll() {
  updateActiveNav();
  renderStoryArt(); renderAccordion(); renderSpotlight(); renderOccasions();
  renderCategoryChips(); renderProducts(); renderFinder(); renderReviews();
  renderWishlistPage(); renderOrdersPage();
  renderCart(); syncPaymentUI(); updateBadges(); bindTiltCards();
}

function init() {
  loadShopParamsFromUrl();
  applyTheme(state.theme);
  applyLanguage(state.lang);

  document.getElementById('themeToggle')?.addEventListener('click', () => applyTheme(state.theme === 'dark' ? 'light' : 'dark'));
  document.getElementById('langToggle')?.addEventListener('click', () => applyLanguage(state.lang === 'ar' ? 'en' : 'ar'));

  const searchInput = document.getElementById('searchInput');
  const clearBtn = document.getElementById('clearSearchBtn');
  searchInput?.addEventListener('input', (e) => { state.searchQuery = e.target.value; clearBtn?.classList.toggle('hidden', !state.searchQuery); syncShopUrl(); renderProducts(); });
  clearBtn?.addEventListener('click', () => { state.searchQuery = ''; if (searchInput) searchInput.value = ''; clearBtn.classList.add('hidden'); syncShopUrl(); renderProducts(); });
  document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
    state.activeCategory = 'all'; state.activeOccasion = null; state.searchQuery = '';
    if (searchInput) searchInput.value = ''; clearBtn?.classList.add('hidden');
    syncShopUrl(); renderCategoryChips(); renderProducts();
  });

  document.getElementById('spotlightPrev')?.addEventListener('click', () => { const n = getSpotlights().length; state.spotlightIdx = (state.spotlightIdx - 1 + n) % n; renderSpotlight(); });
  document.getElementById('spotlightNext')?.addEventListener('click', () => { const n = getSpotlights().length; state.spotlightIdx = (state.spotlightIdx + 1) % n; renderSpotlight(); });
  document.getElementById('reviewsPrev')?.addEventListener('click', () => { state.reviewIdx = (state.reviewIdx - 1 + REVIEWS.length) % REVIEWS.length; renderReviews(); });
  document.getElementById('reviewsNext')?.addEventListener('click', () => { state.reviewIdx = (state.reviewIdx + 1) % REVIEWS.length; renderReviews(); });

  document.getElementById('finderSubmitBtn')?.addEventListener('click', runGiftFinder);
  document.getElementById('customOccasionForm')?.addEventListener('submit', handleCustomOccasion);

  document.getElementById('openCartBtn')?.addEventListener('click', openCartDrawer);
  document.getElementById('mobileCartBtn')?.addEventListener('click', openCartDrawer);
  document.getElementById('cartCloseBtn')?.addEventListener('click', closeCartDrawer);
  document.getElementById('cartBackdrop')?.addEventListener('click', closeCartDrawer);

  document.getElementById('openWishBtn')?.addEventListener('click', openWishlistModal);
  document.getElementById('wishlistModalClose')?.addEventListener('click', closeWishlistModal);

  document.getElementById('openOrdersBtn')?.addEventListener('click', openOrdersModal);
  document.getElementById('mobileOrdersBtn')?.addEventListener('click', openOrdersModal);
  document.getElementById('ordersModalClose')?.addEventListener('click', closeOrdersModal);

  document.getElementById('productModalClose')?.addEventListener('click', closeProductModal);
  document.getElementById('waModalClose')?.addEventListener('click', closeWaPreview);

  ['productModal', 'ordersModal', 'waPreviewModal', 'wishlistModal'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', (e) => {
      if (e.target.id === id) {
        if (id === 'productModal') closeProductModal();
        if (id === 'ordersModal') closeOrdersModal();
        if (id === 'waPreviewModal') closeWaPreview();
        if (id === 'wishlistModal') closeWishlistModal();
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeProductModal(); closeCartDrawer(); closeOrdersModal(); closeWaPreview(); closeWishlistModal(); }
  });

  document.querySelectorAll('input[name="paymentMethod"]').forEach((r) => r.addEventListener('change', syncPaymentUI));
  document.getElementById('copyPayNumBtn')?.addEventListener('click', () => copyText(STORE_CONFIG.transferNumber));
  document.getElementById('cartCheckoutForm')?.addEventListener('submit', handleCheckoutSubmit);
  document.getElementById('waCopyBtn')?.addEventListener('click', () => copyText(state.lastWaMessage));
  document.getElementById('backToTopBtn')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  document.getElementById('sortSelect')?.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });

  document.getElementById('clearOrdersBtn')?.addEventListener('click', () => {
    if (!state.orders.length) return;
    if (window.confirm(t('clearOrdersConfirm'))) {
      state.orders = [];
      saveStorage();
      updateBadges();
      renderOrdersPage();
      showToast(t('toastOrdersCleared'));
    }
  });


  document.querySelectorAll('.mobile-bottom-nav a[data-mnav]').forEach((a) => a.addEventListener('click', () => {
    document.querySelectorAll('.mobile-bottom-nav .mnav-item').forEach((n) => n.classList.remove('active'));
    a.classList.add('active');
  }));
}

document.addEventListener('DOMContentLoaded', init);
