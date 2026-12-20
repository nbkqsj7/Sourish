import React, { useState } from 'react'
import {
  Menu, X, ArrowUpRight, ArrowRight, Phone, MessageCircle, MapPin,
  CalendarDays, Sparkles, Compass, MoonStar, Hand, BookOpen, Globe2,
  CheckCircle2, ChevronDown, Instagram, Facebook, Youtube, Mail
} from 'lucide-react'

const PHONE = '918898889953'
const phoneDisplay = '+91 88988 88953'

const copy = {
  en: {
    nav: ['Home', 'About', 'Services', 'Approach', 'Contact'],
    eyebrow: 'TRADITIONAL WISDOM • PERSONAL GUIDANCE',
    heroTitle: <>Find clarity.<br /><em>Move forward</em><br />with confidence.</>,
    heroText: 'Explore life’s questions through the traditions of astrology and palmistry, with thoughtful, one-to-one guidance.',
    book: 'Book a consultation',
    explore: 'Explore services',
    location: 'Andheri Lokhandwala, Mumbai · Online consultations',
    introEyebrow: 'A PERSONAL APPROACH',
    introTitle: 'Ancient systems. A thoughtful conversation.',
    introText: 'Sourish Hota brings together traditional astrological methods and palmistry in a personal consultation focused on your questions, circumstances and goals.',
    aboutLink: 'Get to know Sourish',
    servicesEyebrow: 'CONSULTATION AREAS',
    servicesTitle: 'Guidance shaped around your questions',
    servicesText: 'Choose a consultation area to begin a focused conversation. The method and scope can be discussed when you enquire.',
    approachEyebrow: 'TRADITIONS & METHODS',
    approachTitle: 'A broad study of traditional systems',
    approachText: 'Consultation methods may be considered individually or in combination, depending on the nature of your enquiry.',
    processEyebrow: 'HOW IT WORKS',
    processTitle: 'A simple, personal process',
    contactEyebrow: 'START A CONVERSATION',
    contactTitle: 'What would you like clarity on?',
    contactText: 'Get in touch to discuss your question, the suitable consultation format and appointment availability.',
    name: 'Your name',
    email: 'Email address',
    topic: 'What would you like to discuss?',
    message: 'A short note about your enquiry',
    send: 'Send enquiry on WhatsApp',
    direct: 'Prefer to speak directly?',
    call: 'Call Sourish',
    whatsapp: 'WhatsApp',
    footerLine: 'Traditional astrology and palmistry consultations in Mumbai and online.',
    disclaimer: 'Astrology and palmistry are traditional interpretive practices and should not replace professional medical, legal, financial or mental-health advice.',
    formHint: 'Your message will open in WhatsApp for you to review and send.',
    steps: [
      ['Share your question', 'Tell us what you would like to explore and whether you prefer an in-person or online session.'],
      ['Discuss the consultation', 'The relevant method, information required and appointment details can be confirmed before booking.'],
      ['Have your session', 'Use the conversation to explore perspectives and consider practical next steps.']
    ],
    services: [
      ['Vedic astrology', 'A traditional birth-chart based consultation to explore themes and questions in your life.', 'vedic'],
      ['Kundli analysis & matching', 'Review birth-chart factors and compatibility themes for personal or relationship enquiries.', 'kundli'],
      ['Palmistry', 'A traditional reading of palm features as a reflective part of a personal consultation.', 'palm'],
      ['Career & business', 'Explore work, professional direction and business-related questions through astrological perspectives.', 'career'],
      ['Marriage & relationships', 'Discuss relationship themes, compatibility and important personal decisions.', 'relationship'],
      ['Personal guidance', 'Bring a question that matters to you and discuss which traditional approach may be relevant.', 'guidance']
    ],
    methods: ['Vedic Astrology', 'Parashari', 'Jaimini', 'Palmistry', 'Kundli Matching', 'Bhrigu Astrology', 'KP Astrology', 'Nadi Astrology', 'Numerology', 'Vastu'],
    values: [
      ['Personal attention', 'A consultation shaped around your questions, not a one-size-fits-all reading.'],
      ['Clear communication', 'Explanations in Hindi or English, with space to ask questions.'],
      ['Respectful guidance', 'A balanced approach without fear-based claims or pressure.']
    ],
    faq: [
      ['Can I consult online?', 'Yes. Both online and in-person consultations are available. Contact Sourish to discuss a suitable format and appointment.'],
      ['Which languages are available?', 'Consultations are available in Hindi and English.'],
      ['What information should I share?', 'For astrology enquiries, you may be asked for your date, time and place of birth. Share details directly when arranging your consultation.'],
      ['Do you offer palmistry?', 'Yes. Palmistry is one of the consultation areas. The scope can be discussed when you enquire.']
    ]
  },
  hi: {
    nav: ['होम', 'परिचय', 'सेवाएँ', 'कार्य-पद्धति', 'संपर्क'],
    eyebrow: 'पारंपरिक ज्ञान • व्यक्तिगत मार्गदर्शन',
    heroTitle: <>स्पष्टता पाएँ।<br /><em>आत्मविश्वास से</em><br />आगे बढ़ें।</>,
    heroText: 'ज्योतिष और हस्तरेखा की पारंपरिक विधियों के माध्यम से अपने सवालों पर व्यक्तिगत और विचारपूर्ण मार्गदर्शन पाएँ।',
    book: 'परामर्श बुक करें',
    explore: 'सेवाएँ देखें',
    location: 'अंधेरी लोखंडवाला, मुंबई · ऑनलाइन परामर्श',
    introEyebrow: 'व्यक्तिगत दृष्टिकोण',
    introTitle: 'प्राचीन परंपराएँ, सार्थक बातचीत।',
    introText: 'सौरिश होता पारंपरिक ज्योतिषीय विधियों और हस्तरेखा शास्त्र को आपके सवालों, परिस्थितियों और लक्ष्यों पर केंद्रित व्यक्तिगत परामर्श में शामिल करते हैं।',
    aboutLink: 'सौरिश के बारे में जानें',
    servicesEyebrow: 'परामर्श के क्षेत्र',
    servicesTitle: 'आपके सवालों के अनुसार मार्गदर्शन',
    servicesText: 'अपनी जरूरत के अनुसार परामर्श का विषय चुनें। संपर्क के समय विधि और दायरे पर चर्चा की जा सकती है।',
    approachEyebrow: 'परंपराएँ और विधियाँ',
    approachTitle: 'पारंपरिक प्रणालियों का व्यापक अध्ययन',
    approachText: 'आपके सवाल के अनुसार अलग-अलग विधियों पर या उनके संयोजन पर चर्चा की जा सकती है।',
    processEyebrow: 'प्रक्रिया',
    processTitle: 'सरल और व्यक्तिगत प्रक्रिया',
    contactEyebrow: 'बातचीत शुरू करें',
    contactTitle: 'आप किस विषय पर स्पष्टता चाहते हैं?',
    contactText: 'अपने सवाल, परामर्श के तरीके और उपलब्ध समय पर चर्चा करने के लिए संपर्क करें।',
    name: 'आपका नाम',
    email: 'ईमेल पता',
    topic: 'किस विषय पर बात करना चाहते हैं?',
    message: 'अपने सवाल के बारे में संक्षेप में लिखें',
    send: 'WhatsApp पर पूछताछ भेजें',
    direct: 'सीधे बात करना चाहते हैं?',
    call: 'सौरिश को कॉल करें',
    whatsapp: 'WhatsApp',
    footerLine: 'मुंबई और ऑनलाइन पारंपरिक ज्योतिष एवं हस्तरेखा परामर्श।',
    disclaimer: 'ज्योतिष और हस्तरेखा पारंपरिक व्याख्यात्मक विधियाँ हैं। इन्हें चिकित्सा, कानूनी, वित्तीय या मानसिक स्वास्थ्य संबंधी पेशेवर सलाह का विकल्प न मानें।',
    formHint: 'आपका संदेश WhatsApp में खुलेगा। भेजने से पहले आप उसे देख सकते हैं।',
    steps: [
      ['अपना सवाल बताएँ', 'बताएँ कि आप किस विषय पर चर्चा करना चाहते हैं और ऑनलाइन या व्यक्तिगत सत्र पसंद करेंगे।'],
      ['परामर्श पर चर्चा करें', 'बुकिंग से पहले उपयुक्त विधि, आवश्यक जानकारी और समय की पुष्टि की जा सकती है।'],
      ['परामर्श लें', 'बातचीत के माध्यम से विभिन्न दृष्टिकोण समझें और व्यावहारिक अगले कदमों पर विचार करें।']
    ],
    services: [
      ['वैदिक ज्योतिष', 'जीवन के विषयों और सवालों को समझने के लिए जन्मकुंडली आधारित पारंपरिक परामर्श।', 'vedic'],
      ['कुंडली विश्लेषण एवं मिलान', 'व्यक्तिगत या वैवाहिक सवालों के लिए कुंडली के पहलुओं और अनुकूलता पर चर्चा।', 'kundli'],
      ['हस्तरेखा शास्त्र', 'व्यक्तिगत परामर्श के हिस्से के रूप में हथेली की विशेषताओं का पारंपरिक अध्ययन।', 'palm'],
      ['करियर एवं व्यवसाय', 'ज्योतिषीय दृष्टिकोण से काम, पेशेवर दिशा और व्यवसाय से जुड़े सवालों पर चर्चा।', 'career'],
      ['विवाह एवं संबंध', 'रिश्तों, अनुकूलता और महत्वपूर्ण व्यक्तिगत निर्णयों से जुड़े विषयों पर चर्चा।', 'relationship'],
      ['व्यक्तिगत मार्गदर्शन', 'अपना महत्वपूर्ण सवाल साझा करें और उपयुक्त पारंपरिक पद्धति पर चर्चा करें।', 'guidance']
    ],
    methods: ['वैदिक ज्योतिष', 'पराशरी', 'जैमिनी', 'हस्तरेखा', 'कुंडली मिलान', 'भृगु ज्योतिष', 'केपी ज्योतिष', 'नाड़ी ज्योतिष', 'अंक ज्योतिष', 'वास्तु'],
    values: [
      ['व्यक्तिगत ध्यान', 'आपके सवालों के अनुसार परामर्श, न कि एक जैसा तैयार जवाब।'],
      ['स्पष्ट संवाद', 'हिंदी या अंग्रेज़ी में समझाने और सवाल पूछने का अवसर।'],
      ['सम्मानजनक मार्गदर्शन', 'बिना डर पैदा करने वाले दावों या दबाव के संतुलित दृष्टिकोण।']
    ],
    faq: [
      ['क्या ऑनलाइन परामर्श उपलब्ध है?', 'हाँ। ऑनलाइन और व्यक्तिगत, दोनों तरह के परामर्श उपलब्ध हैं। समय और तरीके के लिए संपर्क करें।'],
      ['परामर्श किन भाषाओं में होगा?', 'हिंदी और अंग्रेज़ी में परामर्श उपलब्ध है।'],
      ['कौन-सी जानकारी देनी होगी?', 'ज्योतिषीय परामर्श के लिए जन्मतिथि, जन्म समय और जन्मस्थान पूछा जा सकता है। बुकिंग के समय जानकारी सीधे साझा करें।'],
      ['क्या हस्तरेखा परामर्श भी उपलब्ध है?', 'हाँ। हस्तरेखा परामर्श के प्रमुख क्षेत्रों में से एक है। पूछताछ के समय इसके दायरे पर चर्चा की जा सकती है।']
    ]
  },
  bn: {
    nav: ['হোম', 'পরিচিতি', 'পরিষেবা', 'পদ্ধতি', 'যোগাযোগ'],
    eyebrow: 'প্রাচীন জ্ঞান • ব্যক্তিগত পরামর্শ',
    heroTitle: <>স্পষ্টতা খুঁজুন।<br /><em>আত্মবিশ্বাসের সঙ্গে</em><br />এগিয়ে চলুন।</>,
    heroText: 'জ্যোতিষ ও হস্তরেখার ঐতিহ্যবাহী পদ্ধতির মাধ্যমে আপনার জীবনের প্রশ্নগুলি নিয়ে ব্যক্তিগত ও মনোযোগী পরামর্শ নিন।',
    book: 'পরামর্শ বুক করুন',
    explore: 'পরিষেবাগুলি দেখুন',
    location: 'আন্ধেরি লোকহান্ডওয়ালা, মুম্বই · অনলাইন পরামর্শ',
    introEyebrow: 'ব্যক্তিগত দৃষ্টিভঙ্গি',
    introTitle: 'প্রাচীন পদ্ধতি, মনোযোগী আলোচনা।',
    introText: 'সৌরিশ হোতা ঐতিহ্যবাহী জ্যোতিষশাস্ত্রের পদ্ধতি ও হস্তরেখাবিদ্যাকে একত্রিত করে আপনার প্রশ্ন, পরিস্থিতি এবং লক্ষ্যকে কেন্দ্র করে ব্যক্তিগত পরামর্শ দেন।',
    aboutLink: 'সৌরিশ সম্পর্কে জানুন',
    servicesEyebrow: 'পরামর্শের বিষয়',
    servicesTitle: 'আপনার প্রশ্ন অনুযায়ী পরামর্শ',
    servicesText: 'আলোচনা শুরু করতে আপনার পছন্দের পরামর্শের বিষয় বেছে নিন। যোগাযোগের সময় পদ্ধতি ও পরামর্শের পরিধি নিয়ে আলোচনা করা যাবে।',
    approachEyebrow: 'ঐতিহ্য ও পদ্ধতি',
    approachTitle: 'প্রাচীন জ্যোতিষ পদ্ধতির বিস্তৃত অধ্যয়ন',
    approachText: 'আপনার প্রশ্নের ধরন অনুযায়ী বিভিন্ন পদ্ধতি আলাদাভাবে অথবা একসঙ্গে বিবেচনা করা যেতে পারে।',
    processEyebrow: 'কীভাবে এগোবেন',
    processTitle: 'সহজ ও ব্যক্তিগত প্রক্রিয়া',
    contactEyebrow: 'আলোচনা শুরু করুন',
    contactTitle: 'কোন বিষয়ে আপনি স্পষ্টতা চান?',
    contactText: 'আপনার প্রশ্ন, উপযুক্ত পরামর্শের ধরন এবং সময় সম্পর্কে আলোচনা করতে যোগাযোগ করুন।',
    name: 'আপনার নাম',
    email: 'ইমেল ঠিকানা',
    topic: 'কোন বিষয়ে আলোচনা করতে চান?',
    message: 'আপনার প্রশ্ন সম্পর্কে সংক্ষেপে লিখুন',
    send: 'WhatsApp-এ বার্তা পাঠান',
    direct: 'সরাসরি কথা বলতে চান?',
    call: 'সৌরিশকে ফোন করুন',
    whatsapp: 'WhatsApp',
    footerLine: 'মুম্বই ও অনলাইনে ঐতিহ্যবাহী জ্যোতিষ ও হস্তরেখা পরামর্শ।',
    disclaimer: 'জ্যোতিষ ও হস্তরেখা ঐতিহ্যভিত্তিক ব্যাখ্যামূলক পদ্ধতি। এগুলি চিকিৎসা, আইনি, আর্থিক বা মানসিক স্বাস্থ্য সংক্রান্ত পেশাদার পরামর্শের বিকল্প নয়।',
    formHint: 'আপনার বার্তাটি WhatsApp-এ খুলবে। পাঠানোর আগে আপনি সেটি দেখে নিতে পারবেন।',
    steps: [
      ['আপনার প্রশ্ন জানান', 'আপনি কোন বিষয় নিয়ে আলোচনা করতে চান এবং সরাসরি নাকি অনলাইন সেশন পছন্দ করেন তা জানান।'],
      ['পরামর্শ নিয়ে আলোচনা', 'বুকিংয়ের আগে উপযুক্ত পদ্ধতি, প্রয়োজনীয় তথ্য এবং সময় নিশ্চিত করা যাবে।'],
      ['আপনার পরামর্শ সেশন', 'আলোচনার মাধ্যমে বিভিন্ন দৃষ্টিভঙ্গি বুঝুন এবং বাস্তবসম্মত পরবর্তী পদক্ষেপ বিবেচনা করুন।']
    ],
    services: [
      ['বৈদিক জ্যোতিষ', 'জীবনের বিভিন্ন বিষয় ও প্রশ্ন নিয়ে আলোচনার জন্য জন্মছক-ভিত্তিক ঐতিহ্যবাহী পরামর্শ।', 'vedic'],
      ['কুণ্ডলী বিশ্লেষণ ও মিল', 'ব্যক্তিগত বা সম্পর্কের বিষয়ে জন্মছকের বিভিন্ন দিক ও সামঞ্জস্য পর্যালোচনা।', 'kundli'],
      ['হস্তরেখাবিদ্যা', 'ব্যক্তিগত পরামর্শের অংশ হিসেবে হাতের রেখা ও বৈশিষ্ট্যের ঐতিহ্যবাহী পাঠ।', 'palm'],
      ['কর্মজীবন ও ব্যবসা', 'জ্যোতিষশাস্ত্রের দৃষ্টিকোণ থেকে কাজ, পেশাগত দিকনির্দেশনা ও ব্যবসা সংক্রান্ত প্রশ্ন আলোচনা।', 'career'],
      ['বিবাহ ও সম্পর্ক', 'সম্পর্ক, সামঞ্জস্য এবং গুরুত্বপূর্ণ ব্যক্তিগত সিদ্ধান্ত নিয়ে আলোচনা।', 'relationship'],
      ['ব্যক্তিগত দিকনির্দেশনা', 'আপনার গুরুত্বপূর্ণ প্রশ্নটি জানান এবং কোন ঐতিহ্যবাহী পদ্ধতি প্রাসঙ্গিক হতে পারে তা আলোচনা করুন।', 'guidance']
    ],
    methods: ['বৈদিক জ্যোতিষ', 'পরাশরী', 'জৈমিনি', 'হস্তরেখাবিদ্যা', 'কুণ্ডলী মিল', 'ভৃগু জ্যোতিষ', 'কেপি জ্যোতিষ', 'নাড়ি জ্যোতিষ', 'সংখ্যাতত্ত্ব', 'বাস্তু'],
    values: [
      ['ব্যক্তিগত মনোযোগ', 'আপনার প্রশ্ন অনুযায়ী পরামর্শ, সবার জন্য একই ধরনের পাঠ নয়।'],
      ['স্পষ্ট যোগাযোগ', 'বাংলা, হিন্দি বা ইংরেজিতে ব্যাখ্যা এবং প্রশ্ন করার সুযোগ।'],
      ['সম্মানজনক পরামর্শ', 'ভয় দেখানো দাবি বা চাপ ছাড়া ভারসাম্যপূর্ণ দৃষ্টিভঙ্গি।']
    ],
    faq: [
      ['অনলাইনে কি পরামর্শ নেওয়া যায়?', 'হ্যাঁ। অনলাইন এবং সরাসরি, দুই ধরনের পরামর্শই উপলব্ধ। উপযুক্ত পদ্ধতি ও সময় নিয়ে যোগাযোগ করুন।'],
      ['কোন কোন ভাষায় পরামর্শ পাওয়া যায়?', 'বাংলা, হিন্দি ও ইংরেজিতে পরামর্শ পাওয়া যায়।'],
      ['কী তথ্য দিতে হবে?', 'জ্যোতিষ সংক্রান্ত পরামর্শের জন্য আপনার জন্মতারিখ, জন্মসময় এবং জন্মস্থান জানতে চাওয়া হতে পারে। বুকিংয়ের সময় সরাসরি তথ্য দিন।'],
      ['হস্তরেখা বিষয়েও কি পরামর্শ দেন?', 'হ্যাঁ। হস্তরেখাবিদ্যা পরামর্শের একটি বিষয়। যোগাযোগের সময় এর পরিধি নিয়ে আলোচনা করা যাবে।']
    ]
  }
}

const iconFor = (key) => {
  const props = { size: 22, strokeWidth: 1.5 }
  if (key === 'palm') return <Hand {...props} />
  if (key === 'kundli') return <Compass {...props} />
  if (key === 'career') return <Sparkles {...props} />
  if (key === 'relationship') return <MoonStar {...props} />
  if (key === 'guidance') return <BookOpen {...props} />
  return <Globe2 {...props} />
}

function App() {
  const [lang, setLang] = useState('en')
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  const t = copy[lang]
  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }
  const startWhatsApp = (message = 'Hello Sourish, I would like to enquire about a consultation.') => {
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }
  const handleSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const msg = `Hello Sourish, I would like to enquire about a consultation.%0AName: ${encodeURIComponent(data.get('name'))}%0AEmail: ${encodeURIComponent(data.get('email') || 'Not provided')}%0ATopic: ${encodeURIComponent(data.get('topic'))}%0AMessage: ${encodeURIComponent(data.get('message') || 'Not provided')}`
    window.open(`https://wa.me/${PHONE}?text=${msg}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="site-shell">
      <div className="topline"><span><MapPin size={13} /> {t.location}</span><span className="top-right">{lang === 'bn' ? 'আগে থেকে সময় নিয়ে পরামর্শ' : lang === 'hi' ? 'पूर्व निर्धारित समय पर परामर्श' : 'Consultations by appointment'} <i>•</i> {phoneDisplay}</span></div>
      <header className="header">
        <button className="brand" onClick={() => goTo('home')} aria-label="Sourish Hota home">
          <span className="brand-mark"><Sparkles size={20} /></span>
          <span><b>SOURISH HOTA</b><small>ASTROLOGY & PALMISTRY</small></span>
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {t.nav.map((item, i) => <button key={item} onClick={() => goTo(['home','about','services','approach','contact'][i])}>{item}</button>)}
          <button className="nav-cta" onClick={() => goTo('contact')}>{t.book} <ArrowUpRight size={15} /></button>
        </nav>
        <div className="header-actions">
          <button className="language" onClick={() => setLang(lang === 'en' ? 'hi' : lang === 'hi' ? 'bn' : 'en')} aria-label="Change language">{lang === 'en' ? 'हिंदी' : lang === 'hi' ? 'বাংলা' : 'EN'}</button>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-pattern"></div>
          <div className="hero-content">
            <div className="eyebrow"><span></span>{t.eyebrow}</div>
            <h1>{t.heroTitle}</h1>
            <p className="hero-copy">{t.heroText}</p>
            <div className="hero-actions">
              <button className="btn btn-gold" onClick={() => goTo('contact')}>{t.book} <ArrowUpRight size={17} /></button>
              <button className="text-link light" onClick={() => goTo('services')}>{t.explore} <ArrowRight size={17} /></button>
            </div>
            <div className="hero-meta"><span className="meta-icon"><CalendarDays size={17}/></span><span><b>{lang === 'bn' ? '২০ বছরের অভিজ্ঞতা' : lang === 'hi' ? '20 वर्षों का अनुभव' : '20 years of experience'}</b><small>{lang === 'bn' ? 'ঐতিহ্যবাহী জ্যোতিষ ও হস্তরেখাবিদ্যা' : lang === 'hi' ? 'पारंपरिक ज्योतिष एवं हस्तरेखा' : 'Traditional astrology & palmistry'}</small></span></div>
          </div>
          <div className="hero-art" aria-label="Decorative celestial illustration">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="sun-core"><div className="sun-inner"><Sparkles size={56} strokeWidth={0.8}/></div></div>
            <div className="orbit-dot dot-one"></div><div className="orbit-dot dot-two"></div><div className="orbit-dot dot-three"></div>
            <div className="constellation c-one">✦</div><div className="constellation c-two">✧</div>
            <div className="art-caption">THE COSMOS<br/><span>AND YOUR STORY</span></div>
          </div>
          <div className="hero-bottom"><span>01 / 05</span><span className="bottom-line"></span><span>{lang === 'bn' ? 'ব্যক্তিগত পরামর্শ' : lang === 'hi' ? 'व्यक्तिगत परामर्श' : 'PERSONAL CONSULTATIONS'}</span></div>
        </section>

        <section className="intro section-pad" id="about">
          <div className="section-kicker">{t.introEyebrow}</div>
          <div className="intro-grid">
            <div><h2>{t.introTitle}</h2></div>
            <div className="intro-copy"><p>{t.introText}</p><p className="experience-note"><strong>20+</strong><span>years of experience<br/>in astrology and palmistry</span></p><button className="text-link" onClick={() => goTo('approach')}>{t.aboutLink} <ArrowRight size={17}/></button></div>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="section-head"><div><div className="section-kicker">{t.servicesEyebrow}</div><h2>{t.servicesTitle}</h2></div><p>{t.servicesText}</p></div>
          <div className="service-grid">
            {t.services.map((s, i) => <article className="service-card" key={s[0]}>
              <div className="service-top"><span className="service-icon">{iconFor(s[2])}</span><span className="service-number">0{i+1}</span></div>
              <h3>{s[0]}</h3><p>{s[1]}</p>
              <button onClick={() => startWhatsApp(`Hello Sourish, I would like to enquire about ${s[0]}.`)} className="card-link">{lang === 'bn' ? 'জানুন' : lang === 'hi' ? 'पूछताछ करें' : 'Enquire'} <ArrowUpRight size={16}/></button>
            </article>)}
          </div>
        </section>

        <section className="methods section-pad" id="approach">
          <div className="methods-visual"><div className="mandala"><div className="mandala-inner"><Sparkles size={38}/><span>SH</span></div></div><span className="visual-note">A TRADITION OF<br/>OBSERVATION & INSIGHT</span></div>
          <div className="methods-content"><div className="section-kicker">{t.approachEyebrow}</div><h2>{t.approachTitle}</h2><p>{t.approachText}</p><div className="method-tags">{t.methods.map(m => <span key={m}>{m}</span>)}</div><div className="note-line"><CheckCircle2 size={17}/><span>{lang === 'bn' ? 'অ্যাপয়েন্টমেন্টের আগে পরামর্শের বিষয় আপনার সঙ্গে নিশ্চিত করা হবে।' : lang === 'hi' ? 'अपॉइंटमेंट से पहले परामर्श का दायरा आपके साथ तय किया जाएगा।' : 'Consultation scope is confirmed with you before the appointment.'}</span></div></div>
        </section>

        <section className="values section-pad">
          <div className="section-head compact"><div><div className="section-kicker">THE CONSULTATION EXPERIENCE</div><h2>A considered approach, every time.</h2></div><p>Meaningful guidance starts with listening carefully and understanding what you want to explore.</p></div>
          <div className="value-grid">{t.values.map((v,i)=><div className="value-item" key={v[0]}><span>0{i+1}</span><h3>{v[0]}</h3><p>{v[1]}</p></div>)}</div>
        </section>

        <section className="process section-pad">
          <div className="section-kicker">{t.processEyebrow}</div><h2>{t.processTitle}</h2>
          <div className="process-grid">{t.steps.map((s,i)=><div className="process-step" key={s[0]}><div className="step-no">0{i+1}</div><h3>{s[0]}</h3><p>{s[1]}</p></div>)}</div>
        </section>

        <section className="faq section-pad">
          <div><div className="section-kicker">GOOD TO KNOW</div><h2>Before you book</h2><p className="faq-intro">A few useful details about arranging a consultation.</p></div>
          <div className="faq-list">{t.faq.map((f,i)=><div className={`faq-row ${openFaq===i?'active':''}`} key={f[0]}><button onClick={()=>setOpenFaq(openFaq===i?-1:i)}><span>{f[0]}</span><ChevronDown size={19}/></button>{openFaq===i&&<p>{f[1]}</p>}</div>)}</div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact-info"><div className="section-kicker">{t.contactEyebrow}</div><h2>{t.contactTitle}</h2><p>{t.contactText}</p>
            <div className="contact-details">
              <a href={`tel:+${PHONE}`}><span><Phone size={18}/></span><div><small>{lang === 'bn' ? 'ফোন' : lang === 'hi' ? 'फोन' : 'PHONE'}</small><b>{phoneDisplay}</b></div></a>
              <button onClick={()=>startWhatsApp()}><span><MessageCircle size={18}/></span><div><small>WHATSAPP</small><b>Message Sourish</b></div></button>
              <div className="detail-static"><span><MapPin size={18}/></span><div><small>{lang === 'bn' ? 'ঠিকানা' : lang === 'hi' ? 'स्थान' : 'LOCATION'}</small><b>Andheri Lokhandwala, Mumbai, India</b></div></div>
            </div>
            <div className="availability"><span className="availability-dot"></span> {lang === 'bn' ? 'সরাসরি ও অনলাইন পরামর্শ · বাংলা, হিন্দি ও ইংরেজি' : lang === 'hi' ? 'व्यक्तिगत और ऑनलाइन परामर्श · हिंदी एवं अंग्रेज़ी' : 'In-person and online consultations · Hindi & English'}</div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-title">{lang === 'bn' ? 'পরামর্শের জন্য বার্তা পাঠান' : lang === 'hi' ? 'पूछताछ भेजें' : 'Send an enquiry'} <span>01 — 04</span></div>
            <label>{t.name}<input name="name" required placeholder="Enter your name"/></label>
            <label>{t.email}<input name="email" type="email" placeholder="you@example.com"/></label>
            <label>{t.topic}<select name="topic" required defaultValue=""><option value="" disabled>Select a consultation area</option>{['Vedic Astrology','Kundli Analysis / Matching','Palmistry','Career / Business','Marriage / Relationships','Numerology / Vastu','Other enquiry'].map(x=><option key={x}>{x}</option>)}</select></label>
            <label>{t.message}<textarea name="message" rows="3" placeholder="Tell us briefly what you would like to discuss"/></label>
            <button className="btn btn-dark" type="submit">{t.send} <ArrowUpRight size={17}/></button>
            <small className="form-hint">{t.formHint}</small>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main"><button className="brand footer-brand" onClick={()=>goTo('home')}><span className="brand-mark"><Sparkles size={20}/></span><span><b>SOURISH HOTA</b><small>ASTROLOGY & PALMISTRY</small></span></button><p>{t.footerLine}</p><div className="footer-links"><button onClick={()=>goTo('about')}>{t.nav[1]}</button><button onClick={()=>goTo('services')}>{t.nav[2]}</button><button onClick={()=>goTo('contact')}>{t.nav[4]}</button></div></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Sourish Hota. All rights reserved.</span><span>{t.disclaimer}</span></div>
      </footer>
      <button className="floating-whatsapp" onClick={()=>startWhatsApp()} aria-label="Contact on WhatsApp"><MessageCircle size={23}/><span>WhatsApp</span></button>
    </div>
  )
}

export default App
