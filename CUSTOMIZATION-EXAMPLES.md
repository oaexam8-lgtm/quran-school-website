# 🎨 نمونه‌های سفارشی‌سازی Hero Section

این سند شامل نمونه‌هایی از تغییرات ساده است که می‌توانید در Hero Section اعمال کنید.

---

## 1️⃣ تغییر رنگ Glow تصویر

### پیش‌فرض (سبز):
```css
.hero-image {
  filter: drop-shadow(0 20px 60px rgba(16, 185, 129, 0.3));
}
```

### نارنجی:
```css
.hero-image {
  filter: drop-shadow(0 20px 60px rgba(245, 158, 11, 0.3));
}
```

### آبی:
```css
.hero-image {
  filter: drop-shadow(0 20px 60px rgba(59, 130, 246, 0.3));
}
```

---

## 2️⃣ افزودن بج چهارم

در فایل `App.tsx`، بعد از `hero-floating-badge-3` اضافه کنید:

```tsx
<div className="hero-floating-badge hero-floating-badge-4">
  <i className="fas fa-star" />
  <span>کیفیت برتر</span>
</div>
```

سپس در فایل `global.css`:

```css
.hero-floating-badge-4 {
  bottom: 10%;
  right: 15%;
  animation-delay: 2s;
  animation-name: fadeInScale, floatBadge1;
  animation-duration: 1s, 6s;
  animation-timing-function: ease, ease-in-out;
  animation-fill-mode: both;
  animation-iteration-count: 1, infinite;
}
```

---

## 3️⃣ تغییر سرعت انیمیشن شناور تصویر

### آهسته‌تر (آرامش بیشتر):
```css
.hero-image {
  animation: fadeInUp 1.2s ease both, floatImage 10s ease-in-out infinite;
}
```

### سریع‌تر (پویاتر):
```css
.hero-image {
  animation: fadeInUp 1.2s ease both, floatImage 4s ease-in-out infinite;
}
```

---

## 4️⃣ حذف Floating Badges در موبایل

اگر می‌خواهید بج‌ها در موبایل کلاً نمایش داده نشوند:

```css
@media (max-width: 768px) {
  .hero-floating-badge {
    display: none;
  }
}
```

---

## 5️⃣ تغییر اندازه تصویر در دسکتاپ

### بزرگ‌تر:
```css
.hero-image-container {
  max-width: 600px; /* پیش‌فرض: 500px */
}
```

### کوچک‌تر:
```css
.hero-image-container {
  max-width: 400px;
}
```

---

## 6️⃣ تغییر موقعیت تصویر و محتوا (چپ و راست)

برای جابجایی تصویر و محتوا:

```css
.hero-layout {
  grid-template-columns: 1fr 1fr;
  direction: ltr; /* اضافه کنید */
}

.hero-content {
  order: 2; /* اضافه کنید */
}

.hero-image-wrap {
  order: 1; /* اضافه کنید */
}
```

---

## 7️⃣ افزودن Border به تصویر

```css
.hero-image {
  border: 3px solid var(--accent);
  border-radius: 24px;
  padding: 20px;
  background: var(--bg-card);
}
```

---

## 8️⃣ تغییر رنگ‌های تزئینات پس‌زمینه

```css
.hero-decoration-1 {
  background: radial-gradient(circle, #8B5CF6 0%, transparent 70%); /* بنفش */
}

.hero-decoration-2 {
  background: radial-gradient(circle, #EC4899 0%, transparent 70%); /* صورتی */
}

.hero-decoration-3 {
  background: radial-gradient(circle, #3B82F6 0%, transparent 70%); /* آبی */
}
```

---

## 9️⃣ حذف انیمیشن‌ها (حالت Static)

اگر می‌خواهید همه چیز ثابت باشد:

```css
.hero-image,
.hero-decoration,
.hero-floating-badge,
.hero-image-glow {
  animation: none !important;
}
```

---

## 🔟 تغییر شکل تصویر (دایره یا مربع گرد)

### دایره:
```css
.hero-image {
  border-radius: 50%;
  width: 400px;
  height: 400px;
  object-fit: cover;
}
```

### مربع با گوشه‌های گرد:
```css
.hero-image {
  border-radius: 32px;
}
```

---

## 🎯 Tips & Tricks

### نکته 1: استفاده از متغیرها
برای تغییرات سریع‌تر، می‌توانید در `:root` متغیرهای سفارشی تعریف کنید:

```css
:root {
  --hero-image-size: 500px;
  --hero-glow-color: rgba(16, 185, 129, 0.3);
  --hero-animation-speed: 6s;
}

.hero-image-container {
  max-width: var(--hero-image-size);
}

.hero-image {
  filter: drop-shadow(0 20px 60px var(--hero-glow-color));
  animation: fadeInUp 1.2s ease both, floatImage var(--hero-animation-speed) ease-in-out infinite;
}
```

### نکته 2: تست در مرورگرهای مختلف
- Chrome/Edge: پشتیبانی کامل
- Firefox: پشتیبانی کامل
- Safari: ممکن است backdrop-filter نیاز به prefix داشته باشد:
  ```css
  -webkit-backdrop-filter: blur(20px);
  backdrop-filter: blur(20px);
  ```

### نکته 3: بهینه‌سازی تصویر
برای بارگذاری سریع‌تر:
1. فرمت WebP استفاده کنید
2. تصویر را compress کنید (TinyPNG)
3. از lazy loading استفاده کنید:
   ```tsx
   <img loading="lazy" src="..." alt="..." />
   ```

---

## 🌟 الگوهای پیشرفته

### الگو 1: تصویر با Parallax Effect
```css
.hero-image {
  transition: transform 0.1s ease-out;
}
```

```javascript
// در Hero component
const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

useEffect(() => {
  const handleMouseMove = (e: MouseEvent) => {
    setMousePos({
      x: (e.clientX / window.innerWidth - 0.5) * 20,
      y: (e.clientY / window.innerHeight - 0.5) * 20
    });
  };
  window.addEventListener('mousemove', handleMouseMove);
  return () => window.removeEventListener('mousemove', handleMouseMove);
}, []);

// در JSX
<img 
  style={{ 
    transform: `translate(${mousePos.x}px, ${mousePos.y}px)` 
  }}
  {...}
/>
```

### الگو 2: Video به جای تصویر
```tsx
<video 
  autoPlay 
  muted 
  loop 
  playsInline
  className="hero-image"
>
  <source src="/videos/quran-child.mp4" type="video/mp4" />
</video>
```

---

**موفق باشید!** 🚀
