import React from 'react';
import { ActiveTab } from '../types';
import { 
  Compass, 
  PenTool, 
  CalendarCheck, 
  BookmarkCheck, 
  BookOpen, 
  Sparkles,
  Volume2,
  VolumeX,
  Search,
  Feather,
  Smartphone
} from 'lucide-react';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  isAudioMuted: boolean;
  setIsAudioMuted: (muted: boolean) => void;
  totalBookmarksCount: number;
  onOpenMobileExport: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  isAudioMuted,
  setIsAudioMuted,
  totalBookmarksCount,
  onOpenMobileExport
}) => {
  return (
    <header className="sticky top-0 z-50 bg-[#F9F7F2]/95 backdrop-blur-md border-b border-[#5A5A40]/20 text-[#1A1A1A] shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo & Tagline */}
          <div 
            onClick={() => setActiveTab('feed')}
            className="flex items-center space-x-3 space-x-reverse cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-full bg-[#5A5A40] flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
              <Feather className="w-5 h-5 text-amber-100" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-tajawal font-extrabold tracking-tight text-[#1A1A1A] border-b-2 border-[#5A5A40] pb-0.5 group-hover:text-[#5A5A40] transition-colors">
                  مَعَكُمْ
                </h1>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] font-bold border border-[#5A5A40]/20 hidden sm:inline-block">
                  منصة إبداعية
                </span>
              </div>
              <p className="text-[11px] text-[#5A5A40] font-tajawal font-medium hidden md:block mt-0.5">
                تُتابع • وتدفع • وتنشر • وتجمع • وتوثق
              </p>
            </div>
          </div>

          {/* Search bar */}
          <div className="hidden md:flex items-center relative max-w-xs w-full">
            <Search className="w-4 h-4 text-[#5A5A40] absolute right-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث في الخواطر، والدرر، والوسوم..."
              className="w-full pr-9 pl-4 py-2 bg-white/80 border border-[#5A5A40]/25 rounded-full text-xs text-[#1A1A1A] placeholder-[#1A1A1A]/50 focus:outline-none focus:border-[#5A5A40] focus:ring-1 focus:ring-[#5A5A40] transition-all"
            />
          </div>

          {/* Right Controls: Audio Toggle, Mobile App & Quick Info */}
          <div className="flex items-center space-x-2.5 space-x-reverse">
            <button
              onClick={() => setIsAudioMuted(!isAudioMuted)}
              title={isAudioMuted ? "تفعيل القراءة الصوتية" : "كتم القراءة الصوتية"}
              className="p-2.5 rounded-full bg-white hover:bg-[#5A5A40]/10 text-[#1A1A1A] border border-[#5A5A40]/20 transition-colors"
            >
              {isAudioMuted ? <VolumeX className="w-4 h-4 text-[#1A1A1A]/40" /> : <Volume2 className="w-4 h-4 text-[#5A5A40]" />}
            </button>

            <button
              onClick={onOpenMobileExport}
              title="تحويل وتصدير لتطبيق أندرويد وآيفون"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-xs transition-all border border-emerald-600/40"
            >
              <Smartphone className="w-4 h-4 text-emerald-200" />
              <span>تطبيق الجوال (iOS/Android)</span>
            </button>

            <button
              onClick={() => setActiveTab('journal')}
              className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-full bg-[#5A5A40] hover:bg-[#4A4A30] text-white text-xs font-bold shadow-xs transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-200" />
              <span>مساعد التدبر</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center justify-between sm:justify-start gap-1 sm:gap-2 border-t border-[#5A5A40]/15 py-2.5 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('feed')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === 'feed'
                ? 'bg-[#5A5A40] text-white shadow-xs'
                : 'text-[#1A1A1A]/70 hover:bg-[#5A5A40]/10 hover:text-[#1A1A1A]'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>الرئيسية والخواطر</span>
          </button>

          <button
            onClick={() => setActiveTab('studio')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === 'studio'
                ? 'bg-[#5A5A40] text-white shadow-xs'
                : 'text-[#1A1A1A]/70 hover:bg-[#5A5A40]/10 hover:text-[#1A1A1A]'
            }`}
          >
            <PenTool className="w-4 h-4" />
            <span>استوديو البطاقات والنشر</span>
          </button>

          <button
            onClick={() => setActiveTab('tracker')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === 'tracker'
                ? 'bg-[#5A5A40] text-white shadow-xs'
                : 'text-[#1A1A1A]/70 hover:bg-[#5A5A40]/10 hover:text-[#1A1A1A]'
            }`}
          >
            <CalendarCheck className="w-4 h-4" />
            <span>سجل الهمة والمتابعة</span>
          </button>

          <button
            onClick={() => setActiveTab('collections')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === 'collections'
                ? 'bg-[#5A5A40] text-white shadow-xs'
                : 'text-[#1A1A1A]/70 hover:bg-[#5A5A40]/10 hover:text-[#1A1A1A]'
            }`}
          >
            <BookmarkCheck className="w-4 h-4" />
            <span>الأرشيف والتجميع</span>
            {totalBookmarksCount > 0 && (
              <span className="bg-amber-200 text-[#1A1A1A] font-extrabold px-1.5 py-0.2 rounded-full text-[10px]">
                {totalBookmarksCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('journal')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === 'journal'
                ? 'bg-[#5A5A40] text-white shadow-xs'
                : 'text-[#1A1A1A]/70 hover:bg-[#5A5A40]/10 hover:text-[#1A1A1A]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>التوثيق وتدوين الخواطر</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
