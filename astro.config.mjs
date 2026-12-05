import { defineConfig } from 'astro/config';

// موقع ثابت يُنشر على GitHub Pages بالدومين eleven-sd.com
export default defineConfig({
  site: 'https://eleven-sd.com',
  output: 'static',
  // يحافظ على نفس الروابط القديمة: /privacy-policy.html و /terms.html ... (مسجّلة في المتاجر)
  build: { format: 'file' },
  // معالجة المسافات بقواعد HTML (الافتراضي في v7 هو 'jsx' ويحذف المسافات بين العناصر المضمّنة)
  compressHTML: true,
});
