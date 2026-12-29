import React, { createContext, useContext, useState, useEffect } from 'react';

const LangContext = createContext();

export const CONTENT = {
  en: {
    dir: 'ltr',
    header: {
      brand: 'POPULAR',
      apply: 'ACCESS',
      langSwitch: 'עברית',
    },
    hero: {
      w1: 'popular',
      w2: 'not for everyone',
      w3: 'academy',
      w4: 'israel',
      timestamp: '01-01-2027  POPULAR.ACADEMY',
    },
    motion: {
      row1Left: 'POPULAR ACADEMY',
      row1Right: '2027',
      row2Left: 'PRIVATE TRACK',
      row2Right: 'ISRAEL',
      row3A: 'CH. 01',
      row3B: 'JAN. 27',
      row3C: 'BY INVITE',
    },
    regal: {
      statement: 'The picture comes first. Not for everyone.',
      sub: 'INSIDE  ·  ALONGSIDE  ·  AFTER',
    },
    access: {
      eyebrow: 'JANUARY 2027 — COHORT 01',
      title: 'Private Application',
      nameLabel: 'FULL NAME',
      namePlaceholder: 'Your name',
      phoneLabel: 'PHONE',
      phonePlaceholder: '+972',
      portfolioLabel: 'INSTAGRAM / PORTFOLIO',
      portfolioPlaceholder: '@handle or link',
      submit: 'REQUEST ACCESS',
      receivedTitle: 'Received.',
      receivedBody: 'Selected applicants will be contacted privately.',
      reset: 'SUBMIT ANOTHER',
      footer: 'POPULAR  |  ACADEMY OF PHOTOGRAPHY  —  2027',
    },
  },
  he: {
    dir: 'rtl',
    header: {
      brand: 'POPULAR',
      apply: 'מועמדות',
      langSwitch: 'EN',
    },
    hero: {
      w1: 'popular',
      w2: 'לא לכולם',
      w3: 'אקדמיה',
      w4: 'ישראל',
      timestamp: '01-01-2027  POPULAR.ACADEMY',
    },
    motion: {
      row1Left: 'POPULAR ACADEMY',
      row1Right: '2027',
      row2Left: 'מסלול סגור',
      row2Right: 'ישראל',
      row3A: 'מחזור 01',
      row3B: 'ינואר 27',
      row3C: 'בהזמנה בלבד',
    },
    regal: {
      statement: 'התמונה מגיעה קודם. לא לכולם.',
      sub: 'מבפנים  ·  לצד הטובים  ·  הלאה',
    },
    access: {
      eyebrow: 'ינואר 2027 — מחזור 01',
      title: 'הגשת מועמדות',
      nameLabel: 'שם מלא',
      namePlaceholder: 'השם שלך',
      phoneLabel: 'טלפון',
      phonePlaceholder: '050-000-0000',
      portfolioLabel: 'אינסטגרם / תיק עבודות',
      portfolioPlaceholder: '@handle או קישור',
      submit: 'בקשת גישה',
      receivedTitle: 'הפרטים התקבלו.',
      receivedBody: 'פניות מתאימות ייענו באופן אישי.',
      reset: 'שליחה נוספת',
      footer: 'POPULAR  |  ACADEMY OF PHOTOGRAPHY  —  2027',
    },
  },
};

export function LangProvider({ children }) {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = CONTENT[lang].dir;
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'he' : 'en'));

  return (
    <LangContext.Provider value={{ lang, setLang, toggleLang, t: CONTENT[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
