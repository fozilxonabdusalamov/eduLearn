# EduLearn Academy

## Loyiha haqida
EduLearn Academy - bu to'liq responsive, ko'p sahifali ta'lim platformasi veb-sayti. Loyiha semantik HTML5, zamonaviy CSS va Vanilla JavaScript asosida qurilgan. Saytda kurslarni ko'rish, filtrlash, kurs tafsilotlarini dinamik chiqarish va ro'yxatdan o'tish formasini validatsiya qilish imkoniyati mavjud.

## Texnologiyalar
- HTML5 (semantik struktura, accessibility atributlari)
- CSS3 (grid, responsiv dizayn, komponent asosidagi uslub)
- Vanilla JavaScript (dinamik render, filter, validation, UI)
- JSON ma'lumotlar fayli (`data/courses.json`)

## Tuzilma
- `index.html` - Bosh sahifa
- `courses.html` - Kurslar ro'yxati va filtrlar
- `course-details.html` - Tanlangan kurs tafsilotlari (`?id=`)
- `instructors.html` - Mentorlar sahifasi
- `schedule.html` - Dars jadvali
- `register.html` - Ro'yxatdan o'tish formasi (inline validation)
- `about.html` - Akademiya haqida
- `contact.html` - Aloqa va qo'llab-quvvatlash
- `css/layout.css`, `css/style.css`, `css/responsive.css` - Asosiy source stillar
- `css/app.min.css` - Ishlab chiqarish uchun minified CSS
- `js/navigation.js`, `js/feedback.js`, `js/courses.js`, `js/form-validation.js` - Asosiy source scriptlar
- `js/app.min.js` - Ishlab chiqarish uchun minified JS
- `data/courses.json` - Kurslar ma'lumotlari

## Lokal ishga tushirish
1. Loyiha papkasini oching.
2. Lokal server ishga tushiring:
   - `python3 -m http.server 8000`
3. Brauzerda oching:
   - `http://localhost:8000`

Eslatma: `courses.json` dan ma'lumot olish uchun lokal server kerak (`file://` rejimida fetch ishlamasligi mumkin).

## Amalga oshirilgan imkoniyatlar
- Barcha sahifalarda semantik HTML5 struktura (`doctype`, `header`, `main`, `footer`, sectioning)
- Accessibility yaxshilanishlari:
  - Skip link
  - `aria-current`, `aria-live`, `aria-invalid` va semantic label'lar
  - Keyboard focus holatlari
- To'liq responsive dizayn:
  - Desktop / Tablet / Mobile breakpointlar
  - Fluid grid va rem asosidagi spacing
- Professional navigatsiya:
  - Mobil menyu toggle
  - Aktiv sahifa holati
  - ESC/outside-click bilan menyuni yopish
- Kurslar sahifasi:
  - JSON dan dinamik render
  - Qidiruv + yo'nalish + daraja bo'yicha filtrlash
- Kurs tafsilotlari sahifasi:
  - Mentor, davomiylik, boshlanish sanasi, jadval, format, bo'sh o'rinlar, narx
- Ro'yxatdan o'tish formasi:
  - Inline xatolik ko'rsatish
  - Majburiy maydonlar validatsiyasi
  - Muvaffaqiyatli yuborishda status xabari
- Vizual yaxshilanishlar:
  - Yagona rang tizimi
  - Kartochkalar, badge, CTA tugmalar
  - Lokal SVG icon va illyustratsiyalar
- Performance:
  - CSS/JS bundle va minify (`app.min.css`, `app.min.js`)
  - Ortiqcha so'rovlar kamaytirilgan

## Test qaydlari
Quyidagi tekshiruvlar lokal bajarildi:
- HTML parse tekshiruvi: `xmllint --html --noout *.html`
- JSON tekshiruvi: `python3 -m json.tool data/courses.json`
- JS syntax tekshiruvi: `node --check js/app.js` va source modullar
- Ichki link/fayl mavjudlik tekshiruvi (script orqali)
- Minified bundle mavjudligi va syntax tekshiruvi

W3C bo'yicha eslatma: yakuniy formal validatsiya uchun HTML/CSS fayllarni W3C onlayn validator orqali tekshirish tavsiya etiladi.

## Test checklist
- [x] Barcha sahifalararo havolalar ishlaydi
- [x] Navigatsiya desktop va mobil holatda ishlaydi
- [x] Form validatsiyasi inline xatolar bilan ishlaydi
- [x] Kurs filterlari to'g'ri ishlaydi
- [x] JavaScript syntax xatolarsiz
- [x] Minified CSS/JS fayllar ishlatilmoqda
- [x] Sahifalar responsive ko'rinishda to'g'ri chiqadi
- [ ] Brauzer devtools orqali to'liq manual QA (tavsiya)

## Brauzer mosligi
Tavsiya etilgan test brauzerlar:
- Google Chrome (so'nggi versiya)
- Microsoft Edge (so'nggi versiya)
- Mozilla Firefox (so'nggi versiya)
- Safari 16+
# eduLearn
