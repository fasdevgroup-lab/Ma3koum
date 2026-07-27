import React, { useState } from 'react';
import { ReflectionQuote, CategoryType } from '../types';
import { CATEGORIES_LIST } from '../data/seedData';
import { 
  Heart, 
  Bookmark, 
  Copy, 
  Share2, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  ExternalLink, 
  PenTool, 
  Check, 
  Quote,
  Flame,
  Clock,
  Tag,
  Video
} from 'lucide-react';

interface FeedTabProps {
  quotes: ReflectionQuote[];
  onToggleLike: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onSendToStudio: (content: string, author: string, hashtag: string) => void;
  selectedCategory: CategoryType;
  setSelectedCategory: (cat: CategoryType) => void;
  searchQuery: string;
}

export const FeedTab: React.FC<FeedTabProps> = ({
  quotes,
  onToggleLike,
  onToggleBookmark,
  onSendToStudio,
  selectedCategory,
  setSelectedCategory,
  searchQuery
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  // Filter quotes based on search query and category
  const filteredQuotes = quotes.filter(q => {
    const matchesCategory = selectedCategory === 'الكل' || q.category === selectedCategory;
    const matchesSearch = !searchQuery || 
      q.content.includes(searchQuery) || 
      q.hashtag.includes(searchQuery) ||
      q.author.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSpeak = (text: string, id: string) => {
    if (!('speechSynthesis' in window)) {
      alert('ميزة القراءة الصوتية غير مدعومة في متصفحك.');
      return;
    }

    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.9;
    
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    window.speechSynthesis.speak(utterance);
    setSpeakingId(id);
  };

  const featuredQuote = quotes.find(q => q.id === 'q25') || quotes[0];

  return (
    <div className="space-y-8 pb-12">
      
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden rounded-3xl bg-[#1A1A1A] p-6 sm:p-10 text-white border border-[#5A5A40]/30 shadow-xl">
        <div className="absolute inset-0 bg-pattern-dots opacity-10 pointer-events-none"></div>
        <div className="relative z-10 max-w-4xl space-y-5">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#5A5A40] text-white text-xs font-tajawal font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            <span>منصة ألم نكن معكم • الركائز الخمس</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold font-amiri text-white leading-tight">
            ﴿أَلَمْ نَكُنْ مَعَكُمْ؟﴾
          </h1>

          <p className="text-[#F9F7F2]/80 text-sm sm:text-base leading-relaxed font-tajawal max-w-3xl">
            منصة إبداعية وتشاركية تجمع بين عمق الكلمة الإيمانية ورصانة الطرح الأخلاقي، 
            تُجسد المتابعة والدفع والنشر والتجميع والتوثيق للخواطر ودرر الشيخ عبد الرحمن بخش وأهل الفضل.
          </p>

          {/* 5 Pillars Quick Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-2">
            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 text-center">
              <span className="block text-amber-200 font-extrabold text-sm font-tajawal">تتابع</span>
              <span className="text-[11px] text-stone-300 font-medium">الهمة والدقائق</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 text-center">
              <span className="block text-amber-200 font-extrabold text-sm font-tajawal">تدفع</span>
              <span className="text-[11px] text-stone-300 font-medium">التحفيز والسكينة</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 text-center">
              <span className="block text-amber-200 font-extrabold text-sm font-tajawal">تنشر</span>
              <span className="text-[11px] text-stone-300 font-medium">بطاقات وإقتباسات</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 text-center">
              <span className="block text-amber-200 font-extrabold text-sm font-tajawal">تجمع</span>
              <span className="text-[11px] text-stone-300 font-medium">الأرشيف والموسوعات</span>
            </div>
            <div className="col-span-2 sm:col-span-1 bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 text-center">
              <span className="block text-amber-200 font-extrabold text-sm font-tajawal">توثق</span>
              <span className="text-[11px] text-stone-300 font-medium">التدوين والسرائر</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Core Reflection Card */}
      {featuredQuote && (
        <section className="glass-card rounded-3xl p-6 sm:p-8 relative border-r-4 border-r-[#5A5A40] shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-[#5A5A40]" />
              <span className="font-tajawal text-xs font-extrabold text-[#5A5A40] uppercase tracking-widest block">
                تأمل اليوم • {featuredQuote.author}
              </span>
            </div>
            <span className="text-xs px-3 py-1 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] font-bold border border-[#5A5A40]/20">
              {featuredQuote.category}
            </span>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl sm:text-3xl font-amiri leading-relaxed text-[#1A1A1A] italic font-bold">
              "{featuredQuote.content}"
            </h2>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#5A5A40]/15">
              <div className="flex items-center gap-3 text-xs text-[#1A1A1A]/70 font-tajawal font-medium">
                <span className="font-bold text-[#1A1A1A]">{featuredQuote.author}</span>
                <span>•</span>
                <span>{featuredQuote.date}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] font-bold">
                  {featuredQuote.hashtag}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleSpeak(featuredQuote.content, featuredQuote.id)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#5A5A40] text-white text-xs font-bold hover:bg-[#4A4A30] transition-colors shadow-xs"
                >
                  {speakingId === featuredQuote.id ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  <span>استمع</span>
                </button>

                <button
                  onClick={() => onSendToStudio(featuredQuote.content, featuredQuote.author, featuredQuote.hashtag)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1A1A1A] text-white text-xs font-bold hover:bg-black transition-colors shadow-xs"
                >
                  <PenTool className="w-3.5 h-3.5 text-amber-200" />
                  <span>تصميم بطاقة</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Category Filter Pills */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-[#1A1A1A] font-tajawal flex items-center gap-2 border-r-4 border-[#5A5A40] pr-3">
            <Tag className="w-4 h-4 text-[#5A5A40]" />
            <span>تصفح حسب المسارات والموضوعات:</span>
          </h3>
          <span className="text-xs text-[#5A5A40] font-tajawal font-bold">
            عدد الخواطر: {filteredQuotes.length}
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {CATEGORIES_LIST.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                selectedCategory === cat
                  ? 'bg-[#5A5A40] text-white border-[#5A5A40] shadow-xs'
                  : 'bg-white/80 text-[#1A1A1A] border-[#5A5A40]/20 hover:bg-[#5A5A40]/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Video & Community Idea Submission Spotlight Card (Loai Ahmed Concept) */}
      <div className="bg-[#1A1A1A] text-white rounded-2xl p-6 border border-[#5A5A40]/30 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="p-3 bg-[#5A5A40] rounded-full text-white">
            <Video className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold text-amber-200 uppercase tracking-widest">تحويل الفكرة إلى منصة</span>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-white/15 text-stone-200 font-bold">لؤي أحمد</span>
            </div>
            <p className="text-xs sm:text-sm text-stone-200 font-tajawal mt-1">
              "وهذه فكرة لتحويلها إلى منصة تتابع وتدفع وتنشر وتجمع وتوثق..."
            </p>
          </div>
        </div>

        <a
          href="https://www.tiktok.com/@loaiahmed411/video/7660213216135499024"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#5A5A40] hover:bg-[#4A4A30] text-white font-bold text-xs transition-colors shrink-0"
        >
          <span>مشاهدة الفيديو الأصلي</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Main Stream of Reflection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredQuotes.map((q) => (
          <article
            key={q.id}
            className="glass-card rounded-2xl p-6 border border-[#5A5A40]/20 hover:border-[#5A5A40]/40 transition-all flex flex-col justify-between space-y-4 group hover:shadow-md"
          >
            <div className="space-y-3">
              {/* Header Badge */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#5A5A40] bg-[#5A5A40]/10 px-3 py-1 rounded-full border border-[#5A5A40]/20">
                  {q.author}
                </span>
                <span className="text-[11px] text-[#1A1A1A]/50 font-tajawal font-medium">
                  {q.date} • {q.time}
                </span>
              </div>

              {/* Body Content */}
              <p className="text-base sm:text-lg text-[#1A1A1A] font-amiri leading-relaxed font-semibold">
                "{q.content}"
              </p>

              {/* Accent Line & Hashtag */}
              <div className="space-y-2 pt-1">
                <div className="accent-line opacity-30"></div>
                <span className="inline-block text-xs font-extrabold text-[#5A5A40] font-tajawal">
                  {q.hashtag}
                </span>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="flex items-center justify-between pt-3 border-t border-[#5A5A40]/15 text-[#1A1A1A]/70 text-xs">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => onToggleLike(q.id)}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-full border transition-all ${
                    q.isLiked
                      ? 'bg-rose-50 border-rose-200 text-rose-600 font-bold'
                      : 'border-[#5A5A40]/20 hover:bg-[#5A5A40]/10 text-[#1A1A1A]'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${q.isLiked ? 'fill-rose-600 text-rose-600' : ''}`} />
                  <span>{q.likesCount}</span>
                </button>

                <button
                  onClick={() => onToggleBookmark(q.id)}
                  className={`p-2 rounded-full border transition-all ${
                    q.isBookmarked
                      ? 'bg-[#5A5A40] border-[#5A5A40] text-white'
                      : 'border-[#5A5A40]/20 hover:bg-[#5A5A40]/10 text-[#1A1A1A]'
                  }`}
                  title="حفظ إلى الأرشيف"
                >
                  <Bookmark className={`w-3.5 h-3.5 ${q.isBookmarked ? 'fill-white' : ''}`} />
                </button>

                <button
                  onClick={() => handleSpeak(q.content, q.id)}
                  className={`p-2 rounded-full border transition-all ${
                    speakingId === q.id
                      ? 'bg-[#5A5A40] border-[#5A5A40] text-white'
                      : 'border-[#5A5A40]/20 hover:bg-[#5A5A40]/10 text-[#1A1A1A]'
                  }`}
                  title="استماع صوتي"
                >
                  {speakingId === q.id ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleCopy(`${q.content}\n\n${q.hashtag} - ${q.author}`, q.id)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#5A5A40]/20 hover:bg-[#5A5A40]/10 text-[#1A1A1A] transition-colors"
                  title="نسخ النص"
                >
                  {copiedId === q.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === q.id ? 'تم النسخ' : 'نسخ'}</span>
                </button>

                <button
                  onClick={() => onSendToStudio(q.content, q.author, q.hashtag)}
                  className="flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#1A1A1A] hover:bg-black text-white font-bold transition-colors"
                  title="تحويل لبطاقة"
                >
                  <PenTool className="w-3.5 h-3.5 text-amber-200" />
                  <span className="hidden sm:inline">تصميم</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filteredQuotes.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-stone-200 p-8 space-y-3">
          <Quote className="w-10 h-10 text-amber-400 mx-auto" />
          <h3 className="text-base font-bold text-stone-800">لم نجد خواطر تطابق البحث</h3>
          <p className="text-xs text-stone-500">جرب البحث بكلمات أخرى أو اختر تصنيفًا مختلفًا.</p>
        </div>
      )}
    </div>
  );
};
