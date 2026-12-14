# Eleven — الموقع

موقع ثابت مبني بـ [Astro](https://astro.build) (عربي RTL، بدون JavaScript إلا في صفحة حذف الحساب).
**نفس الهيكل في موقعي Eleven و Maqdi**؛ الفرق الوحيد هو الهوية (`brand.ts` و`brand.css`) ومحتوى الصفحات.

```
eleven-website/
├─ public/              الأيقونات (من شعار 11) • manifest • robots • sitemap
└─ src/
   ├─ brand.ts          ← خاص بكل موقع: الاسم، الشعار، البريد، الخطوط، رابط التطبيق
   ├─ nav.ts            روابط الصفحات القانونية (مشتركة)
   ├─ layouts/          Base • Legal (خصوصية/شروط + فهرس تلقائي) • DeleteAccountPage
   ├─ components/       SiteHeader • SiteFooter • Wordmark
   ├─ styles/           kit.css (مشترك) • brand.css (ألوان الهوية + الوضع الداكن)
   └─ pages/            index (تصميم خاص) • privacy-policy • terms • delete-account • manage-privacy-policy • manage-terms • 404
```

## القواعد الموحّدة
- الروابط: `/privacy-policy.html` و`/terms.html` و`/delete-account.html` (نفس الأسماء في الموقعين).
- الصفحات القانونية تُكتب كـ HTML بسيط داخل `<Legal>`: عناوين الأقسام `<h2>` تُرقَّم ويُبنى منها الفهرس تلقائياً.
- صفحة حذف الحساب تُملأ ببيانات (`intro`, `inApp`, `email`, `deleted`, `kept`, `notes`) فتظهر بنفس الترتيب دائماً؛ منطق الحذف نفسه (الـslot `web`) خاص بكل مشروع لأنه مرتبط بدوال Firebase الخاصة به.
- الألوان كلها متغيّرات CSS في `brand.css`؛ لا ألوان ثابتة في `kit.css`.
- عند تعديل ملفات `layouts/` أو `components/` أو `kit.css` انسخ التعديل إلى المشروع الآخر ليبقيا متطابقين.

## تشغيل محلي
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # الناتج في dist/
```

## النشر
workflow **Deploy website** ينشر على GitHub Pages بالدومين `eleven-sd.com` (ملف `public/CNAME`) عند أي push على `main`.
