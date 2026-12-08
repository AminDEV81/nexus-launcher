/**
 * Nexus Launcher Landing Website - Application Controller & Engine
 * Official Brand Gem Identity & Interactive Obsidian Mockup
 */

const CONFIG = {
  defaultVersion: 'v0.9.0',
  defaultDownloadUrl:
    'https://github.com/AminDEV81/nexus-launcher/releases/latest/download/Nexus_0.9.0_x64-setup.exe',
  defaultAppImageUrl:
    'https://github.com/AminDEV81/nexus-launcher/releases/latest/download/Nexus_0.9.0_amd64.AppImage',
  defaultDebUrl:
    'https://github.com/AminDEV81/nexus-launcher/releases/latest/download/Nexus_0.9.0_amd64.deb',
  defaultRpmUrl:
    'https://github.com/AminDEV81/nexus-launcher/releases/latest/download/Nexus-0.9.0-1.x86_64.rpm',
  githubApiUrl: 'https://api.github.com/repos/AminDEV81/nexus-launcher/releases/latest',
  githubRepoUrl: 'https://github.com/AminDEV81/nexus-launcher',
}

const TRANSLATIONS = {
  fa: {
    top_bar_msg:
      'نسخه ۰.۹.۰ لانچر نکسوس منتشر شد — والپیپرهای هنری با کیفیت بالا، عیب‌یابی و تله‌متری پیشرفته بوستر، نمودار درختی حافظه و عملکرد رعدآسا!',
    top_bar_cta: 'دانلود نسخه ۰.۹.۰ ←',
    nav_brand_sub: 'نکسوس · لانچر بومی گیمینگ',
    nav_showcase: 'پیش‌نمایش',
    nav_features: 'امکانات',
    nav_booster: 'بوستر رم',
    nav_comparison: 'مقایسه',
    nav_specs: 'مشخصات',
    nav_faq: 'سوالات',
    nav_contact: 'تماس',
    nav_download_btn: 'دانلود',

    hero_title_1: 'لانچر بومی، رعدآسا و هوشمند',
    hero_title_2: 'برای تمام بازی‌های شما در ویندوز و لینوکس',
    hero_subtitle:
      'توسعه یافته بر پایه معماری بومی <span class="text-indigo-600 dark:text-violet-300 font-bold">Rust</span> و <span class="text-sky-600 dark:text-cyan-300 font-bold">Tauri 2</span>. فقط <span class="text-slate-900 dark:text-white font-bold underline decoration-cyan-500 dark:decoration-cyan-400 decoration-2">~۶۰ مگابایت مصرف رم</span>، همراه با منوی شناور بازی (Overlay HUD)، ردیابی فریم ETW، گیم بوستر و بهینه‌ساز سیستم، پاک‌کننده هوشمند دیسک و پشتیبانی رسمی لینوکس بدون تبلیغات.',
    hero_download_btn: 'دانلود نسخه رسمی ویندوز v0.9.0',
    hero_download_linux: 'دانلود نسخه لینوکس',
    hero_download_deb: 'پکیج دبیان و اوبونتو (.deb)',
    hero_source_btn: 'مشاهده پروژه در گیت‌هاب',
    hero_github_badge: 'سورس‌کد',

    badge_free: '۱۰۰٪ رایگان و بدون پرداخت',
    badge_offline: 'کاملاً آفلاین بدون نیاز به لاگین',
    badge_win: 'سازگار با ویندوز ۱۰/۱۱ و لینوکس (Arch, SteamOS, Ubuntu)',

    stat_ram_num: '~۶۰ MB',
    stat_ram_lbl: 'مصرف رم در حالت بیکار',
    stat_boot_num: '< ۰.۶ ثانیه',
    stat_boot_lbl: 'زمان باز شدن اولیه (Cold Start)',
    stat_games_num: '۱۹,۲۹۶+',
    stat_games_lbl: 'پشتیبانی خودکار از سیو بازی‌ها',
    stat_zero_num: '۰٪ تبلیغات',
    stat_zero_lbl: 'بدون ردیابی و بدون فروشگاه اجباری',

    mockup_pill: 'شبیه‌ساز تعاملی رابط کاربری برنامه',
    mockup_heading: 'یک شاهکار واقعی روی دسکتاپ شما',
    mockup_subheading:
      'روی ماژول‌ها و تب‌های سایدبار کلیک کنید تا قابلیت‌های قدرتمند نکسوس لانچر را مستقیماً همین‌جا لمس کنید:',
    badge_floating_ram: '⚡ رم فعال: ۵۸ مگابایت',
    badge_floating_turbo: '🚀 بوستر سخت‌افزاری آماده به کار',
    mockup_search_placeholder: 'جستجو در بازی‌ها و امکانات...',

    tab_library: 'کتابخانه بازی‌ها',
    tab_booster: 'بوستر سیستم',
    tab_soundtrack: 'مرکز موسیقی',
    tab_saves: 'نگهبان سیو',
    tab_stats: 'پاسپورت گیمر',

    mockup_modules_title: 'ماژول‌های هوشمند و پیشرفته لانچر',
    mockup_modules_desc: 'روی هر قابلیت کلیک کنید تا عملکرد بلادرنگ آن را تجربه نمایید',
    mockup_scanner_banner_title: 'رادار اسکنر خودکار سیستم',
    mockup_scanner_banner_desc:
      'اسکن فوری درایوهای ویندوز و لینوکس برای کشف بازی‌های ۹ منبع (۸ فروشگاه رسمی Steam, Epic, GOG, EA, Ubisoft, Battle.net, Amazon, Xbox + بازی‌های Standalone / Cracked)',
    mockup_btn_scan: '📡 شروع اسکن راداری',
    mod_card_lib_title: 'کتابخانه هوشمند بازی‌ها',
    mod_card_lib_desc: 'شناسایی خودکار بیش از ۱۹,۲۹۶ بازی نصب شده از استیم، اپیک، GOG و دستی',
    btn_mod_lib: 'مدیریت کتابخانه',

    mod_card_boost_title: 'بوستر و تقویت سخت‌افزار',
    mod_card_boost_desc: 'پاکسازی رم با EmptyWorkingSet و ارتقای اولویت CPU به حالت Realtime',
    btn_mod_boost: 'فعال‌سازی بوست',

    mod_card_sound_title: 'استودیو موسیقی متن',
    mod_card_sound_desc: 'استریم آنلاین و دانلود نامحدود قطعات اورجینال با اکولایزر صوتی سینماتیک',
    btn_mod_sound: 'پخش موسیقی متن',

    mod_card_save_title: 'گاوصندوق اتمیک سیوها',
    mod_card_save_desc: 'تهیه اسنپ‌شات خودکار قبل از اجرای بازی و پیشگیری قطعی از سوختن سیو',
    btn_mod_save: 'مشاهده اسنپ‌شات‌ها',

    mockup_boost_title: 'وضعیت سخت‌افزاری و بوستر',
    mockup_boost_desc: 'بهینه‌سازی دینامیک هسته‌ها و آزادسازی حافظه کاری ویندوز',
    mockup_sound_title: 'استودیو موسیقی متن بازی‌ها',
    mockup_sound_desc: 'استریم و دانلود نامحدود قطعات اورجینال بازی‌ها',
    mockup_save_title: 'نگهبان اتمیک فایل‌های سیو',
    mockup_save_desc: 'شناسایی خودکار پوشه ذخیره با تضمین سلامت ACID',
    mockup_stats_title: 'پاسپورت اختصاصی و تحلیل گیمینگ',
    mockup_stats_desc: 'هیت‌مپ فعالیت و مدت زمان بازی‌های شما',

    bento_pill: 'معماری و قابلیت‌های اختصاصی',
    bento_heading: 'طراحی شده با نهایت وسواس مهندسی',
    bento_subheading:
      'هیچ وب‌ویو کند یا فریم‌ورک‌های سنگین در کار نیست. هر خط کد نکسوس برای اوج سرعت و حداکثر بهره‌وری پردازنده نوشته شده است.',
    bento_rust_title: 'معماری اصیل Rust و Tauri 2 بدون کرومیوم',
    bento_rust_desc:
      'برخلاف نرم‌افزارهای مبتنی بر الکترون یا کرومیوم که صدها مگابایت رم را صرف یک مرورگر مخفی می‌کنند، نکسوس مستقیماً روی هسته بومی Rust و Tauri 2 اجرا می‌شود. زمان باز شدن زیر ۰.۶ ثانیه و مصرف رم حدود ۵۵ تا ۷۰ مگابایت!',
    bento_scanner_title: 'اسکنر هوشمند ۹ منبع بازی و رادار هولوگرافیک',
    bento_scanner_desc:
      'کشف خودکار و آنی تمام بازی‌های نصب شده روی ویندوز و لینوکس از ۹ منبع کشف بازی (۸ فروشگاه رسمی Steam, Epic Games, GOG, EA App, Ubisoft, Battle.net, Amazon, Xbox به همراه بازی‌های Cracked / Standalone) با رادار هولوگرافیک و درون‌ریزی گروهی تنها با ۱ کلیک.',
    bento_scanner_badge: '۹ منبع کشف بازی در نسخه ۰.۹.۰',
    bento_memories_title: 'گاوصندوق خاطرات، بازیابی و ایمنی پیشرفته',
    bento_memories_desc:
      'ثبت اسکرین‌شات‌ها و یادداشت‌های گیمینگ با معماری ابسیدین و امبر به همراه امکان بازیابی خودکار بازی از مموری به کتابخانه و دیالوگ‌های تایید امنیتی چندمرحله‌ای.',
    bento_memories_guard_lbl: '🛡️ محافظت دو مرحله‌ای',
    bento_memories_guard_desc:
      'دیالوگ‌های تایید یکپارچه با انیمیشن‌های نرم Framer Motion برای امنیت ۱۰۰٪ داده‌ها',
    bento_booster_title: 'بوستر خودکار و آزادسازی رم',
    bento_booster_desc:
      'استفاده از API سیستمی EmptyWorkingSet برای پاکسازی کش‌های هرز رم قبل از اجرای هر بازی.',
    bento_booster_preview_lbl: 'شبیه‌ساز تعاملی WorkingSet (پیش‌نمایش):',
    btn_flush_ram: '🚀 تست زنده پاکسازی رم',
    ram_flush_status_msg: '✓ ~0.6 GB آزاد شد (پیش‌نمایش تعاملی)',
    bento_save_title: 'نگهبان اتمیک فایل‌های سیو',
    bento_save_desc:
      'پشتیبانی از بیش از ۱۹,۲۹۶ بازی با ژورنال اتمیک ACID. حتی اگر کامپیوتر وسط بازی خاموش شود، سیوهای قبلی دست‌نخورده باقی می‌مانند.',
    bento_sound_title: 'استودیو موسیقی متن بازی‌ها',
    bento_sound_desc:
      'استریم و دانلود قطعات موسیقی متن هزاران بازی ویدیویی بدون نیاز به یوتیوب با اکولایزر صوتی سینماتیک زنده.',
    bento_passport_title: 'پاسپورت اختصاصی و حریم خصوصی',
    bento_passport_desc:
      'محاسبه ساعات بازی، نمودار عادات شبانه‌روز و دستاوردهای شخصی. بدون ارسال حتی ۱ بایت تلمتری یا اطلاعات هویتی به سرورها.',
    bento_overlay_title: 'منوی شناور بازی (Overlay HUD) و تلمتری زنده ETW',
    bento_overlay_desc:
      'نمایش زنده FPS با دقت میکروثانیه با بهره‌گیری از رویدادهای بومی ETW ویندوز، پایش لحظه‌ای بار و دمای سخت‌افزار (CPU, GPU, RAM, VRAM, Disk) با کلید میانبر قابل شخصی‌سازی و بدون افت محسوس عملکرد.',

    calc_heading: 'مقایسه واقعی ردپای حافظه و معماری سیستم',
    calc_subheading:
      'تعداد بازی‌های کتابخانه خود را انتخاب کنید تا تفاوت مصرف رم بین فرآیندهای پس‌زمینه کرومیوم/الکترون (~۶۰۰ تا ۸۵۰ MB) و هسته بومی نکسوس (~۶۰ MB) را ببینید:',
    calc_slider_label: 'تعداد بازی‌های نصب شده:',
    calc_lbl_ram: 'رم صرفه‌جویی‌شده نسبت به کرومیوم',
    calc_lbl_fps: 'حجم نصاب رسمی ویندوز (v0.9.0)',
    calc_lbl_battery: 'پشتیبانی تایمر دقیق ویندوز (NT API)',

    comp_pill: 'مقایسه شفاف و بدون اغراق',
    comp_heading: 'چرا نکسوس لانچر انتخاب اول گیمرهاست؟',
    comp_subheading: 'نگاهی به تفاوت فاحش نکسوس با لانچرهای غول‌پیکر تجاری در پارامترهای حیاتی:',
    table_scroll_hint: '👈 برای مشاهده کامل جدول، به چپ و راست بکشید 👉',
    th_feature: 'ویژگی / سنجه',
    row_ram: 'مصرف رم در حالت بیکار',
    row_boot: 'سرعت بالا آمدن (Cold Boot)',
    row_size: 'حجم فایل نصبی دانلودی',
    row_ads: 'تبلیغات و فروشگاه اجباری',
    row_offline: 'حالت آفلاین و عدم نیاز به لاگین',
    row_multi_scan: '۹ منبع کشف بازی (۸ فروشگاه + Standalone)',
    row_linux: 'پشتیبانی رسمی از لینوکس و آرچ',
    row_save: 'نگهبان اتمیک سیو ۱۹,۲۹۶+ بازی',

    specs_heading: 'مشخصات مورد نیاز سیستم',
    specs_subheading:
      'نکسوس به قدری سبک است که حتی روی لپ‌تاپ‌های قدیمی بدون کمترین افت سرعتی کار می‌کند:',
    specs_os_lbl: 'سیستم‌عامل',
    specs_os_val: 'ویندوز ۱۰/۱۱ (x64) و لینوکس (Arch, SteamOS, Ubuntu, Fedora)',
    specs_cpu_lbl: 'پردازنده (CPU)',
    specs_cpu_val: 'هر پردازنده ۲ هسته‌ای x64',
    specs_ram_lbl: 'حافظه رم',
    specs_ram_val: '۱۲۸ مگابایت رم آزاد',
    specs_disk_lbl: 'فضای خالی دیسک',
    specs_disk_val: '~۳۵ MB ویندوز / ~۹۰ MB لینوکس',

    faq_heading: 'پرسش‌های متداول',
    faq_subheading: 'پاسخ شفاف به سوالاتی که ممکن است در ذهن داشته باشید:',
    faq_q1: 'آیا نکسوس لانچر کاملاً رایگان است؟',
    faq_a1:
      'بله، صد در صد رایگان و متن‌باز تحت لایسنس MIT. هیچ‌گونه نسخه پولی، اشتراک یا تبلیغات پنهانی در برنامه وجود ندارد.',
    faq_q2: 'آیا بازی‌های کرک‌شده و دستی را هم پشتیبانی می‌کند؟',
    faq_a2:
      'بله! علاوه بر تشخیص خودکار بازی‌های استیم، اپیک گیمز و GOG، می‌توانید هر فایل اجرایی .exe یا پوشه بازی را تنها با کشیدن و رها کردن اضافه کنید. نکسوس کاورها، ژانرها و متادیتا را خودکار دریافت می‌کند.',
    faq_q3: 'به‌روزرسانی‌ها چگونه انجام می‌شوند؟',
    faq_a3:
      'برنامه مجهز به سیستم خودکار Tauri Updater است. به محض انتشار نسخه جدید در گیت‌هاب، اعلان داخل برنامه نشان داده شده و با یک کلیک بدون نیاز به دانلود دوباره سایت آپدیت می‌شود.',
    faq_q4: 'آیا اکانت یا اطلاعات من برای کسی ارسال می‌شود؟',
    faq_a4:
      'خیر! تمام داده‌ها، آمارها و سیوها به صورت محلی در دیتابیس رمزگذاری‌شده SQLite روی کامپیوتر خودتان ذخیره می‌شوند. نکسوس به هیچ سرور مرکزی متصل نیست.',
    faq_q5: 'پشتیبانی از لینوکس و آرچ لینوکس در نسخه ۰.۹.۰ چگونه است؟',
    faq_a5:
      'لانچر نکسوس هم‌اکنون به صورت رسمی با بسته فوق‌العاده AppImage برای تمامی توزیع‌های مبتنی بر آرچ (Arch Linux, Manjaro, EndeavourOS)، استیم‌دک (SteamOS)، و همچنین بسته‌های deb (دبیان/اوبونتو) و rpm (فدورا) عرضه می‌شود. تنها با دانلود و دادن مجوز اجرا (chmod +x) اجرا خواهد شد.',
    faq_q6: 'اسکنر خودکار سیستم (System Scanner) چه بازی‌هایی را پیدا می‌کند؟',
    faq_a6:
      'این اسکنر به صورت خودکار بازی‌های نصب‌شده از ۹ منبع کشف بازی شامل ۸ فروشگاه رسمی (Steam, Epic Games Launcher, GOG Galaxy, EA App, Ubisoft Connect, Battle.net, Amazon Games و Xbox PC) به همراه بازی‌های Cracked / Standalone را اسکن کرده و امکان افزودن یکباره آنها با دریافت خودکار پوستر و متادیتا را به شما می‌دهد.',
    bento_v6_title: 'توییک‌های سیستمی ویندوز و موتور هوشمند پاکسازی حافظه (v0.9.0)',
    bento_v6_desc:
      'فعال‌سازی تایمر فوق‌دقیق ۰.۵ میلی‌ثانیه‌ای ویندوز (NtSetTimerResolution) برای به حداقل رساندن تأخیر ورودی، اولویت بلادرنگ پردازنده (Real-Time Priority)، به همراه موتور پاکسازی اختصاصی حافظه (Storage Clean Up) با محافظت هوشمند از سیوهای فعال و آزاد‌سازی گیگابایت‌ها فضای هرز دیسک.',

    cta_heading: 'همین حالا Nexus Launcher را تجربه کنید',
    cta_subheading:
      'لذت مدیریت یکپارچه بازی‌ها با نهایت سرعت، بدون کرومیوم و با کمترین مصرف رم در ویندوز و لینوکس.',
    cta_btn_download: 'دانلود نسخه رسمی ویندوز v0.9.0',
    cta_btn_linux: 'دانلود نسخه لینوکس',
    cta_btn_all_releases: 'سایر نسخه‌ها در گیت‌هاب',
    cta_github_badge: 'مخزن',
    linux_select_format: 'انتخاب فرمت',
    linux_modal_title: 'دانلود لانچر نکسوس نسخه ۰.۹.۰ برای لینوکس',
    linux_modal_subtitle: 'فرمت متناسب با توزیع سیستم‌عامل خود را انتخاب و دانلود نمایید:',
    linux_tab_appimage_title: 'بسته همه‌منظوره AppImage (پیشنهادی)',
    linux_tab_appimage_desc:
      'مناسب برای تمام توزیع‌ها بدون نیاز به نصب: Arch Linux, Manjaro, SteamOS, Fedora, Ubuntu',
    linux_btn_appimage: 'دانلود مستقیم AppImage',
    linux_tab_deb_title: 'بسته نصبی دبیان و اوبونتو (.deb)',
    linux_tab_deb_desc: 'مناسب برای توزیع‌های مبتنی بر دبیان: Ubuntu, Debian, Linux Mint, Pop!_OS',
    linux_btn_deb: 'دانلود مستقیم بسته deb.',
    linux_tab_rpm_title: 'بسته نصبی فدورا و ردهت (.rpm)',
    linux_tab_rpm_desc: 'مناسب برای توزیع‌های مبتنی بر ردهت: Fedora, RHEL, openSUSE, CentOS',
    linux_btn_rpm: 'دانلود مستقیم بسته rpm.',
    linux_tab_aur_title: 'مخزن رسمی کاربران آرچ لینوکس (AUR)',
    linux_tab_aur_desc:
      'مناسب برای توزیع‌های مبتنی بر آرچ: Arch Linux, Manjaro, Omarchy, EndeavourOS',
    linux_btn_aur: 'مشاهده مخزن پکیج',
    linux_steamos_tip:
      'کاربران کنسول دستی استیم‌دک (Steam Deck): فایل AppImage را دانلود کرده و در حالت Desktop به عنوان یک Non-Steam Game به کتابخانه استیم خود اضافه کنید تا مستقیماً در Gaming Mode اجرا شود.',
    linux_wayland_tip:
      'کاربران محیط‌های Wayland و Hyprland (مثل Omarchy): در صورت باز نشدن پنجره AppImage، برنامه را در ترمینال با دستور <code dir="ltr" class="px-1.5 py-0.5 rounded bg-black/40 font-mono text-[11px] text-cyan-300 select-all">GDK_BACKEND=wayland WEBKIT_DISABLE_DMABUF_RENDERER=1 ./Nexus_0.9.0_amd64.AppImage</code> اجرا فرمایید.',
    copy_cmd_btn: 'کپی دستور',
    contact_pill: 'پشتیبانی و جامعه کاربری',
    contact_heading: 'ارتباط و پشتیبانی جامعه کاربران',
    contact_subheading:
      'سوال فنی، گزارش باگ یا پیشنهاد برای نسخه‌های بعدی دارید؟ از راه‌های رسمی زیر در ارتباط باشید:',
    contact_email_lbl: 'ایمیل مستقیم',
    contact_github_lbl: 'مخزن گیت‌هاب',
    contact_issues_lbl: 'گزارش باگ و پیشنهاد',
    contact_web_lbl: 'وب‌سایت رسمی',
    footer_license: 'منتشر شده تحت مجوز رسمی و آزاد MIT',
    footer_author: 'طراحی و توسعه توسط',
    footer_tagline: 'ساخته شده با عشق برای جامعه گیمرهای واقعی 🎮',
    footer_contact: 'ارتباط و پشتیبانی',
  },
  en: {
    top_bar_msg:
      'Nexus Launcher v0.9.0 released — featuring Art Wallpaper & Gallery, Booster Diagnostics Telemetry, Storage Treemap & Performance Polish!',
    top_bar_cta: 'Download v0.9.0 →',
    nav_brand_sub: 'Nexus · Native Gaming Launcher',
    nav_showcase: 'Preview',
    nav_features: 'Features',
    nav_booster: 'RAM Booster',
    nav_comparison: 'Compare',
    nav_specs: 'Specs',
    nav_faq: 'FAQ',
    nav_contact: 'Contact',
    nav_download_btn: 'Download',

    hero_title_1: 'The Native, Blazing Fast',
    hero_title_2: 'Game Launcher for Windows & Linux',
    hero_subtitle:
      'Built natively with <span class="text-indigo-600 dark:text-violet-300 font-bold">Rust</span> and <span class="text-sky-600 dark:text-cyan-300 font-bold">Tauri 2</span>. Ultra-light <span class="text-slate-900 dark:text-white font-bold underline decoration-cyan-500 dark:decoration-cyan-400 decoration-2">~60MB RAM footprint</span>, featuring Gaming Overlay HUD, ETW frame tracking, Game Booster &amp; System Tweaks, smart Storage Cleaner, and official Linux support with zero ads.',
    hero_download_btn: 'Download Official Windows v0.9.0',
    hero_download_linux: 'Download for Linux',
    hero_download_deb: 'Debian / Ubuntu Package (.deb)',
    hero_source_btn: 'View Project on GitHub',
    hero_github_badge: 'Source',

    badge_free: '100% Free & Open Source',
    badge_offline: 'Fully Offline (No Login Required)',
    badge_win: 'Windows 10/11 & Linux (Arch, SteamOS, Ubuntu)',

    stat_ram_num: '~60 MB',
    stat_ram_lbl: 'Idle RAM Footprint',
    stat_boot_num: '< 0.6s',
    stat_boot_lbl: 'Instant Cold Boot Time',
    stat_games_num: '19,296+',
    stat_games_lbl: 'Games with Auto-Save Guard',
    stat_zero_num: '0% Ads',
    stat_zero_lbl: 'No Telemetry or Forced Stores',

    mockup_pill: 'INTERACTIVE APP INTERFACE SIMULATOR',
    mockup_heading: 'A True Masterpiece on Your Desktop',
    mockup_subheading:
      'Click through the capability modules and sidebar tabs to experience Nexus Launcher live right here:',
    badge_floating_ram: '⚡ Active RAM: 58 MB',
    badge_floating_turbo: '🚀 Hardware Booster Armed',
    mockup_search_placeholder: 'Search games and features...',

    tab_library: 'Game Library',
    tab_booster: 'System Booster',
    tab_soundtrack: 'Soundtrack Studio',
    tab_saves: 'Save Guardian',
    tab_stats: 'Gamer Passport',

    mockup_modules_title: 'Smart Launcher Modules',
    mockup_modules_desc:
      'Click each capability to experience real-time performance inside the simulator',
    mockup_scanner_banner_title: 'Automated System Radar Scanner',
    mockup_scanner_banner_desc:
      'Instantly scan Windows & Linux drives to detect games across 9 sources (8 official stores: Steam, Epic, GOG, EA, Ubisoft, Battle.net, Amazon, Xbox + Cracked / Standalone)',
    mockup_btn_scan: '📡 Engage Radar Scanner',
    mod_card_lib_title: 'Smart Game Library',
    mod_card_lib_desc:
      'Auto-detecting 19,296+ installed games across Steam, Epic, GOG and custom folders',
    btn_mod_lib: 'Manage Library',

    mod_card_boost_title: 'Turbo Hardware Booster',
    mod_card_boost_desc: 'Instant RAM working set trimming and Realtime CPU scheduling',
    btn_mod_boost: 'Engage Booster',

    mod_card_sound_title: 'Soundtrack Studio',
    mod_card_sound_desc:
      'Streaming high-fidelity game soundtracks with real-time 60 FPS spectrum visualizer',
    btn_mod_sound: 'Play Soundtrack',

    mod_card_save_title: 'Atomic Save Guardian',
    mod_card_save_desc:
      'Pre-launch snapshots ensuring zero save loss from crashes or power failures',
    btn_mod_save: 'Inspect Snapshots',

    mockup_boost_title: 'Hardware Telemetry & Booster',
    mockup_boost_desc: 'Dynamic CPU thread priority & Win32 working set memory trimming',
    mockup_sound_title: 'Original Game Soundtrack Studio',
    mockup_sound_desc:
      'Unlimited streaming & downloading of original game tracks with real-time visualizer',
    mockup_save_title: 'Atomic Save Protection Journal',
    mockup_save_desc: 'Automated ACID pre-launch snapshotting with zero corruption risk',
    mockup_stats_title: 'Gamer Passport & Analytics',
    mockup_stats_desc: 'Comprehensive playtime heatmaps and local XP level tracking',

    bento_pill: 'ARCHITECTURE & ADVANCED FEATURES',
    bento_heading: 'Engineered with Absolute Obsession',
    bento_subheading:
      'Zero slow webviews. Zero bloated Electron wrappers. Every single line of Nexus is tuned for maximum CPU efficiency.',
    bento_rust_title: 'Pure Rust & Tauri 2 Architecture (No Chromium)',
    bento_rust_desc:
      'Unlike Electron/Chromium clients that run a hidden browser consuming 600MB+ RAM, Nexus runs natively on Rust and Tauri 2. Sub-0.6s cold boot time and only ~55–70 MB idle RAM footprint!',
    bento_scanner_title: 'Smart 9-Source Scanner & 3D Holographic Radar',
    bento_scanner_desc:
      'Instantly discovers installed games across 9 discovery sources (8 official stores: Steam, Epic Games, GOG, EA App, Ubisoft, Battle.net, Amazon, and Xbox plus Cracked / Standalone) with real-time 3D holographic radar and 1-click batch import.',
    bento_scanner_badge: '9 Discovery Sources in v0.9.0',
    bento_memories_title: 'Memory Vault & Recovery Guardian',
    bento_memories_desc:
      'Capture gaming screenshots and notes in an Obsidian-and-Amber aesthetic, paired with instant game restoration from memory to library and multi-step safety confirmation dialogs.',
    bento_memories_guard_lbl: '🛡️ Two-Step Protection',
    bento_memories_guard_desc:
      'Unified confirmation dialogs with smooth Framer Motion animations for 100% data safety',
    bento_booster_title: 'Automated RAM & Hardware Booster',
    bento_booster_desc:
      'Uses native Win32 EmptyWorkingSet APIs to clear system memory caches before game launch.',
    bento_booster_preview_lbl: 'Interactive WorkingSet Preview:',
    btn_flush_ram: '🚀 Test Live RAM Flush',
    ram_flush_status_msg: '✓ ~0.6 GB freed (Interactive Preview)',
    bento_save_title: 'Atomic ACID Save Guardian',
    bento_save_desc:
      'Detects save directories across 19,296+ games. Snapshots protect your progress against power outages or game crashes.',
    bento_sound_title: 'Game Soundtrack Studio',
    bento_sound_desc:
      'Stream high-res audio tracks directly inside the launcher with real-time Canvas frequency spectrum.',
    bento_passport_title: 'Gamer Passport & 100% Privacy',
    bento_passport_desc:
      'Tracks playtime patterns and achievements strictly in local encrypted SQLite. Not a single byte of personal data is sent to external servers.',
    bento_overlay_title: 'In-Game Overlay HUD & Real-Time ETW Telemetry',
    bento_overlay_desc:
      'Microsecond-accurate live FPS via native Windows ETW events, real-time hardware load and temperature monitoring (CPU, GPU, RAM, VRAM, Disk), and a customizable toggle hotkey with minimal overhead.',

    calc_heading: 'Real Resource Footprint Comparison',
    calc_subheading:
      'Select your library size to compare typical Chromium/Electron background overhead (~600–850 MB) against Nexus native core (~60 MB):',
    calc_slider_label: 'Installed Games in Library:',
    calc_lbl_ram: 'RAM Saved vs. Chromium Launchers',
    calc_lbl_fps: 'Official Windows Installer (v0.9.0)',
    calc_lbl_battery: 'Windows High-Res Timer (NT API)',

    comp_pill: 'TRANSPARENT BENCHMARKS',
    comp_heading: 'Why Gamers Prefer Nexus Launcher',
    comp_subheading: 'A side-by-side performance breakdown against commercial corporate launchers:',
    table_scroll_hint: '👉 Swipe horizontally to view full table 👈',
    th_feature: 'Metric / Capability',
    row_ram: 'Idle RAM Consumption',
    row_boot: 'Cold Boot Latency',
    row_size: 'Installer Package Size',
    row_ads: 'Ads & Forced Stores',
    row_offline: 'Offline Mode & Privacy',
    row_multi_scan: '9 Discovery Sources (8 Stores + Standalone)',
    row_linux: 'Official Linux & Arch Support',
    row_save: '19,296+ Game Save Guardian',

    specs_heading: 'System Requirements',
    specs_subheading: 'Nexus runs effortlessly even on older budget laptops with zero slowdowns:',
    specs_os_lbl: 'Operating System',
    specs_os_val: 'Windows 10/11 (x64) & Linux (Arch, SteamOS, Ubuntu, Fedora)',
    specs_cpu_lbl: 'Processor (CPU)',
    specs_cpu_val: 'Any Dual-Core x64 CPU',
    specs_ram_lbl: 'Memory (RAM)',
    specs_ram_val: '128 MB Free RAM',
    specs_disk_lbl: 'Disk Storage',
    specs_disk_val: '~35 MB Win / ~90 MB Linux',

    faq_heading: 'Frequently Asked Questions',
    faq_subheading: 'Clear answers to common questions:',
    faq_q1: 'Is Nexus Launcher completely free?',
    faq_a1:
      'Yes, 100% free and open-source under the MIT license. No subscriptions, paywalls, or hidden ads.',
    faq_q2: 'Does it support manual / standalone games?',
    faq_a2:
      'Absolutely! Beyond Steam and Epic Games auto-detection, you can drag and drop any .exe file. Covers and metadata are fetched automatically.',
    faq_q3: 'How do in-app updates work?',
    faq_a3:
      'Equipped with Tauri Updater. When a new release drops on GitHub, you can upgrade with 1 click without losing saves or configuration.',
    faq_q4: 'Is my data or account sent to any server?',
    faq_a4:
      'Never. All data and game stats reside strictly inside your local SQLite database on your machine.',
    faq_q5: 'How does Linux and Arch Linux support work in v0.9.0?',
    faq_a5:
      'Nexus Launcher now officially provides portable AppImage packages for Arch Linux (Manjaro, EndeavourOS), SteamOS (Steam Deck), plus Debian/Ubuntu .deb and Fedora .rpm packages. Just download and run (chmod +x).',
    faq_q6: 'What stores and games does the automated System Scanner detect?',
    faq_a6:
      'The scanner automatically discovers games across 9 sources: 8 major storefronts (Steam, Epic Games Launcher, GOG Galaxy, EA App, Ubisoft Connect, Battle.net, Amazon Games, and Xbox PC) plus Cracked / Standalone installations, importing them with auto-fetched covers and metadata.',
    bento_v6_title: 'Windows Deep System Tweaks & Smart Storage Clean Up Engine (v0.9.0)',
    bento_v6_desc:
      '0.5ms high-resolution multimedia timer via NtSetTimerResolution for ultra-low latency, real-time CPU process priority, Ultimate Performance power plan, and dedicated Storage Clean Up engine with active saves safeguard to reclaim gigabytes of orphaned disk space.',

    cta_heading: 'Experience Nexus Launcher Today',
    cta_subheading:
      'Take control of your gaming library with unprecedented speed and native Rust efficiency on Windows and Linux.',
    cta_btn_download: 'Download Official Windows v0.9.0',
    cta_btn_linux: 'Download for Linux',
    cta_btn_all_releases: 'All Releases on GitHub',
    cta_github_badge: 'Repo',
    linux_select_format: 'Select Format',
    linux_modal_title: 'Download Nexus Launcher v0.9.0 for Linux',
    linux_modal_subtitle: 'Choose the package format matching your Linux distribution:',
    linux_tab_appimage_title: 'Universal AppImage Package (Recommended)',
    linux_tab_appimage_desc:
      'Portable single executable for Arch Linux, Manjaro, SteamOS, Fedora, Ubuntu',
    linux_btn_appimage: 'Download AppImage',
    linux_tab_deb_title: 'Debian / Ubuntu Package (.deb)',
    linux_tab_deb_desc: 'Native package for Ubuntu, Debian, Linux Mint, Pop!_OS',
    linux_btn_deb: 'Download .deb Package',
    linux_tab_rpm_title: 'Fedora / RedHat Package (.rpm)',
    linux_tab_rpm_desc: 'Native package for Fedora, RHEL, openSUSE, CentOS',
    linux_btn_rpm: 'Download .rpm Package',
    linux_tab_aur_title: 'Arch User Repository (AUR)',
    linux_tab_aur_desc: 'For Arch-based distributions: Arch Linux, Manjaro, Omarchy, EndeavourOS',
    linux_btn_aur: 'View AUR Package',
    linux_steamos_tip:
      'Steam Deck users: Download the AppImage and add it as a Non-Steam Game in Desktop Mode.',
    linux_wayland_tip:
      'Wayland & Hyprland users (e.g. Omarchy): If the AppImage window does not appear, launch via terminal with <code dir="ltr" class="px-1.5 py-0.5 rounded bg-black/40 font-mono text-[11px] text-cyan-300 select-all">GDK_BACKEND=wayland WEBKIT_DISABLE_DMABUF_RENDERER=1 ./Nexus_0.9.0_amd64.AppImage</code>.',
    copy_cmd_btn: 'Copy',
    contact_pill: 'Support & Community',
    contact_heading: 'Contact & Community Support',
    contact_subheading:
      'Have a question, found a bug, or want to suggest a feature? Reach out through our official channels:',
    contact_email_lbl: 'Direct Email',
    contact_github_lbl: 'GitHub Repository',
    contact_issues_lbl: 'Bug Reports & Ideas',
    contact_web_lbl: 'Official Website',
    footer_license: 'Released under the official MIT License',
    footer_author: 'Designed & developed by',
    footer_tagline: 'Built with care for the PC gaming community 🎮',
    footer_contact: 'Contact & Support',
  },
}

class WebsiteEngine {
  constructor() {
    this.currentLang = this.getInitialLanguage()
    this.releaseData = {
      version: CONFIG.defaultVersion,
      downloadUrl: CONFIG.defaultDownloadUrl,
      appImageUrl: CONFIG.defaultAppImageUrl,
      debUrl: CONFIG.defaultDebUrl,
      rpmUrl: CONFIG.defaultRpmUrl,
      sizeFormatted: '~8.7 MB',
      appImageSizeFormatted: '~89.4 MB',
      debSizeFormatted: '~14.0 MB',
      rpmSizeFormatted: '~14.0 MB',
    }

    this.init()
  }

  getInitialLanguage() {
    try {
      const saved = localStorage.getItem('nexus_lang')
      if (saved && (saved === 'fa' || saved === 'en')) {
        return saved
      }
    } catch {
      // Ignore storage access errors
    }
    return 'fa' // Persian default
  }

  getInitialTheme() {
    try {
      const saved = localStorage.getItem('nexus_theme')
      if (saved === 'light' || saved === 'dark') {
        return saved
      }
    } catch {
      // Ignore storage access errors
    }
    const prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    return !prefersDark ? 'light' : 'dark'
  }

  init() {
    this.setupTheme()
    this.ensureResponsiveButtonsLayout()
    this.setupOrganicAnimations()
    this.setupCursorSpotlight()
    this.setupCustomCursor()
    this.setupHeaderScrollAndSpy()
    this.setupThreeBackground()
    this.setupLanguage()
    this.setupMobileMenu()
    this.setupMockupInteractions()
    this.setupTiltCards()
    this.fetchLatestRelease()
  }

  setupTheme() {
    const initialTheme = this.getInitialTheme()
    this.applyTheme(initialTheme, false)

    const toggleBtns = [
      document.getElementById('theme-toggle-btn'),
      document.getElementById('mobile-theme-toggle-btn'),
    ].filter(Boolean)

    toggleBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        this.toggleTheme(e)
      })
    })

    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        let saved = null
        try {
          saved = localStorage.getItem('nexus_theme')
        } catch {
          // Ignore storage access errors
        }
        if (!saved) {
          this.applyTheme(e.matches ? 'dark' : 'light', false)
        }
      })
    }
  }

  toggleTheme(event) {
    const isDark = document.documentElement.classList.contains('dark')
    const newTheme = isDark ? 'light' : 'dark'

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (typeof document.startViewTransition !== 'function' || prefersReducedMotion) {
      this.applyTheme(newTheme)
      return
    }

    let x = window.innerWidth / 2
    let y = 30

    if (event && typeof event.clientX === 'number' && event.clientX > 0) {
      x = event.clientX
      y = event.clientY
    } else if (event && event.currentTarget) {
      const rect = event.currentTarget.getBoundingClientRect()
      x = rect.left + rect.width / 2
      y = rect.top + rect.height / 2
    }

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    )

    document.documentElement.classList.add('theme-transitioning')

    const transition = document.startViewTransition(() => {
      this.applyTheme(newTheme)
    })

    transition.ready.then(() => {
      document.documentElement
        .animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`],
          },
          {
            duration: 500,
            easing: 'cubic-bezier(0.2, 0, 0, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        )
        .finished.finally(() => {
          document.documentElement.classList.remove('theme-transitioning')
        })
    })
  }

  applyTheme(theme, persist = true) {
    const isDark = theme === 'dark'
    if (isDark) {
      document.documentElement.classList.add('dark')
      document.documentElement.classList.remove('light')
    } else {
      document.documentElement.classList.remove('dark')
      document.documentElement.classList.add('light')
    }
    if (persist) {
      try {
        localStorage.setItem('nexus_theme', theme)
      } catch {
        // Ignore storage access errors
      }
    }
    this.updateThreeColors(isDark)
  }

  getThreePalette(isDark) {
    return isDark
      ? {
          particleColor: 0x38bdf8,
          particleOpacity: 0.55,
          coreColor: 0x22d3ee,
          coreOpacity: 0.08,
        }
      : {
          particleColor: 0x0ea5e9,
          particleOpacity: 0.24,
          coreColor: 0x6366f1,
          coreOpacity: 0.035,
        }
  }

  updateThreeColors(isDark) {
    const palette = this.getThreePalette(isDark)
    if (this.threeParticles && this.threeParticles.material) {
      this.threeParticles.material.color.set(palette.particleColor)
      this.threeParticles.material.opacity = palette.particleOpacity
    }
    if (this.threeCore && this.threeCore.material) {
      this.threeCore.material.color.set(palette.coreColor)
      this.threeCore.material.opacity = palette.coreOpacity
    }
    if (
      this.threeRenderer &&
      this.threeScene &&
      this.threeCamera &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      this.threeRenderer.render(this.threeScene, this.threeCamera)
    }
  }

  setupOrganicAnimations() {
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const floatEls = document.querySelectorAll('.ambient-float')
    floatEls.forEach((el) => {
      if (prefersReducedMotion) {
        el.style.setProperty('--float-duration', '0s')
        el.style.setProperty('--anim-delay', '0s')
        return
      }
      const duration = (3.5 + Math.random() * 2.7).toFixed(2)
      const delay = (Math.random() * 2.4).toFixed(2)
      el.style.setProperty('--float-duration', `${duration}s`)
      el.style.setProperty('--anim-delay', `${delay}s`)
    })

    const revealEls = document.querySelectorAll('[data-reveal]')
    if (!revealEls.length) return

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      revealEls.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        let batchIndex = 0
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target
          observer.unobserve(el)

          const baseDelay = Math.min(batchIndex * 45, 180)
          const jitter = Math.round(Math.random() * 60)
          const delay = Math.min(240, baseDelay + jitter)
          batchIndex += 1

          if (delay === 0) {
            el.classList.add('is-visible')
          } else {
            setTimeout(() => {
              el.classList.add('is-visible')
            }, delay)
          }
        })
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' },
    )

    revealEls.forEach((el) => observer.observe(el))
  }

  ensureResponsiveButtonsLayout() {
    const buttons = document.querySelectorAll(
      '.btn-hero-download, button[onclick*="openLinuxModal"], .btn-hero-github',
    )
    buttons.forEach((btn) => {
      btn.classList.remove('px-6', 'sm:px-8', 'py-3.5', 'sm:py-4', 'lg:text-lg')
      btn.classList.add('shrink-0', 'px-4', 'sm:px-5', 'lg:px-6', 'py-3', 'sm:py-3.5')
      const parent = btn.parentElement
      if (parent) {
        parent.classList.add('flex-wrap')
        parent.classList.remove('max-w-5xl')
        parent.classList.add('max-w-6xl')
      }
    })
  }

  setupCursorSpotlight() {
    const spotlight = document.getElementById('cursor-spotlight')
    if (!spotlight) return

    const updateSpotlight = (x, y) => {
      spotlight.style.setProperty('--spot-x', `${x}px`)
      spotlight.style.setProperty('--spot-y', `${y}px`)
    }

    window.addEventListener(
      'mousemove',
      (e) => {
        updateSpotlight(e.clientX, e.clientY)
      },
      { passive: true },
    )

    window.addEventListener(
      'touchmove',
      (e) => {
        if (e.touches && e.touches.length > 0) {
          updateSpotlight(e.touches[0].clientX, e.touches[0].clientY)
        }
      },
      { passive: true },
    )
  }

  setupCustomCursor() {
    const hasFinePointer =
      window.matchMedia && window.matchMedia('(pointer: fine) and (hover: hover)').matches
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!hasFinePointer || prefersReducedMotion) return

    const cursor = document.getElementById('nexus-cursor')
    if (!cursor) return

    document.documentElement.classList.add('has-custom-cursor')

    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0
    let initialized = false
    let rafId = null

    const interactiveSelector =
      'a, button, summary, [role="button"], [data-cur], .nexus-brand, .nexus-nav-link, .tilt-card'

    const applyTransform = () => {
      cursor.style.transform = 'translate3d(' + cx.toFixed(1) + 'px, ' + cy.toFixed(1) + 'px, 0)'
    }

    const tick = () => {
      rafId = null
      const dx = tx - cx
      const dy = ty - cy
      if (Math.hypot(dx, dy) < 0.15) {
        cx = tx
        cy = ty
        applyTransform()
        return
      }
      cx += dx * 0.24
      cy += dy * 0.24
      applyTransform()
      rafId = requestAnimationFrame(tick)
    }

    const scheduleTick = () => {
      if (rafId !== null) return
      if (Math.hypot(tx - cx, ty - cy) < 0.15) return
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener(
      'mousemove',
      (e) => {
        tx = e.clientX
        ty = e.clientY
        if (!initialized) {
          cx = tx
          cy = ty
          initialized = true
          applyTransform()
        }
        cursor.style.opacity = ''
        scheduleTick()
      },
      { passive: true },
    )

    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0'
    })

    document.addEventListener('mouseenter', () => {
      cursor.style.opacity = ''
    })

    document.addEventListener(
      'mouseover',
      (e) => {
        const target = e.target instanceof Element ? e.target : null
        if (!target || target.closest('input, textarea, select')) {
          cursor.classList.toggle('hot', false)
          return
        }
        const interactiveTarget = target.closest(interactiveSelector)
        cursor.classList.toggle('hot', Boolean(interactiveTarget))
      },
      { passive: true },
    )

    document.addEventListener(
      'mousedown',
      () => {
        cursor.classList.toggle('is-down', true)
      },
      { passive: true },
    )

    document.addEventListener(
      'mouseup',
      () => {
        cursor.classList.toggle('is-down', false)
      },
      { passive: true },
    )

    window.addEventListener(
      'blur',
      () => {
        cursor.classList.toggle('is-down', false)
      },
      { passive: true },
    )
  }

  setupHeaderScrollAndSpy() {
    const header = document.getElementById('site-header')
    const navScope = header || document
    const navLinks = Array.from(navScope.querySelectorAll('.nexus-nav-link[href^="#"]'))
    const sectionIds = ['features', 'mockup', 'specs', 'faq', 'contact']
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)

    const setActiveLink = (activeId) => {
      navLinks.forEach((link) => {
        const href = link.getAttribute('href')
        const isMatch = Boolean(activeId && href === `#${activeId}`)
        link.classList.toggle('is-active', isMatch)
      })
    }

    const updateHeaderScrolled = () => {
      if (header) {
        header.classList.toggle('is-scrolled', window.scrollY > 24)
      }
    }

    const updateActiveSection = () => {
      if (sections.length === 0 || navLinks.length === 0) return

      const headerHeight = header ? header.getBoundingClientRect().height : 64
      const triggerY = headerHeight + 56
      const ordered = sections
        .map((el) => ({ id: el.id, rect: el.getBoundingClientRect() }))
        .sort((a, b) => a.rect.top - b.rect.top)

      if (ordered[0].rect.top > window.innerHeight * 0.55) {
        setActiveLink(null)
        return
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24
      if (atBottom) {
        setActiveLink(ordered[ordered.length - 1].id)
        return
      }

      let activeId = ordered[0].id
      for (const item of ordered) {
        if (item.rect.top <= triggerY) {
          activeId = item.id
        } else {
          break
        }
      }
      setActiveLink(activeId)
    }

    let spyRafId = null
    const scheduleSpyUpdate = () => {
      updateHeaderScrolled()
      if (spyRafId !== null) return
      spyRafId = requestAnimationFrame(() => {
        spyRafId = null
        updateActiveSection()
      })
    }

    updateHeaderScrolled()
    updateActiveSection()

    window.addEventListener('scroll', scheduleSpyUpdate, { passive: true })
    window.addEventListener('resize', scheduleSpyUpdate, { passive: true })

    if (typeof IntersectionObserver === 'function' && sections.length > 0 && navLinks.length > 0) {
      const observer = new IntersectionObserver(
        () => {
          scheduleSpyUpdate()
        },
        { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.1] },
      )
      sections.forEach((section) => observer.observe(section))
    }
  }

  setupMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-toggle')
    const mobileMenu = document.getElementById('mobile-menu')
    const iconOpen = document.getElementById('menu-icon-open')
    const iconClose = document.getElementById('menu-icon-close')

    if (!toggleBtn || !mobileMenu) return

    const toggle = () => {
      const isHidden = mobileMenu.classList.contains('hidden')
      if (isHidden) {
        mobileMenu.classList.remove('hidden')
        mobileMenu.classList.add('flex')
        if (iconOpen) iconOpen.classList.add('hidden')
        if (iconClose) iconClose.classList.remove('hidden')
      } else {
        mobileMenu.classList.add('hidden')
        mobileMenu.classList.remove('flex')
        if (iconOpen) iconOpen.classList.remove('hidden')
        if (iconClose) iconClose.classList.add('hidden')
      }
    }

    toggleBtn.addEventListener('click', toggle)

    // Close when clicking any nav link inside mobile drawer
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden')
        mobileMenu.classList.remove('flex')
        if (iconOpen) iconOpen.classList.remove('hidden')
        if (iconClose) iconClose.classList.add('hidden')
      })
    })

    // Auto-close on resize to desktop (>= 768px)
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768 && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden')
        mobileMenu.classList.remove('flex')
        if (iconOpen) iconOpen.classList.remove('hidden')
        if (iconClose) iconClose.classList.add('hidden')
      }
    })
  }

  setupLanguage() {
    this.applyTranslations()

    const toggleBtn = document.getElementById('lang-toggle-btn')
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const nextLang = this.currentLang === 'fa' ? 'en' : 'fa'
        this.setLanguage(nextLang)
      })
    }
  }

  setLanguage(lang) {
    this.currentLang = lang
    try {
      localStorage.setItem('nexus_lang', lang)
    } catch {
      // Ignore storage access errors
    }
    this.applyTranslations()
  }

  applyTranslations() {
    const lang = this.currentLang
    const isRtl = lang === 'fa'
    const t = TRANSLATIONS[lang] || TRANSLATIONS.fa
    const trustedHtmlKeys = new Set(['hero_subtitle', 'linux_wayland_tip'])

    document.documentElement.lang = lang
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'

    const toggleBtn = document.getElementById('lang-toggle-btn')
    if (toggleBtn) {
      const langLabel = toggleBtn.querySelector('[data-role="lang-label"]')
      if (langLabel) {
        langLabel.textContent = lang === 'fa' ? 'EN' : 'FA'
      } else {
        toggleBtn.textContent = lang === 'fa' ? 'EN' : 'FA'
      }
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n')
      const value = t[key]
      if (!value) return

      if (key === 'linux_wayland_tip') {
        const hasChildCode = Boolean(el.querySelector('code'))
        const hasSiblingCode = Boolean(
          !hasChildCode && el.parentElement && el.parentElement.querySelector('code'),
        )
        if (hasSiblingCode) {
          el.textContent = value
            .replace(/<code[^>]*>[\s\S]*?<\/code>/g, '')
            .replace(/\s+/g, ' ')
            .trim()
        } else {
          el.innerHTML = value
        }
        return
      }

      if (trustedHtmlKeys.has(key) || el.hasAttribute('data-i18n-html')) {
        el.innerHTML = value
        return
      }

      // Preserve nested <code> elements instead of overwriting them with plain text
      if (el.querySelector('code')) {
        return
      }

      el.textContent = value
    })

    // Sync non-data-i18n copy buttons in Linux modal when not showing feedback
    const copyBtns = document.querySelectorAll(
      '#copy-appimage-cmd, #copy-deb-cmd, #copy-rpm-cmd, #copy-aur-cmd',
    )
    copyBtns.forEach((btn) => {
      if (btn.dataset.copyState !== 'feedback' && t.copy_cmd_btn) {
        btn.textContent = t.copy_cmd_btn
        btn.dataset.origLabel = t.copy_cmd_btn
      }
    })

    // Sync interactive calculator & live RAM flush status to active language
    const slider = document.getElementById('games-slider')
    if (slider && typeof window.updateCalculator === 'function') {
      window.updateCalculator(slider.value)
    }

    const ramStatus = document.getElementById('ram-flush-status')
    if (ramStatus && !ramStatus.querySelector('[data-i18n]')) {
      ramStatus.textContent = t.ram_flush_status_msg
    }

    const audioBtn = document.getElementById('mockup-play-toggle')
    if (audioBtn) {
      audioBtn.setAttribute(
        'aria-label',
        lang === 'fa'
          ? isAudioPlaying
            ? 'توقف پخش موسیقی'
            : 'پخش موسیقی'
          : isAudioPlaying
            ? 'Pause soundtrack'
            : 'Play soundtrack',
      )
    }

    this.updateDownloadLinks()
  }

  async fetchLatestRelease() {
    try {
      const res = await fetch(CONFIG.githubApiUrl, {
        headers: { Accept: 'application/vnd.github.v3+json' },
      })
      if (!res.ok) throw new Error(`GitHub API HTTP ${res.status}`)

      const release = await res.json()
      this.releaseData.version = release.tag_name || CONFIG.defaultVersion

      const assets = release.assets || []
      const exeAsset = assets.find((a) => a.name && a.name.endsWith('.exe'))
      if (exeAsset) {
        this.releaseData.downloadUrl = exeAsset.browser_download_url
        if (exeAsset.size) {
          this.releaseData.sizeFormatted = `${(exeAsset.size / (1024 * 1024)).toFixed(1)} MB`
        }
      }

      const appImageAsset = assets.find((a) => a.name && a.name.endsWith('.AppImage'))
      if (appImageAsset) {
        this.releaseData.appImageUrl = appImageAsset.browser_download_url
        if (appImageAsset.size) {
          this.releaseData.appImageSizeFormatted = `${(appImageAsset.size / (1024 * 1024)).toFixed(1)} MB`
        }
      }

      const debAsset = assets.find((a) => a.name && a.name.endsWith('.deb'))
      if (debAsset) {
        this.releaseData.debUrl = debAsset.browser_download_url
        if (debAsset.size) {
          this.releaseData.debSizeFormatted = `${(debAsset.size / (1024 * 1024)).toFixed(1)} MB`
        }
      }

      const rpmAsset = assets.find((a) => a.name && a.name.endsWith('.rpm'))
      if (rpmAsset) {
        this.releaseData.rpmUrl = rpmAsset.browser_download_url
        if (rpmAsset.size) {
          this.releaseData.rpmSizeFormatted = `${(rpmAsset.size / (1024 * 1024)).toFixed(1)} MB`
        }
      }

      this.updateDownloadLinks()
    } catch (err) {
      console.warn('[Nexus] Fallback release used:', err)
      this.updateDownloadLinks()
    }
  }

  updateDownloadLinks() {
    document.querySelectorAll('[data-role="download-btn"]').forEach((btn) => {
      btn.href = this.releaseData.downloadUrl
    })
    document.querySelectorAll('[data-role="download-btn-appimage"]').forEach((btn) => {
      btn.href = this.releaseData.appImageUrl
    })
    document.querySelectorAll('[data-role="download-btn-deb"]').forEach((btn) => {
      btn.href = this.releaseData.debUrl
    })
    document.querySelectorAll('[data-role="download-btn-rpm"]').forEach((btn) => {
      btn.href = this.releaseData.rpmUrl
    })
    document.querySelectorAll('[data-role="download-size"]').forEach((el) => {
      el.textContent = this.releaseData.sizeFormatted
    })
    document.querySelectorAll('[data-role="download-size-appimage"]').forEach((el) => {
      el.textContent = this.releaseData.appImageSizeFormatted
    })
    document.querySelectorAll('[data-role="download-size-deb"]').forEach((el) => {
      el.textContent = this.releaseData.debSizeFormatted
    })
    document.querySelectorAll('[data-role="download-size-rpm"]').forEach((el) => {
      el.textContent = this.releaseData.rpmSizeFormatted
    })
    document.querySelectorAll('[data-role="release-version"]').forEach((el) => {
      el.textContent = this.releaseData.version
    })
  }

  setupMockupInteractions() {
    const tabs = document.querySelectorAll('[data-mockup-tab]')
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-mockup-tab')
        window.switchMockupView(target)
      })
    })

    const playBtn = document.getElementById('mockup-play-toggle')
    if (playBtn) {
      playBtn.textContent = isAudioPlaying ? '⏸' : '▶'
    }
  }

  setupTiltCards() {
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const cards = document.querySelectorAll('.tilt-card')
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const cx = rect.width / 2
        const cy = rect.height / 2

        const rx = ((y - cy) / cy) * -8
        const ry = ((x - cx) / cx) * 8

        card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.01, 1.01, 1.01)`
        card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`)
        card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`)
      })

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
      })
    })
  }

  setupThreeBackground() {
    const canvas = document.getElementById('bg-3d-canvas')
    if (!canvas || typeof THREE === 'undefined') return

    const motionQuery = window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null
    const prefersReducedMotion = () => Boolean(motionQuery && motionQuery.matches)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000,
    )
    camera.position.z = 40

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))

    const particleCount = 140
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 85
      positions[i + 1] = (Math.random() - 0.5) * 85
      positions[i + 2] = (Math.random() - 0.5) * 45
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const isDark = document.documentElement.classList.contains('dark')
    const palette = this.getThreePalette(isDark)

    const material = new THREE.PointsMaterial({
      color: palette.particleColor,
      size: 1.5,
      transparent: true,
      opacity: palette.particleOpacity,
    })
    const particles = new THREE.Points(geometry, material)
    scene.add(particles)

    const coreGeo = new THREE.IcosahedronGeometry(12, 1)
    const coreMat = new THREE.MeshBasicMaterial({
      color: palette.coreColor,
      wireframe: true,
      transparent: true,
      opacity: palette.coreOpacity,
    })
    const core = new THREE.Mesh(coreGeo, coreMat)
    scene.add(core)

    this.threeScene = scene
    this.threeCamera = camera
    this.threeRenderer = renderer
    this.threeParticles = particles
    this.threeCore = core
    this.updateThreeColors(isDark)

    let mouseX = 0
    let mouseY = 0
    window.addEventListener(
      'mousemove',
      (e) => {
        if (prefersReducedMotion()) return
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2
      },
      { passive: true },
    )

    window.addEventListener(
      'touchmove',
      (e) => {
        if (prefersReducedMotion()) return
        if (e.touches && e.touches.length > 0) {
          mouseX = (e.touches[0].clientX / window.innerWidth - 0.5) * 2
          mouseY = (e.touches[0].clientY / window.innerHeight - 0.5) * 2
        }
      },
      { passive: true },
    )

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
      if (prefersReducedMotion()) {
        renderer.render(scene, camera)
      }
    })

    let rafId = null
    const stopAnimation = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    const animate = () => {
      rafId = null
      if (document.hidden || prefersReducedMotion()) return

      particles.rotation.y += 0.0006
      core.rotation.x += 0.0012
      core.rotation.y += 0.0016

      camera.position.x += (mouseX * 4 - camera.position.x) * 0.04
      camera.position.y += (-mouseY * 4 - camera.position.y) * 0.04
      camera.lookAt(scene.position)

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }

    const startAnimation = () => {
      if (rafId !== null || document.hidden || prefersReducedMotion()) return
      rafId = requestAnimationFrame(animate)
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopAnimation()
      } else {
        startAnimation()
      }
    })

    if (motionQuery && typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', () => {
        if (prefersReducedMotion()) {
          stopAnimation()
          renderer.render(scene, camera)
        } else {
          startAnimation()
        }
      })
    }

    renderer.render(scene, camera)
    startAnimation()
  }
}

/* Global Interactive Simulator Helpers & Functions */
const MOCKUP_TAB_TOASTS = {
  fa: {
    library: 'کتابخانه بازی‌ها با موفقیت اسکن شد! ۴۲ عنوان شناسایی شدند.',
    booster: 'بوستر سخت‌افزاری فعال شد! ۱.۸ گیگابایت فضای رم آزاد گردید.',
    soundtrack: 'پلیر ساندترک راه‌اندازی شد! اکولایزر ۶۰ فریم در حال اجراست.',
    saves: 'اسنپ‌شات اتمیک ایجاد شد! وضعیت سلامت ۱۰۰٪ تایید گردید.',
    stats: 'پاسپورت گیمر و آمار جلسات بازی بارگذاری شد.',
  },
  en: {
    library: 'Game library scanned successfully! 42 titles detected.',
    booster: 'Hardware Booster engaged! 1.8 GB working set RAM trimmed.',
    soundtrack: 'Soundtrack Player launched! 60 FPS audio visualizer active.',
    saves: 'Atomic save snapshot created! 100% integrity verified.',
    stats: 'Gamer Passport & playtime analytics loaded.',
  },
}

let mockupToastTimer = null
let mockupScannerTimer = null
let liveRamStageTimer = null
let liveRamResetTimer = null
const copyCmdTimers = new Map()

function getActiveLang() {
  if (
    window.nexusEngine &&
    (window.nexusEngine.currentLang === 'fa' || window.nexusEngine.currentLang === 'en')
  ) {
    return window.nexusEngine.currentLang
  }
  return document.documentElement.lang === 'en' ? 'en' : 'fa'
}

function showMockupToast(message, durationMs = 3500) {
  const toast = document.getElementById('mockup-launch-toast')
  const toastText = document.getElementById('mockup-launch-text')
  if (!toast || !toastText || !message) return

  if (mockupToastTimer !== null) {
    clearTimeout(mockupToastTimer)
    mockupToastTimer = null
  }

  toastText.textContent = message
  toast.classList.remove('hidden')
  mockupToastTimer = setTimeout(() => {
    toast.classList.add('hidden')
    mockupToastTimer = null
  }, durationMs)
}

window.switchMockupView = function (target) {
  const tabs = document.querySelectorAll('[data-mockup-tab]')
  const views = {
    library: document.getElementById('mockup-view-library'),
    booster: document.getElementById('mockup-view-booster'),
    soundtrack: document.getElementById('mockup-view-soundtrack'),
    saves: document.getElementById('mockup-view-saves'),
    stats: document.getElementById('mockup-view-stats'),
  }

  tabs.forEach((t) => {
    if (t.getAttribute('data-mockup-tab') === target) {
      t.classList.add('active')
    } else {
      t.classList.remove('active')
    }
  })

  Object.keys(views).forEach((k) => {
    if (views[k]) {
      if (k === target) {
        views[k].classList.remove('hidden')
      } else {
        views[k].classList.add('hidden')
      }
    }
  })
}

window.openMockupTab = function (target, toastMsg) {
  window.switchMockupView(target)

  const lang = getActiveLang()
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.fa
  const fallbackMsg = (MOCKUP_TAB_TOASTS[lang] && MOCKUP_TAB_TOASTS[lang][target]) || ''

  let resolvedMsg = fallbackMsg
  if (toastMsg) {
    if (dict[toastMsg]) {
      resolvedMsg = dict[toastMsg]
    } else if (lang === 'en' && /[\u0600-\u06FF]/.test(toastMsg)) {
      resolvedMsg = fallbackMsg || toastMsg
    } else if (lang === 'fa' && !/[\u0600-\u06FF]/.test(toastMsg) && fallbackMsg) {
      resolvedMsg = fallbackMsg
    } else {
      resolvedMsg = toastMsg
    }
  }

  if (resolvedMsg) {
    showMockupToast(resolvedMsg, 3500)
  }
}

window.simulateMockupScanner = function () {
  const btn = document.getElementById('mockup-scan-btn')
  const statusText = document.getElementById('mockup-scan-status')
  const radarRing = document.getElementById('mockup-radar-ring')
  const isFa = getActiveLang() === 'fa'

  if (mockupScannerTimer !== null) {
    clearTimeout(mockupScannerTimer)
    mockupScannerTimer = null
  }

  if (btn) {
    btn.disabled = true
    btn.innerHTML = `<span class="animate-spin inline-block me-1">🌀</span> ${isFa ? 'در حال اسکن...' : 'Scanning...'}`
  }
  if (statusText) {
    statusText.textContent = isFa
      ? 'در حال جستجو در ۹ منبع (۸ فروشگاه رسمی + بازی‌های Standalone / Cracked)...'
      : 'Scanning 9 sources (8 official stores + Cracked / Standalone titles)...'
  }
  if (radarRing) {
    radarRing.classList.add('animate-spin')
  }

  mockupScannerTimer = setTimeout(() => {
    mockupScannerTimer = null
    const doneIsFa = getActiveLang() === 'fa'
    if (btn) {
      btn.disabled = false
      btn.textContent = doneIsFa ? '✓ اسکن انجام شد (تکرار)' : '✓ Scan Completed (Re-scan)'
    }
    if (statusText) {
      statusText.textContent = doneIsFa
        ? '✓ ۲۴ بازی کشف شد (Cyberpunk 2077, Elden Ring, Hades II, Witcher 3, ...)'
        : '✓ 24 games discovered (Cyberpunk 2077, Elden Ring, Hades II, Witcher 3, ...)'
    }
    if (radarRing) {
      radarRing.classList.remove('animate-spin')
    }
    showMockupToast(
      doneIsFa
        ? '📡 اسکنر راداری: ۲۴ بازی در ۹ منبع با موفقیت شناسایی شدند!'
        : '📡 System Scanner: 24 games discovered across 9 sources!',
      4000,
    )
  }, 1200)
}

let isAudioPlaying = true
window.toggleMockupAudio = function () {
  const btn = document.getElementById('mockup-play-toggle')
  const bars = document.querySelectorAll(
    '#mockup-view-soundtrack .wave-bar, .app-mockup-frame .wave-bar',
  )
  const disc = document.querySelector('#mockup-view-soundtrack .spin-disc')
  const isFa = getActiveLang() === 'fa'

  isAudioPlaying = !isAudioPlaying

  if (btn) {
    btn.textContent = isAudioPlaying ? '⏸' : '▶'
    btn.setAttribute(
      'aria-label',
      isFa
        ? isAudioPlaying
          ? 'توقف پخش موسیقی'
          : 'پخش موسیقی'
        : isAudioPlaying
          ? 'Pause soundtrack'
          : 'Play soundtrack',
    )
  }
  if (disc) {
    if (isAudioPlaying) disc.classList.remove('spin-disc-paused')
    else disc.classList.add('spin-disc-paused')
  }
  bars.forEach((bar) => {
    bar.style.animationPlayState = isAudioPlaying ? 'running' : 'paused'
  })
}

window.triggerMockupRamFlush = function () {
  const isFa = getActiveLang() === 'fa'
  showMockupToast(
    isFa
      ? '🚀 حافظه کاری پاکسازی شد! ۱.۸ گیگابایت فضای رم آزاد گردید.'
      : '🚀 Working set trimmed! 1.8 GB of standby RAM freed.',
    3000,
  )
}

window.runLiveRamFlush = function () {
  const ramVal = document.getElementById('live-ram-val')
  const btn = document.getElementById('btn-flush-ram')
  const status = document.getElementById('ram-flush-status')
  if (!ramVal || !btn) return

  if (liveRamStageTimer !== null) {
    clearTimeout(liveRamStageTimer)
    liveRamStageTimer = null
  }
  if (liveRamResetTimer !== null) {
    clearTimeout(liveRamResetTimer)
    liveRamResetTimer = null
  }

  const isFa = getActiveLang() === 'fa'
  btn.disabled = true
  btn.textContent = isFa ? '⚡ در حال پاکسازی WorkingSet...' : '⚡ Trimming WorkingSet...'
  ramVal.textContent = '13.1 GB'

  liveRamStageTimer = setTimeout(() => {
    liveRamStageTimer = null
    const stageLang = getActiveLang()
    const stageIsFa = stageLang === 'fa'
    const t = TRANSLATIONS[stageLang] || TRANSLATIONS.fa
    ramVal.textContent = '12.5 GB'
    btn.textContent = stageIsFa ? '✓ پاکسازی کامل شد' : '✓ RAM Trim Complete'
    if (status) {
      const statusSpan = status.querySelector('[data-i18n="ram_flush_status_msg"]')
      if (statusSpan) {
        statusSpan.textContent = t.ram_flush_status_msg
      } else {
        status.textContent = t.ram_flush_status_msg
      }
      status.classList.remove('hidden')
    }

    liveRamResetTimer = setTimeout(() => {
      liveRamResetTimer = null
      const resetIsFa = getActiveLang() === 'fa'
      btn.disabled = false
      btn.textContent = resetIsFa ? '🚀 تست مجدد پاکسازی رم' : '🚀 Re-run Live RAM Flush'
    }, 3000)
  }, 800)
}

window.updateCalculator = function (gamesCount) {
  const countDisplay = document.getElementById('slider-games-count')
  const ramSaved = document.getElementById('calc-ram-saved')
  const isFa = getActiveLang() === 'fa'
  const count = Math.max(1, parseInt(gamesCount, 10) || 25)

  // Honest architectural comparison:
  // Typical Chromium/Electron launcher background overhead (~600–850 MB) minus Nexus (~60 MB)
  const clampedCount = Math.min(Math.max(count, 5), 150)
  const chromiumBaselineMb = Math.round(600 + ((clampedCount - 5) / 145) * 250)
  const nexusFootprintMb = 60
  const savedMb = chromiumBaselineMb - nexusFootprintMb

  if (countDisplay) {
    countDisplay.textContent = isFa ? `${count.toLocaleString('fa-IR')} بازی` : `${count} Games`
  }

  if (ramSaved) {
    ramSaved.textContent = isFa ? `~${savedMb.toLocaleString('fa-IR')} MB` : `~${savedMb} MB`
  }
}

window.openLinuxModal = function () {
  const modal = document.getElementById('linux-download-modal')
  if (modal) {
    modal.classList.remove('hidden')
    modal.classList.add('flex')
    document.body.style.overflow = 'hidden'
  }
}

window.closeLinuxModal = function () {
  const modal = document.getElementById('linux-download-modal')
  if (modal) {
    modal.classList.add('hidden')
    modal.classList.remove('flex')
    document.body.style.overflow = ''
  }
}

function fallbackCopyText(text) {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.top = '-9999px'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  let copied = false
  try {
    copied = document.execCommand('copy')
  } catch {
    copied = false
  }
  document.body.removeChild(textarea)
  return copied
}

function showCopyButtonFeedback(btnId, success) {
  const btn = document.getElementById(btnId)
  if (!btn) return

  if (!btn.dataset.origLabel || btn.dataset.copyState !== 'feedback') {
    btn.dataset.origLabel = btn.textContent.trim()
  }

  const prevTimer = copyCmdTimers.get(btnId)
  if (prevTimer !== undefined) {
    clearTimeout(prevTimer)
  }

  const isFa = getActiveLang() === 'fa'
  btn.dataset.copyState = 'feedback'
  btn.textContent = success
    ? isFa
      ? '✓ کپی شد!'
      : '✓ Copied!'
    : isFa
      ? '✕ خطا در کپی'
      : '✕ Copy failed'

  const timerId = setTimeout(() => {
    copyCmdTimers.delete(btnId)
    btn.dataset.copyState = ''
    const currentLang = getActiveLang()
    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.fa
    const key = btn.getAttribute('data-i18n')
    if (key && t[key]) {
      btn.textContent = t[key]
    } else if (
      t.copy_cmd_btn &&
      ['copy-appimage-cmd', 'copy-deb-cmd', 'copy-rpm-cmd', 'copy-aur-cmd'].includes(btnId)
    ) {
      btn.textContent = t.copy_cmd_btn
    } else if (btn.dataset.origLabel) {
      btn.textContent = btn.dataset.origLabel
    }
  }, 2000)

  copyCmdTimers.set(btnId, timerId)
}

window.copyCommand = function (text, btnId) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showCopyButtonFeedback(btnId, true)
      })
      .catch(() => {
        const ok = fallbackCopyText(text)
        showCopyButtonFeedback(btnId, ok)
      })
  } else {
    const ok = fallbackCopyText(text)
    showCopyButtonFeedback(btnId, ok)
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    window.closeLinuxModal()
  }
})

document.addEventListener('DOMContentLoaded', () => {
  window.nexusEngine = new WebsiteEngine()
})
