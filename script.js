"use strict";

const CLEANUP_KEY = "novaflow-sw-cleaned";

async function cleanupOldServiceWorkers() {
  if (localStorage.getItem(CLEANUP_KEY)) return;

  try {
    if ("serviceWorker" in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(
        registrations.map((registration) => registration.unregister()),
      );
    }

    if ("caches" in window) {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames.map((cacheName) => caches.delete(cacheName)),
      );
    }

    localStorage.setItem(CLEANUP_KEY, "true");
    window.location.reload();
  } catch (error) {
    console.warn("Service worker cleanup failed:", error);
  }
}

cleanupOldServiceWorkers();

// All visible copy lives here so language switching is instant and reload-free.
const translations = {
  fa: {
    accessibility: {
      skip: "پرش به محتوای اصلی",
      language: "تغییر زبان",
    },
    nav: {
      menu: "منو",
      features: "ویژگی‌ها",
      showcase: "نمایش",
      workflow: "فرآیند",
      pricing: "قیمت‌گذاری",
      opensource: "متن‌باز",
      faq: "پرسش‌ها",
      contact: "تماس",
      cta: "دریافت پروژه",
    },
    hero: {
      eyebrow: "فضای کار آرام برای پروژه‌های شلوغ",
      title: "کارهای خلاقانه‌ات را از ایده تا اجرا در یک جریان نگه دار.",
      description:
        "NovaFlow ایده‌ها، وظایف، فایل‌ها و تصمیم‌های روزانه را در یک فضای شفاف جمع می‌کند تا بدون گم شدن بین ابزارها، روی کار عمیق بمانید.",
      primary: "ساختن جریان امروز",
      secondary: "دیدن فضای کار",
      metaOne: "تمرکز روزانه",
      metaTwo: "پروژه‌های منظم",
      metaThree: "ایده‌های قابل اجرا",
      cardLabel: "زمان تمرکز",
      panelOne: "وظایف امروز",
      panelTwo: "پروژه‌های فعال",
    },
    trusted: {
      eyebrow: "برای سازندگان مستقل و تیم‌های خلاق",
      title: "وقتی پروژه‌ها زیاد می‌شوند، NovaFlow کمک می‌کند ذهن‌تان سبک‌تر و مسیرتان روشن‌تر بماند.",
    },
    features: {
      eyebrow: "چرا NovaFlow",
      title: "از یادداشت خام تا پروژه‌ی تمام‌شده، همه چیز در یک ریتم",
      description:
        "NovaFlow برای روزهایی ساخته شده که ایده‌ها سریع می‌آیند، اولویت‌ها تغییر می‌کنند و شما هنوز باید با آرامش خروجی بسازید.",
      items: [
        {
          title: "Inbox ایده‌ها",
          text: "هر فکر، لینک، فایل یا درخواست جدید را سریع ثبت کنید و بعدا با اولویت درست وارد جریان کار کنید.",
        },
        {
          title: "برنامه‌ی روزانه",
          text: "روزتان را با تمرکزهای کوتاه، کارهای مهم و یادآوری‌های آرام بچینید، بدون اینکه صفحه شلوغ شود.",
        },
        {
          title: "Flow Board",
          text: "پروژه‌ها را از کشف ایده تا تحویل نهایی روی یک برد زنده ببینید و گلوگاه‌ها را سریع پیدا کنید.",
        },
        {
          title: "گزارش تمرکز",
          text: "ببینید زمان عمیق‌تان کجا خرج شده، چه چیزهایی جلو رفته و فردا با چه اولویتی شروع کنید.",
        },
      ],
    },
    showcase: {
      eyebrow: "داخل فضای کار",
      title: "یک داشبورد زنده برای کارهایی که واقعا جلو می‌روند",
      description:
        "نمای امروز، پروژه‌های باز، جلسه‌های تمرکز و ایده‌های تازه کنار هم قرار می‌گیرند تا همیشه بدانید قدم بعدی چیست.",
      tags: ["جلسه تمرکز", "برد پروژه", "Inbox ایده"],
      demoLabel: "فضای کار امروز",
      demoStatus: "در جریان",
      focusLabel: "جلسه تمرکز",
      demoOne: "ایده‌های مرتب‌شده",
      demoTwo: "پروژه‌های کامل‌شده",
    },
    interactive: {
      eyebrow: "جریان کاری تعاملی",
      title: "هر چیزی جای خودش را دارد؛ ایده، تصمیم، کار و تحویل",
      description:
        "بین بخش‌های اصلی NovaFlow جابه‌جا شوید و ببینید چطور یک روز شلوغ به مسیر کاری قابل مدیریت تبدیل می‌شود.",
      tabs: [
        {
          label: "Capture",
          kicker: "ثبت بدون اصطکاک",
          title: "هر ایده قبل از فراموش شدن، جای امن خودش را پیدا می‌کند.",
          text: "یادداشت‌ها، لینک‌ها و درخواست‌های تازه وارد Inbox می‌شوند و NovaFlow آن‌ها را برای تصمیم‌گیری بعدی آماده نگه می‌دارد.",
        },
        {
          label: "Focus",
          kicker: "کار عمیق",
          title: "کارهای مهم با زمان تمرکز، زمینه و نتیجه‌ی مشخص شروع می‌شوند.",
          text: "جلسه‌های تمرکز، وظایف منتخب و یادداشت‌های پروژه کنار هم می‌مانند تا برای شروع کار لازم نباشد همه چیز را دوباره پیدا کنید.",
        },
        {
          label: "Review",
          kicker: "مرور هوشمند",
          title: "در پایان روز می‌دانید چه چیزی جلو رفت و فردا از کجا شروع کنید.",
          text: "گزارش‌های سبک، پروژه‌های فعال و تصمیم‌های باز در یک نمای آرام خلاصه می‌شوند تا پیشرفت واقعی قابل دیدن باشد.",
        },
      ],
    },
    workflow: {
      eyebrow: "روش کار",
      title: "یک ریتم ساده برای روزهای خلاق و شلوغ",
      steps: [
        {
          title: "ثبت کنید",
          text: "هر ایده، وظیفه یا فایل تازه را بدون تصمیم‌گیری فوری وارد Inbox کنید.",
        },
        {
          title: "شکل بدهید",
          text: "موارد پراکنده را به پروژه، اولویت و جلسه‌ی تمرکز تبدیل کنید.",
        },
        {
          title: "تحویل دهید",
          text: "پیشرفت را ببینید، تصمیم‌های باز را ببندید و خروجی واقعی بسازید.",
        },
      ],
    },
    stats: {
      eyebrow: "نتیجه قابل لمس",
      title: "کمتر جابه‌جایی، تمرکز بیشتر، خروجی منظم‌تر",
      items: [
        "حواس‌پرتی اضافه",
        "زبان رابط",
        "جریان کاری آماده",
        "درصد قابل شخصی‌سازی",
      ],
    },
    metrics: {
      eyebrow: "روند پیشرفت",
      title: "وقتی کارها دیده می‌شوند، پیشرفت واقعی‌تر می‌شود",
      description:
        "NovaFlow هر هفته تصویر واضح‌تری از زمان تمرکز، پروژه‌های کامل‌شده و ایده‌های تبدیل‌شده به خروجی می‌سازد.",
      insights: [
        { label: "زمان تمرکز", value: "+۴۲٪" },
        { label: "تحویل پروژه", value: "۲.۱x" },
        { label: "کاهش پراکندگی", value: "-۳۱٪" },
      ],
      chartLabel: "روند ۶ هفته اخیر",
      chartTitle: "عمق تمرکز",
      chartStatus: "بهبود پایدار",
      a11yTitle: "نمودار بهبود تمرکز در NovaFlow",
      a11yDesc: "نمودار خطی برای نمایش افزایش زمان تمرکز و تکمیل پروژه در شش هفته.",
      tooltipSuffix: "دقیقه تمرکز",
      weeks: ["هفته ۱", "هفته ۲", "هفته ۳", "هفته ۴", "هفته ۵", "هفته ۶", "هفته ۷"],
    },
    roadmap: {
      eyebrow: "ریتم هفته",
      title: "از شروع هفته تا تحویل، بدون از دست دادن تصویر کلی",
      description:
        "NovaFlow هفته‌ی کاری را به چند مرحله‌ی روشن تبدیل می‌کند تا هر روز بدانید چه چیزی باید جلو برود.",
      items: [
        {
          title: "جهت‌گیری",
          text: "اولویت‌ها، پروژه‌های فعال و تصمیم‌های باز هفته مشخص می‌شوند.",
        },
        {
          title: "تمرکز",
          text: "جلسه‌های عمیق برای کارهای مهم رزرو می‌شوند و حواس‌پرتی‌ها کنار می‌روند.",
        },
        {
          title: "تحویل",
          text: "وظایف کامل‌شده، فایل‌ها و یادداشت‌های تصمیم کنار خروجی نهایی ثبت می‌شوند.",
        },
        {
          title: "مرور",
          text: "پیشرفت، انرژی و گلوگاه‌ها دیده می‌شوند تا هفته‌ی بعد هوشمندتر شروع شود.",
        },
      ],
    },
    opensource: {
      eyebrow: "انعطاف‌پذیر",
      title: "NovaFlow با ریتم شما سازگار می‌شود",
      description:
        "از برنامه‌ی شخصی تا فضای کاری تیم کوچک، می‌توانید نماها، جریان‌ها و زبان رابط را مطابق سبک کار خودتان تنظیم کنید.",
      repoOne: "قابل شخصی‌سازی",
      repoTwo: "مناسب فرد و تیم",
      cta: "دیدن نسخه آزاد",
    },
    pricing: {
      eyebrow: "قیمت‌گذاری",
      title: "از نظم شخصی تا هماهنگی تیمی",
      description:
        "با یک فضای ساده شروع کنید و وقتی پروژه‌ها، مشتری‌ها و اعضای تیم بیشتر شدند، امکانات پیشرفته‌تر را اضافه کنید.",
      plans: [
        {
          badge: "شخصی",
          name: "Solo",
          price: "رایگان",
          text: "برای فریلنسرها، دانشجویان و سازندگانی که می‌خواهند ذهن‌شان خلوت‌تر شود.",
          features: ["Inbox ایده‌ها", "برد پروژه شخصی", "گزارش تمرکز هفتگی"],
          cta: "شروع رایگان",
        },
        {
          badge: "محبوب",
          name: "Creator",
          price: "۱۲ دلار",
          text: "برای تولیدکنندگان محتوا و طراحانی که چند پروژه را هم‌زمان جلو می‌برند.",
          features: [
            "جلسه‌های تمرکز نامحدود",
            "قالب‌های پروژه خلاق",
            "مرور هوشمند پایان هفته",
          ],
          cta: "فعال‌سازی Creator",
        },
        {
          badge: "تیمی",
          name: "Studio",
          price: "تیمی",
          text: "برای استودیوهای کوچک که باید ایده، وظیفه و تحویل را در یک مسیر مشترک نگه دارند.",
          features: [
            "فضای کاری مشترک",
            "نقش‌ها و دسترسی‌ها",
            "گزارش پروژه و مشتری",
          ],
          cta: "صحبت با فروش",
        },
      ],
    },
    comparison: {
      eyebrow: "مقایسه",
      title: "وقتی ابزارها جدا هستند، تمرکز هزینه می‌دهد",
      headers: ["نیاز", "ابزارهای پراکنده"],
      rows: [
        {
          label: "ثبت ایده",
          basic: "یادداشت‌ها در چند اپ پخش می‌شوند",
          nova: "همه چیز وارد Inbox واحد می‌شود",
        },
        {
          label: "تمرکز روزانه",
          basic: "وظایف و فایل‌ها قبل از شروع کار گم می‌شوند",
          nova: "هر جلسه تمرکز زمینه و خروجی مشخص دارد",
        },
        {
          label: "مرور پیشرفت",
          basic: "پایان هفته فقط حس شلوغی باقی می‌ماند",
          nova: "پیشرفت، گلوگاه و اولویت بعدی روشن است",
        },
      ],
    },
    testimonials: {
      eyebrow: "تجربه کاربران",
      title: "برای کسانی که هم ایده زیاد دارند، هم خروجی واقعی می‌خواهند",
      prev: "نظر قبلی",
      next: "نظر بعدی",
      items: [
        {
          quote:
            "«برای اولین بار ایده‌های خام، کارهای مشتری و زمان تمرکزم در یک تصویر قابل فهم کنار هم قرار گرفتند.»",
          name: "سارا راد",
          role: "طراح محصول مستقل",
        },
        {
          quote:
            "«NovaFlow کمک کرد صبح‌ها به جای مرتب کردن ابزارها، مستقیم وارد مهم‌ترین کار روز شوم.»",
          name: "امیر نادری",
          role: "بنیان‌گذار استودیو",
        },
        {
          quote:
            "«مرور هفتگی‌اش خیلی آرام اما دقیق است؛ دقیقا می‌بینم چه چیزهایی واقعا جلو رفته‌اند.»",
          name: "نیلوفر کیانی",
          role: "استراتژیست محتوا",
        },
      ],
    },
    team: {
      eyebrow: "برای چه کسانی",
      title: "برای سازندگانی که به تمرکز، زیبایی و خروجی اهمیت می‌دهند",
      members: [
        { name: "طراحان محصول", role: "ایده، تحقیق و تحویل رابط کاربری" },
        { name: "فریلنسرها", role: "مشتری، وظیفه و زمان تمرکز" },
        { name: "استودیوهای کوچک", role: "هماهنگی پروژه و تصمیم‌های تیمی" },
      ],
    },
    newsletter: {
      eyebrow: "نامه تمرکز",
      title: "هر هفته یک ایده کوتاه برای کار عمیق‌تر",
      description:
        "نکته‌های کاربردی درباره نظم پروژه، تمرکز خلاق و ساختن خروجی بهتر را بدون شلوغی دریافت کنید.",
      label: "ایمیل",
      placeholder: "ایمیل شما",
      cta: "عضویت",
      success: "عضویت شما ثبت شد. اولین نامه تمرکز به‌زودی می‌رسد.",
    },
    faq: {
      eyebrow: "پرسش‌های پرتکرار",
      title: "قبل از اینکه جریان کاری‌تان را بسازید",
      items: [
        {
          question: "NovaFlow جایگزین ابزار مدیریت پروژه است؟",
          answer:
            "برای تیم‌های کوچک و افراد خلاق، NovaFlow می‌تواند فضای اصلی برنامه‌ریزی، ایده‌پردازی و مرور پروژه باشد؛ بدون پیچیدگی ابزارهای سنگین سازمانی.",
        },
        {
          question: "برای کار شخصی بهتر است یا تیمی؟",
          answer:
            "هر دو. نسخه شخصی برای تمرکز و نظم فردی ساخته شده و پلن Studio برای هماهنگی تیم‌های کوچک، مشتری‌ها و پروژه‌های مشترک مناسب است.",
        },
        {
          question: "اگر پروژه‌هایم خیلی متفاوت باشند چه؟",
          answer:
            "می‌توانید برای هر نوع پروژه قالب، مرحله و نمای جدا بسازید؛ از تولید محتوا و طراحی محصول تا برنامه‌نویسی و کار مشتری.",
        },
        {
          question: "آیا فارسی و انگلیسی را هم‌زمان پشتیبانی می‌کند؟",
          answer:
            "بله. رابط می‌تواند با جهت راست‌به‌چپ یا چپ‌به‌راست کار کند و برای تیم‌هایی که بین فارسی و انگلیسی جابه‌جا می‌شوند روان بماند.",
        },
      ],
    },
    contact: {
      eyebrow: "تماس",
      title: "می‌خواهید جریان کاری‌تان را با NovaFlow بچینید؟",
      description:
        "چند خط درباره نوع پروژه‌ها، تیم و چالش تمرکزتان بفرستید تا بهترین مسیر شروع را پیشنهاد کنیم.",
      form: {
        name: "نام",
        email: "ایمیل",
        message: "پیام",
        cta: "ارسال پیام",
        success: "پیام شما ثبت شد. به‌زودی با یک پیشنهاد روشن برای شروع برمی‌گردیم.",
      },
    },
    finalCta: {
      eyebrow: "از امروز شروع کنید",
      title: "ذهن شلوغ را به یک جریان کاری آرام و قابل اجرا تبدیل کنید",
      description:
        "NovaFlow کمک می‌کند ایده‌ها را ثبت کنید، کارهای مهم را جلو ببرید و پایان هر هفته با تصویر روشن‌تری از پیشرفت بایستید.",
      cta: "ساختن جریان کاری",
    },
    footer: {
      copy: "NovaFlow برای سازندگان، تیم‌های کوچک و ذهن‌هایی ساخته شده که به تمرکز عمیق نیاز دارند.",
      links: ["ویژگی‌ها", "گیت‌هاب", "پرسش‌ها", "تماس"],
    },
  },
  en: {
    accessibility: {
      skip: "Skip to main content",
      language: "Switch language",
    },
    nav: {
      menu: "Menu",
      features: "Features",
      showcase: "Showcase",
      workflow: "Workflow",
      pricing: "Pricing",
      opensource: "Open source",
      faq: "FAQ",
      contact: "Contact",
      cta: "Get the project",
    },
    hero: {
      eyebrow: "A calm workspace for ambitious creative work",
      title: "Keep projects, ideas, and deep work moving in one clear flow.",
      description:
        "NovaFlow brings ideas, tasks, files, and daily decisions into a focused workspace so you can stop chasing context and start shipping meaningful work.",
      primary: "Build today's flow",
      secondary: "View workspace",
      metaOne: "Daily focus",
      metaTwo: "Organized projects",
      metaThree: "Actionable ideas",
      cardLabel: "Focus time",
      panelOne: "Today's tasks",
      panelTwo: "Active projects",
    },
    trusted: {
      eyebrow: "For independent makers and creative teams",
      title: "When projects multiply, NovaFlow keeps your mind lighter and your next move clearer.",
    },
    features: {
      eyebrow: "Why NovaFlow",
      title: "From raw thought to finished project, everything moves in rhythm",
      description:
        "NovaFlow is built for days when ideas arrive fast, priorities shift, and you still need calm momentum toward finished work.",
      items: [
        {
          title: "Idea inbox",
          text: "Capture thoughts, links, files, and incoming requests quickly, then sort them into the right workflow when you have space.",
        },
        {
          title: "Daily plan",
          text: "Shape your day around focus sessions, important tasks, and quiet reminders without turning the screen into noise.",
        },
        {
          title: "Flow boards",
          text: "See projects move from discovery to delivery on a living board, with bottlenecks and next steps always visible.",
        },
        {
          title: "Focus reports",
          text: "Understand where deep time went, what actually moved forward, and what deserves your first attention tomorrow.",
        },
      ],
    },
    showcase: {
      eyebrow: "Inside the workspace",
      title: "A living dashboard for work that is actually moving",
      description:
        "Today's view, open projects, focus sessions, and new ideas sit together so you always know what deserves your attention next.",
      tags: ["Focus session", "Project board", "Idea inbox"],
      demoLabel: "Today's workspace",
      demoStatus: "In flow",
      focusLabel: "Focus session",
      demoOne: "Organized ideas",
      demoTwo: "Completed projects",
    },
    interactive: {
      eyebrow: "Interactive workflow",
      title: "Ideas, decisions, tasks, and delivery each have a place",
      description:
        "Move through NovaFlow's core rhythm and see how a messy day becomes a manageable creative workflow.",
      tabs: [
        {
          label: "Capture",
          kicker: "Frictionless capture",
          title: "Every idea gets a safe place before it disappears.",
          text: "Notes, links, and new requests land in the inbox, ready to be clarified and routed when you have the attention for it.",
        },
        {
          label: "Focus",
          kicker: "Deep work",
          title: "Important work starts with time, context, and a clear outcome.",
          text: "Focus sessions keep selected tasks, project notes, and needed context together so starting does not mean searching.",
        },
        {
          label: "Review",
          kicker: "Smart review",
          title: "End the day knowing what moved and where to begin tomorrow.",
          text: "Lightweight reviews summarize active projects, open decisions, and real progress so momentum stays visible.",
        },
      ],
    },
    workflow: {
      eyebrow: "How it works",
      title: "A simple rhythm for creative, crowded days",
      steps: [
        {
          title: "Capture",
          text: "Send every new idea, task, or file into the inbox before deciding what it should become.",
        },
        {
          title: "Shape",
          text: "Turn scattered inputs into projects, priorities, and focused work sessions.",
        },
        {
          title: "Ship",
          text: "Close decisions, review progress, and move real outcomes across the finish line.",
        },
      ],
    },
    stats: {
      eyebrow: "Visible outcomes",
      title: "Less context switching, more focused progress",
      items: [
        "extra distractions",
        "interface languages",
        "ready workflows",
        "percent customizable",
      ],
    },
    metrics: {
      eyebrow: "Progress trend",
      title: "When work becomes visible, progress becomes easier to repeat",
      description:
        "NovaFlow turns each week into a clearer view of focus time, completed projects, and ideas that became real output.",
      insights: [
        { label: "Focus time", value: "+42%" },
        { label: "Project delivery", value: "2.1x" },
        { label: "Less scatter", value: "-31%" },
      ],
      chartLabel: "Last 6 weeks",
      chartTitle: "Focus depth",
      chartStatus: "Steady improvement",
      a11yTitle: "NovaFlow focus improvement chart",
      a11yDesc: "A line chart showing increased focus time and project completion across six weeks.",
      tooltipSuffix: "focus minutes",
      weeks: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6", "Week 7"],
    },
    roadmap: {
      eyebrow: "Weekly rhythm",
      title: "From weekly intention to finished work without losing the big picture",
      description:
        "NovaFlow turns the workweek into clear stages so each day has a natural next move.",
      items: [
        {
          title: "Orient",
          text: "Set priorities, active projects, and open decisions before the week gets noisy.",
        },
        {
          title: "Focus",
          text: "Reserve deep sessions for the work that deserves full attention.",
        },
        {
          title: "Deliver",
          text: "Attach files, decisions, and notes to the final outcome as work moves forward.",
        },
        {
          title: "Review",
          text: "See progress, energy, and bottlenecks so the next week starts smarter.",
        },
      ],
    },
    opensource: {
      eyebrow: "Flexible by design",
      title: "NovaFlow adapts to the way you already think",
      description:
        "From a personal planning space to a small studio workspace, customize views, workflows, and language to match your creative rhythm.",
      repoOne: "Customizable",
      repoTwo: "Solo and team ready",
      cta: "View open version",
    },
    pricing: {
      eyebrow: "Pricing",
      title: "From personal clarity to team alignment",
      description:
        "Start with a simple space for yourself, then add more structure as projects, clients, and collaborators grow.",
      plans: [
        {
          badge: "Personal",
          name: "Solo",
          price: "Free",
          text: "For freelancers, students, and makers who want a lighter mind and cleaner workday.",
          features: ["Idea inbox", "Personal project board", "Weekly focus report"],
          cta: "Start free",
        },
        {
          badge: "Popular",
          name: "Creator",
          price: "$12",
          text: "For creators and designers moving multiple projects at once.",
          features: [
            "Unlimited focus sessions",
            "Creative project templates",
            "Smart weekly review",
          ],
          cta: "Activate Creator",
        },
        {
          badge: "Team",
          name: "Studio",
          price: "Team",
          text: "For small studios that need ideas, tasks, and delivery moving in one shared flow.",
          features: [
            "Shared workspace",
            "Roles and permissions",
            "Client and project reporting",
          ],
          cta: "Talk to sales",
        },
      ],
    },
    comparison: {
      eyebrow: "Comparison",
      title: "Scattered tools quietly tax your attention",
      headers: ["Need", "Scattered tools"],
      rows: [
        {
          label: "Idea capture",
          basic: "Notes spread across several apps",
          nova: "Everything lands in one clear inbox",
        },
        {
          label: "Daily focus",
          basic: "Tasks and files hide before work begins",
          nova: "Each focus session has context and an outcome",
        },
        {
          label: "Progress review",
          basic: "The week ends with a vague sense of busyness",
          nova: "Progress, bottlenecks, and next priorities are clear",
        },
      ],
    },
    testimonials: {
      eyebrow: "Customer stories",
      title: "For people with too many ideas and a serious need to ship",
      prev: "Previous testimonial",
      next: "Next testimonial",
      items: [
        {
          quote:
            '"For the first time, raw ideas, client work, and focus time showed up in one view I could actually trust."',
          name: "Sara Rad",
          role: "Independent Product Designer",
        },
        {
          quote:
            '"NovaFlow helped me start mornings with the most important work instead of reorganizing my tools."',
          name: "Amir Naderi",
          role: "Studio Founder",
        },
        {
          quote:
            '"The weekly review is calm but precise. I can finally see what truly moved forward."',
          name: "Niloufar Kiani",
          role: "Content Strategist",
        },
      ],
    },
    team: {
      eyebrow: "Who it is for",
      title: "For makers who care about focus, beauty, and finished work",
      members: [
        { name: "Product designers", role: "Ideas, research, and interface delivery" },
        { name: "Freelancers", role: "Clients, tasks, and protected focus time" },
        { name: "Small studios", role: "Project alignment and shared decisions" },
      ],
    },
    newsletter: {
      eyebrow: "Focus letter",
      title: "One short idea each week for deeper work",
      description:
        "Get practical notes on project clarity, creative focus, and building better output without extra noise.",
      label: "Email",
      placeholder: "you@example.com",
      cta: "Subscribe",
      success: "You are subscribed. Your first focus letter is on the way.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Before you build your first flow",
      items: [
        {
          question: "Does NovaFlow replace a project management tool?",
          answer:
            "For individuals and small creative teams, NovaFlow can become the main place for planning, ideation, and project review without the weight of enterprise tools.",
        },
        {
          question: "Is it better for solo work or teams?",
          answer:
            "Both. Solo is shaped for personal focus and clarity, while Studio adds shared context for small teams, clients, and collaborative projects.",
        },
        {
          question: "What if my projects are very different?",
          answer:
            "You can create different templates, stages, and views for content, design, development, client work, or any creative workflow.",
        },
        {
          question: "Does it support Persian and English workflows?",
          answer:
            "Yes. The interface can move between right-to-left and left-to-right layouts so bilingual teams can work comfortably.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Want to shape your workflow with NovaFlow?",
      description:
        "Send a few lines about your projects, team, and focus challenges, and we will suggest the clearest way to begin.",
      form: {
        name: "Name",
        email: "Email",
        message: "Message",
        cta: "Send message",
        success: "Your message is saved. We will come back with a clear starting recommendation.",
      },
    },
    finalCta: {
      eyebrow: "Start today",
      title: "Turn a crowded mind into a calm, shippable workflow",
      description:
        "NovaFlow helps you capture ideas, protect deep work, and end each week with a clearer picture of real progress.",
      cta: "Build my workflow",
    },
    footer: {
      copy: "NovaFlow is made for makers, small teams, and busy minds that need more protected focus.",
      links: ["Features", "GitHub", "FAQ", "Contact"],
    },
  },
};

const state = {
  language: "fa",
  reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  ticking: false,
  mouse: { x: window.innerWidth / 2, y: window.innerHeight / 2 },
  ring: { x: window.innerWidth / 2, y: window.innerHeight / 2 },
  testimonialSlider: null,
};

const html = document.documentElement;
const body = document.body;
const header = document.querySelector("[data-header]");
const progressBar = document.querySelector(".scroll-progress span");
const langToggle = document.querySelector("[data-lang-toggle]");
const langCurrent = document.querySelector("[data-lang-current]");
const langNext = document.querySelector("[data-lang-next]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navMenu = document.querySelector("[data-nav-menu]");
const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");
const parallaxLayers = [...document.querySelectorAll(".parallax-layer")];

function saveLanguage(language) {
  try {
    localStorage.setItem("novaflow-language", language);
  } catch {
    // Some strict browser modes disable localStorage for local files.
  }
}

function readSavedLanguage() {
  try {
    return localStorage.getItem("novaflow-language");
  } catch {
    return null;
  }
}

function getTranslation(path, language = state.language) {
  return path
    .split(".")
    .reduce((value, key) => value?.[key], translations[language]);
}

function applyLanguage(language) {
  state.language = language;
  const isPersian = language === "fa";

  html.lang = language;
  html.dir = isPersian ? "rtl" : "ltr";
  body.dataset.language = language;
  body.classList.toggle("lang-fa", isPersian);
  body.classList.toggle("lang-en", !isPersian);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = getTranslation(element.dataset.i18n, language);

    if (typeof value === "string") {
      element.textContent = value;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const value = getTranslation(element.dataset.i18nPlaceholder, language);

    if (typeof value === "string") {
      element.setAttribute("placeholder", value);
    }
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const value = getTranslation(element.dataset.i18nAriaLabel, language);

    if (typeof value === "string") {
      element.setAttribute("aria-label", value);
    }
  });

  langCurrent.textContent = isPersian ? "FA" : "EN";
  langNext.textContent = isPersian ? "EN" : "FA";
  langToggle.setAttribute(
    "aria-label",
    getTranslation("accessibility.language", language),
  );
  state.testimonialSlider?.refresh();
  saveLanguage(language);
}

function updateScrollEffects() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;

  progressBar.style.width = `${Math.min(progress * 100, 100)}%`;
  header.classList.toggle("is-scrolled", window.scrollY > 24);

  if (!state.reducedMotion && window.innerWidth > 680) {
    parallaxLayers.forEach((layer) => {
      const speed = Number(layer.dataset.speed || 0);
      layer.style.translate = `0 ${window.scrollY * speed}px`;
    });
  }

  state.ticking = false;
}

function requestScrollTick() {
  if (!state.ticking) {
    requestAnimationFrame(updateScrollEffects);
    state.ticking = true;
  }
}

function initRevealAnimations() {
  // IntersectionObserver keeps scroll animations efficient and one-time.
  const revealElements = document.querySelectorAll(".reveal");

  if (state.reducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
  );

  revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 80}ms`;
    observer.observe(element);
  });
}

function initStatsCounter() {
  const counters = document.querySelectorAll("[data-count]");

  if (state.reducedMotion || !("IntersectionObserver" in window)) {
    counters.forEach((counter) => {
      counter.textContent = counter.dataset.count;
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const element = entry.target;
        const target = Number(element.dataset.count);
        const duration = 1200;
        const start = performance.now();

        function animate(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          element.textContent = Math.round(target * eased);

          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        }

        requestAnimationFrame(animate);
        observer.unobserve(element);
      });
    },
    { threshold: 0.45 },
  );

  counters.forEach((counter) => observer.observe(counter));
}

function initNavigation() {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navMenu.classList.toggle("is-open", !expanded);
  });

  navMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      navToggle.setAttribute("aria-expanded", "false");
      navMenu.classList.remove("is-open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      navToggle.setAttribute("aria-expanded", "false");
      navMenu.classList.remove("is-open");
    }
  });
}

function initLanguageToggle() {
  langToggle.addEventListener("click", () => {
    applyLanguage(state.language === "fa" ? "en" : "fa");
  });
}

function initAccordion() {
  document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      const isOpen = trigger.getAttribute("aria-expanded") === "true";

      trigger.setAttribute("aria-expanded", String(!isOpen));
      item.classList.toggle("is-open", !isOpen);
    });
  });
}

function initMagneticButtons() {
  // Pointer-only microinteraction; skipped on touch and reduced motion.
  if (state.reducedMotion || window.matchMedia("(pointer: coarse)").matches) {
    return;
  }

  document.querySelectorAll(".magnetic").forEach((element) => {
    element.addEventListener("mousemove", (event) => {
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;

      element.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
    });

    element.addEventListener("mouseleave", () => {
      element.style.transform = "";
    });
  });
}

function initCursor() {
  if (state.reducedMotion || window.matchMedia("(pointer: coarse)").matches) {
    return;
  }

  cursorDot.style.opacity = "1";
  cursorRing.style.opacity = "1";

  window.addEventListener("mousemove", (event) => {
    state.mouse.x = event.clientX;
    state.mouse.y = event.clientY;
    cursorDot.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
  });

  document
    .querySelectorAll(
      "a, button, .feature-card, .pricing-card, .roadmap-card, .testimonial-slider, [data-tilt]",
    )
    .forEach((element) => {
      element.addEventListener("mouseenter", () =>
        cursorRing.classList.add("is-active"),
      );
      element.addEventListener("mouseleave", () =>
        cursorRing.classList.remove("is-active"),
      );
    });

  function renderCursor() {
    state.ring.x += (state.mouse.x - state.ring.x) * 0.16;
    state.ring.y += (state.mouse.y - state.ring.y) * 0.16;
    cursorRing.style.transform = `translate(${state.ring.x}px, ${state.ring.y}px)`;
    requestAnimationFrame(renderCursor);
  }

  renderCursor();
}

function initTiltCards() {
  if (state.reducedMotion || window.matchMedia("(pointer: coarse)").matches) {
    return;
  }

  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      card.style.transform = `rotateX(${y * -7}deg) rotateY(${x * 9}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

function initTabs() {
  document.querySelectorAll("[data-tabs]").forEach((tabs) => {
    const buttons = [...tabs.querySelectorAll("[data-tab]")];
    const panels = [...tabs.querySelectorAll("[data-tab-panel]")];

    function activateTab(index) {
      buttons.forEach((button) => {
        const isActive = button.dataset.tab === String(index);
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-selected", String(isActive));
        button.tabIndex = isActive ? 0 : -1;
      });

      panels.forEach((panel) => {
        const isActive = panel.dataset.tabPanel === String(index);
        panel.classList.toggle("is-active", isActive);
        panel.hidden = !isActive;
      });
    }

    buttons.forEach((button, index) => {
      button.addEventListener("click", () => activateTab(index));
      button.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight"].includes(event.key)) {
          return;
        }

        const direction = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (index + direction + buttons.length) % buttons.length;
        activateTab(nextIndex);
        buttons[nextIndex].focus();
      });
    });
  });
}

function initTestimonials() {
  const slider = document.querySelector("[data-slider]");

  if (!slider) {
    return;
  }

  const track = slider.querySelector("[data-slider-track]");
  const slides = [...slider.querySelectorAll("[data-slide]")];
  const dots = [...slider.querySelectorAll("[data-slider-dot]")];
  const prev = slider.querySelector("[data-slider-prev]");
  const next = slider.querySelector("[data-slider-next]");
  let activeIndex = 0;
  let timerId;
  let startX = 0;
  let currentX = 0;
  let isDragging = false;

  function getSlideStep() {
    if (!slides.length) {
      return 0;
    }

    const styles = window.getComputedStyle(track);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0");
    return slides[0].getBoundingClientRect().width + gap;
  }

  function updateTrack(animate = true) {
    const offset = getSlideStep() * activeIndex;
    track.style.transition = animate ? "" : "none";
    track.style.transform = `translate3d(${-offset}px, 0, 0)`;

    if (!animate) {
      requestAnimationFrame(() => {
        track.style.transition = "";
      });
    }
  }

  function showSlide(index, animate = true) {
    activeIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
      slide.tabIndex = isActive ? 0 : -1;
    });

    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === activeIndex);
      dot.setAttribute("aria-selected", String(dotIndex === activeIndex));
    });

    updateTrack(animate);
  }

  function restartTimer() {
    if (state.reducedMotion) {
      return;
    }

    clearInterval(timerId);
    timerId = setInterval(() => showSlide(activeIndex + 1), 5600);
  }

  prev.addEventListener("click", () => {
    showSlide(activeIndex - 1);
    restartTimer();
  });

  next.addEventListener("click", () => {
    showSlide(activeIndex + 1);
    restartTimer();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
      restartTimer();
    });
  });

  slider.addEventListener("mouseenter", () => clearInterval(timerId));
  slider.addEventListener("mouseleave", restartTimer);

  track.addEventListener("pointerdown", (event) => {
    isDragging = true;
    startX = event.clientX;
    currentX = startX;
    track.style.transition = "none";
    clearInterval(timerId);
  });

  window.addEventListener("pointermove", (event) => {
    if (!isDragging) {
      return;
    }

    currentX = event.clientX;
    const delta = currentX - startX;
    const offset = getSlideStep() * activeIndex;
    track.style.transform = `translate3d(${delta - offset}px, 0, 0)`;
  });

  function finishDrag() {
    if (!isDragging) {
      return;
    }

    const delta = currentX - startX;
    const threshold = Math.min(getSlideStep() * 0.22, 120);
    isDragging = false;
    track.style.transition = "";

    if (Math.abs(delta) > threshold) {
      showSlide(delta < 0 ? activeIndex + 1 : activeIndex - 1);
    } else {
      showSlide(activeIndex);
    }

    restartTimer();
  }

  window.addEventListener("pointerup", finishDrag);
  window.addEventListener("pointercancel", finishDrag);

  window.addEventListener("resize", () => updateTrack(false));

  state.testimonialSlider = {
    refresh: () => showSlide(activeIndex, false),
  };

  showSlide(0, false);
  restartTimer();
}

function createSvgElement(name, attributes = {}) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", name);

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });

  return element;
}

function initAnalyticsChart() {
  const chart = document.querySelector("[data-chart]");

  if (!chart) {
    return;
  }

  const values = [118, 142, 156, 188, 211, 236, 264];
  const bars = [28, 36, 44, 52, 61, 72, 84];
  const maxValue = 280;
  const width = 620;
  const height = 360;
  const padding = { x: 62, y: 54 };
  const innerWidth = width - padding.x * 2;
  const innerHeight = height - padding.y * 2;
  const line = chart.querySelector("[data-chart-line]");
  const barGroup = chart.querySelector("[data-chart-bars]");
  const pointGroup = chart.querySelector("[data-chart-points]");
  const tooltip = document.querySelector("[data-chart-tooltip]");

  const points = values.map((value, index) => {
    const x = padding.x + (innerWidth / (values.length - 1)) * index;
    const y = height - padding.y - (value / maxValue) * innerHeight;
    return [x, y];
  });

  const path = points
    .map(([x, y], index) => `${index === 0 ? "M" : "L"}${x} ${y}`)
    .join(" ");

  line.setAttribute("d", path);

  bars.forEach((value, index) => {
    const barWidth = innerWidth / bars.length - 18;
    const x = padding.x + index * (innerWidth / bars.length) + 8;
    const targetHeight = (value / 100) * innerHeight;
    const y = height - padding.y - targetHeight;
    const rect = createSvgElement("rect", {
      x,
      y,
      width: barWidth,
      height: targetHeight,
      rx: 8,
      class: "chart-bar",
    });

    rect.style.transformOrigin = `${x + barWidth / 2}px ${height - padding.y}px`;
    barGroup.appendChild(rect);
  });

  function showTooltip(index, x, y) {
    const weeks = getTranslation("metrics.weeks");
    const suffix = getTranslation("metrics.tooltipSuffix");

    tooltip.textContent = `${weeks[index]}: ${values[index]} ${suffix}`;
    tooltip.style.setProperty("--x", `${(x / width) * 100}%`);
    tooltip.style.setProperty("--y", `${(y / height) * 100}%`);
    tooltip.classList.add("is-visible");
  }

  function hideTooltip() {
    tooltip.classList.remove("is-visible");
  }

  points.forEach(([x, y], index) => {
    const point = createSvgElement("circle", {
        cx: x,
        cy: y,
        r: 6,
        class: "chart-point",
        tabindex: 0,
        role: "button",
      });

    point.addEventListener("mouseenter", () => showTooltip(index, x, y));
    point.addEventListener("focus", () => showTooltip(index, x, y));
    point.addEventListener("mouseleave", hideTooltip);
    point.addEventListener("blur", hideTooltip);
    pointGroup.appendChild(point);
  });

  const lineLength = line.getTotalLength();
  line.style.strokeDasharray = lineLength;
  line.style.strokeDashoffset = lineLength;

  const revealChart = () => chart.classList.add("is-ready");

  if (state.reducedMotion || !("IntersectionObserver" in window)) {
    revealChart();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        revealChart();
        observer.disconnect();
      }
    },
    { threshold: 0.35 },
  );

  observer.observe(chart);
}

function initForms() {
  document.querySelectorAll("[data-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = form.querySelector("[data-form-message]");
      const key =
        form.dataset.form === "newsletter"
          ? "newsletter.success"
          : "contact.form.success";

      message.textContent = getTranslation(key);
      form.reset();
    });
  });
}

function init() {
  const savedLanguage = readSavedLanguage();
  applyLanguage(savedLanguage === "en" ? "en" : "fa");
  initNavigation();
  initLanguageToggle();
  initAccordion();
  initTabs();
  initTestimonials();
  initAnalyticsChart();
  initForms();
  initRevealAnimations();
  initStatsCounter();
  initMagneticButtons();
  initCursor();
  initTiltCards();
  updateScrollEffects();

  window.addEventListener("scroll", requestScrollTick, { passive: true });
  window.addEventListener("resize", requestScrollTick);
}

document.addEventListener("DOMContentLoaded", init);
