import React, { useState } from 'react';
import { ReflectionQuote, CategoryType } from '../types';
import { 
  BookmarkCheck, 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Volume2, 
  Folder, 
  BookMarked, 
  Heart, 
  Share2, 
  Sparkles,
  Search,
  Tag
} from 'lucide-react';

interface CollectionsTabProps {
  quotes: ReflectionQuote[];
  onToggleBookmark: (id: string) => void;
  onSendToStudio: (content: string, author: string, hashtag: string) => void;
}

export const CollectionsTab: React.FC<CollectionsTabProps> = ({
  quotes,
  onToggleBookmark,
  onSendToStudio
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'المحفوظات'>('الكل');
  const [searchFilter, setSearchFilter] = useState('');
  
  // Continuous Audio Player state
  const [isPlayingPlaylist, setIsPlayingPlaylist] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

  const bookmarkedQuotes = quotes.filter(q => q.isBookmarked);

  const displayedQuotes = quotes.filter(q => {
    if (selectedCategory === 'المحفوظات') {
      return q.isBookmarked;
    }
    const matchesCat = selectedCategory === 'الكل' || q.category === selectedCategory;
    const matchesSearch = !searchFilter || q.content.includes(searchFilter) || q.hashtag.includes(searchFilter);
    return matchesCat && matchesSearch;
  });

  const categoriesWithCounts = [
    { name: 'الكل' as const, count: quotes.length },
    { name: 'المحفوظات' as const, count: bookmarkedQuotes.length },
    { name: 'الإحسان والوالدين' as const, count: quotes.filter(q => q.category === 'الإحسان والوالدين').length },
    { name: 'الوقت والهمة' as const, count: quotes.filter(q => q.category === 'الوقت والهمة').length },
    { name: 'الصلاة والسكينة' as const, count: quotes.filter(q => q.category === 'الصلاة والسكينة').length },
    { name: 'العلم والإتقان' as const, count: quotes.filter(q => q.category === 'العلم والإتقان').length },
    { name: 'البصيرة والسريرة' as const, count: quotes.filter(q => q.category === 'البصيرة والسريرة').length },
    { name: 'التربية والقيم' as const, count: quotes.filter(q => q.category === 'التربية والقيم').length },
    { name: 'الحمد والرضا' as const, count: quotes.filter(q => q.category === 'الحمد والرضا').length },
  ];

  // Speech playlist controls
  const playPlaylist = (index: number) => {
    if (!('speechSynthesis' in window)) {
      alert('المتصفح لا يدعم التشغيل الصوتي المستمر.');
      return;
    }

    window.speechSynthesis.cancel();

    if (index >= displayedQuotes.length) {
      setIsPlayingPlaylist(false);
      return;
    }

    setCurrentTrackIndex(index);
    const targetQuote = displayedQuotes[index];
    const textToRead = `${targetQuote.content}. ${targetQuote.hashtag}. ${targetQuote.author}`;

    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.9;

    utterance.onend = () => {
      playPlaylist(index + 1);
    };

    utterance.onerror = () => {
      setIsPlayingPlaylist(false);
    };

    window.speechSynthesis.speak(utterance);
    setIsPlayingPlaylist(true);
  };

  const stopPlaylist = () => {
    window.speechSynthesis.cancel();
    setIsPlayingPlaylist(false);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header */}
      <div className="bg-[#1A1A1A] text-white rounded-3xl p-6 sm:p-8 border border-[#5A5A40]/30 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-full bg-[#5A5A40] text-white">
              <Folder className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-extrabold text-amber-200 uppercase tracking-widest">ركيزة التجميع والتصنيف</span>
              <h1 className="text-xl sm:text-2xl font-extrabold font-amiri text-white">
                المكتبة المبوبة والأرشيف الشامل
              </h1>
            </div>
          </div>

          {/* Audio Playlist Player Trigger */}
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md p-2 px-3 rounded-2xl border border-white/10 w-full sm:w-auto justify-between">
            <div className="flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-amber-200" />
              <span className="text-xs font-bold text-white font-tajawal">الأرشيف الصوتي المتواصل:</span>
            </div>
            {isPlayingPlaylist ? (
              <button
                onClick={stopPlaylist}
                className="flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-rose-600 text-white font-bold text-xs hover:bg-rose-700 shadow-xs"
              >
                <Pause className="w-3.5 h-3.5" />
                <span>إيقاف</span>
              </button>
            ) : (
              <button
                onClick={() => playPlaylist(0)}
                disabled={displayedQuotes.length === 0}
                className="flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#5A5A40] text-white font-bold text-xs hover:bg-[#4A4A30] disabled:opacity-50 shadow-xs"
              >
                <Play className="w-3.5 h-3.5" />
                <span>تشغيل الكل</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Categories Sidebar Grid */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="text-xs font-extrabold text-[#1A1A1A] font-tajawal flex items-center gap-1.5 border-r-4 border-r-[#5A5A40] pr-2">
            <Tag className="w-4 h-4 text-[#5A5A40]" />
            <span>التصنيفات المتاحة ({categoriesWithCounts.length}):</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
            {categoriesWithCounts.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`flex items-center justify-between p-3.5 rounded-2xl text-xs font-bold transition-all border ${
                  selectedCategory === cat.name
                    ? 'bg-[#5A5A40] text-white border-[#5A5A40] shadow-xs scale-[1.02]'
                    : 'glass-card text-[#1A1A1A] border-[#5A5A40]/20 hover:bg-[#5A5A40]/10'
                }`}
              >
                <span>{cat.name}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                  selectedCategory === cat.name ? 'bg-amber-200 text-[#1A1A1A]' : 'bg-[#5A5A40]/10 text-[#5A5A40]'
                }`}>
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Displayed Category List */}
        <div className="lg:col-span-8 space-y-4">
          
          <div className="flex items-center justify-between glass-card p-4 rounded-2xl border border-[#5A5A40]/20 shadow-xs">
            <h3 className="text-sm font-extrabold text-[#1A1A1A] font-tajawal">
              عرض: <span className="text-[#5A5A40]">{selectedCategory}</span> ({displayedQuotes.length})
            </h3>

            <div className="relative max-w-xs w-full">
              <Search className="w-3.5 h-3.5 text-[#5A5A40] absolute right-3 top-2.5 pointer-events-none" />
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="تصفية الخواطر..."
                className="w-full pr-8 pl-3 py-1.5 rounded-full bg-white border border-[#5A5A40]/25 text-xs text-[#1A1A1A] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-4">
            {displayedQuotes.map((q, idx) => (
              <div
                key={q.id}
                className={`glass-card rounded-2xl p-5 border transition-all space-y-3 ${
                  isPlayingPlaylist && currentTrackIndex === idx
                    ? 'border-2 border-[#5A5A40] shadow-md bg-[#5A5A40]/10'
                    : 'border-[#5A5A40]/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#5A5A40] text-white font-bold text-xs flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="text-xs font-bold text-[#1A1A1A]">{q.author}</span>
                  </div>
                  <span className="text-[11px] px-3 py-0.5 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] font-bold border border-[#5A5A40]/20">
                    {q.category}
                  </span>
                </div>

                <p className="text-base text-[#1A1A1A] font-amiri leading-relaxed font-semibold">
                  "{q.content}"
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-[#5A5A40]/15 text-xs">
                  <span className="font-extrabold text-[#5A5A40]">{q.hashtag}</span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onToggleBookmark(q.id)}
                      className={`p-2 rounded-full border text-xs transition-all ${
                        q.isBookmarked ? 'bg-[#5A5A40] text-white border-[#5A5A40]' : 'border-[#5A5A40]/20 text-[#1A1A1A] hover:bg-[#5A5A40]/10'
                      }`}
                    >
                      <BookmarkCheck className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onSendToStudio(q.content, q.author, q.hashtag)}
                      className="px-4 py-1.5 rounded-full bg-[#1A1A1A] hover:bg-black text-white font-bold text-xs transition-colors"
                    >
                      تصميم بطاقة
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {displayedQuotes.length === 0 && (
              <div className="text-center py-12 glass-card rounded-2xl border border-[#5A5A40]/20 p-8 space-y-2">
                <BookMarked className="w-10 h-10 text-[#5A5A40]/40 mx-auto" />
                <p className="text-xs font-bold text-[#1A1A1A]">لا يوجد عنصر للعرض في هذا التصنيف حالياً</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
