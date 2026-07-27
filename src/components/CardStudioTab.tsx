import React, { useState, useRef } from 'react';
import { CardDesignConfig } from '../types';
import { 
  PenTool, 
  Sparkles, 
  Download, 
  Copy, 
  Check, 
  Palette, 
  Type, 
  Feather, 
  RefreshCw,
  Layout,
  SlidersHorizontal
} from 'lucide-react';

interface CardStudioTabProps {
  initialConfig?: Partial<CardDesignConfig>;
}

export const CardStudioTab: React.FC<CardStudioTabProps> = ({ initialConfig }) => {
  const [config, setConfig] = useState<CardDesignConfig>({
    quote: initialConfig?.quote || 'من شأن النفوس أن تعظم من الإحسان ما جاء على ندرة ، وتستصغر منه ما جاء على دأب ؛ ولذلك يخفى فضل الوالدين...',
    author: initialConfig?.author || 'ش عبدالرحمن بخش',
    hashtag: initialConfig?.hashtag || '#فاجزهما_عن_الإحسان_إحسانًا_!',
    backgroundStyle: initialConfig?.backgroundStyle || 'gold',
    fontFamily: initialConfig?.fontFamily || 'amiri',
    showLogo: true,
    showBorder: true,
    fontSize: 'md',
    textAlign: 'center'
  });

  const [aiInput, setAiInput] = useState('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Call Gemini API to polish raw text into a quote
  const handleAiEnhance = async () => {
    if (!aiInput.trim()) return;
    setIsLoadingAi(true);

    try {
      const response = await fetch('/api/gemini/card-text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: aiInput }),
      });

      const data = await response.json();
      if (data.success && data.cardData) {
        setConfig(prev => ({
          ...prev,
          quote: data.cardData.quote,
          hashtag: data.cardData.suggestedHashtag || prev.hashtag,
          author: data.cardData.authorName || prev.author,
        }));
        setAiInput('');
      } else {
        alert(data.error || 'حدث خطأ أثناء الصياغة');
      }
    } catch (err) {
      console.error(err);
      alert('تعذر الاتصال بخدمة الصياغة بالذكاء الاصطناعي');
    } finally {
      setIsLoadingAi(false);
    }
  };

  const handleCopyFormattedText = () => {
    const textToCopy = `"${config.quote}"\n\n— ${config.author}\n${config.hashtag}\n\n[عبر منصة ألم نكن معكم]`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  // Quick HTML Canvas to PNG exporter
  const handleDownloadImage = () => {
    if (!cardRef.current) return;
    setIsExporting(true);

    // Simple canvas drawing trick
    const node = cardRef.current;
    const canvas = document.createElement('canvas');
    const width = node.offsetWidth * 2;
    const height = node.offsetHeight * 2;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      setIsExporting(false);
      return;
    }

    // Render simple background card preview onto canvas
    let bgColor = '#1c1917'; // default dark
    let textColor = '#fef3c7';
    let borderColor = '#b45309';

    if (config.backgroundStyle === 'parchment') {
      bgColor = '#fdfbf7';
      textColor = '#1c1917';
      borderColor = '#92400e';
    } else if (config.backgroundStyle === 'gold') {
      bgColor = '#78350f';
      textColor = '#fffbeb';
      borderColor = '#f59e0b';
    } else if (config.backgroundStyle === 'emerald') {
      bgColor = '#064e3b';
      textColor = '#ecfdf5';
      borderColor = '#10b981';
    } else if (config.backgroundStyle === 'indigo') {
      bgColor = '#1e1b4b';
      textColor = '#e0e7ff';
      borderColor = '#6366f1';
    } else if (config.backgroundStyle === 'minimal') {
      bgColor = '#ffffff';
      textColor = '#1c1917';
      borderColor = '#e7e5e4';
    }

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);

    if (config.showBorder) {
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 12;
      ctx.strokeRect(20, 20, width - 40, height - 40);
    }

    // Text rendering
    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.font = '28px "Amiri", serif';

    // Title / Brand
    if (config.showLogo) {
      ctx.font = 'bold 24px "Cairo", sans-serif';
      ctx.fillText('أَلَمْ نَكُنْ مَعَكُمْ', width / 2, 80);
    }

    // Main Quote wrap
    ctx.font = '32px "Amiri", serif';
    const words = config.quote.split(' ');
    let line = '';
    let y = 180;
    const maxWidth = width - 120;

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && n > 0) {
        ctx.fillText(line, width / 2, y);
        line = words[n] + ' ';
        y += 48;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, width / 2, y);

    // Footer Author & Hashtag
    ctx.font = 'bold 24px "Tajawal", sans-serif';
    ctx.fillText(`— ${config.author}`, width / 2, y + 80);
    ctx.font = '20px "Tajawal", sans-serif';
    ctx.fillText(config.hashtag, width / 2, y + 120);

    // Download link
    const link = document.createElement('a');
    link.download = `بطاقة_ألم_نكن_معكم_${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    setIsExporting(false);
  };

  // Background style map
  const getCardStyle = () => {
    switch (config.backgroundStyle) {
      case 'parchment':
        return 'bg-[#fdfbf7] text-stone-900 border-amber-900/40 bg-pattern-dots';
      case 'gold':
        return 'bg-gradient-to-br from-amber-800 via-amber-900 to-amber-950 text-amber-50 border-amber-500/50 shadow-amber-950/30';
      case 'emerald':
        return 'bg-gradient-to-br from-emerald-900 via-stone-900 to-emerald-950 text-emerald-100 border-emerald-500/40';
      case 'indigo':
        return 'bg-gradient-to-br from-slate-900 via-indigo-950 to-stone-900 text-indigo-100 border-indigo-500/40';
      case 'dark-pattern':
        return 'bg-stone-950 text-amber-200 border-amber-700/60 bg-pattern-islamic';
      case 'minimal':
      default:
        return 'bg-white text-stone-900 border-stone-300';
    }
  };

  const getFontFamilyClass = () => {
    switch (config.fontFamily) {
      case 'amiri': return 'font-amiri';
      case 'cairo': return 'font-cairo';
      case 'tajawal': default: return 'font-tajawal';
    }
  };

  const getFontSizeClass = () => {
    switch (config.fontSize) {
      case 'sm': return 'text-base sm:text-lg leading-relaxed';
      case 'lg': return 'text-xl sm:text-2xl leading-loose';
      case 'xl': return 'text-2xl sm:text-3xl leading-loose';
      case 'md': default: return 'text-lg sm:text-xl leading-relaxed';
    }
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Studio Header */}
      <div className="bg-[#1A1A1A] text-white rounded-3xl p-6 sm:p-8 border border-[#5A5A40]/30 space-y-3 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-full bg-[#5A5A40] text-white">
            <PenTool className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold font-amiri text-white">
              استوديو تصميم ونشر البطاقات
            </h1>
            <p className="text-xs sm:text-sm text-[#F9F7F2]/70 font-tajawal">
              صمم ونظّم بطاقات الاقتباسات والدرر بالخطوط والأنماط البصرية الجمالية.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Live Card Canvas Preview */}
        <div className="lg:col-span-7 space-y-4 sticky top-28">
          <div className="flex items-center justify-between text-xs font-bold text-stone-700">
            <span>معاينة البطاقة الجاهزة للنشر:</span>
            <span className="text-stone-400">حجم تلقائي 1:1 للشبكات</span>
          </div>

          {/* Rendered Live Card Element */}
          <div
            ref={cardRef}
            className={`relative min-h-[380px] sm:min-h-[440px] rounded-3xl p-8 sm:p-12 flex flex-col justify-between transition-all duration-300 shadow-2xl overflow-hidden ${getCardStyle()}`}
          >
            {/* Optional Frame Border */}
            {config.showBorder && (
              <div className="absolute inset-4 rounded-2xl border-2 border-current opacity-30 pointer-events-none"></div>
            )}

            {/* Logo Badge */}
            {config.showLogo && (
              <div className="flex items-center justify-center gap-2 relative z-10 opacity-90">
                <Feather className="w-5 h-5 text-amber-400" />
                <span className="text-xs sm:text-sm font-extrabold font-amiri tracking-widest">
                  أَلَمْ نَكُنْ مَعَكُمْ
                </span>
              </div>
            )}

            {/* Main Quote Content */}
            <div className={`my-auto py-6 relative z-10 text-${config.textAlign} ${getFontFamilyClass()} ${getFontSizeClass()}`}>
              "{config.quote}"
            </div>

            {/* Author & Hashtag Footer */}
            <div className="relative z-10 space-y-1.5 text-center border-t border-current/20 pt-4 opacity-95">
              <p className="text-xs sm:text-sm font-bold font-tajawal">
                — {config.author}
              </p>
              <p className="text-[11px] sm:text-xs font-semibold opacity-85 dir-ltr">
                {config.hashtag}
              </p>
            </div>
          </div>

          {/* Export Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={handleDownloadImage}
              disabled={isExporting}
              className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#5A5A40] hover:bg-[#4A4A30] text-white font-extrabold text-xs shadow-md transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>{isExporting ? 'جاري التصدير...' : 'تحميل البطاقة صورة (PNG)'}</span>
            </button>

            <button
              onClick={handleCopyFormattedText}
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1A1A1A] hover:bg-black text-white font-extrabold text-xs transition-colors"
            >
              {copiedText ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-amber-200" />}
              <span>{copiedText ? 'تم نسخ النص' : 'نسخ النص منسقًا'}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Customization Controls & AI Helper */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* AI Helper Box */}
          <div className="glass-card border border-[#5A5A40]/20 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-[#5A5A40] font-extrabold text-xs">
              <Sparkles className="w-4 h-4" />
              <span>مساعد الصياغة بالذكاء الاصطناعي</span>
            </div>
            <p className="text-xs text-[#1A1A1A]/70 font-tajawal">
              اكتب فكرتك أو آية تدبرت فيها، وسيقوم الذكاء الاصطناعي بتحويلها إلى حكمة بليغة مصاغة للبطاقة.
            </p>
            <div className="space-y-2">
              <textarea
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="أدخل فكرتك أو الخاطرة هنا..."
                className="w-full p-3 rounded-xl bg-white border border-[#5A5A40]/25 text-xs text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#5A5A40] min-h-[70px]"
              />
              <button
                onClick={handleAiEnhance}
                disabled={isLoadingAi || !aiInput.trim()}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#5A5A40] hover:bg-[#4A4A30] disabled:opacity-50 text-white font-bold text-xs transition-colors"
              >
                {isLoadingAi ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-amber-200" />}
                <span>{isLoadingAi ? 'جاري التهيئة...' : 'صياغة الاقتباس بالذكاء الاصطناعي'}</span>
              </button>
            </div>
          </div>

          {/* Manual Editor Controls */}
          <div className="glass-card rounded-2xl p-6 border border-[#5A5A40]/20 space-y-5">
            <h3 className="text-xs font-extrabold text-[#1A1A1A] font-tajawal border-b border-[#5A5A40]/15 pb-2 flex items-center gap-2 border-r-4 border-r-[#5A5A40] pr-2">
              <SlidersHorizontal className="w-4 h-4 text-[#5A5A40]" />
              <span>خيارات تصميم البطاقة:</span>
            </h3>

            {/* Quote Text Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#1A1A1A]">نص الخاطرة / الاقتباس:</label>
              <textarea
                value={config.quote}
                onChange={(e) => setConfig({ ...config, quote: e.target.value })}
                rows={4}
                className="w-full p-3 rounded-xl bg-white border border-[#5A5A40]/20 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40] font-amiri text-base"
              />
            </div>

            {/* Author & Hashtag */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-[#1A1A1A]">الكاتب / القائل:</label>
                <input
                  type="text"
                  value={config.author}
                  onChange={(e) => setConfig({ ...config, author: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-white border border-[#5A5A40]/20 text-xs text-[#1A1A1A]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-[#1A1A1A]">الهاشتاق:</label>
                <input
                  type="text"
                  value={config.hashtag}
                  onChange={(e) => setConfig({ ...config, hashtag: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-white border border-[#5A5A40]/20 text-xs text-[#1A1A1A] dir-ltr text-right"
                />
              </div>
            </div>

            {/* Background Style Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#1A1A1A] flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-[#5A5A40]" />
                <span>نمط الخلفية:</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'gold', label: 'ذهبي ملكي' },
                  { id: 'parchment', label: 'رق ورقـي' },
                  { id: 'emerald', label: 'زمردي عميق' },
                  { id: 'indigo', label: 'سماء كحلي' },
                  { id: 'dark-pattern', label: 'زخرفة دكنة' },
                  { id: 'minimal', label: 'أبيض بسيط' }
                ].map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setConfig({ ...config, backgroundStyle: style.id as any })}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                      config.backgroundStyle === style.id
                        ? 'bg-[#5A5A40] text-white border-[#5A5A40] shadow-xs'
                        : 'bg-white text-[#1A1A1A] border-[#5A5A40]/20 hover:bg-[#5A5A40]/10'
                    }`}
                  >
                    {style.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Font Family */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#1A1A1A] flex items-center gap-1.5">
                <Type className="w-3.5 h-3.5 text-[#5A5A40]" />
                <span>نوع الخط العربي:</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'amiri', label: 'خط أميري' },
                  { id: 'tajawal', label: 'خط تجول' },
                  { id: 'cairo', label: 'خط القاهرة' }
                ].map((font) => (
                  <button
                    key={font.id}
                    onClick={() => setConfig({ ...config, fontFamily: font.id as any })}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                      config.fontFamily === font.id
                        ? 'bg-[#5A5A40] text-white border-[#5A5A40] shadow-xs'
                        : 'bg-white text-[#1A1A1A] border-[#5A5A40]/20 hover:bg-[#5A5A40]/10'
                    }`}
                  >
                    {font.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Font Size & Alignment */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-stone-700">حجم الخط:</label>
                <select
                  value={config.fontSize}
                  onChange={(e) => setConfig({ ...config, fontSize: e.target.value as any })}
                  className="w-full p-2.5 rounded-lg bg-stone-50 border border-stone-200 text-xs text-stone-800"
                >
                  <option value="sm">صغير (18px)</option>
                  <option value="md">متوسط (20px)</option>
                  <option value="lg">كبير (24px)</option>
                  <option value="xl">كبير جداً (28px)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-stone-700">محاذاة النص:</label>
                <select
                  value={config.textAlign}
                  onChange={(e) => setConfig({ ...config, textAlign: e.target.value as any })}
                  className="w-full p-2.5 rounded-lg bg-stone-50 border border-stone-200 text-xs text-stone-800"
                >
                  <option value="center">وسط</option>
                  <option value="right">يمين</option>
                </select>
              </div>
            </div>

            {/* Toggles */}
            <div className="flex items-center justify-between pt-2 border-t border-stone-100">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-stone-700">
                <input
                  type="checkbox"
                  checked={config.showLogo}
                  onChange={(e) => setConfig({ ...config, showLogo: e.target.checked })}
                  className="rounded text-amber-600 focus:ring-amber-500"
                />
                <span>إظهار شعار المنصة</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-stone-700">
                <input
                  type="checkbox"
                  checked={config.showBorder}
                  onChange={(e) => setConfig({ ...config, showBorder: e.target.checked })}
                  className="rounded text-amber-600 focus:ring-amber-500"
                />
                <span>إظهار الإطار الزخرفي</span>
              </label>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
