import React, { useState } from 'react';
import { UserJournalEntry } from '../types';
import { 
  BookOpen, 
  Sparkles, 
  Plus, 
  Save, 
  Trash2, 
  PenTool, 
  Check, 
  Feather, 
  Clock, 
  Search,
  Bot
} from 'lucide-react';

interface JournalTabProps {
  onSendToStudio: (content: string, author: string, hashtag: string) => void;
}

export const JournalTab: React.FC<JournalTabProps> = ({ onSendToStudio }) => {
  const [entries, setEntries] = useState<UserJournalEntry[]>([
    {
      id: 'journal-1',
      title: 'تدبر آية ﴿أَلَمْ نَكُنْ مَعَكُمْ؟﴾ والسرائر',
      content: 'السير في ركاب الصالحين بالجسد لا يكفي ما لم تخضع السريرية والقلب لوجه الله. المقياس الحقيقي ليس المظهر الخارجي بل الخبيئة والصدق في المحن.',
      verseOrTopic: '﴿أَلَمْ نَكُنْ مَعَكُمْ؟﴾',
      createdAt: 'اليوم، 10:15 AM',
      hashtag: '#تشابهت_الصفوف_وافترقت_القلوب_!',
      category: 'البصيرة والسريرة'
    }
  ]);

  // AI Assistant form state
  const [promptTopic, setPromptTopic] = useState('');
  const [promptContext, setPromptContext] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Manual entry form state
  const [manualTitle, setManualTitle] = useState('');
  const [manualContent, setManualContent] = useState('');

  // Call server-side Gemini API (/api/gemini/reflect)
  const handleGenerateReflection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptTopic.trim()) return;

    setIsGenerating(true);

    try {
      const response = await fetch('/api/gemini/reflect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: promptTopic, context: promptContext }),
      });

      const data = await response.json();
      if (data.success && data.reflection) {
        const ref = data.reflection;
        const newEntry: UserJournalEntry = {
          id: `journal-${Date.now()}`,
          title: ref.title || 'خاطرة جديدة من مساعد التدبر',
          content: `${ref.content}\n\n💡 توجيه عملي: ${ref.actionPoint}`,
          verseOrTopic: promptTopic,
          createdAt: new Date().toLocaleDateString('ar-SA', { day: 'numeric', month: 'short', year: 'numeric' }),
          hashtag: ref.hashtag || '#تدبر_القرآن_!',
          isAiGenerated: true,
          category: ref.category
        };

        setEntries([newEntry, ...entries]);
        setPromptTopic('');
        setPromptContext('');
        alert('تم توليد الخاطرة وتوثيقها في دفتر التدوين بنجاح!');
      } else {
        alert(data.error || 'حدث خطأ أثناء توليد الخاطرة');
      }
    } catch (err) {
      console.error(err);
      alert('تعذر الاتصال بمساعد التدبر بالذكاء الاصطناعي');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveManual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualContent.trim()) return;

    const newEntry: UserJournalEntry = {
      id: `journal-${Date.now()}`,
      title: manualTitle.trim() || 'تدوير شخصي',
      content: manualContent,
      createdAt: 'الآن',
      hashtag: '#تدوين_شخصي_!'
    };

    setEntries([newEntry, ...entries]);
    setManualTitle('');
    setManualContent('');
  };

  const handleDeleteEntry = (id: string) => {
    if (confirm('هل أنت تأكد من حذف هذه الخاطرة من التدوين؟')) {
      setEntries(entries.filter(e => e.id !== id));
    }
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header */}
      <div className="bg-[#1A1A1A] text-white rounded-3xl p-6 sm:p-8 border border-[#5A5A40]/30 space-y-3 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-full bg-[#5A5A40] text-white">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-extrabold text-amber-200 uppercase tracking-widest">ركيزة التوثيق وتدوين الخواطر</span>
            <h1 className="text-xl sm:text-2xl font-extrabold font-amiri text-white">
              دفتر التوثيق الشخصي ومساعد التدبر
            </h1>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-[#F9F7F2]/80 font-tajawal max-w-3xl leading-relaxed">
          وثّق خواطرك الشخصية وتأملاتك الإيمانية، واستعن بمساعد التدبر التفاعلي المصمم لمساعدتك في صياغة درر التأمل في الآيات والمواقف الحياتية.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* AI Reflection Assistant Generator Form */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-[#1A1A1A] text-white rounded-3xl p-6 border border-[#5A5A40]/30 space-y-4 shadow-md">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-amber-200" />
              <h2 className="text-base font-extrabold font-tajawal text-white">
                مساعد التدبر والخواطر (Gemini AI)
              </h2>
            </div>
            <p className="text-xs text-[#F9F7F2]/80 leading-relaxed font-tajawal">
              أدخل أي آية قرآنية، حديث شريف، أو موقف حيائي، وسيصوغ لك المساعد خاطرة بليغة مع لمحة عمل وهاشتاق مخصص.
            </p>

            <form onSubmit={handleGenerateReflection} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-amber-100">الآية أو الموضوع المراد التدبر فيه:</label>
                <input
                  type="text"
                  value={promptTopic}
                  onChange={(e) => setPromptTopic(e.target.value)}
                  required
                  placeholder="مثال: ﴿وَكُنتُ عَلَيْهِمْ شَهِيدًا مَّا دُمْتُ فِيهِمْ﴾ أو بر الوالدين بعد الكبر"
                  className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-stone-400 focus:outline-none focus:border-[#5A5A40]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-amber-100">سياق إضافي أو شعور خاص (اختياري):</label>
                <input
                  type="text"
                  value={promptContext}
                  onChange={(e) => setPromptContext(e.target.value)}
                  placeholder="مثال: التركيز على سكينة القلب وقت الابتلاء"
                  className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-stone-400 focus:outline-none focus:border-[#5A5A40]"
                />
              </div>

              <button
                type="submit"
                disabled={isGenerating || !promptTopic.trim()}
                className="w-full py-3 rounded-full bg-[#5A5A40] hover:bg-[#4A4A30] text-white font-extrabold text-xs transition-colors flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
              >
                {isGenerating ? <Sparkles className="w-4 h-4 animate-spin text-amber-200" /> : <Sparkles className="w-4 h-4 text-amber-200" />}
                <span>{isGenerating ? 'جاري صياغة الخاطرة بالذكاء الاصطناعي...' : 'توليد خاطرة تدبرية'}</span>
              </button>
            </form>
          </div>

          {/* Manual Entry Form */}
          <div className="glass-card rounded-3xl p-6 border border-[#5A5A40]/20 space-y-4 shadow-xs">
            <h3 className="text-xs font-extrabold text-[#1A1A1A] font-tajawal flex items-center gap-2 border-b border-[#5A5A40]/15 pb-2 border-r-4 border-r-[#5A5A40] pr-2">
              <Feather className="w-4 h-4 text-[#5A5A40]" />
              <span>أضف خاطرة شخصية يدوية:</span>
            </h3>

            <form onSubmit={handleSaveManual} className="space-y-3 text-xs">
              <input
                type="text"
                value={manualTitle}
                onChange={(e) => setManualTitle(e.target.value)}
                placeholder="عنوان الخاطرة..."
                className="w-full p-2.5 rounded-xl bg-white border border-[#5A5A40]/20 text-[#1A1A1A] focus:outline-none"
              />
              <textarea
                value={manualContent}
                onChange={(e) => setManualContent(e.target.value)}
                required
                rows={3}
                placeholder="اكتب خواطرك وتأملاتك هنا..."
                className="w-full p-3 rounded-xl bg-white border border-[#5A5A40]/20 text-[#1A1A1A] focus:outline-none font-amiri text-sm"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-[#1A1A1A] hover:bg-black text-white font-bold text-xs transition-colors flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4 text-amber-200" />
                <span>حفظ الخاطرة يدويًا</span>
              </button>
            </form>
          </div>

        </div>

        {/* User Journal Entries Timeline */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-[#1A1A1A] font-tajawal flex items-center gap-2 border-r-4 border-r-[#5A5A40] pr-3">
              <BookOpen className="w-5 h-5 text-[#5A5A40]" />
              <span>الخواطر والتدبرات الموثقة ({entries.length}):</span>
            </h2>
          </div>

          <div className="space-y-4">
            {entries.map((entry) => (
              <article
                key={entry.id}
                className="glass-card rounded-2xl p-6 border border-[#5A5A40]/20 shadow-xs space-y-3 relative group"
              >
                <div className="flex items-center justify-between border-b border-[#5A5A40]/15 pb-2">
                  <div className="flex items-center gap-2">
                    {entry.isAiGenerated && (
                      <span className="px-3 py-0.5 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] font-bold text-[10px] flex items-center gap-1 border border-[#5A5A40]/20">
                        <Sparkles className="w-3 h-3 text-[#5A5A40]" />
                        <span>مساعد الذكاء الاصطناعي</span>
                      </span>
                    )}
                    <h3 className="text-sm font-extrabold text-[#1A1A1A] font-tajawal">
                      {entry.title}
                    </h3>
                  </div>

                  <span className="text-[11px] text-[#1A1A1A]/50 font-tajawal font-medium">
                    {entry.createdAt}
                  </span>
                </div>

                {entry.verseOrTopic && (
                  <p className="text-xs text-[#5A5A40] font-bold bg-[#5A5A40]/10 p-2.5 rounded-xl border border-[#5A5A40]/20">
                    الموضوع / الآية: {entry.verseOrTopic}
                  </p>
                )}

                <p className="text-base text-[#1A1A1A] font-amiri leading-relaxed font-semibold whitespace-pre-line">
                  {entry.content}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-[#5A5A40]/15 text-xs">
                  <span className="font-extrabold text-[#5A5A40]">{entry.hashtag}</span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onSendToStudio(entry.content, 'تدوين شخصي', entry.hashtag || '#تدبر_!')}
                      className="flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#5A5A40] hover:bg-[#4A4A30] text-white font-bold text-xs shadow-xs"
                    >
                      <PenTool className="w-3.5 h-3.5" />
                      <span>تصميم كبطاقة</span>
                    </button>

                    <button
                      onClick={() => handleDeleteEntry(entry.id)}
                      className="p-1.5 rounded-full border border-[#5A5A40]/20 hover:bg-rose-50 text-[#1A1A1A]/40 hover:text-rose-600 transition-colors"
                      title="حذف"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}

            {entries.length === 0 && (
              <div className="text-center py-12 glass-card rounded-2xl border border-[#5A5A40]/20 p-8 space-y-2">
                <BookOpen className="w-10 h-10 text-[#5A5A40]/40 mx-auto" />
                <p className="text-xs font-bold text-[#1A1A1A]">لم تقم بتوثيق أي خاطرة حتى الآن</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
