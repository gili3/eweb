// هوية Eleven — الملف الوحيد (مع brand.css) الذي يختلف بين الموقعين
export const brand = {
  id: 'eleven',
  name: 'Eleven',
  wordmark: 'ELEVEN',
  wordmarkStyle: 'latin' as 'latin' | 'arabic',
  tagline: 'عطور • مستحضرات تجميل • ساعات',
  email: 'support@eleven-sd.com',
  themeColor: '#0B0B0D',
  fontsHref:
    'https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Cormorant+Garamond:wght@500;600&display=swap',
  appleTouchIcon: false,
  /** روابط التحميل (اتركها فارغة لإخفاء الزر) */
  playUrl: 'https://play.google.com/store/apps/details?id=com.eleven.store',
};
