# ChartLead - منصة الرسوم البيانية التفاعلية

## 🌐 النشر المباشر
يمكنك الوصول للتطبيق مباشرة عبر: **[https://amrflame.github.io/chart-lead](https://amrflame.github.io/chart-lead)**

## وصف المشروع
ChartLead هي منصة تفاعلية لإنشاء وعرض الرسوم البيانية باللغة العربية. تتيح المنصة للمستخدمين إنشاء مجموعة متنوعة من الرسوم البيانية مع دعم كامل للغة العربية والاتجاه من اليمين إلى اليسار (RTL).

## المميزات
- 🎨 واجهة مستخدم عربية حديثة
- 📊 أنواع متعددة من الرسوم البيانية
- 🎯 قوالب جاهزة للصناعات المختلفة
- 🔧 معالج إنشاء الرسوم البيانية
- 📱 تصميم متجاوب لجميع الأجهزة
- 🎨 نظام ألوان متقدم

## هيكل المشروع
```
chart-lead/
├── index.html              # الصفحة الرئيسية
├── server.py              # خادم Python للتطبيق
├── css/                   # ملفات التنسيق
│   ├── main.css          # التنسيقات الأساسية
│   ├── components.css    # تنسيقات المكونات
│   └── animations.css    # الحركات والتأثيرات
├── js/                   # ملفات JavaScript
│   ├── main.js          # الملف الرئيسي للـ JavaScript
│   ├── charts.js        # منطق الرسوم البيانية
│   └── data.js          # معالجة البيانات
├── pages/               # الصفحات الفرعية
│   ├── colors.html      # صفحة الألوان
│   ├── compare.html     # صفحة المقارنة
│   ├── guide.html       # دليل الاستخدام
│   ├── templates.html   # صفحة القوالب
│   └── wizard.html      # معالج الإنشاء
├── templates/           # قوالب الصناعات
│   ├── banking/
│   ├── ecommerce/
│   ├── education/
│   ├── healthcare/
│   ├── manufacturing/
│   └── technology/
├── assets/             # الملفات المرفقة
└── data/              # ملفات البيانات
```

## كيفية تشغيل المشروع

### المتطلبات
- Python 3.x
- متصفح ويب حديث

### خطوات التشغيل محلياً
1. استنسخ المشروع:
```bash
git clone https://github.com/amrflame/chart-lead.git
cd chart-lead
```

2. تشغيل الخادم:
```bash
python server.py
```

3. افتح المتصفح وانتقل إلى:
```
http://localhost:8000
```

### أو اعرض المشروع مباشرة
يمكنك زيارة: **[https://amrflame.github.io/chart-lead](https://amrflame.github.io/chart-lead)**

## التقنيات المستخدمة
- **Frontend**: HTML5, CSS3, JavaScript
- **Backend**: Python
- **Styling**: CSS Grid, Flexbox, CSS Animations
- **Typography**: Cairo Font (للعربية), Inter Font (للإنجليزية)

## المساهمة
نرحب بالمساهمات! يرجى إنشاء Pull Request أو فتح Issue لمناقشة التحسينات المقترحة.

## الترخيص
هذا المشروع مرخص تحت رخصة MIT - راجع ملف [LICENSE](LICENSE) للتفاصيل.

## التواصل
- المطور: Amr
- البريد الإلكتروني: [amrflame@outlook.com]

---
© 2025 ChartLead. جميع الحقوق محفوظة.