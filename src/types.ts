export type CategoryType = 
  | 'الكل'
  | 'الإحسان والوالدين'
  | 'الوقت والهمة'
  | 'الصلاة والسكينة'
  | 'العلم والإتقان'
  | 'البصيرة والسريرة'
  | 'التربية والقيم'
  | 'الحمد والرضا';

export interface ReflectionQuote {
  id: string;
  author: string;
  date: string;
  time: string;
  content: string;
  hashtag: string;
  category: CategoryType;
  likesCount: number;
  isLiked?: boolean;
  isBookmarked?: boolean;
  sourceType: 'sheikh' | 'user' | 'community';
  mediaUrl?: string; // e.g. TikTok or video reference
  mediaType?: 'video' | 'audio' | 'text';
}

export interface UserJournalEntry {
  id: string;
  title: string;
  content: string;
  verseOrTopic?: string;
  createdAt: string;
  hashtag?: string;
  isAiGenerated?: boolean;
  category?: CategoryType;
  notes?: string;
}

export interface DailyHabitLog {
  id: string;
  date: string;
  minutesSaved: number; // #ما_هو_مشروعك_في_الإجازة_!
  prayerTranquilityScore: number; // 1 to 5 (#مطاردة_قلب_شارد_!)
  learningTask: string; // #لا_كبير_على_التعلُّم_!
  gratitudeNote: string; // #فَلَنُحْيِيَنَّهُ_حَيَاةً_طَيِّبَةً_!
  isCompleted: boolean;
}

export interface CardDesignConfig {
  quote: string;
  author: string;
  hashtag: string;
  backgroundStyle: 'parchment' | 'gold' | 'emerald' | 'indigo' | 'minimal' | 'dark-pattern';
  fontFamily: 'amiri' | 'tajawal' | 'cairo';
  showLogo: boolean;
  showBorder: boolean;
  fontSize: 'sm' | 'md' | 'lg' | 'xl';
  textAlign: 'right' | 'center';
}

export type ActiveTab = 'feed' | 'studio' | 'tracker' | 'collections' | 'journal';
