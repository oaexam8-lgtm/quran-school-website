import { useEffect, useState } from 'react';
import './styles/global.css';

/* ============================================================
   TYPES & DATA
   ============================================================ */

interface Teacher {
  id: number;
  name: string;
  title: string;
  expertise: string;
  bio: string;
  image: string;
  badge: string;
}

interface Article {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
}

interface Video {
  id: number;
  title: string;
  duration: string;
  views: string;
  category: string;
  image: string;
  date: string;
}

interface GalleryItem {
  id: number;
  title: string;
  date: string;
  image: string;
}

const TEACHERS: Teacher[] = [
  {
    id: 1,
    name: 'استاد محمد احمدی',
    title: 'مدرس ارشد تجوید و قرائت',
    expertise: 'تجوید – قرائت مقامی – حفظ',
    bio: 'بیش از ۲۰ سال سابقه تدریس، حافظ کل قرآن کریم، دارای اجازه‌نامه از اساتید مصری و ایرانی.',
    image: 'https://images.pexels.com/photos/8199622/pexels-photo-8199622.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=400&w=400',
    badge: 'ارشد',
  },
  {
    id: 2,
    name: 'استاد علی رضایی',
    title: 'مدرس تفسیر و علوم قرآنی',
    expertise: 'تفسیر موضوعی – علوم قرآن',
    bio: 'کارشناس ارشد علوم قرآن، تدریس در حوزه و دانشگاه، مؤلف کتاب‌های آموزشی متعدد.',
    image: 'https://images.pexels.com/photos/8617981/pexels-photo-8617981.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=400&w=400',
    badge: 'ممتاز',
  },
  {
    id: 3,
    name: 'بانو فاطمه موسوی',
    title: 'مدرس حفظ و تجوید (بخش بانوان)',
    expertise: 'حفظ قرآن – تجوید کاربردی',
    bio: 'حافظه کل قرآن کریم، مربی دوره‌های ویژه بانوان، برنده جوایز ملی قرائت.',
    image: 'https://images.pexels.com/photos/12186669/pexels-photo-12186669.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=400&w=400',
    badge: 'برجسته',
  },
  {
    id: 4,
    name: 'استاد حسن قاسمی',
    title: 'مدرس صوت و لحن',
    expertise: 'مقامات قرآنی – صوت و آهنگ',
    bio: 'استاد هنرستان موسیقی، متخصص مقامات اصیل قرائت، برگزارکننده مسابقات منطقه‌ای.',
    image: 'https://images.pexels.com/photos/8199622/pexels-photo-8199622.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=400&w=400',
    badge: 'متخصص',
  },
];

const ARTICLES: Article[] = [
  {
    id: 1,
    title: 'اهمیت تجوید در قرائت صحیح قرآن کریم',
    excerpt: 'تجوید علمی است که قواعد تلفظ صحیح حروف و کلمات قرآن را بیان می‌کند و یادگیری آن بر هر مسلمانی واجب است.',
    category: 'تجوید',
    date: '۱۵ آذر ۱۴۰۳',
    readTime: '۷ دقیقه',
    image: 'https://images.pexels.com/photos/6873767/pexels-photo-6873767.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    author: 'استاد احمدی',
  },
  {
    id: 2,
    title: 'روش‌های مؤثر حفظ قرآن در کودکان',
    excerpt: 'حفظ قرآن در سنین کودکی از برکت‌های بزرگ است. با روش‌های علمی و تجربه‌شده می‌توان این مسیر را آسان‌تر نمود.',
    category: 'حفظ',
    date: '۲۲ آبان ۱۴۰۳',
    readTime: '۱۰ دقیقه',
    image: 'https://images.pexels.com/photos/32550008/pexels-photo-32550008.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    author: 'بانو موسوی',
  },
  {
    id: 3,
    title: 'مقامات قرآنی: از بیاتی تا حجاز',
    excerpt: 'آشنایی با مقامات اصلی قرائت قرآن کریم و نحوه اجرای هر یک از آن‌ها برای ارتقاء زیبایی تلاوت.',
    category: 'مقامات',
    date: '۵ آبان ۱۴۰۳',
    readTime: '۱۲ دقیقه',
    image: 'https://images.pexels.com/photos/6873767/pexels-photo-6873767.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    author: 'استاد قاسمی',
  },
  {
    id: 4,
    title: 'تفسیر موضوعی: قرآن و خانواده',
    excerpt: 'قرآن کریم به عنوان راهنمای زندگی، آموزه‌های ارزشمندی در حوزه خانواده، روابط زناشویی و تربیت فرزند دارد.',
    category: 'تفسیر',
    date: '۱۸ مهر ۱۴۰۳',
    readTime: '۱۵ دقیقه',
    image: 'https://images.pexels.com/photos/32550008/pexels-photo-32550008.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    author: 'استاد رضایی',
  },
  {
    id: 5,
    title: 'مفاهیم اعجاز علمی قرآن کریم',
    excerpt: 'نگاهی به آیاتی از قرآن که حقایق علمی را قرن‌ها پیش از کشف توسط بشر به بیانی روشن ذکر کرده‌اند.',
    category: 'اعجاز',
    date: '۲ مهر ۱۴۰۳',
    readTime: '۸ دقیقه',
    image: 'https://images.pexels.com/photos/6873767/pexels-photo-6873767.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    author: 'استاد رضایی',
  },
  {
    id: 6,
    title: 'برنامه‌ریزی برای ختم قرآن در ماه مبارک',
    excerpt: 'با برنامه‌ریزی صحیح می‌توان در ماه مبارک رمضان حداقل یک ختم کامل قرآن کریم را به جای آورد.',
    category: 'برنامه‌ریزی',
    date: '۱۰ شهریور ۱۴۰۳',
    readTime: '۶ دقیقه',
    image: 'https://images.pexels.com/photos/32550008/pexels-photo-32550008.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500',
    author: 'استاد احمدی',
  },
];

const VIDEOS: Video[] = [
  {
    id: 1,
    title: 'آموزش تجوید: احکام نون ساکن و تنوین',
    duration: '۲۸:۴۵',
    views: '۱۲.۵K',
    category: 'تجوید',
    image: 'https://images.pexels.com/photos/6873767/pexels-photo-6873767.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=250&w=450',
    date: '۱۴ آذر ۱۴۰۳',
  },
  {
    id: 2,
    title: 'مقام بیاتی: آموزش گام به گام',
    duration: '۳۵:۲۰',
    views: '۸.۹K',
    category: 'مقامات',
    image: 'https://images.pexels.com/photos/32550008/pexels-photo-32550008.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=250&w=450',
    date: '۷ آذر ۱۴۰۳',
  },
  {
    id: 3,
    title: 'تفسیر سوره یاسین – جلسه اول',
    duration: '۴۵:۱۲',
    views: '۱۸.۳K',
    category: 'تفسیر',
    image: 'https://images.pexels.com/photos/6873767/pexels-photo-6873767.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=250&w=450',
    date: '۲ آذر ۱۴۰۳',
  },
  {
    id: 4,
    title: 'آموزش وقف و ابتداء در قرائت',
    duration: '۲۲:۵۵',
    views: '۶.۷K',
    category: 'تجوید',
    image: 'https://images.pexels.com/photos/32550008/pexels-photo-32550008.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=250&w=450',
    date: '۲۵ آبان ۱۴۰۳',
  },
  {
    id: 5,
    title: 'روش حفظ با تکرار هوشمند',
    duration: '۱۸:۳۰',
    views: '۲۲.۱K',
    category: 'حفظ',
    image: 'https://images.pexels.com/photos/6873767/pexels-photo-6873767.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=250&w=450',
    date: '۱۸ آبان ۱۴۰۳',
  },
  {
    id: 6,
    title: 'مقام حجاز و کاربردهای آن',
    duration: '۳۱:۰۸',
    views: '۹.۴K',
    category: 'مقامات',
    image: 'https://images.pexels.com/photos/32550008/pexels-photo-32550008.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=250&w=450',
    date: '۱۰ آبان ۱۴۰۳',
  },
];

const GALLERY: GalleryItem[] = [
  { id: 1, title: 'مراسم فارغ‌التحصیلی دوره حفظ', date: 'آذر ۱۴۰۳', image: 'https://images.pexels.com/photos/12186669/pexels-photo-12186669.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=350&w=450' },
  { id: 2, title: 'مسابقات قرائت بین‌الملل', date: 'آبان ۱۴۰۳', image: 'https://images.pexels.com/photos/8199622/pexels-photo-8199622.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=350&w=450' },
  { id: 3, title: 'کارگاه آموزشی صوت و لحن', date: 'مهر ۱۴۰۳', image: 'https://images.pexels.com/photos/8617981/pexels-photo-8617981.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=350&w=450' },
  { id: 4, title: 'جشنواره قرآنی کودکان', date: 'شهریور ۱۴۰۳', image: 'https://images.pexels.com/photos/12186669/pexels-photo-12186669.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=350&w=450' },
  { id: 5, title: 'محفل انس با قرآن – شب‌های رمضان', date: 'فروردین ۱۴۰۳', image: 'https://images.pexels.com/photos/8199622/pexels-photo-8199622.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=350&w=450' },
  { id: 6, title: 'اعزام به مسابقات ملی قرآن', date: 'اردیبهشت ۱۴۰۳', image: 'https://images.pexels.com/photos/8617981/pexels-photo-8617981.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=350&w=450' },
];

const REGISTRATION_ITEMS = [
  { title: 'سن پذیرش', desc: 'پذیرش فراگیران از سن ۷ سال به بالا در دوره‌های عمومی و تخصصی' },
  { title: 'مدارک لازم', desc: 'تصویر شناسنامه، کارت ملی، دو قطعه عکس پرسنلی و مدرک تحصیلی' },
  { title: 'پیش‌نیاز ورود', desc: 'آشنایی اولیه با حروف عربی برای دوره‌های متوسطه و پیشرفته' },
  { title: 'دوره‌های در دسترس', desc: 'تجوید مقدماتی، تجوید پیشرفته، حفظ قرآن، تفسیر، مقامات قرآنی' },
  { title: 'نحوه ثبت‌نام', desc: 'مراجعه حضوری یا تماس با شماره‌های مؤسسه در ساعات اداری' },
  { title: 'شهریه و تخفیف', desc: 'برای افراد دارای شرایط خاص، تخفیف‌های ویژه در نظر گرفته می‌شود' },
  { title: 'زمان‌بندی کلاس‌ها', desc: 'کلاس‌ها به صورت صبح، عصر و شب در روزهای مختلف هفته برگزار می‌شوند' },
  { title: 'ظرفیت کلاس‌ها', desc: 'هر کلاس حداکثر ۱۵ نفر جهت یادگیری بهتر و دریافت توجه استاد' },
];

/* ============================================================
   UTILITY HOOKS
   ============================================================ */
function useScrollPosition() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handler = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);
  return scrollY;
}

function useTheme() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('dar-al-quran-theme') as 'dark' | 'light') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('dar-al-quran-theme', theme);
  }, [theme]);

  const toggle = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));
  return { theme, toggle };
}

/* ============================================================
   COMPONENTS
   ============================================================ */

/* ---- Navbar ---- */
function Navbar({ theme, toggleTheme }: { theme: string; toggleTheme: () => void }) {
  const scrollY = useScrollPosition();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const links = [
    { id: 'home', label: 'خانه', icon: 'fa-home' },
    { id: 'about', label: 'درباره ما', icon: 'fa-info-circle' },
    { id: 'teachers', label: 'اساتید', icon: 'fa-user-graduate' },
    { id: 'articles', label: 'مقالات', icon: 'fa-book-open' },
    { id: 'videos', label: 'ویدیوها', icon: 'fa-play-circle' },
    { id: 'activities', label: 'گزارش‌ها', icon: 'fa-images' },
    { id: 'registration', label: 'ثبت‌نام', icon: 'fa-pen-to-square' },
    { id: 'contact', label: 'تماس', icon: 'fa-phone' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = links.map(l => document.getElementById(l.id)).filter(Boolean);
      const scrollPos = window.scrollY + 100;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(links[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  return (
    <>
      <nav className={`navbar ${scrollY > 30 ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a href="#home" className="navbar-logo" onClick={e => { e.preventDefault(); scrollTo('home'); }}>
            <div className="navbar-logo-icon">🕌</div>
            <div className="navbar-logo-text">
              <span className="navbar-logo-main">دارالقرآن</span>
              <span className="navbar-logo-sub">حاج ملا علی عقیلی</span>
            </div>
          </a>

          <ul className="navbar-nav">
            {links.map(link => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`navbar-link ${activeSection === link.id ? 'active' : ''}`}
                  onClick={e => { e.preventDefault(); scrollTo(link.id); }}
                >
                  <i className={`fas ${link.icon}`} />
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            <button
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label="تغییر تم"
            >
              {theme === 'dark' ? (
                <i className="fas fa-sun" />
              ) : (
                <i className="fas fa-moon" />
              )}
            </button>
            <button
              className={`mobile-menu-btn ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="منو"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <ul className="mobile-menu-list">
          {links.map(link => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`mobile-menu-link ${activeSection === link.id ? 'active' : ''}`}
                onClick={e => { e.preventDefault(); scrollTo(link.id); }}
              >
                <i className={`fas ${link.icon}`} />
                <span>{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/* ---- Hero ---- */
function Hero() {
  const particles = Array.from({ length: 20 });

  return (
    <section id="home" className="hero">
      <div className="hero-bg" />

      <div className="particles">
        {particles.map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              right: `${Math.random() * 100}%`,
              top: `${Math.random() * 80 + 10}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${6 + Math.random() * 6}s`,
              width: `${1 + Math.random() * 3}px`,
              height: `${1 + Math.random() * 3}px`,
              opacity: 0.3 + Math.random() * 0.5,
            }}
          />
        ))}
      </div>

      <div className="container hero-layout">
        <div className="hero-content">
          <div className="hero-badge">
            <i className="fas fa-star" /> مرکز تخصصی علوم قرآنی
          </div>

          <h1 className="hero-title">
            <span className="highlight">دارالقرآن</span>
            <br />
            حاج ملا علی عقیلی
          </h1>

          <p className="hero-subtitle">
            مرکزی برای یادگیری، حفظ و تدبر در کلام الله مجید — جایی که دانش قرآنی با معنویت درهم می‌آمیزد
          </p>

          <p className="hero-verse">
            ﴿ وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا ﴾
          </p>
          <span className="hero-verse-ref">— سوره المزمل، آیه ۴</span>

          <div className="hero-cta">
            <a
              href="#registration"
              className="btn btn-primary btn-lg"
              onClick={e => { e.preventDefault(); document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' }); }}
            >
              <i className="fas fa-pen-to-square" /> ثبت‌نام دوره‌ها
            </a>
            <a
              href="#contact"
              className="btn btn-secondary btn-lg"
              onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            >
              <i className="fas fa-phone" /> تماس با ما
            </a>
            <a
              href="https://wa.me/989000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-warm btn-lg"
            >
              <i className="fab fa-whatsapp" /> واتس‌اپ
            </a>
          </div>

          <div className="hero-stats">
            {[
              { num: '+۱۵', label: 'سال تجربه' },
              { num: '+۲۰۰۰', label: 'فارغ‌التحصیل' },
              { num: '+۳۰', label: 'دوره فعال' },
              { num: '۱۲', label: 'استاد متخصص' },
            ].map((s, i) => (
              <div key={i} className="hero-stat">
                <span className="hero-stat-number">{s.num}</span>
                <span className="hero-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-image-wrap">
          <div className="hero-image-decorations">
            <div className="hero-decoration hero-decoration-1" />
            <div className="hero-decoration hero-decoration-2" />
            <div className="hero-decoration hero-decoration-3" />
          </div>
          
          <div className="hero-image-container">
            <img 
              src="/images/quran-child.png" 
              alt="کودک قرآن‌خوان" 
              className="hero-image"
            />
            <div className="hero-image-glow" />
          </div>

          <div className="hero-floating-badge hero-floating-badge-1">
            <i className="fas fa-book-quran" />
            <span>تعلیم قرآن</span>
          </div>
          
          <div className="hero-floating-badge hero-floating-badge-2">
            <i className="fas fa-graduation-cap" />
            <span>مدرسان حرفه‌ای</span>
          </div>
          
          <div className="hero-floating-badge hero-floating-badge-3">
            <i className="fas fa-heart" />
            <span>با عشق و علاقه</span>
          </div>
        </div>
      </div>

      <div
        className="hero-scroll"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span>پایین بروید</span>
        <i className="fas fa-chevron-down" />
      </div>
    </section>
  );
}

/* ---- About ---- */
function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-wrap animate-on-scroll">
            <img
              src="https://images.pexels.com/photos/32550008/pexels-photo-32550008.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=450&w=600"
              alt="دارالقرآن"
            />
            <div className="about-image-badge">
              <span>+۱۵</span>
              سال افتخار خدمت
            </div>
          </div>

          <div className="about-content animate-on-scroll animate-delay-2">
            <div className="section-badge">
              <i className="fas fa-mosque" /> درباره مؤسسه
            </div>
            <h2>
              پایگاهی برای رشد معنوی
              <br />
              <span style={{ color: 'var(--accent)' }}>در پرتو کلام الهی</span>
            </h2>
            <p>
              دارالقرآن حاج ملا علی عقیلی از سال ۱۳۸۷ با هدف ترویج و تعلیم علوم قرآنی تأسیس شده
              و با بهره‌گیری از اساتید برجسته و روش‌های نوین آموزشی، مسیر یادگیری قرآن کریم را
              برای تمامی علاقه‌مندان هموار نموده است.
            </p>

            <div className="about-features">
              {[
                { icon: 'fa-book-quran', title: 'رسالت ما', desc: 'تربیت فراگیرانی که با تدبر و عمل به قرآن، زندگی معنوی‌تری داشته باشند' },
                { icon: 'fa-eye', title: 'چشم‌انداز', desc: 'تبدیل شدن به مرجع آموزش قرآن در منطقه با استانداردهای بین‌المللی' },
                { icon: 'fa-history', title: 'تاریخچه', desc: 'بیش از ۱۵ سال خدمت مستمر با تربیت بیش از ۲۰۰۰ فارغ‌التحصیل موفق' },
                { icon: 'fa-award', title: 'افتخارات', desc: 'کسب جوایز ملی و بین‌المللی در مسابقات قرآن کریم' },
              ].map((f, i) => (
                <div key={i} className="about-feature">
                  <div className="about-feature-icon">
                    <i className={`fas ${f.icon}`} />
                  </div>
                  <div className="about-feature-text">
                    <h4>{f.title}</h4>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href="#teachers"
                className="btn btn-primary"
                onClick={e => { e.preventDefault(); document.getElementById('teachers')?.scrollIntoView({ behavior: 'smooth' }); }}
              >
                <i className="fas fa-user-graduate" /> آشنایی با اساتید
              </a>
              <a
                href="#contact"
                className="btn btn-secondary"
                onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              >
                <i className="fas fa-phone" /> تماس با ما
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- Stats Bar ---- */
function StatsBar() {
  return (
    <div className="stats-bar">
      <div className="container">
        <div className="stats-grid">
          {[
            { icon: 'fa-user-graduate', num: '+۲۰۰۰', label: 'فارغ‌التحصیل' },
            { icon: 'fa-chalkboard-teacher', num: '۱۲', label: 'استاد متخصص' },
            { icon: 'fa-trophy', num: '+۵۰', label: 'جایزه ملی و منطقه‌ای' },
            { icon: 'fa-book-open', num: '+۳۰', label: 'دوره فعال' },
          ].map((s, i) => (
            <div key={i} className="stat-item animate-on-scroll" style={{ transitionDelay: `${i * 0.1}s` }}>
              <i className={`fas ${s.icon}`} style={{ fontSize: '1.5rem', marginBottom: '8px', display: 'block' }} />
              <span className="stat-number">{s.num}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---- Teachers ---- */
function Teachers() {
  return (
    <section id="teachers" className="section section-alt">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-badge"><i className="fas fa-user-graduate" /> هیئت علمی</div>
          <h2 className="section-title">اساتید <span>برجسته</span> مؤسسه</h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            هیئت علمی مجرب و دلسوز که با سال‌ها تجربه تدریس، آماده راهنمایی شما در مسیر قرآن هستند
          </p>
        </div>

        <div className="teachers-grid">
          {TEACHERS.map((teacher, i) => (
            <div key={teacher.id} className={`teacher-card animate-on-scroll animate-delay-${i + 1}`}>
              <div className="teacher-card-image">
                <img src={teacher.image} alt={teacher.name} />
                <div className="teacher-card-image-overlay" />
                <span className="teacher-card-badge">{teacher.badge}</span>
              </div>
              <div className="teacher-card-body">
                <h3 className="teacher-card-name">{teacher.name}</h3>
                <p className="teacher-card-title">{teacher.title}</p>
                <p className="teacher-card-bio">{teacher.bio}</p>
                <div style={{ fontSize: '0.8rem', color: 'var(--accent)', marginBottom: '14px', fontWeight: '600' }}>
                  <i className="fas fa-star" style={{ marginLeft: '6px' }} />
                  {teacher.expertise}
                </div>
                <div className="teacher-card-social">
                  {[
                    { icon: 'fa-envelope', href: 'mailto:info@darulquran.ir' },
                    { icon: 'fa-phone', href: 'tel:+989000000000' },
                    { icon: 'fab fa-telegram', href: 'https://t.me/darulquran' },
                  ].map((s, j) => (
                    <a key={j} href={s.href} className="teacher-social-btn" target="_blank" rel="noopener noreferrer">
                      <i className={`fas ${s.icon}`} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- Articles ---- */
function Articles() {
  const [activeTab, setActiveTab] = useState('all');
  const categories = ['all', 'تجوید', 'حفظ', 'مقامات', 'تفسیر', 'اعجاز'];
  const filtered = activeTab === 'all' ? ARTICLES : ARTICLES.filter(a => a.category === activeTab);

  return (
    <section id="articles" className="section">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-badge"><i className="fas fa-book-open" /> آموزش</div>
          <h2 className="section-title">مقالات <span>آموزشی</span></h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            مطالب علمی و کاربردی در زمینه علوم قرآنی، تجوید، حفظ و تفسیر قرآن کریم
          </p>
        </div>

        <div className="tabs">
          {categories.map(cat => (
            <button
              key={cat}
              className={`tab-btn ${activeTab === cat ? 'active' : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat === 'all' ? 'همه مقالات' : cat}
            </button>
          ))}
        </div>

        <div className="articles-grid">
          {filtered.map((article, i) => (
            <div key={article.id} className={`article-card animate-on-scroll animate-delay-${(i % 3) + 1}`}>
              <div className="article-card-image">
                <img src={article.image} alt={article.title} />
                <span className="article-card-category">{article.category}</span>
              </div>
              <div className="article-card-body">
                <div className="article-card-meta">
                  <span><i className="fas fa-calendar" /> {article.date}</span>
                  <span><i className="fas fa-clock" /> {article.readTime}</span>
                </div>
                <h3 className="article-card-title">{article.title}</h3>
                <p className="article-card-excerpt">{article.excerpt}</p>
                <div className="article-card-footer">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    <i className="fas fa-user" style={{ color: 'var(--accent)' }} />
                    {article.author}
                  </div>
                  <a href="#" className="article-card-read-more" onClick={e => e.preventDefault()}>
                    ادامه مطلب <i className="fas fa-arrow-left" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <button className="btn btn-secondary">
            <i className="fas fa-plus" /> نمایش بیشتر
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---- Videos ---- */
function Videos() {
  const [activeTab, setActiveTab] = useState('all');
  const categories = ['all', 'تجوید', 'مقامات', 'تفسیر', 'حفظ'];
  const filtered = activeTab === 'all' ? VIDEOS : VIDEOS.filter(v => v.category === activeTab);

  return (
    <section id="videos" className="section section-alt">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-badge"><i className="fas fa-play-circle" /> ویدیو</div>
          <h2 className="section-title">ویدیوهای <span>آموزشی</span></h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            آموزش‌های تصویری حرفه‌ای از اساتید برجسته مؤسسه — از مقدماتی تا پیشرفته
          </p>
        </div>

        <div className="tabs">
          {categories.map(cat => (
            <button
              key={cat}
              className={`tab-btn ${activeTab === cat ? 'active' : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat === 'all' ? 'همه ویدیوها' : cat}
            </button>
          ))}
        </div>

        <div className="videos-grid">
          {filtered.map((video, i) => (
            <div key={video.id} className={`video-card animate-on-scroll animate-delay-${(i % 3) + 1}`}>
              <div className="video-thumbnail">
                <img src={video.image} alt={video.title} />
                <div className="video-play-btn">
                  <div className="video-play-icon">
                    <i className="fas fa-play" />
                  </div>
                </div>
                <span className="video-duration">{video.duration}</span>
              </div>
              <div className="video-card-body">
                <span
                  style={{
                    display: 'inline-block',
                    background: 'var(--accent-glow-lg)',
                    color: 'var(--accent)',
                    border: '1px solid var(--border-card)',
                    padding: '2px 10px',
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontWeight: '600',
                    marginBottom: '8px',
                  }}
                >
                  {video.category}
                </span>
                <h3 className="video-card-title">{video.title}</h3>
                <div className="video-card-meta">
                  <span><i className="fas fa-eye" /> {video.views} بازدید</span>
                  <span><i className="fas fa-calendar" /> {video.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <button className="btn btn-secondary">
            <i className="fas fa-play-circle" /> مشاهده همه ویدیوها
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---- Activities ---- */
function Activities() {
  return (
    <section id="activities" className="section">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-badge"><i className="fas fa-images" /> گالری</div>
          <h2 className="section-title">گزارش <span>فعالیت‌ها</span></h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            تصویری از رویدادها، جشنواره‌ها و محافل قرآنی برگزار شده در مؤسسه
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY.map((item, i) => (
            <div key={item.id} className={`gallery-item animate-on-scroll animate-delay-${(i % 4) + 1}`}>
              <img src={item.image} alt={item.title} />
              <div className="gallery-item-overlay">
                <p className="gallery-item-title">{item.title}</p>
                <span className="gallery-item-date">
                  <i className="fas fa-calendar" style={{ marginLeft: '6px' }} />
                  {item.date}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <button className="btn btn-secondary animate-on-scroll">
            <i className="fas fa-images" /> مشاهده همه تصاویر
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---- Registration ---- */
function Registration() {
  return (
    <section id="registration" className="section section-alt">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-badge"><i className="fas fa-pen-to-square" /> ثبت‌نام</div>
          <h2 className="section-title">شرایط <span>ثبت‌نام</span></h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            اطلاعات مورد نیاز برای ثبت‌نام در دوره‌های آموزشی دارالقرآن
          </p>
        </div>

        <div className="registration-grid">
          <div className="registration-card animate-on-scroll">
            <h3 style={{ marginBottom: '24px', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <i className="fas fa-list-check" style={{ color: 'var(--accent)' }} />
              مدارک و شرایط لازم
            </h3>
            <div className="registration-list">
              {REGISTRATION_ITEMS.map((item, i) => (
                <div key={i} className="registration-item">
                  <div className="registration-item-num">{i + 1}</div>
                  <div className="registration-item-text">
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="registration-cta animate-on-scroll animate-delay-2">
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📚</div>
              <h3>آماده شروع هستید؟</h3>
              <p>
                برای ثبت‌نام در دوره‌های آموزشی با ما تماس بگیرید یا فرم ثبت‌نام را پر کنید.
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a
                  href="#contact"
                  className="btn btn-primary"
                  onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                >
                  <i className="fas fa-pen" /> ثبت‌نام آنلاین
                </a>
                <a
                  href="https://wa.me/989000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-warm"
                >
                  <i className="fab fa-whatsapp" /> واتس‌اپ
                </a>
              </div>
            </div>

            <div className="registration-card animate-on-scroll animate-delay-3">
              <h3 style={{ marginBottom: '20px', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <i className="fas fa-clock" style={{ color: 'var(--warm-accent)' }} />
                ساعات پذیرش
              </h3>
              {[
                { day: 'شنبه تا چهارشنبه', time: '۸:۰۰ تا ۲۰:۰۰', active: true },
                { day: 'پنج‌شنبه', time: '۸:۰۰ تا ۱۴:۰۰', active: true },
                { day: 'جمعه', time: 'تعطیل', active: false },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 0',
                    borderBottom: i < 2 ? '1px solid var(--divider)' : 'none',
                  }}
                >
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: '500' }}>
                    {item.day}
                  </span>
                  <span
                    style={{
                      fontSize: '0.85rem',
                      color: item.active ? 'var(--accent)' : 'var(--text-muted)',
                      fontWeight: '600',
                      background: item.active ? 'var(--accent-glow-lg)' : 'transparent',
                      padding: '4px 10px',
                      borderRadius: '999px',
                    }}
                  >
                    {item.time}
                  </span>
                </div>
              ))}
            </div>

            <div
              className="registration-card animate-on-scroll animate-delay-4"
              style={{ background: 'var(--gradient-accent)', border: 'none', color: '#fff', textAlign: 'center', padding: '28px' }}
            >
              <p className="quran-text" style={{ fontSize: '1.4rem', color: '#fff', marginBottom: '12px' }}>
                ﴿ خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ ﴾
              </p>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.82rem' }}>
                بهترین شما کسی است که قرآن بیاموزد و آن را یاد دهد
              </p>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem', marginTop: '6px' }}>
                — صحیح البخاری
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- Contact ---- */
function Contact() {
  const [formData, setFormData] = useState({ name: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', phone: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-badge"><i className="fas fa-phone" /> ارتباط</div>
          <h2 className="section-title">تماس <span>با ما</span></h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            در هر ساعتی از روز آماده پاسخگویی به سؤالات شما هستیم
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info animate-on-scroll">
            {[
              {
                icon: 'fa-phone',
                iconClass: 'emerald',
                label: 'شماره تماس',
                value: '۰۸۱-۳۴۵۶۷۸۹۰',
                href: 'tel:+988134567890',
              },
              {
                icon: 'fa-phone',
                iconClass: 'warm',
                label: 'شماره دوم',
                value: '۰۹۱۰-۱۲۳-۴۵۶۷',
                href: 'tel:+989101234567',
              },
              {
                icon: 'fab fa-whatsapp',
                iconClass: 'green',
                label: 'واتس‌اپ',
                value: 'پیام دهید در واتس‌اپ',
                href: 'https://wa.me/989000000000',
              },
              {
                icon: 'fab fa-telegram',
                iconClass: 'blue',
                label: 'تلگرام',
                value: '@DarAlQuranEqili',
                href: 'https://t.me/darulquran',
              },
              {
                icon: 'fa-map-marker-alt',
                iconClass: 'warm',
                label: 'آدرس',
                value: 'همدان، خیابان شهید بهشتی، کوچه دارالقرآن، پلاک ۱۲',
                href: 'https://maps.google.com',
              },
              {
                icon: 'fa-envelope',
                iconClass: 'emerald',
                label: 'ایمیل',
                value: 'info@darulquran.ir',
                href: 'mailto:info@darulquran.ir',
              },
            ].map((item, i) => (
              <a
                key={i}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className={`contact-card animate-on-scroll animate-delay-${i + 1}`}
              >
                <div className={`contact-card-icon ${item.iconClass}`}>
                  <i className={`fas ${item.icon}`} />
                </div>
                <div className="contact-card-content">
                  <h4>{item.label}</h4>
                  <span>{item.value}</span>
                </div>
                <i className="fas fa-arrow-left" style={{ marginRight: 'auto', color: 'var(--accent)', fontSize: '0.8rem', opacity: 0.6 }} />
              </a>
            ))}

            <div className="map-wrap animate-on-scroll">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d103120.15534609!2d48.43779!3d34.79922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ffb14e6f6c40001%3A0x1b0a17c3c9f32fa9!2sHamedan%2C+Iran!5e0!3m2!1sen!2s!4v1234567890"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="موقعیت دارالقرآن"
              />
            </div>
          </div>

          <div className="contact-form-wrap animate-on-scroll animate-delay-2">
            <h3 style={{ marginBottom: '24px', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <i className="fas fa-paper-plane" style={{ color: 'var(--accent)' }} />
              ارسال پیام
            </h3>

            {submitted && (
              <div
                style={{
                  background: 'var(--accent-glow)',
                  border: '1px solid var(--accent)',
                  borderRadius: 'var(--radius-md)',
                  padding: '14px 18px',
                  marginBottom: '20px',
                  color: 'var(--accent)',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <i className="fas fa-check-circle" />
                پیام شما با موفقیت ارسال شد! به زودی با شما تماس خواهیم گرفت.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">نام و نام خانوادگی *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="نام شما"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">شماره تماس *</label>
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="۰۹۱۲-۳۴۵-۶۷۸۹"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">موضوع</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="موضوع پیام خود را بنویسید"
                  value={formData.subject}
                  onChange={e => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">متن پیام *</label>
                <textarea
                  className="form-input"
                  placeholder="پیام خود را اینجا بنویسید..."
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary w-full" style={{ justifyContent: 'center', width: '100%' }}>
                <i className="fas fa-paper-plane" />
                ارسال پیام
              </button>
            </form>

            <div
              style={{
                marginTop: '24px',
                padding: '20px',
                background: 'var(--accent-glow-lg)',
                border: '1px solid var(--border-card)',
                borderRadius: 'var(--radius-md)',
                textAlign: 'center',
              }}
            >
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                ارتباط سریع‌تر از طریق پیام‌رسان‌ها:
              </p>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <a
                  href="https://wa.me/989000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm"
                  style={{ background: '#25D366', color: '#fff', borderRadius: '999px' }}
                >
                  <i className="fab fa-whatsapp" /> واتس‌اپ
                </a>
                <a
                  href="https://t.me/darulquran"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm"
                  style={{ background: '#2AABEE', color: '#fff', borderRadius: '999px' }}
                >
                  <i className="fab fa-telegram" /> تلگرام
                </a>
                <a
                  href="https://instagram.com/darulquran"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm"
                  style={{ background: 'linear-gradient(135deg,#E1306C,#833AB4)', color: '#fff', borderRadius: '999px' }}
                >
                  <i className="fab fa-instagram" /> اینستاگرام
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- Quran Banner ---- */
function QuranBanner() {
  return (
    <div
      style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        padding: '50px 0',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/images/pattern-bg.png)',
          backgroundSize: '200px',
          opacity: 0.04,
        }}
      />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <p
          className="quran-text animate-on-scroll"
          style={{ marginBottom: '16px', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)' }}
        >
          ﴿ إِنَّ هَٰذَا الْقُرْآنَ يَهْدِي لِلَّتِي هِيَ أَقْوَمُ ﴾
        </p>
        <p className="animate-on-scroll" style={{ color: 'var(--accent)', fontSize: '0.9rem', fontWeight: '600' }}>
          — سوره الإسراء، آیه ۹
        </p>
        <p className="animate-on-scroll" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '8px' }}>
          «این قرآن به راهی که استوارترین راه‌هاست هدایت می‌کند»
        </p>
      </div>
    </div>
  );
}

/* ---- Footer ---- */
function Footer() {
  const navLinks = [
    { label: 'خانه', id: 'home' },
    { label: 'درباره ما', id: 'about' },
    { label: 'اساتید', id: 'teachers' },
    { label: 'مقالات', id: 'articles' },
    { label: 'ویدیوها', id: 'videos' },
    { label: 'گزارش فعالیت‌ها', id: 'activities' },
    { label: 'ثبت‌نام', id: 'registration' },
    { label: 'تماس با ما', id: 'contact' },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-icon">🕌</div>
              <div>
                <div className="footer-logo-text">دارالقرآن</div>
                <div className="footer-logo-sub">حاج ملا علی عقیلی</div>
              </div>
            </div>
            <p className="footer-description">
              مرکز تخصصی آموزش علوم قرآنی با بیش از ۱۵ سال سابقه درخشان در تعلیم
              تجوید، حفظ، تفسیر و مقامات قرآنی به تمامی علاقه‌مندان.
            </p>
            <div className="footer-socials">
              {[
                { icon: 'fab fa-whatsapp', href: 'https://wa.me/989000000000', title: 'واتس‌اپ' },
                { icon: 'fab fa-telegram', href: 'https://t.me/darulquran', title: 'تلگرام' },
                { icon: 'fab fa-instagram', href: 'https://instagram.com/darulquran', title: 'اینستاگرام' },
                { icon: 'fab fa-youtube', href: 'https://youtube.com/@darulquran', title: 'یوتیوب' },
                { icon: 'fas fa-envelope', href: 'mailto:info@darulquran.ir', title: 'ایمیل' },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="footer-social" title={s.title}>
                  <i className={s.icon} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>صفحات</h4>
            <ul className="footer-links">
              {navLinks.slice(0, 4).map(link => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="footer-link" onClick={e => { e.preventDefault(); scrollTo(link.id); }}>
                    <i className="fas fa-chevron-left" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>دوره‌ها</h4>
            <ul className="footer-links">
              {['تجوید مقدماتی', 'تجوید پیشرفته', 'حفظ قرآن', 'مقامات قرآنی', 'تفسیر قرآن'].map(item => (
                <li key={item}>
                  <a href="#registration" className="footer-link" onClick={e => { e.preventDefault(); scrollTo('registration'); }}>
                    <i className="fas fa-chevron-left" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>تماس با ما</h4>
            <div className="footer-contact-item">
              <i className="fas fa-map-marker-alt" />
              <span>همدان، خیابان شهید بهشتی، کوچه دارالقرآن</span>
            </div>
            <div className="footer-contact-item">
              <i className="fas fa-phone" />
              <span>۰۸۱-۳۴۵۶۷۸۹۰</span>
            </div>
            <div className="footer-contact-item">
              <i className="fas fa-mobile" />
              <span>۰۹۱۰-۱۲۳-۴۵۶۷</span>
            </div>
            <div className="footer-contact-item">
              <i className="fas fa-envelope" />
              <span>info@darulquran.ir</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © ۱۴۰۳ <span>دارالقرآن حاج ملا علی عقیلی</span> — تمامی حقوق محفوظ است
          </p>
          <div className="footer-bottom-links">
            <a href="#" className="footer-bottom-link" onClick={e => e.preventDefault()}>حریم خصوصی</a>
            <a href="#" className="footer-bottom-link" onClick={e => e.preventDefault()}>قوانین استفاده</a>
            <a href="#" className="footer-bottom-link" onClick={e => e.preventDefault()}>نقشه سایت</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---- Page Loader ---- */
function PageLoader({ visible }: { visible: boolean }) {
  return (
    <div className={`page-loader ${visible ? '' : 'hidden'}`}>
      <div className="loader-icon">☪️</div>
      <p className="loader-text">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
      <div className="loader-bar">
        <div className="loader-bar-fill" />
      </div>
    </div>
  );
}

/* ---- Back To Top ---- */
function BackToTop() {
  const scrollY = useScrollPosition();
  return (
    <button
      className={`back-to-top ${scrollY > 400 ? 'visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="بازگشت به بالا"
    >
      <i className="fas fa-chevron-up" />
    </button>
  );
}

/* ============================================================
   MAIN APP
   ============================================================ */
export default function App() {
  const { theme, toggle } = useTheme();
  const [loading, setLoading] = useState(true);

  // Page loader
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  // Scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [loading]);

  // Re-observe after loading
  useEffect(() => {
    if (!loading) {
      setTimeout(() => {
        const observer = new IntersectionObserver(
          entries => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                entry.target.classList.add('visible');
              }
            });
          },
          { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
        );
        const elements = document.querySelectorAll('.animate-on-scroll');
        elements.forEach(el => observer.observe(el));
        return () => observer.disconnect();
      }, 100);
    }
  }, [loading]);

  return (
    <>
      <PageLoader visible={loading} />
      {!loading && (
        <>
          <Navbar theme={theme} toggleTheme={toggle} />
          <main>
            <Hero />
            <About />
            <StatsBar />
            <Teachers />
            <Articles />
            <Videos />
            <Activities />
            <QuranBanner />
            <Registration />
            <Contact />
          </main>
          <Footer />
          <BackToTop />
        </>
      )}
    </>
  );
}
