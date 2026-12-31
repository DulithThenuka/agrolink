import React, { createContext, useContext, useState, useEffect } from 'react';

const TRANSLATIONS = {
  en: {
    langLabel: 'EN',
    nav: {
      home: 'Home',
      intelligence: 'Intelligence',
      equipment: 'Equipment',
      exchange: 'Exchange',
      community: 'Community',
      government: 'Government',
      dashboard: 'Dashboard',
      signIn: 'Sign In',
      getStarted: 'Get Started',
    },
    hero: {
      badge: 'Sri Lanka Agrarian Exchange',
      meta: '24 Districts · Live Telemetry',
      titleBefore: 'Protect your harvest',
      titleAccent: 'before losses',
      titleAfter: 'take root.',
      subtitle:
        'AgroLink unifies AI leaf-disease diagnostics, regional weather risk, verified farm machinery, and escrow-backed wholesale produce trade in one field-ready platform.',
      ctaPrimary: 'Run Crop Risk Check',
      ctaSecondary: 'Browse Live Harvests',
      stat1Label: 'Middleman markup',
      stat2Label: 'Early blight alerts',
      stat3Label: 'Protected settlement',
    },
    snapshot: {
      heading: "Today's Agriculture Snapshot",
      synced: 'Regional Telemetry · Synced 15m ago',
    },
  },
  si: {
    langLabel: 'සිං',
    nav: {
      home: 'මුල් පිටුව',
      intelligence: 'AI දත්ත',
      equipment: 'යන්ත්‍රෝපකරණ',
      exchange: 'වෙළඳපොළ',
      community: 'ප්‍රජාව',
      government: 'රාජ්‍ය දත්ත',
      dashboard: 'පාලන පුවරුව',
      signIn: 'පිවිසෙන්න',
      getStarted: 'ආරම්භ කරන්න',
    },
    hero: {
      badge: 'ශ්‍රී ලංකා කෘෂි වෙළඳ ජාලය',
      meta: 'දිස්ත්‍රික්ක 24 · සජීවී දත්ත',
      titleBefore: 'වගා හානි සිදුවීමට',
      titleAccent: 'පෙර අස්වැන්න',
      titleAfter: 'රැකගන්න.',
      subtitle:
        'AI කොළ රෝග හඳුනාගැනීම, කාලගුණ අවදානම් අනතුරු ඇඟවීම්, කෘෂි යන්ත්‍රෝපකරණ සහ ආරක්ෂිත Escrow තොග වෙළඳාම එකම වේදිකාවකින්.',
      ctaPrimary: 'වගා අවදානම පරීක්ෂා කරන්න',
      ctaSecondary: 'සජීවී අස්වැන්න බලන්න',
      stat1Label: 'අතරමැදි ගාස්තු',
      stat2Label: 'රෝග පූර්ව අනතුරු',
      stat3Label: 'ආරක්ෂිත ගෙවීම්',
    },
    snapshot: {
      heading: 'අද කෘෂිකාර්මික තොරතුරු සාරාංශය',
      synced: 'කලාපීය දත්ත · මිනිත්තු 15කට පෙර',
    },
  },
  ta: {
    langLabel: 'தமி',
    nav: {
      home: 'முகப்பு',
      intelligence: 'AI தரவு',
      equipment: 'இயந்திரங்கள்',
      exchange: 'சந்தை',
      community: 'சமூகம்',
      government: 'அரசு தரவு',
      dashboard: 'முகப்பு பலகை',
      signIn: 'உள்நுழைக',
      getStarted: 'தொடங்கவும்',
    },
    hero: {
      badge: 'இலங்கை விவசாய வர்த்தக தளம்',
      meta: '24 மாவட்டங்கள் · நேரடி தரவு',
      titleBefore: 'பயிர் இழப்பு ஏற்படும்',
      titleAccent: 'முன் அறுவடையை',
      titleAfter: 'பாதுகாக்கவும்.',
      subtitle:
        'AI இலை நோய் கண்டறிதல், வானிலை அபாய எச்சரிக்கை, விவசாய இயந்திர வாடகை மற்றும் பாதுகாப்பான Escrow மொத்த வர்த்தகம் ஒரே தளத்தில்.',
      ctaPrimary: 'பயிர் அபாயத்தை சரிபார்க்கவும்',
      ctaSecondary: 'நேரடி அறுவடைகளை பார்க்கவும்',
      stat1Label: 'இடைத்தரகர் கட்டணம்',
      stat2Label: 'முன் எச்சரிக்கை',
      stat3Label: 'பாதுகாப்பான பணம்',
    },
    snapshot: {
      heading: 'இன்றைய விவசாய சுருக்கம்',
      synced: 'மண்டல தரவு · 15 நிமிடம் முன்',
    },
  },
};

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('agrolink_lang');
      return saved && TRANSLATIONS[saved] ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('agrolink_lang', lang);
      document.documentElement.lang = lang;
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return { lang: 'en', setLang: () => {}, t: TRANSLATIONS.en };
  }
  return ctx;
};
