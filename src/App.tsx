import React, { useState, useEffect } from 'react';
import { ActiveTab, ReflectionQuote, CategoryType, CardDesignConfig } from './types';
import { INITIAL_QUOTES } from './data/seedData';
import { Navbar } from './components/Navbar';
import { FeedTab } from './components/FeedTab';
import { CardStudioTab } from './components/CardStudioTab';
import { TrackerTab } from './components/TrackerTab';
import { CollectionsTab } from './components/CollectionsTab';
import { JournalTab } from './components/JournalTab';
import { MobileExportModal } from './components/MobileExportModal';
import { Feather, Heart, Smartphone } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('feed');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('الكل');
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [isMobileExportOpen, setIsMobileExportOpen] = useState(false);

  // Load quotes with persistence support
  const [quotes, setQuotes] = useState<ReflectionQuote[]>(() => {
    try {
      const saved = localStorage.getItem('alam_nakun_quotes');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error(e);
    }
    return INITIAL_QUOTES;
  });

  // Card Studio initial payload when clicking "تصميم" on any quote
  const [studioInitialConfig, setStudioInitialConfig] = useState<Partial<CardDesignConfig>>({});

  useEffect(() => {
    try {
      localStorage.setItem('alam_nakun_quotes', JSON.stringify(quotes));
    } catch (e) {
      console.error(e);
    }
  }, [quotes]);

  const handleToggleLike = (id: string) => {
    setQuotes(prev => prev.map(q => {
      if (q.id === id) {
        const isLiked = !q.isLiked;
        return {
          ...q,
          isLiked,
          likesCount: isLiked ? q.likesCount + 1 : q.likesCount - 1
        };
      }
      return q;
    }));
  };

  const handleToggleBookmark = (id: string) => {
    setQuotes(prev => prev.map(q => {
      if (q.id === id) {
        return {
          ...q,
          isBookmarked: !q.isBookmarked
        };
      }
      return q;
    }));
  };

  const handleSendToStudio = (content: string, author: string, hashtag: string) => {
    setStudioInitialConfig({
      quote: content,
      author,
      hashtag
    });
    setActiveTab('studio');
  };

  const totalBookmarksCount = quotes.filter(q => q.isBookmarked).length;

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#1A1A1A] font-tajawal flex flex-col justify-between selection:bg-amber-200 selection:text-[#1A1A1A]">
      
      {/* Mobile Export Modal */}
      <MobileExportModal
        isOpen={isMobileExportOpen}
        onClose={() => setIsMobileExportOpen(false)}
      />

      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        isAudioMuted={isAudioMuted}
        setIsAudioMuted={setIsAudioMuted}
        totalBookmarksCount={totalBookmarksCount}
        onOpenMobileExport={() => setIsMobileExportOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {activeTab === 'feed' && (
          <FeedTab
            quotes={quotes}
            onToggleLike={handleToggleLike}
            onToggleBookmark={handleToggleBookmark}
            onSendToStudio={handleSendToStudio}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            searchQuery={searchQuery}
          />
        )}

        {activeTab === 'studio' && (
          <CardStudioTab initialConfig={studioInitialConfig} />
        )}

        {activeTab === 'tracker' && (
          <TrackerTab />
        )}

        {activeTab === 'collections' && (
          <CollectionsTab
            quotes={quotes}
            onToggleBookmark={handleToggleBookmark}
            onSendToStudio={handleSendToStudio}
          />
        )}

        {activeTab === 'journal' && (
          <JournalTab onSendToStudio={handleSendToStudio} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white py-8 border-t border-[#5A5A40]/30 mt-12 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Feather className="w-4 h-4 text-amber-200" />
            <span className="font-bold text-white font-amiri text-base">منصة مَعَكُمْ</span>
            <span className="text-[#F9F7F2]/70">— منصة تفاعلية للخواطر ودرر الشيخ عبدالرحمن بخش وأهل الفضل</span>
          </div>

          <div className="flex items-center gap-4 text-[#F9F7F2]/70">
            <button
              onClick={() => setIsMobileExportOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold transition-colors"
            >
              <Smartphone className="w-3.5 h-3.5 text-amber-200" />
              <span>جاهز للتحويل لـ iOS & Android</span>
            </button>
            <span>•</span>
            <span className="flex items-center gap-1">
              <span>صُنعت بحب للإحسان والتدبر</span>
              <Heart className="w-3 h-3 text-rose-400 fill-rose-400" />
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}
