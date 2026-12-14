// هوية Eleven — الملف الوحيد (مع brand.css) الذي يختلف بين الموقعين
export const brand = {
  id: 'eleven',
  name: 'Eleven Store',
  wordmark: 'ELEVEN',
  wordmarkStyle: 'latin' as 'latin' | 'arabic',
  tagline: 'العطور • مستحضرات التجميل • العناية بالبشرة • العناية بالشعر • العناية بالجسم',
  email: 'support@eleven-sd.com',
  themeColor: '#0B0B0D',
  fontsHref: 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap',
  appleTouchIcon: true,
  /** كل الأسماء التي يبحث بها الناس عن المتجر (تُستخدم في بيانات SEO المنظّمة) */
  altNames: [
    'Eleven', 'Eleven Store', 'Eleven Sudan', 'Eleven Store Sudan', 'Eleven SD',
    'إيلفن ستور', 'اليفين ستور', 'اليفن ستور', 'إليفن ستور', 'اليفن', 'إيلفن', 'اليفين',
  ],
  /** روابط التحميل (اتركها فارغة لإخفاء الزر) */
  playUrl: 'https://play.google.com/store/apps/details?id=com.eleven.store',
};
