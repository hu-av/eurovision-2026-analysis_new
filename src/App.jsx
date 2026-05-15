import React, { useState, useMemo } from 'react';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
  AreaChart, Area
} from 'recharts';
import {
  Trophy, Heart, AlertTriangle, Globe, ListChecks,
  Music, TrendingUp, Languages, Quote, ThumbsUp, MapPin,
  MessageSquare, Star, Zap, Info, Flag, CheckCircle2, BarChart3,
  Layers, Users, Sparkles
} from 'lucide-react';

// נתונים מאוחדים כולל ספירת תגובות מדויקת
const countryData = [
  {
    id: 'israel',
    name: 'ישראל',
    flag: '🇮🇱',
    artist: 'Noam Bettan',
    song: 'Michelle',
    totalComments: 10037,
    color: '#8b5cf6', // Purple
    emotions: [
      { name: 'הערצה', value: 40, color: '#a855f7' },
      { name: 'שמחה', value: 30, color: '#22c55e' },
      { name: 'ניטרלי', value: 12, color: '#94a3b8' },
      { name: 'אופטימיות', value: 10, color: '#0ea5e9' },
      { name: 'הפתעה', value: 5, color: '#f59e0b' },
      { name: 'תסכול', value: 3, color: '#ef4444' }
    ],
    languages: [
      { name: 'Hebrew', country: 'ישראל', flag: '🇮🇱', value: 55 },
      { name: 'English', country: 'בינלאומי', flag: '🌍', value: 25 },
      { name: 'Ukrainian', country: 'אוקראינה', flag: '🇺🇦', value: 5 },
      { name: 'Dutch', country: 'הולנד', flag: '🇳🇱', value: 4 },
      { name: 'Russian', country: 'רוסיה', flag: '🇷🇺', value: 3 },
      { name: 'Somali', country: 'סומליה', flag: '🇸🇴', value: 2 },
      { name: 'French', country: 'צרפת', flag: '🇫🇷', value: 2 },
      { name: 'Spanish', country: 'ספרד', flag: '🇪🇸', value: 2 },
      { name: 'German', country: 'גרמניה', flag: '🇩🇪', value: 1 },
      { name: 'Arabic', country: 'מדינות ערב', flag: '🇸🇦', value: 1 }
    ],
    topics: [
      { name: 'אחדות לאומית ותמיכה', value: 35 },
      { name: 'איכות ווקאלית יוצאת דופן', value: 25 },
      { name: 'הפקה מקצועית ובינלאומית', value: 12 },
      { name: 'השוואה לצרפת/סגנון אירופי', value: 10 },
      { name: 'שיר קליט ונוסטלגי', value: 8 },
      { name: 'ביקורת פוליטית/מקור', value: 6 },
      { name: 'דיקציה וביצוע חי', value: 4 }
    ],
    summary: {
      discourse: "השיח סביב 'Michelle' מאופיין בשילוב של הערכה מקצועית ורגש לאומי חזק. השיר מצליח לגשר על מחלוקות דרך איכות מוזיקלית.",
      pros: "הביצוע הווקאלי של נועם בטן נחשב לאחד הטובים והמרגשים בתחרות. הקהל הבינלאומי מציין לטובה את הגימור המלוטש.",
      cons: "ביקורת מועטה על המקור וחששות לגבי היכולת לשחזר את הדיוק של ההקלטה בשידור חי.",
      verdict: "שיר יציב מאוד עם סנטימנט חיובי דומיננטי של 70%."
    },
    positiveQuote: { original: "הקול הכי מיוחד ששמעתי באירוויזיון מזה שנים, ביצוע פשוט מכשף שמרגש בכל פעם מחדש", likes: 852, lang: 'he', origin: 'ישראל 🇮🇱' },
    negativeQuote: { original: "The song is bad, as is its origin. 🤔", translation: "השיר גרוע, כמו המקור שלו.", likes: 14, lang: 'en', origin: 'לא ידוע 🌍' }
  },
  {
    id: 'finland',
    name: 'פינלנד',
    flag: '🇫🇮',
    artist: 'Linda & Pete',
    song: 'Liekinheitin',
    totalComments: 7201,
    color: '#10b981', // Emerald
    emotions: [
      { name: 'תסכול', value: 35, color: '#ef4444' },
      { name: 'הערצה', value: 25, color: '#a855f7' },
      { name: 'שמחה', value: 15, color: '#22c55e' },
      { name: 'כעס', value: 10, color: '#b91c1c' },
      { name: 'ניטרלי', value: 10, color: '#94a3b8' },
      { name: 'הפתעה', value: 5, color: '#f59e0b' }
    ],
    languages: [
      { name: 'English', flag: '🌍', value: 62 },
      { name: 'Finnish', flag: '🇫🇮', value: 28 },
      { name: 'Italian', flag: '🇮🇹', value: 3 },
      { name: 'Russian', flag: '🇷🇺', value: 2 },
      { name: 'German', flag: '🇩🇪', value: 1 },
      { name: 'Greek', flag: '🇬🇷', value: 1 },
      { name: 'Spanish', flag: '🇪🇸', value: 1 },
      { name: 'Dutch', flag: '🇳🇱', value: 1 },
      { name: 'Polish', flag: '🇵🇱', value: 0.5 },
      { name: 'Swedish', flag: '🇸🇪', value: 0.5 }
    ],
    topics: [
      { name: 'יצירת מופת ניסיונית', value: 30 },
      { name: 'שילוב כינור ורוק כבד', value: 20 },
      { name: 'תעוזה ומקוריות פינית', value: 15 },
      { name: 'ביקורת "רעש" ובלתי שמיע', value: 12 },
      { name: 'כמות הצבעות גבוהה (Fanbase)', value: 10 },
      { name: 'הופעה חיה מרשימה', value: 8 },
      { name: 'השפה הפינית כיתרון', value: 5 }
    ],
    summary: {
      discourse: "פינלנד היא מוקד הרעש והטירוף של השנה. השיח הוא על 'גאונות מול כאוס'.",
      pros: "מקוריות שאין שנייה לה. השילוב בין הכינור הקלאסי לרוק הכבד מרתק את המעריצים.",
      cons: "ביקורת ווקאלית קשה: 'כמו ציפורניים על לוח'. רמת תסכול גבוהה (35%).",
      verdict: "השיר הכי מפלג (Polarizing). עשוי לסיים בראש הטבלה או בתחתיתה."
    },
    positiveQuote: { original: "Wow. Greetings from Finland. I done good thing i voted for this masterpiece.", likes: 321, lang: 'en', origin: 'פינלנד 🇫🇮' },
    negativeQuote: { original: "this is ridiculous and inaudible 🥴", translation: "זה מגוחך ובלתי ניתן לשמיעה.", likes: 215, lang: 'en', origin: 'גרמניה 🇩🇪' }
  },
  {
    id: 'greece',
    name: 'יוון',
    flag: '🇬🇷',
    artist: 'Akylas',
    song: 'Ferto',
    totalComments: 6270,
    color: '#0ea5e9', // Sky Blue
    emotions: [
      { name: 'שמחה', value: 50, color: '#22c55e' },
      { name: 'התרגשות', value: 20, color: '#f59e0b' },
      { name: 'הערצה', value: 15, color: '#a855f7' },
      { name: 'ניטרלי', value: 10, color: '#94a3b8' },
      { name: 'הפתעה', value: 3, color: '#6366f1' },
      { name: 'תסכול', value: 2, color: '#ef4444' }
    ],
    languages: [
      { name: 'Greek', flag: '🇬🇷', value: 42 },
      { name: 'English', flag: '🌍', value: 38 },
      { name: 'Turkish', flag: '🇹🇷', value: 10 },
      { name: 'Finnish', flag: '🇫🇮', value: 3 },
      { name: 'Somali', flag: '🇸🇴', value: 2 },
      { name: 'Bulgarian', flag: '🇧🇬', value: 1 },
      { name: 'Spanish', flag: '🇪🇸', value: 1 },
      { name: 'Italian', flag: '🇮🇹', value: 1 },
      { name: 'Arabic', flag: '🇸🇦', value: 1 },
      { name: 'Others', flag: '🌍', value: 1 }
    ],
    topics: [
      { name: 'תמיכה בינלאומית', value: 30 },
      { name: 'הזמנה להביא את הגביע', value: 25 },
      { name: 'קצב מסיבתי וממכר', value: 15 },
      { name: 'אנרגיה יוונית קלאסית', value: 10 },
      { name: 'ביקורת על הפקה מיושנת', value: 8 },
      { name: 'הערכה לאמן (אקילס)', value: 7 },
      { name: 'שפה וזהות מקומית', value: 5 }
    ],
    summary: {
      discourse: "יוון מציגה את ה-Vibe המסיבתי. השיח מתמקד באנרגיה המתפרצת ובקצב הקיצי.",
      pros: "השיר נתפס כ'שיר המסיבה' הרשמי. הצבעה חוצה גבולות חזקה (טורקיה ופינלנד).",
      cons: "ביקורת פנימית על איכות ההפקה שנתפסת כמעט מיושנת או 'זולה'.",
      verdict: "הצלחה ודאית ב-Televote בזכות ה-Joy הדומיננטי."
    },
    positiveQuote: { original: "Good luck Greece. This entry is great. Greetings from Finland", likes: 1184, lang: 'en', origin: 'פינלנד 🇫🇮' },
    negativeQuote: { original: "Άθλιο.", translation: "Awful. (מזעזע)", likes: 89, lang: 'el', origin: 'יוון 🇬🇷' }
  },
  {
    id: 'denmark',
    name: 'דנמרק',
    flag: '🇩🇰',
    artist: 'Søren Lund',
    song: 'DMGP 2026',
    totalComments: 5508,
    color: '#f43f5e', // Rose
    emotions: [
      { name: 'שמחה', value: 35, color: '#22c55e' },
      { name: 'הערצה', value: 25, color: '#a855f7' },
      { name: 'הפתעה', value: 20, color: '#f59e0b' },
      { name: 'ניטרלי', value: 10, color: '#94a3b8' },
      { name: 'תסכול', value: 7, color: '#ef4444' },
      { name: 'אופטימיות', value: 3, color: '#0ea5e9' }
    ],
    languages: [
      { name: 'English', flag: '🌍', value: 72 },
      { name: 'Danish', flag: '🇩🇰', value: 12 },
      { name: 'Swedish', flag: '🇸🇪', value: 5 },
      { name: 'Afrikaans', flag: '🇿🇦', value: 3 },
      { name: 'Finnish', flag: '🇫🇮', value: 2 },
      { name: 'German', flag: '🇩🇪', value: 2 },
      { name: 'Others', flag: '🌍', value: 4 }
    ],
    topics: [
      { name: 'הפתעה לטובה מהביצוע', value: 30 },
      { name: 'סיכוי לטופ 10 במאי', value: 20 },
      { name: 'השוואה ללורין / אופוריה', value: 15 },
      { name: 'ביקורת על חסרון בפזמון', value: 12 },
      { name: 'תמיכה בינלאומית רחבה', value: 10 },
      { name: 'הופעה תיאטרלית', value: 8 },
      { name: 'תחושת מנצח', value: 5 }
    ],
    summary: {
      discourse: "דנמרק היא הפתעת העונה. השיח השתנה מספקנות להתלהבות לאחר הביצוע החי.",
      pros: "הופעה משכנעת, כריזמה חזקה וסגנון שמזכיר הצלחות עבר.",
      cons: "ביקורת מוזיקלית על המבנה - חלק מהקהל מחפש פזמון ברור יותר.",
      verdict: "ה'סוס השחור' של התחרות עם פוטנציאל לטופ 10."
    },
    positiveQuote: { original: "I wasn’t expecting Denmark to be possibly getting a TOP 10 in May!", likes: 497, lang: 'en', origin: 'נורווגיה 🇳🇴' },
    negativeQuote: { original: "We're ALL swimming with fishes with this one. Where is the chorus?!", translation: "כולנו שוחים עם דגים. איפה הפזמון?!", likes: 7, lang: 'en', origin: 'דנמרק 🇩🇰' }
  },
  {
    id: 'france',
    name: 'צרפת',
    flag: '🇫🇷',
    artist: 'Monroe',
    song: 'Regarde !',
    totalComments: 3642,
    color: '#3b82f6', // Blue
    emotions: [
      { name: 'הערצה', value: 40, color: '#a855f7' },
      { name: 'עצב', value: 25, color: '#6366f1' },
      { name: 'תסכול', value: 15, color: '#ef4444' },
      { name: 'ניטרלי', value: 10, color: '#94a3b8' },
      { name: 'שמחה', value: 5, color: '#22c55e' },
      { name: 'הפתעה', value: 5, color: '#f59e0b' }
    ],
    languages: [
      { name: 'French', flag: '🇫🇷', value: 52 },
      { name: 'English', flag: '🌍', value: 38 },
      { name: 'Romanian', flag: '🇷🇴', value: 3 },
      { name: 'Greek', flag: '🇬🇷', value: 2 },
      { name: 'Others', flag: '🌍', value: 5 }
    ],
    topics: [
      { name: 'כישרון שירה ואופרה', value: 35 },
      { name: 'סיכויי זכייה (ESC vs JESC)', value: 20 },
      { name: 'אמנותיות וקסם צרפתי', value: 15 },
      { name: 'ביקורת על כובד/איטיות', value: 10 },
      { name: 'תמיכה בינלאומית', value: 8 },
      { name: 'הפקה נקייה ומינימליסטית', value: 7 },
      { name: 'רגש ומלנכוליה', value: 5 }
    ],
    summary: {
      discourse: "השיח הצרפתי מאופיין בסקפטיות מקומית מול התלהבות בינלאומית.",
      pros: "יכולת קולית פנומנלית. השיר נתפס כ'פיסת אמנות' ששומרת על הרמה.",
      cons: "חשש שהשיר איטי מדי מכדי לסחוף את הקהל הצעיר. פסימיות מקומית.",
      verdict: "שיר איכותי מאוד שיקבל ניקוד גבוה מהשופטים."
    },
    positiveQuote: { original: "Oh my God, I'm so excited. This girl is so talented.", likes: 116, lang: 'en', origin: 'ארה"ב 🇺🇸' },
    negativeQuote: { original: "Encore une année où on ne va pas gagner", translation: "עוד שנה שבה לא ננצח.", likes: 64, lang: 'fr', origin: 'צרפת 🇫🇷' }
  },
  {
    id: 'australia',
    name: 'אוסטרליה',
    flag: '🇦🇺',
    artist: 'Delta Goodrem',
    song: 'Eclipse',
    totalComments: 2784,
    color: '#eab308', // Gold
    emotions: [
      { name: 'הערצה', value: 55, color: '#a855f7' },
      { name: 'שמחה', value: 15, color: '#22c55e' },
      { name: 'ניטרלי', value: 12, color: '#94a3b8' },
      { name: 'הפתעה', value: 10, color: '#f59e0b' },
      { name: 'אופטימיות', value: 5, color: '#0ea5e9' },
      { name: 'תסכול', value: 3, color: '#ef4444' }
    ],
    languages: [
      { name: 'English', flag: '🇦🇺', value: 85 },
      { name: 'Finnish', flag: '🇫🇮', value: 3 },
      { name: 'Dutch', flag: '🇳🇱', value: 3 },
      { name: 'Vietnamese', flag: '🇻🇳', value: 2 },
      { name: 'Others', flag: '🌍', value: 7 }
    ],
    topics: [
      { name: 'דלתא גודרם כאייקון', value: 40 },
      { name: 'איכות כתיבת השיר', value: 15 },
      { name: 'גימיק צילום (היפוך)', value: 12 },
      { name: 'ייצוג אוסטרלי מכובד', value: 10 },
      { name: 'ציפיות גבוהות מהביצוע', value: 10 },
      { name: 'ביקורת על בחירה "בטוחה"', value: 8 },
      { name: 'התרגשות מחזרתה', value: 5 }
    ],
    summary: {
      discourse: "אוסטרליה נהנית מסנטימנט של כבוד לכוכבת. השיח עוסק בקריירה של דלתא.",
      pros: "רמה מקצועית בלתי מתפשרת. הקהל אוהב את המותג Delta Goodrem.",
      cons: "חלק מהקהל מרגיש שהשיר 'בטוח מדי' ולא מביא מספיק חידוש.",
      verdict: "חביבת השופטים הצפויה עם פוטנציאל ניקוד יציב."
    },
    positiveQuote: { original: "I’m really happy Delta finally gets to represent Australia. She is a legend!", likes: 912, lang: 'en', origin: 'אוסטרליה 🇦🇺' },
    negativeQuote: { original: "Australia, don't let us down. It feels a bit safe.", translation: "אוסטרליה, אל תאכזבו אותנו.", likes: 156, lang: 'en', origin: 'בריטניה 🇬🇧' }
  }
];

const QuoteCard = ({ type, data }) => {
  const isPositive = type === 'positive';
  const isHebrew = data.lang === 'he';

  return (
    <div className={`group p-6 rounded-[2rem] border backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
      isPositive ? 'bg-emerald-500/10 border-emerald-500/20 shadow-emerald-500/5' : 'bg-rose-500/10 border-rose-500/20 shadow-rose-500/5'
    }`}>
      <div className="flex justify-between items-center mb-6">
        <div className={`flex items-center gap-3 px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase ${isPositive ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
          {isPositive ? <Heart size={12} fill="currentColor" /> : <AlertTriangle size={12} />}
          {isPositive ? 'Epic Win' : 'Roast Zone'}
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70">
           <ThumbsUp size={12} className={isPositive ? 'text-emerald-400' : 'text-rose-400'} />
           <span className="text-xs font-mono font-bold">{data.likes.toLocaleString()}</span>
        </div>
      </div>

      <div className="relative">
        <Quote className={`absolute -top-6 -right-2 opacity-10 ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`} size={60} />
        <p className={`text-xl font-bold leading-relaxed mb-4 text-white ${isHebrew ? 'text-right' : 'text-left italic font-serif'}`} dir={isHebrew ? 'rtl' : 'ltr'}>
          "{data.original}"
        </p>
        <div className="flex items-center gap-3 text-xs font-bold text-white/40 mb-4">
          <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 flex items-center gap-2">
            <MapPin size={12} /> {data.origin}
          </div>
        </div>
        {!isHebrew && data.translation && (
          <div className="pt-4 border-t border-white/5">
             <p className="text-xs text-white/30 uppercase tracking-widest mb-2 font-black">Translation</p>
             <p className="text-sm text-white/70 leading-relaxed" dir="rtl">{data.translation}</p>
          </div>
        )}
      </div>
    </div>
  );
};

const App = () => {
  const [selectedId, setSelectedId] = useState(countryData[0].id);

  const active = useMemo(() =>
    countryData.find(c => c.id === selectedId), [selectedId]
  );

  const engagementData = useMemo(() =>
    countryData.map(c => ({
      name: c.name,
      comments: c.totalComments,
      color: c.color
    })).sort((a, b) => b.comments - a.comments), []
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-10 font-sans selection:bg-indigo-500/30 overflow-x-hidden" dir="rtl">
      <style>{`
        @keyframes slow-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .bg-blur { position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none; overflow: hidden; }
        .blob { position: absolute; border-radius: 50%; filter: blur(100px); opacity: 0.15; animation: slow-spin 20s linear infinite; }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
      `}</style>

      {/* Futuristic Background Blobs */}
      <div className="bg-blur">
        <div className="blob bg-indigo-600 w-[500px] h-[500px] -top-20 -left-20" />
        <div className="blob bg-fuchsia-600 w-[600px] h-[600px] bottom-0 -right-20" />
      </div>

      <header className="max-w-7xl mx-auto mb-16 relative z-10">
        <div className="flex flex-col border-b border-white/10 pb-10 items-start">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black tracking-widest uppercase">
               <Sparkles size={14} className="animate-pulse" /> Global Insights Hub
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none italic">
              EUROVISION <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-fuchsia-400 uppercase">2026</span>
            </h1>
            <div className="text-slate-400 font-medium text-lg max-w-xl">
              ניתוח סנטימנט המבוסס על <span className="text-white font-bold underline decoration-indigo-500">מעל 30000</span> תגובות יוטיוב.
              <div className="mt-2 text-indigo-300 font-bold tracking-widest text-sm flex items-center gap-2">
                 Built with ♥️ by Aviad Hudady
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto relative z-10 space-y-12">

        {/* Unified Engagement Chart */}
        <section className="bg-white/5 border border-white/10 rounded-[3rem] p-8 backdrop-blur-3xl">
           <div className="flex items-center gap-4 mb-10">
              <div className="p-4 bg-indigo-500/20 rounded-2xl text-indigo-400">
                 <BarChart3 size={24} />
              </div>
              <div>
                 <h2 className="text-2xl font-black text-white tracking-tight">מדד המעורבות הכללי (Global Buzz)</h2>
                 <p className="text-sm text-slate-500">התפלגות כמות התגובות המצטברת לכל שיר</p>
              </div>
           </div>
           <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={engagementData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 'bold'}} dy={10} />
                    <Tooltip
                       cursor={{fill: 'rgba(255,255,255,0.05)', radius: 10}}
                       contentStyle={{backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1.5rem', textAlign: 'right'}}
                       itemStyle={{ color: '#f1f5f9', fontWeight: 'bold' }}
                       labelStyle={{ color: '#94a3b8', marginBottom: '4px' }}
                    />
                    <Bar dataKey="comments" radius={[15, 15, 0, 0]} barSize={50}>
                       {engagementData.map((entry, index) => (
                          <Cell key={index} fill={entry.name.includes(active.name) ? '#fff' : entry.color} opacity={entry.name.includes(active.name) ? 1 : 0.4} />
                       ))}
                    </Bar>
                 </BarChart>
              </ResponsiveContainer>
           </div>
        </section>

        {/* Country Picker - Modern Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
           {countryData.map(c => (
              <button
                key={c.id}
                onClick={() => setSelectedId(c.id)}
                className={`relative group p-6 rounded-[2rem] border transition-all duration-300 overflow-hidden ${
                  selectedId === c.id
                  ? 'bg-white border-white'
                  : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                }`}
              >
                <div className={`absolute -right-4 -bottom-4 text-7xl opacity-10 grayscale group-hover:grayscale-0 transition-all ${selectedId === c.id ? 'opacity-20 grayscale-0' : ''}`}>
                   {c.flag}
                </div>
                <div className="relative z-10 flex flex-col items-center gap-3">
                   <span className="text-3xl">{c.flag}</span>
                   <span className={`font-black tracking-tight text-sm ${selectedId === c.id ? 'text-slate-950' : 'text-white'}`}>
                      {c.name.toUpperCase()}
                   </span>
                </div>
              </button>
           ))}
        </div>

        {/* Detailed Country View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

           {/* Left side analysis */}
           <div className="lg:col-span-8 space-y-8">

              {/* Emotions & Languages Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="bg-white/5 border border-white/10 rounded-[3rem] p-8 backdrop-blur-md">
                    <h3 className="text-xl font-black mb-8 flex items-center gap-3 text-white">
                       <TrendingUp className="text-indigo-400" size={20} /> רגשות בקהל
                    </h3>
                    <div className="h-64 relative">
                       <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                             <Pie data={active.emotions} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={8} dataKey="value">
                                {active.emotions.map((entry, index) => <Cell key={index} fill={entry.color} stroke="none" />)}
                             </Pie>
                             <Tooltip contentStyle={{display: 'none'}} />
                          </PieChart>
                       </ResponsiveContainer>
                       <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                          <span className="text-3xl font-black text-white">{active.emotions[0].value}%</span>
                          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">{active.emotions[0].name.split(' ')[0]}</span>
                       </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mt-8">
                       {active.emotions.map((emo, idx) => (
                          <div key={idx} className="flex items-center gap-2 p-2.5 rounded-2xl bg-white/5 border border-white/5">
                             <div className="w-2 h-2 rounded-full" style={{backgroundColor: emo.color}} />
                             <span className="text-[10px] font-black text-slate-400 truncate uppercase">{emo.name.split(' ')[0]}</span>
                             <span className="text-xs font-bold text-white mr-auto">{emo.value}%</span>
                          </div>
                       ))}
                    </div>
                 </div>

                 <div className="bg-white/5 border border-white/10 rounded-[3rem] p-8 backdrop-blur-md">
                    <h3 className="text-xl font-black mb-8 flex items-center gap-3 text-white">
                       <Globe className="text-indigo-400" size={20} /> תפוצת שפות (Top 10)
                    </h3>
                    <div className="space-y-2 overflow-y-auto max-h-[350px] pr-2 custom-scrollbar">
                       {active.languages.map((lang, idx) => (
                          <div key={idx} className="flex items-center gap-4 p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors group">
                             <span className="text-2xl w-10 text-center">{lang.flag}</span>
                             <div className="flex-1">
                                <div className="flex justify-between items-center mb-1">
                                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-white transition-colors">{lang.name}</span>
                                   <span className="text-xs font-mono font-bold text-indigo-400">{lang.value}%</span>
                                </div>
                                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                   <div className="h-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 rounded-full" style={{width: `${lang.value}%`}} />
                                </div>
                             </div>
                          </div>
                       ))}
                    </div>
                 </div>
              </div>

              {/* Leading Topics Card */}
              <div className="bg-white/5 border border-white/10 rounded-[3rem] p-10 backdrop-blur-md overflow-hidden relative">
                 <div className="absolute top-0 left-0 w-32 h-32 bg-indigo-500/20 blur-[80px] -translate-x-10 -translate-y-10" />
                 <h3 className="text-xl font-black mb-10 flex items-center gap-3 text-white relative z-10">
                    <ListChecks className="text-indigo-400" size={20} /> 7 מוקדי עניין מובילים
                 </h3>
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
                    {active.topics.map((topic, idx) => (
                       <div key={idx} className="group p-5 rounded-[2rem] bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-all hover:bg-indigo-500/5">
                          <div className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-2">#0{idx + 1}</div>
                          <p className="text-sm font-bold text-white leading-tight h-10 mb-4 line-clamp-2">{topic.name}</p>
                          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                             <div className="h-full bg-indigo-500 rounded-full transition-all duration-1000" style={{width: `${(topic.value / active.topics[0].value) * 100}%`}} />
                          </div>
                       </div>
                    ))}
                 </div>
              </div>

              {/* Strategic Insights */}
              <div className="bg-white/5 border border-white/10 rounded-[3rem] p-10 backdrop-blur-md relative overflow-hidden">
                 <h3 className="text-xl font-black mb-10 flex items-center gap-3 text-white">
                    <Info className="text-indigo-400" size={20} /> סיכום אסטרטגי ותובנות שיח
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                       <div className="p-6 rounded-[2.5rem] bg-indigo-500/5 border border-indigo-500/10">
                          <div className="flex items-center gap-3 text-indigo-400 mb-4">
                             <MessageSquare size={18} />
                             <span className="text-[10px] font-black uppercase tracking-widest">Main Discourse</span>
                          </div>
                          <p className="text-sm text-slate-300 leading-relaxed font-medium">{active.summary.discourse}</p>
                       </div>
                       <div className="p-6 rounded-[2.5rem] bg-emerald-500/5 border border-emerald-500/10">
                          <div className="flex items-center gap-3 text-emerald-400 mb-4">
                             <Star size={18} />
                             <span className="text-[10px] font-black uppercase tracking-widest">The Pros</span>
                          </div>
                          <p className="text-sm text-slate-300 leading-relaxed font-medium">{active.summary.pros}</p>
                       </div>
                    </div>
                    <div className="space-y-6">
                       <div className="p-6 rounded-[2.5rem] bg-rose-500/5 border border-rose-500/10">
                          <div className="flex items-center gap-3 text-rose-400 mb-4">
                             <AlertTriangle size={18} />
                             <span className="text-[10px] font-black uppercase tracking-widest">The Cons</span>
                          </div>
                          <p className="text-sm text-slate-300 leading-relaxed font-medium">{active.summary.cons}</p>
                       </div>
                       <div className="p-8 rounded-[2.5rem] bg-slate-900 border border-white/10 shadow-2xl relative overflow-hidden group">
                          <div className="absolute top-0 left-0 w-full h-full bg-indigo-500/10 group-hover:bg-indigo-500/20 transition-all pointer-events-none" />
                          <div className="flex items-center gap-3 text-indigo-300 mb-4 relative z-10">
                             <Zap size={18} />
                             <span className="text-[10px] font-black uppercase tracking-widest">The Verdict</span>
                          </div>
                          <p className="text-lg font-black text-white leading-tight relative z-10">{active.summary.verdict}</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Right side Profile & Quotes */}
           <div className="lg:col-span-4 space-y-8 sticky top-10">

              {/* Artist Card */}
              <div className="bg-slate-900 rounded-[3rem] p-10 border border-white/10 shadow-2xl relative overflow-hidden group">
                 <div className="absolute -bottom-20 -right-20 text-[12rem] opacity-5 transition-transform group-hover:scale-110">
                    {active.flag}
                 </div>
                 <div className="relative z-10">
                    <div className="flex items-center gap-5 mb-10">
                       <div className="p-5 bg-white/5 border border-white/10 rounded-[2rem] text-indigo-400 backdrop-blur-xl">
                          <Music size={40} strokeWidth={2.5} />
                       </div>
                       <div>
                          <p className="text-indigo-400 text-[10px] font-black tracking-[0.3em] uppercase mb-2">Artist Profile</p>
                          <h3 className="text-3xl font-black text-white leading-none mb-1">{active.artist}</h3>
                          <p className="text-slate-500 font-serif italic text-xl uppercase tracking-tighter">{active.song}</p>
                       </div>
                    </div>
                    <div className="space-y-6 pt-10 border-t border-white/5">
                       <div className="flex justify-between items-end">
                          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Sentiment Score</span>
                          <span className="text-3xl font-black text-emerald-400 leading-none">
                             {active.emotions.filter(e => ['שמחה', 'הערצה', 'אופטימיות'].includes(e.name)).reduce((a,b) => a + b.value, 0)}%
                          </span>
                       </div>
                       <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-emerald-500 to-indigo-500 rounded-full"
                            style={{width: `${active.emotions.filter(e => ['שמחה', 'הערצה', 'אופטימיות'].includes(e.name)).reduce((a,b) => a + b.value, 0)}%`}} />
                       </div>
                    </div>
                 </div>
              </div>

              {/* Quotes */}
              <div className="space-y-8">
                 <div className="flex items-center justify-between px-4">
                    <h3 className="text-sm font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
                       <MessageSquare size={14} /> Power Feedback
                    </h3>
                 </div>
                 <QuoteCard type="positive" data={active.positiveQuote} />
                 <QuoteCard type="negative" data={active.negativeQuote} />
              </div>

           </div>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto mt-20 pb-20 text-center border-t border-white/5 pt-10 flex flex-col items-center gap-2">
         <div className="inline-flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">
            <Layers size={14} /> AI Sentiment Processor v4.0 • Eurovision 2026
         </div>
         <div className="text-indigo-400 font-bold tracking-widest text-sm flex items-center gap-2 mt-2">
            Built with ♥️ by Aviad Hudady
         </div>
      </footer>
    </div>
  );
};

export default App;