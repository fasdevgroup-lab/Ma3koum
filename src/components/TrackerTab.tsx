import React, { useState } from 'react';
import { DailyHabitLog } from '../types';
import { 
  CalendarCheck, 
  Clock, 
  Sparkles, 
  BookOpen, 
  Heart, 
  Flame, 
  CheckCircle2, 
  Plus, 
  Award, 
  TrendingUp,
  Star
} from 'lucide-react';

export const TrackerTab: React.FC = () => {
  const [logs, setLogs] = useState<DailyHabitLog[]>([
    {
      id: 'log-1',
      date: 'اليوم',
      minutesSaved: 45,
      prayerTranquilityScore: 5,
      learningTask: 'قراءة في تحرير البخاري ومسائل الضبط والتدقيق',
      gratitudeNote: 'الحمد لله على تيسير ما كان معسرًا وعافية البدن',
      isCompleted: true
    },
    {
      id: 'log-2',
      date: 'أمس',
      minutesSaved: 60,
      prayerTranquilityScore: 4,
      learningTask: 'مراجعة جزئين من القرآن الكريم بحضور قلب',
      gratitudeNote: 'الحمد لله على نعمة الوالدين وتوفيقه لإكرامهم',
      isCompleted: true
    }
  ]);

  // Form input states
  const [minutes, setMinutes] = useState(30);
  const [prayerScore, setPrayerScore] = useState(5);
  const [learning, setLearning] = useState('');
  const [gratitude, setGratitude] = useState('');

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!learning.trim()) return;

    const newLog: DailyHabitLog = {
      id: `log-${Date.now()}`,
      date: new Date().toLocaleDateString('ar-SA', { weekday: 'long', day: 'numeric', month: 'short' }),
      minutesSaved: Number(minutes),
      prayerTranquilityScore: Number(prayerScore),
      learningTask: learning,
      gratitudeNote: gratitude || 'الحمد لله حمداً كثيراً طيباً مباركاً فيه',
      isCompleted: true
    };

    setLogs([newLog, ...logs]);
    setLearning('');
    setGratitude('');
    alert('تم حفظ إنجاز اليوم في سجل الهمة والمتابعة بنجاح!');
  };

  const totalMinutesSaved = logs.reduce((acc, curr) => acc + curr.minutesSaved, 0);
  const avgTranquility = (logs.reduce((acc, curr) => acc + curr.prayerTranquilityScore, 0) / (logs.length || 1)).toFixed(1);

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header */}
      <div className="bg-[#1A1A1A] text-white rounded-3xl p-6 sm:p-8 border border-[#5A5A40]/30 space-y-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-full bg-[#5A5A40] text-white">
            <CalendarCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-extrabold text-amber-200 uppercase tracking-widest">ركيزة المتابعة والدفع</span>
            <h1 className="text-xl sm:text-2xl font-extrabold font-amiri text-white">
              سجل الهمة وحفظ الدقائق والسكينة
            </h1>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-[#F9F7F2]/80 font-tajawal max-w-3xl leading-relaxed">
          "احرص على الدقائق ، فالساعات ستنضبط من تلقاء نفسها... وفي كل لحظة متّسع لشيء يُنجز مهما بدا صغيرًا".
        </p>

        {/* Overview Stat Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-stone-300 block font-bold font-tajawal">مجموع الدقائق المستثمرة</span>
              <span className="text-2xl font-extrabold text-amber-200 font-tajawal">{totalMinutesSaved} دقيقة</span>
            </div>
            <Clock className="w-8 h-8 text-amber-200/40" />
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-stone-300 block font-bold font-tajawal">مؤشر السكينة وحضور القلب</span>
              <span className="text-2xl font-extrabold text-amber-200 font-tajawal">{avgTranquility} / 5</span>
            </div>
            <Heart className="w-8 h-8 text-rose-300/40" />
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-stone-300 block font-bold font-tajawal">سلسلة الأيام المنتظمة</span>
              <span className="text-2xl font-extrabold text-amber-200 font-tajawal">{logs.length} أيام متواصلة</span>
            </div>
            <Flame className="w-8 h-8 text-amber-200/40" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Daily Entry Form */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8 border border-[#5A5A40]/20 shadow-xs space-y-5">
          <div className="flex items-center gap-2 border-b border-[#5A5A40]/15 pb-3 border-r-4 border-r-[#5A5A40] pr-3">
            <Plus className="w-5 h-5 text-[#5A5A40]" />
            <h2 className="text-base font-extrabold text-[#1A1A1A] font-tajawal">
              تدوين إنجاز اليوم (#مشروعك_في_الإجازة)
            </h2>
          </div>

          <form onSubmit={handleAddLog} className="space-y-4 text-xs">
            
            {/* Minutes Saved */}
            <div className="space-y-1.5">
              <label className="font-bold text-[#1A1A1A] flex items-center justify-between">
                <span>1. الدقائق المستثمرة اليوم (#حفظ_الدقائق):</span>
                <span className="text-[#5A5A40] font-extrabold text-sm">{minutes} دقيقة</span>
              </label>
              <input
                type="range"
                min={5}
                max={180}
                step={5}
                value={minutes}
                onChange={(e) => setMinutes(Number(e.target.value))}
                className="w-full accent-[#5A5A40] cursor-pointer"
              />
              <span className="text-[10px] text-[#5A5A40] block text-left dir-ltr font-mono">
                [5 - 180 min]
              </span>
            </div>

            {/* Prayer Focus & Tranquility */}
            <div className="space-y-1.5 pt-2 border-t border-[#5A5A40]/15">
              <label className="font-bold text-[#1A1A1A] block">
                2. مستوى السكينة وحضور القلب في الصلاة (#مطاردة_قلب_شارد):
              </label>
              <div className="flex items-center justify-between gap-1 bg-white p-2 rounded-xl border border-[#5A5A40]/20">
                {[1, 2, 3, 4, 5].map((score) => (
                  <button
                    type="button"
                    key={score}
                    onClick={() => setPrayerScore(score)}
                    className={`flex-1 py-1.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1 transition-all ${
                      prayerScore === score
                        ? 'bg-[#5A5A40] text-white shadow-xs'
                        : 'text-[#1A1A1A]/70 hover:bg-[#5A5A40]/10'
                    }`}
                  >
                    <span>{score}</span>
                    <Star className={`w-3 h-3 ${prayerScore >= score ? 'fill-amber-300 text-amber-300' : ''}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Learning Task */}
            <div className="space-y-1.5 pt-2 border-t border-[#5A5A40]/15">
              <label className="font-bold text-[#1A1A1A] block">
                3. مشروع التعلم أو الضبط والإتقان اليوم (#لا_كبير_على_التعلُّم):
              </label>
              <textarea
                value={learning}
                onChange={(e) => setLearning(e.target.value)}
                required
                placeholder="مثال: مراجعة باب من أبواب العلم، أو قراءة كتاب، أو تدريب..."
                rows={2}
                className="w-full p-3 rounded-xl bg-white border border-[#5A5A40]/20 text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40]"
              />
            </div>

            {/* Gratitude Note */}
            <div className="space-y-1.5 pt-2 border-t border-[#5A5A40]/15">
              <label className="font-bold text-[#1A1A1A] block">
                4. لمحة حمد وشكر على ما تيسّر اليوم (#فَلَنُحْيِيَنَّهُ_حَيَاةً_طَيِّبَةً):
              </label>
              <input
                type="text"
                value={gratitude}
                onChange={(e) => setGratitude(e.target.value)}
                placeholder="مثال: الحمد لله على سلامة النفس والرضا بالقدر..."
                className="w-full p-3 rounded-xl bg-white border border-[#5A5A40]/20 text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#5A5A40] hover:bg-[#4A4A30] text-white font-extrabold text-xs transition-colors shadow-md mt-2"
            >
              حفظ وتوثيق إنجاز اليوم
            </button>
          </form>
        </div>

        {/* History Logs View */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-[#1A1A1A] font-tajawal flex items-center gap-2 border-r-4 border-r-[#5A5A40] pr-3">
              <TrendingUp className="w-5 h-5 text-[#5A5A40]" />
              <span>سجل الإنجازات والهمة اليومية:</span>
            </h2>
            <span className="text-xs text-[#5A5A40] font-tajawal font-bold">
              عدد الأيام المسجلة: {logs.length}
            </span>
          </div>

          <div className="space-y-4">
            {logs.map((log) => (
              <div
                key={log.id}
                className="glass-card rounded-2xl p-5 border border-[#5A5A40]/20 shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between border-b border-[#5A5A40]/15 pb-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-bold text-[#1A1A1A]">{log.date}</span>
                  </div>
                  <span className="text-[11px] px-3 py-0.5 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] font-extrabold border border-[#5A5A40]/20">
                    {log.minutesSaved} دقيقة إنجاز
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#1A1A1A] font-tajawal">
                  <div className="bg-white/80 p-3 rounded-xl border border-[#5A5A40]/15 space-y-1">
                    <span className="text-[10px] font-extrabold text-[#5A5A40] block">العلم والهمة (#لا_كبير_على_التعلُّم):</span>
                    <p className="text-[#1A1A1A] font-medium">{log.learningTask}</p>
                  </div>

                  <div className="bg-white/80 p-3 rounded-xl border border-[#5A5A40]/15 space-y-1">
                    <span className="text-[10px] font-extrabold text-[#5A5A40] block">الرضا والحمد (#حياة_طيبة):</span>
                    <p className="text-[#1A1A1A] font-medium">{log.gratitudeNote}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#1A1A1A]/70 pt-1">
                  <span>حضور القلب بالصلاة: {log.prayerTranquilityScore} / 5</span>
                  <span className="text-[#5A5A40] font-extrabold">#الفرص_تأتي_على_ثوب_العمل_!</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
