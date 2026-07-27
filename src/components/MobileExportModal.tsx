import React, { useState, useEffect } from 'react';
import { 
  Smartphone, 
  Apple, 
  Download, 
  CheckCircle2, 
  Copy, 
  Check, 
  X, 
  Code2, 
  Terminal, 
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Layers,
  ArrowRight
} from 'lucide-react';

interface MobileExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileExportModal: React.FC<MobileExportModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'pwa' | 'capacitor' | 'config'>('pwa');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  if (!isOpen) return null;

  const handleInstallPwa = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
    } else {
      alert('لتثبيت التطبيق على جهازك:\n- في أندرويد/كروم: اضغط القائمة (⋮) ثم "تثبيت التطبيق".\n- في آيفون/سفاري: اضغط زر المشاركة (Share) ثم اختر "إضافة إلى الشاشة الرئيسية".');
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  const capacitorCommands = `# 1. تثبيت حزمة Capacitor في مشروعك
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios

# 2. بناء ملفات الموقع
npm run build

# 3. تهيئة وإضافة منصات الأندرويد والآيفون
npx cap init "معكم" "com.maakum.app" --web-dir "dist"
npx cap add android
npx cap add ios

# 4. مزامنة الملفات وفتح المشروع في بيئة التطوير
npx cap sync
npx cap open android  # لفتح أندرويد ستوديو
npx cap open ios      # لفتح Xcode للمكائن التي تعمل بنظام macOS`;

  const capacitorConfigJson = `{
  "appId": "com.maakum.app",
  "appName": "معكم",
  "webDir": "dist",
  "bundledWebRuntime": false,
  "server": {
    "androidScheme": "https"
  },
  "plugins": {
    "SplashScreen": {
      "launchShowDuration": 2000,
      "backgroundColor": "#F9F7F2"
    },
    "StatusBar": {
      "style": "DARK",
      "backgroundColor": "#5A5A40"
    }
  }
}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#F9F7F2] text-[#1A1A1A] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#5A5A40]/30 font-tajawal relative">
        
        {/* Modal Header */}
        <div className="bg-[#1A1A1A] text-white p-6 sm:p-8 rounded-t-3xl relative">
          <button
            onClick={onClose}
            className="absolute top-5 left-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            title="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 rounded-2xl bg-[#5A5A40] text-white shadow-xs">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold text-amber-200 uppercase tracking-widest">
                تحويل جاهز • Android & Apple App Store
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold font-amiri text-white">
                تصدير وتحويل إلى تطبيق جوال (iOS & Android)
              </h2>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#F9F7F2]/80 mt-2 leading-relaxed">
            المنصة مبنية ومجهزة بالكامل وفق معايير تطبيقات الجوال الحديثة (PWA & Native Capacitor Wrapper)، مما يُمكنك من رفعها على متجر أبل ومتجر جوجل بلاي مباشرة.
          </p>
        </div>

        {/* Navigation Tabs inside Modal */}
        <div className="flex border-b border-[#5A5A40]/20 bg-white/60 px-6 pt-3 gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('pwa')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all ${
              activeTab === 'pwa'
                ? 'bg-[#5A5A40] text-white shadow-xs'
                : 'text-[#1A1A1A]/70 hover:bg-[#5A5A40]/10'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-200" />
            <span>التثبيت المباشر (PWA)</span>
          </button>

          <button
            onClick={() => setActiveTab('capacitor')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all ${
              activeTab === 'capacitor'
                ? 'bg-[#5A5A40] text-white shadow-xs'
                : 'text-[#1A1A1A]/70 hover:bg-[#5A5A40]/10'
            }`}
          >
            <Terminal className="w-4 h-4 text-amber-200" />
            <span>خطوات تحويل Capacitor (Native)</span>
          </button>

          <button
            onClick={() => setActiveTab('config')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all ${
              activeTab === 'config'
                ? 'bg-[#5A5A40] text-white shadow-xs'
                : 'text-[#1A1A1A]/70 hover:bg-[#5A5A40]/10'
            }`}
          >
            <Code2 className="w-4 h-4 text-amber-200" />
            <span>إعدادات التطبيق (Config)</span>
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 sm:p-8 space-y-6">

          {/* TAB 1: PWA Instant Install */}
          {activeTab === 'pwa' && (
            <div className="space-y-6">
              <div className="glass-card p-6 rounded-2xl border border-[#5A5A40]/20 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#5A5A40] text-white flex items-center justify-center font-bold text-xl">
                      📱
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-[#1A1A1A]">
                        تثبيت المنصة كتطبيق ويب تقدمي (PWA)
                      </h3>
                      <p className="text-xs text-[#1A1A1A]/70">
                        يعمل بدون متجر، ويدعم العمل أوفلاين وسرعة الاستجابة على الأندرويد والآيفون.
                      </p>
                    </div>
                  </div>

                  {isInstalled ? (
                    <span className="px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-xs flex items-center gap-1.5 border border-emerald-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>مثبت حالياً</span>
                    </span>
                  ) : (
                    <button
                      onClick={handleInstallPwa}
                      className="px-5 py-2.5 rounded-full bg-[#5A5A40] hover:bg-[#4A4A30] text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-2"
                    >
                      <Download className="w-4 h-4 text-amber-200" />
                      <span>تثبيت التطبيق الآن</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[#5A5A40]/15">
                  <div className="bg-white p-4 rounded-xl border border-[#5A5A40]/20 space-y-2">
                    <div className="flex items-center gap-2 font-bold text-xs text-[#1A1A1A]">
                      <Smartphone className="w-4 h-4 text-[#5A5A40]" />
                      <span>خطوات تثبيت الأندرويد (Android):</span>
                    </div>
                    <ol className="list-decimal list-inside text-xs text-[#1A1A1A]/80 space-y-1">
                      <li>افتح المنصة في متصفح جوجل كروم.</li>
                      <li>اضغط زر "تثبيت التطبيق" أعلاه أو قائمة المتصفح (⋮).</li>
                      <li>اختر "التثبيت" وسظهر رمز التطبيق على شاشتك الرئيسية.</li>
                    </ol>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-[#5A5A40]/20 space-y-2">
                    <div className="flex items-center gap-2 font-bold text-xs text-[#1A1A1A]">
                      <Apple className="w-4 h-4 text-[#5A5A40]" />
                      <span>خطوات تثبيت الآيفون (iOS Safari):</span>
                    </div>
                    <ol className="list-decimal list-inside text-xs text-[#1A1A1A]/80 space-y-1">
                      <li>افتح الموقع في متصفح سفاري (Safari).</li>
                      <li>اضغط زر المشاركة السفلي (Share icon ⎋).</li>
                      <li>اختر "إضافة إلى الشاشة الرئيسية" (Add to Home Screen).</li>
                    </ol>
                  </div>
                </div>
              </div>

              {/* Store Readiness Checklist */}
              <div className="bg-white p-6 rounded-2xl border border-[#5A5A40]/20 space-y-3">
                <h4 className="text-sm font-extrabold text-[#1A1A1A] font-tajawal flex items-center gap-2 border-r-4 border-r-[#5A5A40] pr-3">
                  <ShieldCheck className="w-5 h-5 text-[#5A5A40]" />
                  <span>جاهزية متطلبات المتاجر (Google Play & Apple App Store Checklist)</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#F9F7F2] border border-[#5A5A40]/15">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>دعم كامل للغة العربية والاتجاه RTL</span>
                  </div>

                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#F9F7F2] border border-[#5A5A40]/15">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>ملف Manifest ورمز أجهزة iOS (Apple Touch Icon)</span>
                  </div>

                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#F9F7F2] border border-[#5A5A40]/15">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>دعم التخزين المحلي والعمل دون اتصال (Service Worker)</span>
                  </div>

                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#F9F7F2] border border-[#5A5A40]/15">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>قياسات أزرار مريحة للمس (&gt;44px Touch Targets)</span>
                  </div>

                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#F9F7F2] border border-[#5A5A40]/15">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>توافق كامل مع نتوء الشاشة (Viewport Safe Area Fit)</span>
                  </div>

                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#F9F7F2] border border-[#5A5A40]/15">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>سرعة استجابة واستجابة بصرية ملساء</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Capacitor Native Building */}
          {activeTab === 'capacitor' && (
            <div className="space-y-5">
              <div className="bg-[#1A1A1A] text-white p-5 rounded-2xl border border-[#5A5A40]/30 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-amber-200 font-bold text-xs">
                    <Terminal className="w-4 h-4" />
                    <span>أوامر تحويل المشروع إلى أندرويد وiOS باستخدام Capacitor</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(capacitorCommands, 'cap-cmd')}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
                  >
                    {copiedCmd === 'cap-cmd' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCmd === 'cap-cmd' ? 'تم نسخ الأوامر' : 'نسخ الأوامر'}</span>
                  </button>
                </div>

                <pre className="text-[11px] font-mono text-emerald-300 bg-black/60 p-4 rounded-xl overflow-x-auto leading-relaxed dir-ltr text-left">
                  {capacitorCommands}
                </pre>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="bg-white p-5 rounded-2xl border border-[#5A5A40]/20 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-sm text-[#1A1A1A]">
                    <Smartphone className="w-5 h-5 text-[#5A5A40]" />
                    <span>استخراج ملف Android APK / AAB:</span>
                  </div>
                  <p className="text-[#1A1A1A]/80 leading-relaxed">
                    بعد تشغيل الأمر <code className="bg-[#F9F7F2] px-1 py-0.5 rounded font-mono text-[10px]">npx cap open android</code> سيتم فتح أندرويد ستوديو. قم باختيار:
                    <br />
                    <span className="font-bold">Build &gt; Build Bundle(s) / APK(s) &gt; Build APK</span> لإنشاء الملف الجاهز للتثبيت أو الرفع لمتجر Play Console.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-[#5A5A40]/20 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-sm text-[#1A1A1A]">
                    <Apple className="w-5 h-5 text-[#5A5A40]" />
                    <span>استخراج حزمة iOS IPA لمتجر App Store:</span>
                  </div>
                  <p className="text-[#1A1A1A]/80 leading-relaxed">
                    بعد تشغيل الأمر <code className="bg-[#F9F7F2] px-1 py-0.5 rounded font-mono text-[10px]">npx cap open ios</code> سيتم فتح Xcode. اختر جهازك المعين أو اختر
                    <br />
                    <span className="font-bold">Product &gt; Archive</span> لتصدير الحزمة لمتجر App Store Connect أو TestFlight.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Configuration Files */}
          {activeTab === 'config' && (
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-2xl border border-[#5A5A40]/20 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1A1A1A] font-mono">capacitor.config.json</span>
                  <button
                    onClick={() => copyToClipboard(capacitorConfigJson, 'config-json')}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5A5A40] text-white text-xs font-bold transition-colors"
                  >
                    {copiedCmd === 'config-json' ? <Check className="w-3.5 h-3.5 text-amber-200" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCmd === 'config-json' ? 'تم النسخ' : 'نسخ الإعدادات'}</span>
                  </button>
                </div>

                <pre className="text-[11px] font-mono text-stone-800 bg-[#F9F7F2] p-4 rounded-xl overflow-x-auto leading-relaxed dir-ltr text-left border border-[#5A5A40]/15">
                  {capacitorConfigJson}
                </pre>
              </div>

              <div className="p-4 rounded-xl bg-[#5A5A40]/10 border border-[#5A5A40]/20 text-xs text-[#1A1A1A] leading-relaxed">
                💡 <span className="font-bold">ملاحظة مطوّر:</span> جميع ملفات الضبط والإعدادات (<code className="font-mono">capacitor.config.json</code> و <code className="font-mono">manifest.json</code> و <code className="font-mono">sw.js</code>) مضافة بالفعل داخل جذر المشروع ويمكن استخراج الكود الكامل واستخدامه مباشرة.
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="bg-[#F9F7F2] px-6 py-4 border-t border-[#5A5A40]/20 rounded-b-3xl flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-[#5A5A40] font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>متوافق ومُختبر للتحويل المباشر</span>
          </div>

          <button
            onClick={onClose}
            className="px-6 py-2 rounded-full bg-[#1A1A1A] hover:bg-black text-white text-xs font-bold transition-colors"
          >
            إغلاق
          </button>
        </div>

      </div>
    </div>
  );
};
