import React, { createContext, useContext, useState, useEffect } from 'react';

const LangContext = createContext();

export const CONTENT = {
  en: {
    dir: 'ltr',
    skip: 'Skip to content',
    nav: {
      brand: 'POPULAR ACADEMY',
      access: 'ACCESS',
    },
    hero: {
      popular: 'popular',
      academy: 'academy',
      courses: 'courses',
      team: 'team',
      israel: 'israel',
      contact: 'contact',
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
    access: {
      eyebrow: 'JANUARY 2027 — COHORT 01',
      title: 'Private Application',
      nameLabel: 'FULL NAME',
      namePlaceholder: 'Your name',
      phoneLabel: 'PHONE',
      phonePlaceholder: '+972',
      portfolioLabel: 'INSTAGRAM / PORTFOLIO',
      portfolioPlaceholder: '@handle or link',
      consentPrefix: 'I agree to the ',
      consentPrivacy: 'Privacy Policy',
      consentAnd: ' and ',
      consentTerms: 'Terms of Use',
      consentSuffix:
        ', and consent to be contacted by POPULAR / Your Story Wedd regarding my application.',
      sending: 'SENDING...',
      submit: 'REQUEST ACCESS',
      receivedTitle: 'Received.',
      receivedBody: 'Selected applicants will be contacted privately.',
      reset: 'SUBMIT ANOTHER',
      fallbackError: 'Unable to send right now. Please try again or email info@yourstory.co.il',
    },
    about: {
      eyebrow: 'POPULAR · ABOUT',
      title: 'Not for everyone.',
      paragraphs: [
        "A training track for event photographers. We don't teach you how to use a camera. We teach you how to see an event: where to stand, when to wait, and what is happening in the room a moment before it happens.",
        "You learn from the inside. In the offices of a working photography company, and at the events themselves, alongside an experienced photographer. You don't shoot in their place. You learn next to them.",
        'An event is more than couple portraits and a chuppah. You learn to read it: when to lead, and when to step aside and let the moment happen.',
        'Every stage ends with a review board. Those who meet the standard move on. Not everyone who starts will finish. Those who finish get work. Guaranteed, subject to the studio agreement and review board standards.',
      ],
    },
    academy: {
      eyebrow: 'COHORT 01 · JANUARY 2027',
      title: 'The Academy.',
      pillars: [
        '01 — Inside the working studio',
        '02 — Alongside senior photographers at live events',
        '03 — Review board at every stage',
        '04 — Work placement for qualifying graduates',
      ],
      ourCourses: 'OUR COURSES',
    },
    courses: {
      eyebrow: 'POPULAR ACADEMY · PROGRAMS',
      title: 'Our Courses.',
      closeAria: 'Close course brief',
      close: 'CLOSE',
      items: [
        {
          id: 'foundations',
          title: 'Foundations of Photography',
          eyebrow: 'PROGRAM BRIEF',
          summary: [
            'A focused studio foundation built for emerging photographers ready to master the craft from the ground up.',
            'We cover manual exposure, reading natural and artificial light, editorial composition, lens language, and decisive framing — transforming technical control into visual instinct.',
          ],
        },
        {
          id: 'event-photography',
          title: 'Professional Event Photography',
          eyebrow: 'FLAGSHIP PROGRAM',
          summary: [
            'Our signature studio-to-field track for luxury weddings and high-end events, taught directly from the working house of Your Story Wedd.',
            'From pre-event creative direction and high-pressure live coverage to culling, monochrome & editorial grading, and real event shadowing alongside senior photographers.',
          ],
        },
        {
          id: 'event-videography',
          title: 'Event Videography',
          eyebrow: 'PROGRAM BRIEF',
          summary: [
            'Cinematic event filmmaking built around emotion, rhythm, and understated elegance rather than formulas.',
            'Covers intentional camera movement, lighting in shifting venues, clean live audio, directing couples effortlessly, and crafting timeless wedding films.',
          ],
        },
        {
          id: 'ai-short-films',
          title: 'AI for Short Films',
          eyebrow: 'PROGRAM BRIEF',
          summary: [
            'A forward-looking creative lab exploring next-generation AI cinema tools for visual artists and directors.',
            'Learn concept development, visual consistency, AI generation pipelines, pacing, sound design, and directing original short films with a luxury editorial eye.',
          ],
        },
        {
          id: 'event-social',
          title: 'Event Social Media',
          eyebrow: 'PROGRAM BRIEF',
          summary: [
            'Real-time editorial content creation designed specifically for modern luxury weddings and live productions.',
            'Master vertical framing, behind-the-scenes storytelling, rapid on-site editing, musical pacing, and delivering elevated reels with immediate impact.',
          ],
        },
        {
          id: 'film-photography',
          title: 'Film Photography',
          eyebrow: 'PROGRAM BRIEF',
          summary: [
            'An intimate return to analog craft — slowing down to make every frame deliberate and unmistakable.',
            'Hands-on guidance in 35mm and medium format cameras, film stocks, light metering, flash on film, and integrating authentic analog texture into event work.',
          ],
        },
      ],
    },
    team: {
      eyebrow: 'POPULAR ACADEMY · FACULTY',
      title: 'The Team.',
      intro: [
        'POPULAR Academy is led by the working photographers, directors, and creative minds of Your Story Wedd.',
        "No detached lecturers — every mentor is actively shooting Israel's leading weddings and luxury events, bringing real-world judgment, composure, and craft directly into the studio.",
      ],
      roles: [
        {
          role: 'Founders & Creative Direction',
          note: 'The visual eye and creative leadership behind Your Story Wedd — shaping every cohort, critique, and editorial standard.',
        },
        {
          role: 'Senior Event Photographers',
          note: 'Active luxury wedding and event photographers shooting live productions every week — teaching from the field, never from theory.',
        },
        {
          role: 'Cinema, AI & Film Mentors',
          note: 'Working directors, analog film artists, and social storytellers guiding each specialized track with hands-on precision.',
        },
      ],
    },
    location: {
      eyebrow: 'ISRAEL · STUDIO LOCATION',
      line1: '184 Dizengoff St',
      line2: 'Tel Aviv',
      note: 'Visits and interviews are by private invitation only.',
      openMaps: 'OPEN IN MAPS',
    },
    common: {
      requestAccess: 'REQUEST ACCESS',
      returnHome: 'RETURN',
    },
    footer: {
      createdBy: 'CREATED BY',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      accessibility: 'Accessibility',
    },
    a11y: {
      title: 'Accessibility',
      openAria: 'Accessibility Menu',
      closeAria: 'Close Accessibility Menu',
      largeText: 'Larger Text',
      highContrast: 'High Contrast',
      underlineLinks: 'Underline Links',
      noMotion: 'Reduce Motion',
      reset: 'Reset Preferences',
      statement: 'Full Accessibility Statement',
    },
  },
  he: {
    dir: 'rtl',
    skip: 'דלג לתוכן',
    nav: {
      brand: 'POPULAR ACADEMY',
      access: 'מועמדות',
    },
    hero: {
      popular: 'פופולר',
      academy: 'האקדמיה',
      courses: 'קורסים',
      team: 'הצוות',
      israel: 'ישראל',
      contact: 'צור קשר',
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
    access: {
      eyebrow: 'ינואר 2027 — מחזור 01',
      title: 'הגשת מועמדות',
      nameLabel: 'שם מלא',
      namePlaceholder: 'השם שלך',
      phoneLabel: 'טלפון',
      phonePlaceholder: '050-000-0000',
      portfolioLabel: 'אינסטגרם / תיק עבודות',
      portfolioPlaceholder: '@handle או קישור',
      consentPrefix: 'אני מאשר/ת את ',
      consentPrivacy: 'מדיניות הפרטיות',
      consentAnd: ' ואת ',
      consentTerms: 'תנאי השימוש',
      consentSuffix: ', ומסכים/ה ליצירת קשר מצד POPULAR / Your Story Wedd בנוגע לפנייתי.',
      sending: 'שולח...',
      submit: 'בקשת גישה',
      receivedTitle: 'הפרטים התקבלו.',
      receivedBody: 'מועמדים מתאימים ייענו באופן אישי.',
      reset: 'שליחה נוספת',
      fallbackError: 'לא ניתן לשלוח כרגע. נסה שוב או שלח מייל ל-info@yourstory.co.il',
    },
    about: {
      eyebrow: 'POPULAR · אודות',
      title: 'לא בשביל כולם.',
      paragraphs: [
        'מסלול הכשרה לצלמי אירועים. אנחנו לא מלמדים אותך איך להחזיק מצלמה — אנחנו מלמדים אותך איך לראות אירוע: איפה לעמוד, מתי לחכות, ומה עומד לקרות בחדר רגע לפני שזה קורה.',
        'לומדים מבפנים. במשרדים של חברת צילום פעילה, ובאירועים עצמם, לצד צלם מנוסה. אתה לא מצלם במקומו — אתה לומד לידו.',
        'אירוע הוא הרבה מעבר לצילומי זוגיות וחופה. לומדים לקרוא אותו: מתי להוביל, ומתי לזוז הצידה ולתת לרגע פשוט לקרות.',
        'כל שלב מסתיים בוועדת הערכה. מי שעומד ברף ממשיך הלאה. לא כל מי שמתחיל — מסיים. מי שמסיים, משתלב בעבודה. מובטח, בכפוף להסכם האקדמיה ולעמידה בשלבי הניפוי.',
      ],
    },
    academy: {
      eyebrow: 'מחזור 01 · ינואר 2027',
      title: 'האקדמיה.',
      pillars: [
        '01 — בתוך הסטודיו הפעיל של החברה',
        '02 — לצד צלמים בכירים באירועים חיים',
        '03 — ועדת הערכה וניפוי בכל שלב',
        '04 — השתלבות מובטחת בעבודה לעומדים ברף',
      ],
      ourCourses: 'הקורסים שלנו',
    },
    courses: {
      eyebrow: 'POPULAR ACADEMY · מסלולים',
      title: 'הקורסים שלנו.',
      closeAria: 'סגור תיאור קורס',
      close: 'סגירה',
      items: [
        {
          id: 'foundations',
          title: 'יסודות הצילום',
          eyebrow: 'תקציר הקורס',
          summary: [
            'בסיס סטודיו ממוקד המיועד לצלמים בתחילת דרכם שרוצים לשלוט במלאכת הצילום מהיסוד.',
            'נעמיק בחשיפה ידנית, קריאת אור טבעי ומלאכותי, קומפוזיציה אדיטוריאלית, שפת עדשות ובניית פריים מדויק — כדי להפוך שליטה טכנית לאינסטינקט.',
          ],
        },
        {
          id: 'event-photography',
          title: 'קורס צילום אירועים מקצועי',
          eyebrow: 'מסלול הדגל',
          summary: [
            'מסלול הדגל שלנו מהסטודיו לשטח עבור חתונות יוקרה ואירועי קצה, ישירות מבית היוצר של Your Story Wedd.',
            'מהכוונה קריאטיבית וצילום תחת לחץ בזמן אמת, דרך סינון ועריכת צבע ושחור-לבן, ועד ליווי מעשי באירועים חיים לצד צלמים בכירים.',
          ],
        },
        {
          id: 'event-videography',
          title: 'קורס וידאו אירועים',
          eyebrow: 'תקציר הקורס',
          summary: [
            'קולנוע אירועים המבוסס על רגש, קצב ואלגנטיות שקטה — בלי נוסחאות קלישאתיות.',
            'כולל תנועת מצלמה מודעת, עבודה בתאורה משתנה, סאונד נקי בשטח, בימוי זוגות בטבעיות ועריכת סרטי חתונה על-זמניים.',
          ],
        },
        {
          id: 'ai-short-films',
          title: 'קורס AI לסרטים קצרים',
          eyebrow: 'תקציר הקורס',
          summary: [
            'מעבדה יצירתית מתקדמת ליצירת סרטים קצרים בעזרת כלי הקולנוע והבינה המלאכותית של הדור הבא.',
            'מפיתוח קונספט ושמירה על עקביות ויזואלית, דרך זרימות עבודה ב-AI, קצב וסאונד, ועד בימוי סרטים קצרים בעין אדיטוריאלית יוקרתית.',
          ],
        },
        {
          id: 'event-social',
          title: 'קורס סושיאל לאירועים',
          eyebrow: 'תקציר הקורס',
          summary: [
            'יצירת תוכן אדיטוריאלי בזמן אמת, המותאמת במיוחד לחתונות יוקרה והפקות חיות.',
            'שליטה בפריים אנכי, סיפור מאחורי הקלעים, עריכה מהירה בשטח, קצב מוזיקלי והגשת רילס מדויקים עם נוכחות מיידית.',
          ],
        },
        {
          id: 'film-photography',
          title: 'קורס צילום בפילם',
          eyebrow: 'תקציר הקורס',
          summary: [
            'חזרה אינטימית למלאכת האנלוג — להאט את הקצב ולהפוך כל פריים למדויק ובלתי נשכח.',
            'עבודה מעשית עם מצלמות 35 מ"מ ופורמט בינוני, בחירת סרטי צילום, מדידת אור, פלאש בפילם ושילוב טקסטורה אנלוגית אמיתית באירועים.',
          ],
        },
      ],
    },
    team: {
      eyebrow: 'POPULAR ACADEMY · הסגל',
      title: 'הצוות שלנו.',
      intro: [
        'את POPULAR Academy מובילים הצלמים, הבמאים והמנהלים הקריאטיביים הפעילים של Your Story Wedd.',
        'בלי מרצים מנותקים מהשטח — כל מנטור מצלם מדי שבוע בחתונות ובאירועים המובילים בישראל, ומביא איתו לסטודיו ניסיון חי, קור רוח ומקצוענות אמיתית.',
      ],
      roles: [
        {
          role: 'מייסדים והכוונה קריאטיבית',
          note: 'העין הוויזואלית וההובלה האמנותית של Your Story Wedd — מעצבים כל מחזור, ועדת הערכה וסטנדרט אדיטוריאלי.',
        },
        {
          role: 'צלמי אירועים בכירים',
          note: 'צלמי חתונות יוקרה ואירועים פעילים המצלמים הפקות חיות מדי שבוע — מלמדים מהשטח, לעולם לא מתיאוריה.',
        },
        {
          role: 'מנטורים לוידאו, AI ופילם',
          note: 'במאים פעילים, אמני פילם אנלוגי ויוצרי סושיאל המלווים כל מסלול התמחות בדיוק ובגישה אישית.',
        },
      ],
    },
    location: {
      eyebrow: 'ישראל · מיקום הסטודיו',
      line1: 'דיזנגוף 184',
      line2: 'תל אביב',
      note: 'ביקורים וראיונות מתקיימים בהזמנה ובתיאום אישי בלבד.',
      openMaps: 'פתח במפות',
    },
    common: {
      requestAccess: 'בקשת גישה',
      returnHome: 'חזרה',
    },
    footer: {
      createdBy: 'מבית היוצר של',
      privacy: 'מדיניות פרטיות',
      terms: 'תנאי שימוש',
      accessibility: 'הצהרת נגישות',
    },
    a11y: {
      title: 'נגישות',
      openAria: 'תפריט נגישות',
      closeAria: 'סגור תפריט נגישות',
      largeText: 'הגדלת טקסט',
      highContrast: 'ניגודיות גבוהה',
      underlineLinks: 'הדגשת קישורים',
      noMotion: 'הפחתת תנועה',
      reset: 'איפוס הגדרות',
      statement: 'להצהרת הנגישות המלאה',
    },
  },
};

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem('popular_lang');
      return saved === 'he' ? 'he' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = CONTENT[lang].dir;
    try {
      window.localStorage.setItem('popular_lang', lang);
    } catch {
      // ignore storage errors
    }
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
