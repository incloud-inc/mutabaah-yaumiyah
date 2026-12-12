/**
 * Mutaba'ah Yaumiyah - Mobile-First Daily Habit Tracker
 * Features Open Color Themes, 2D Vector Icons, Full Activity Heatmap,
 * Flexible Ruhiyah / Faith Status, 100% Offline with Internal Device Storage.
 */

// Global capture for PWA Install Prompt (Shortcut Layar Utama)
window.deferredInstallPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  window.deferredInstallPrompt = e;
});

window.addEventListener('appinstalled', () => {
  try {
    localStorage.setItem('mutabaah_pwa_installed', 'true');
  } catch (err) {}
  window.deferredInstallPrompt = null;
  const banner = document.getElementById('pwaInstallBanner');
  if (banner) {
    banner.classList.add('hidden');
    banner.classList.remove('show');
  }
});

// Open Color Palettes (13 Color Families from https://yeun.github.io/open-color/)
// Each palette contains 10 sequential shades (0: lightest -> 9: darkest)
const OPEN_COLOR_PALETTES = {
  gray: {
    id: 'gray',
    name: 'Hening Slate',
    sub: 'Abu-abu Tenang & Khusyuk',
    colors: ['#f8f9fa', '#f1f3f5', '#e9ecef', '#dee2e6', '#ced4da', '#adb5bd', '#868e96', '#495057', '#343a40', '#212529']
  },
  red: {
    id: 'red',
    name: 'Bara Crimson',
    sub: 'Merah Semangat Membara',
    colors: ['#fff5f5', '#ffe3e3', '#ffc9c9', '#ffa8a8', '#ff8787', '#ff6b6b', '#fa5252', '#f03e3e', '#e03131', '#c92a2a']
  },
  pink: {
    id: 'pink',
    name: 'Rose Qalbi',
    sub: 'Merah Muda Kelembutan Hati',
    colors: ['#fff0f6', '#ffe3f0', '#ffdeeb', '#fcc2d7', '#faa2c1', '#f783ac', '#f06595', '#e64980', '#d6336c', '#c2255c']
  },
  grape: {
    id: 'grape',
    name: 'Royal Grape',
    sub: 'Ungu Anggur Kemuliaan',
    colors: ['#f8f0fc', '#f3d9fa', '#eebefa', '#e599f7', '#da77f2', '#cc5de8', '#be4bdb', '#ae3ec9', '#9c36b5', '#862e9c']
  },
  violet: {
    id: 'violet',
    name: 'Aura Violet',
    sub: 'Ungu Senja Kedamaian Jiwa',
    colors: ['#f3f0ff', '#e5dbff', '#d0bfff', '#b197fc', '#9775fa', '#845ef7', '#7950f2', '#7048e8', '#6741d9', '#5f3dc4']
  },
  indigo: {
    id: 'indigo',
    name: 'Lazuardi Malam',
    sub: 'Biru Indigo Syahdu Sepertiga Malam',
    colors: ['#edf2ff', '#dbe4ff', '#bac8ff', '#91a7ff', '#748ffc', '#5c7cfa', '#4c6ef5', '#4263eb', '#3b5bdb', '#364fc7']
  },
  blue: {
    id: 'blue',
    name: 'Samudra Azure',
    sub: 'Biru Samudra Luas & Jernih',
    colors: ['#e7f5ff', '#d0ebff', '#a5d8ff', '#74c0fc', '#4dabf7', '#339af0', '#228be6', '#1c7ed6', '#1971c2', '#1864ab']
  },
  cyan: {
    id: 'cyan',
    name: 'Oasis Cyan',
    sub: 'Biru Pirus Sejuk Menyegarkan',
    colors: ['#e3fafc', '#c5f6fa', '#99e9f2', '#66d9e8', '#3bc9db', '#22b8cf', '#1098ad', '#0c8599', '#0b7285', '#095c66']
  },
  teal: {
    id: 'teal',
    name: 'Zamrud Firdaus',
    sub: 'Teal Sejuk Permata Hijau Kebun',
    colors: ['#e6fcf5', '#c3fae8', '#96f2d7', '#63e6be', '#38d9a9', '#20c997', '#12b886', '#0ca678', '#099268', '#087f5b']
  },
  green: {
    id: 'green',
    name: 'Raudhah Green',
    sub: 'Hijau Nabawi Berkah & Damai',
    colors: ['#ebfbee', '#d3f9d8', '#b2f2bb', '#8ce99a', '#69db7c', '#51cf66', '#40c057', '#37b24d', '#2f9e44', '#2b8a3e']
  },
  lime: {
    id: 'lime',
    name: 'Embun Lime',
    sub: 'Hijau Pupuk Segar Semangat Pagi',
    colors: ['#f4fce3', '#e9fac8', '#d8f5a2', '#c0eb75', '#a9e34b', '#94d82d', '#82c91e', '#74b816', '#66a80f', '#5c940d']
  },
  yellow: {
    id: 'yellow',
    name: 'Fajar Emas',
    sub: 'Kuning Mentari Hangat & Bercahaya',
    colors: ['#fff9db', '#fff3bf', '#ffec99', '#ffe066', '#ffd43b', '#fab005', '#f59f00', '#f08c00', '#e67700', '#d9480f']
  },
  orange: {
    id: 'orange',
    name: 'Surya Sahara',
    sub: 'Oranye Hangat Senja Mengingat Waktu',
    colors: ['#fff4e6', '#ffe8cc', '#ffd8a8', '#ffc078', '#ffa94d', '#ff922b', '#fd7e14', '#f76707', '#e8590c', '#d9480f']
  }
};

// Configurations for Core Mutaba'ah Categories
const PRAYERS_CONFIG = [
  {
    id: 'subuh',
    name: 'Subuh',
    desc: '2 Rakaat Shalat Subuh',
    rawatib: [
      {
        id: 'rawatib-subuh-qabliyah',
        title: '2 rakaat sebelum Subuh (Qabliyah Subuh)',
        desc: 'Lebih baik dari dunia dan seisinya (HR. Muslim)'
      }
    ]
  },
  {
    id: 'zuhur',
    name: 'Zuhur',
    desc: '4 Rakaat Shalat Zuhur',
    rawatib: [
      {
        id: 'rawatib-zuhur-qabliyah',
        title: '4 rakaat sebelum Zuhur (Qabliyah Zuhur)',
        desc: 'Bisa 4 rakaat sekaligus atau 2 rakaat salam 2 rakaat salam (opsi 2 rakaat)'
      },
      {
        id: 'rawatib-zuhur-badiyah',
        title: '2 rakaat sesudah Zuhur (Ba\'diyah Zuhur)',
        desc: 'Sunnah rawatib mu\'akkadah sesudah Zuhur'
      }
    ]
  },
  {
    id: 'ashar',
    name: 'Ashar',
    desc: '4 Rakaat Shalat Ashar',
    rawatib: []
  },
  {
    id: 'maghrib',
    name: 'Maghrib',
    desc: '3 Rakaat Shalat Maghrib',
    rawatib: [
      {
        id: 'rawatib-maghrib-badiyah',
        title: '2 rakaat sesudah Maghrib (Ba\'diyah Maghrib)',
        desc: 'Sunnah rawatib mu\'akkadah sesudah Maghrib'
      }
    ]
  },
  {
    id: 'isya',
    name: 'Isya',
    desc: '4 Rakaat Shalat Isya',
    rawatib: [
      {
        id: 'rawatib-isya-badiyah',
        title: '2 rakaat sesudah Isya (Ba\'diyah Isya)',
        desc: 'Sunnah rawatib mu\'akkadah sesudah Isya'
      }
    ]
  }
];

const SUNNAH_SHALAT_CONFIG = [
  { id: 'sunnah-qiyamul-lail', title: 'Qiyamul Lail', desc: 'Sepertiga malam terakhir, munajat & doa' },
  { id: 'sunnah-witir', title: 'Witir', desc: 'Penutup shalat malam (minimal 1 atau 3 rakaat)' },
  { id: 'sunnah-dhuha', title: 'Dhuha', desc: 'Minimal 2 rakaat pagi hari sebagai sedekah persendian' },
  { id: 'sunnah-taubat', title: 'Taubat', desc: '2 rakaat memohon ampunan & istighfar kepada Allah' }
];

const TILAWAH_LEMBAR_CONFIG = [
  { id: 'tilawah-2-lembar', label: '2 Lembar', sub: '4 Halaman' },
  { id: 'tilawah-4-lembar', label: '4 Lembar', sub: '8 Halaman' },
  { id: 'tilawah-6-lembar', label: '6 Lembar', sub: '12 Halaman' },
  { id: 'tilawah-8-lembar', label: '8 Lembar', sub: '16 Halaman' }
];

const TILAWAH_JUZ_CONFIG = [
  { id: 'tilawah-1-juz', label: '1 JUZ', sub: 'Khatam 1 bulan' },
  { id: 'tilawah-2-juz', label: '2 JUZ', sub: 'Khatam 15 hari' },
  { id: 'tilawah-3-juz', label: '3 JUZ', sub: 'Khatam 10 hari' },
  { id: 'tilawah-4-juz', label: '4 JUZ', sub: 'Khatam seminggu' }
];

// Configuration for Core Puasa (Sunnah & Wajib)
const PUASA_CONFIG = [
  {
    id: 'puasa-senin',
    title: 'Puasa Sunnah Hari Senin',
    desc: 'Sunnah mu\'akkadah mingguan kelahiran Rasulullah ﷺ (HR. Muslim No. 1162)',
    badge: 'Senin',
    scheduleType: 'senin'
  },
  {
    id: 'puasa-kamis',
    title: 'Puasa Sunnah Hari Kamis',
    desc: 'Hari amalan dihadapkan kepada Allah Ta\'ala (HR. Tirmidzi)',
    badge: 'Kamis',
    scheduleType: 'kamis'
  },
  {
    id: 'puasa-ayyamul-bidh',
    title: 'Puasa Ayyamul Bidh (13, 14, 15 Hijriyah)',
    desc: 'Tiga hari putih pertengahan bulan hijriyah laksana puasa sepanjang masa (HR. Bukhari)',
    badge: 'Ayyamul Bidh',
    scheduleType: 'ayyamul-bidh'
  },
  {
    id: 'puasa-daud',
    title: 'Puasa Sunnah Daud',
    desc: 'Sehari puasa sehari berbuka, puasa sunnah yang paling dicintai Allah (HR. Bukhari)',
    badge: 'Daud',
    scheduleType: 'daud'
  },
  {
    id: 'puasa-qadha',
    title: 'Puasa Qadha Ramadhan / Nazar',
    desc: 'Menunaikan hutang puasa wajib atau menyempurnakan nazar karena Allah',
    badge: 'Wajib',
    scheduleType: 'qadha'
  },
  {
    id: 'puasa-sunnah-lain',
    title: 'Puasa Sunnah Lainnya',
    desc: 'Puasa 6 Hari Syawwal, Asyura (10 Muharram), Arafah (9 Dzulhijjah), dll',
    badge: 'Sunnah',
    scheduleType: 'lainnya'
  }
];

// Default Tasks for Dzikir, Sosial, Jasadiyah, Fikriyah, Berkarya
const DEFAULT_TASKS = [
  // KATEGORI 4: Dzikir
  { id: 'task-dzikir-pagi', title: 'Dzikir Pagi Al-Ma\'tsurat', category: 'Dzikir', desc: 'Setelah shalat Subuh hingga terbit fajar' },
  { id: 'task-dzikir-petang', title: 'Dzikir Petang Al-Ma\'tsurat', category: 'Dzikir', desc: 'Menjelang shalat Maghrib hingga terbenam matahari' },
  { id: 'task-dzikir-istighfar', title: 'Istighfar 100x & Doa Harian', category: 'Dzikir', desc: 'Perbanyak memohon ampunan & shalawat nabi' },
  { id: 'task-dzikir-bada-shalat', title: 'Dzikir Ba\'da Shalat Fardhu & Tasbih', category: 'Dzikir', desc: 'Subhanallah, Alhamdulillah, Allahu Akbar (33x)' },

  // KATEGORI 5: Sosial
  { id: 'task-sosial-sedekah', title: 'Sedekah Subuh / Infaq Harian', category: 'Sosial', desc: 'Ikhlas semampunya untuk berkah hari ini' },
  { id: 'task-sosial-bantu', title: 'Membantu Orang Lain / Amal Kebaikan', category: 'Sosial', desc: 'Meringankan beban sesama mukmin & tetangga' },
  { id: 'task-sosial-silaturahim', title: 'Menjaga Silaturahim (Keluarga & Sahabat)', category: 'Sosial', desc: 'Sapa orang tua, keluarga, atau rekan kebaikan' },
  { id: 'task-sosial-salam', title: 'Menebar Salam & Senyum Ikhlas', category: 'Sosial', desc: 'Sedekah paling mudah yang membahagiakan sesama' },

  // KATEGORI 6: Jasadiyah
  { id: 'task-jasadiyah-olahraga', title: 'Olahraga / Riadhoh Fisik (Min. 15-30 Menit)', category: 'Jasadiyah', desc: 'Jalan kaki, jogging, peregangan, atau push-up' },
  { id: 'task-jasadiyah-makan', title: 'Pola Makan Halalan Thayyiban & Berkah', category: 'Jasadiyah', desc: 'Makan tidak berlebihan, bernutrisi, dan sesuai sunnah' },
  { id: 'task-jasadiyah-tidur', title: 'Istirahat Cukup / Tidur Awal (Sebelum 22.00)', category: 'Jasadiyah', desc: 'Tidur berkualitas agar segar saat qiyamul lail & Subuh' },
  { id: 'task-jasadiyah-air', title: 'Minum Air Putih Cukup (Min. 2 Liter / 8 Gelas)', category: 'Jasadiyah', desc: 'Menjaga hidrasi tubuh dan stamina ibadah' },

  // KATEGORI 7: Fikriyah
  { id: 'task-fikriyah-kajian', title: 'Thalabul \'Ilmi / Mengikuti Kajian Islam', category: 'Fikriyah', desc: 'Kajian offline masjid atau streaming kajian bermanfaat' },
  { id: 'task-fikriyah-buku', title: 'Membaca Buku Bermanfaat (Min. 15 Menit)', category: 'Fikriyah', desc: 'Buku sirah, aqidah, fiqih, atau pengembangan diri' },
  { id: 'task-fikriyah-hadits', title: 'Membaca & Memahami Hadits Harian', category: 'Fikriyah', desc: 'Tadabbur 1-2 hadits Riyadhus Shalihin / Arbain' },
  { id: 'task-fikriyah-muhasabah', title: 'Muhasabah Diri / Evaluasi Harian', category: 'Fikriyah', desc: 'Merenungkan dosa, niat, dan target hari esok' },

  // KATEGORI 8: Berkarya
  { id: 'task-berkarya-amanah', title: 'Menuntaskan Amanah Tugas / Kerja dengan Ihsan', category: 'Berkarya', desc: 'Bekerja atau belajar secara profesional & amanah' },
  { id: 'task-berkarya-karya', title: 'Membuat Karya Bermanfaat / Produktif', category: 'Berkarya', desc: 'Menulis, merancang, atau menyelesaikan proyek kebaikan' },
  { id: 'task-berkarya-dakwah', title: 'Menyebarkan Kebaikan / Dakwah Digital', category: 'Berkarya', desc: 'Berbagi kutipan hikmah, ayat, hadits, atau edukasi' },
  { id: 'task-berkarya-skill', title: 'Mengasah Keahlian / Skill Bermanfaat Baru', category: 'Berkarya', desc: 'Belajar teknologi, bahasa, atau keterampilan bernilai' }
];

// ===================================================================
// HARI BESAR ISLAM
// ===================================================================
const ISLAMIC_EVENTS = [
  {
    month: 1, // Muharram
    day: 1,
    name: 'Tahun Baru Islam (1 Muharram)',
    shortName: '1 Muharram',
    countdownLabel: 'MENUJU 1 MUHARRAM',
    desc: 'Tahun Baru Islam, memperingati peristiwa hijrah Nabi Muhammad SAW dari Mekkah ke Madinah.'
  },
  {
    month: 1, // Muharram
    day: 10,
    name: 'Hari Asyura (10 Muharram)',
    shortName: 'Hari Asyura',
    countdownLabel: 'MENUJU HARI ASYURA',
    desc: 'Hari Asyura: Peringatan diselamatkannya Nabi Musa dari Firaun & dianjurkan puasa sunnah Asyura.'
  },
  {
    month: 3, // Rabi'ul Awwal
    day: 12,
    name: 'Maulid Nabi Muhammad SAW (12 Rabiul Awal)',
    shortName: 'Maulid Nabi',
    countdownLabel: 'MENUJU MAULID NABI',
    desc: 'Maulid Nabi Muhammad SAW, memperingati hari kelahiran Rasulullah SAW.'
  },
  {
    month: 7, // Rajab
    day: 27,
    name: 'Isra Mi\'raj Nabi Muhammad SAW (27 Rajab)',
    shortName: 'Isra Mi\'raj',
    countdownLabel: 'MENUJU ISRA MI\'RAJ',
    desc: 'Isra Mi\'raj Nabi Muhammad SAW, perjalanan malam dari Masjidil Haram ke Masjidil Aqsa dilanjutkan ke Sidratul Muntaha untuk menerima perintah salat lima waktu.'
  },
  {
    month: 8, // Sya'ban
    day: 15,
    name: 'Nisfu Sya\'ban (15 Sya\'ban)',
    shortName: 'Nisfu Sya\'ban',
    countdownLabel: 'MENUJU NISFU SYA\'BAN',
    desc: 'Malam Nisfu Sya\'ban: Malam pengampunan dosa, doa, dan persiapan rohani menyambut bulan Ramadan.'
  },
  {
    month: 9, // Ramadhan
    day: 1,
    name: 'Awal Ramadan (1 Ramadan)',
    shortName: 'Awal Ramadan',
    countdownLabel: 'MENUJU RAMADHAN',
    desc: '1 Ramadan: Awal mula kewajiban menjalankan ibadah puasa.'
  },
  {
    month: 9, // Ramadhan
    day: 17,
    name: 'Nuzulul Qur\'an (17 Ramadan)',
    shortName: 'Nuzulul Qur\'an',
    countdownLabel: 'MENUJU NUZULUL QUR\'AN',
    desc: '17 Ramadan: Nuzulul Qur\'an, peringatan turunnya wahyu Al-Qur\'an pertama kali kepada Nabi Muhammad SAW.'
  },
  {
    month: 10, // Syawwal
    day: 1,
    name: 'Hari Raya Idul Fitri (1 Syawal)',
    shortName: 'Idul Fitri',
    countdownLabel: 'MENUJU IDUL FITRI',
    desc: '1 Syawal: Hari Raya Idul Fitri, menandai berakhirnya puasa Ramadan dan kemenangan umat Islam.'
  },
  {
    month: 12, // Dzulhijjah
    day: 9,
    name: 'Hari Arafah (9 Zulhijah)',
    shortName: 'Hari Arafah',
    countdownLabel: 'MENUJU HARI ARAFAH',
    desc: '9 Zulhijah: Hari Arafah (jamaah haji wukuf di Arafah; disunnahkan puasa Arafah bagi yang tidak haji).'
  }
];

const STORAGE_KEY = 'mutabaah_yaumiyah_data_v2';
const LEGACY_STORAGE_KEY = 'mutabaah_yaumiyah_data_v1';
const GDRIVE_CONFIG_KEY = 'mutabaah_gdrive_config';
const GDRIVE_SYNC_FILE = 'mutabaah_yaumiyah_sync.json';
const GDRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.appdata https://www.googleapis.com/auth/drive.file';
const ALLOWED_TASK_CATEGORIES = ['Dzikir', 'Sosial', 'Jasadiyah', 'Fikriyah', 'Berkarya'];
const ALLOWED_THEME_MODES = ['light', 'dark', 'theme-light', 'theme-dark'];
const LEGACY_THEME_MODES = { terang: 'light', gelap: 'dark' };
const TASK_ID_REGEX = /^[A-Za-z0-9_-]{1,64}$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const MAX_IMAGE_DATA_URL_LENGTH = 3 * 1024 * 1024;
const MAX_TASKS = 500;
const MAX_HISTORY_DAYS = 20000;
const MAX_TASK_IDS_PER_DAY = 500;

// Application State
class MutabaahApp {
  getIslamicEvent(day, month) {
    return ISLAMIC_EVENTS.find(e => e.month === month && e.day === day) || null;
  }

  constructor() {
    // Performance caches (rebuilt lazily and invalidated only when needed)
    this._hijriCache = new Map();
    this._progressCache = new Map();
    this._countdownCache = null;
    this._heatmapInitialized = false;
    this._modalFocusStack = [];
    this._gdriveTokenPromise = null;
    this._gdriveAuthNotified = false;

    this.state = {
      profile: {
        name: 'Hamba Allah',
        handle: 'mutabaah_warrior',
        bio: "Assalamu'alaykum, halo calon member FIRDAUS. :-) [LANGSUNG PAKAI AJA] Jangan lupa lengkapi data diri.",
        status: 'Istiqomah', // 'Istiqomah', 'Iman lagi naik', 'Iman lagi turun', or custom
        hasCustomAvatar: false,
        hasCustomCover: false,
        avatar: '',
        cover: ''
      },
      theme: {
        color: 'orange', // Key in OPEN_COLOR_PALETTES: Surya Sahara (Default Baru)
        mode: 'light'    // 'light' (Mode Terang Default Baru)
      },
      themeUpdatedAt: 0,
      tasks: [...DEFAULT_TASKS],
      history: {}, // Format: { "YYYY-MM-DD": ["task-id-1", "task-id-2"] }
      selectedDate: this.formatDate(new Date()),
      activeCategory: 'Shalat', // DEFAULT: Shalat (Kategori Pertama)
      firstUseDate: this.formatDate(new Date(new Date().getFullYear(), new Date().getMonth(), 1))
    };

    this.init();
  }

  // Dynamic Avatar SVG following current theme
  getThemeAvatarSvg(themeKey, mode) {
    const palette = OPEN_COLOR_PALETTES[themeKey] || OPEN_COLOR_PALETTES.green;
    const c = palette.colors;
    const isLight = mode === 'light' || mode === 'theme-light';
    const col1 = isLight ? c[5] : c[8];
    const col2 = isLight ? c[3] : c[6];
    const iconColor = '#ffffff';

    return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3ClinearGradient id='avatarGrad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='${encodeURIComponent(col1)}'/%3E%3Cstop offset='100%25' stop-color='${encodeURIComponent(col2)}'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23avatarGrad)'/%3E%3Ccircle cx='50' cy='38' r='20' fill='${encodeURIComponent(iconColor)}' opacity='0.92'/%3E%3Cpath d='M20,86 C20,68 35,62 50,62 C65,62 80,68 80,86 Z' fill='${encodeURIComponent(iconColor)}' opacity='0.92'/%3E%3C/svg%3E`;
  }

  // Dynamic Cover SVG following current theme
  getThemeCoverSvg(themeKey, mode) {
    const palette = OPEN_COLOR_PALETTES[themeKey] || OPEN_COLOR_PALETTES.green;
    const c = palette.colors;
    const isLight = mode === 'light' || mode === 'theme-light';
    const cBg1 = isLight ? c[1] : c[9];
    const cBg2 = isLight ? c[3] : '#0c0e12';
    const cGrid = isLight ? c[5] : c[4];
    const cText = isLight ? c[7] : c[3];
    const opacity = isLight ? '0.25' : '0.2';

    return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 200'%3E%3Cdefs%3E%3ClinearGradient id='coverGrad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='${encodeURIComponent(cBg1)}'/%3E%3Cstop offset='60%25' stop-color='${encodeURIComponent(cBg2)}'/%3E%3Cstop offset='100%25' stop-color='${encodeURIComponent(cBg1)}'/%3E%3C/linearGradient%3E%3Cpattern id='grid' width='22' height='22' patternUnits='userSpaceOnUse'%3E%3Crect width='20' height='20' fill='none' stroke='${encodeURIComponent(cGrid)}' stroke-width='0.5' stroke-opacity='${opacity}' rx='3'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='600' height='200' fill='url(%23coverGrad)'/%3E%3Crect width='600' height='200' fill='url(%23grid)'/%3E%3Ctext x='470' y='38' font-family='monospace' font-size='11' font-weight='700' fill='${encodeURIComponent(cText)}' opacity='0.45'%3E%3C/mutabaah%3E%3C/text%3E%3C/svg%3E`;
  }

  // Sanitization Utility: Mitigate Stored XSS
  escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Helper: Format date to YYYY-MM-DD
  formatDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  // Parse YYYY-MM-DD safely with local noon to prevent timezone shifts
  parseDate(str) {
    const [y, m, d] = str.split('-').map(Number);
    return new Date(y, m - 1, d, 12, 0, 0);
  }

  // Convert HEX to RGB string for rgba()
  hexToRgb(hex) {
    let clean = hex.replace('#', '');
    if (clean.length === 3) {
      clean = clean.split('').map(c => c + c).join('');
    }
    const num = parseInt(clean, 16);
    return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
  }

  // Blend two HEX colors. ratio is the weight of colorB (0..1).
  mixHex(colorA, colorB, ratio = 0.5) {
    const parse = (hex) => {
      let clean = String(hex || '#000000').replace('#', '');
      if (clean.length === 3) clean = clean.split('').map(c => c + c).join('');
      const num = parseInt(clean, 16);
      return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
    };
    const a = parse(colorA);
    const b = parse(colorB);
    const w = Math.min(1, Math.max(0, ratio));
    const blended = a.map((v, i) => Math.round(v * (1 - w) + b[i] * w));
    return `#${blended.map(v => v.toString(16).padStart(2, '0')).join('')}`;
  }

  // Islamic (Hijriyah) date calculation via Umm al-Qura Intl API
  getHijriDateParts(dateObj) {
    const cacheKey = this.formatDate(dateObj);
    if (this._hijriCache && this._hijriCache.has(cacheKey)) {
      return this._hijriCache.get(cacheKey);
    }

    const hijriMonths = [
      'Muharram', 'Shafar', 'Rabi\'ul Awwal', 'Rabi\'ul Akhir',
      'Jumadil Ula', 'Jumadil Akhir', 'Rajab', 'Sya\'ban',
      'Ramadhan', 'Syawwal', 'Dzulqa\'dah', 'Dzulhijjah'
    ];

    let result;
    try {
      const parts = new Intl.DateTimeFormat('id-u-ca-islamic-umalqura', {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric'
      }).formatToParts(dateObj);

      const day = Number(parts.find(p => p.type === 'day')?.value || 1);
      const month = Number(parts.find(p => p.type === 'month')?.value || 1);
      const year = Number(parts.find(p => p.type === 'year')?.value || 1448);
      const monthName = hijriMonths[(month - 1) % 12] || 'Hijriyah';

      result = {
        day,
        month,
        year,
        monthName,
        text: `${day} ${monthName} ${year} H`
      };
    } catch (e) {
      result = {
        day: 1,
        month: 1,
        year: 1448,
        monthName: 'Muharram',
        text: '1 Muharram 1448 H'
      };
    }

    if (this._hijriCache) {
      if (this._hijriCache.size > 5000) this._hijriCache.clear();
      this._hijriCache.set(cacheKey, result);
    }
    return result;
  }

  // Format Dual Date: Utamakan Hijriyah di atas, Masehi di bawahnya miring non-bold lebih kecil 2 font
  formatDualDate(dateStr, includePrefix = false) {
    const date = this.parseDate(dateStr);
    const todayStr = this.formatDate(new Date());

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = this.formatDate(yesterday);

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = this.formatDate(tomorrow);

    const days = ['Ahad', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const monthsMasehi = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

    const dayName = days[date.getDay()];
    const hijri = this.getHijriDateParts(date);
    const masehiStr = `${date.getDate()} ${monthsMasehi[date.getMonth()]} ${date.getFullYear()} M`;

    let prefix = '';
    if (includePrefix) {
      if (dateStr === todayStr) prefix = 'Hari Ini, ';
      else if (dateStr === yesterdayStr) prefix = 'Kemarin, ';
      else if (dateStr === tomorrowStr) prefix = 'Besok, ';
    }

    return {
      hijriHeading: `${prefix}${dayName}, ${hijri.text}`,
      masehiSub: masehiStr,
      dayName,
      hijriDay: hijri.day,
      hijriMonthName: hijri.monthName,
      hijriYear: hijri.year,
      fullText: `${dayName}, ${hijri.text} (${masehiStr})`
    };
  }

  // Human readable date string in Indonesian
  formatDisplayDate(dateStr) {
    const dual = this.formatDualDate(dateStr, false);
    return `${dual.dayName}, ${dual.hijriDay} ${dual.hijriMonthName} ${dual.hijriYear} H`;
  }

  // Storage Methods (Local Internal Storage with Quota Guard)
  loadFromStorage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          throw new Error('Struktur data lokal tidak valid.');
        }

        if (parsed.profile && typeof parsed.profile === 'object' && !Array.isArray(parsed.profile)) {
          this.state.profile = { ...this.state.profile, ...parsed.profile };
        }
        if (parsed.theme && typeof parsed.theme === 'object' && !Array.isArray(parsed.theme)) {
          const themeColor = OPEN_COLOR_PALETTES[parsed.theme.color] ? parsed.theme.color : this.state.theme.color;
          const normalizedMode = LEGACY_THEME_MODES[parsed.theme.mode] || parsed.theme.mode;
          const themeMode = ALLOWED_THEME_MODES.includes(normalizedMode) ? normalizedMode : this.state.theme.mode;
          this.state.theme = { color: themeColor, mode: themeMode };
        }
        if (Number.isFinite(Number(parsed.themeUpdatedAt))) {
          this.state.themeUpdatedAt = Number(parsed.themeUpdatedAt);
        }

        if (this.isValidDateKey(parsed.firstUseDate)) {
          this.state.firstUseDate = parsed.firstUseDate;
        } else {
          const recordedDates = parsed.history && typeof parsed.history === 'object' && !Array.isArray(parsed.history)
            ? Object.keys(parsed.history).filter(k => this.isValidDateKey(k)).sort()
            : [];
          if (recordedDates.length > 0) {
            const earliest = this.parseDate(recordedDates[0]);
            this.state.firstUseDate = this.formatDate(new Date(earliest.getFullYear(), earliest.getMonth(), 1));
          } else {
            const now = new Date();
            this.state.firstUseDate = this.formatDate(new Date(now.getFullYear(), now.getMonth(), 1));
          }
        }

        if (parsed.tasks && Array.isArray(parsed.tasks)) {
          // Check if tasks are from old format or need migration
          const hasOldCategories = parsed.tasks.some(t =>
            t && ['Wajib', 'Sunnah', 'Al-Qur\'an', 'Ilmu', 'Jasmani'].includes(t.category)
          );
          if (hasOldCategories) {
            const customTasks = parsed.tasks.filter(t => t && t.id && String(t.id).startsWith('custom-task-'));
            customTasks.forEach(t => {
              if (t.category === 'Wajib' || t.category === 'Sunnah') t.category = 'Shalat';
              else if (t.category === 'Al-Qur\'an') t.category = 'Tilawah';
              else if (t.category === 'Ilmu') t.category = 'Fikriyah';
              else if (t.category === 'Jasmani') t.category = 'Jasadiyah';
            });
            this.state.tasks = [...DEFAULT_TASKS, ...customTasks];
          } else {
            this.state.tasks = parsed.tasks;
          }
        }
        if (parsed.history && typeof parsed.history === 'object' && !Array.isArray(parsed.history)) {
          this.state.history = parsed.history;
        }
      } else {
        const now = new Date();
        this.state.firstUseDate = this.formatDate(new Date(now.getFullYear(), now.getMonth(), 1));
        // First run starts with an empty, honest record (no fake demo history).
        this.saveToStorage({ skipSync: true });
      }
      this.clearProgressCache();
      // Ensure default view starts at 'Shalat' (Kategori Pertama)
      this.state.activeCategory = 'Shalat';
    } catch (e) {
      console.error('Error loading data from local storage:', e);
      this.state.activeCategory = 'Shalat';
      this.clearProgressCache();
    }
  }

  buildStoragePayload() {
    return {
      version: 2,
      savedAt: new Date().toISOString(),
      firstUseDate: this.state.firstUseDate,
      profile: this.state.profile,
      theme: this.state.theme,
      themeUpdatedAt: this.state.themeUpdatedAt || 0,
      tasks: this.state.tasks,
      history: this.state.history
    };
  }

  saveToStorage(options = {}) {
    try {
      const serialized = JSON.stringify(this.buildStoragePayload());

      // Quota warning: if storage usage exceeds ~3.5MB (approx 3.5M characters)
      if (serialized.length > 3.5 * 1024 * 1024) {
        console.warn('Storage usage is nearing 4MB limit. Pertimbangkan menghapus foto kustom atau data lama.');
      }

      localStorage.setItem(STORAGE_KEY, serialized);
      if (!options.skipSync) {
        this.triggerDebouncedGdriveSync();
      }
    } catch (e) {
      console.error('Error saving data to local storage:', e);
      if (e.name === 'QuotaExceededError' || e.code === 22) {
        this.showToast('Memori browser penuh! Hapus foto kustom atau reset sebagian data.', 'error');
      } else {
        this.showToast('Penyimpanan penuh atau gagal menyimpan data!', 'error');
      }
    }
  }

  clearProgressCache(dateStr = null) {
    if (!this._progressCache) return;
    if (dateStr) this._progressCache.delete(dateStr);
    else this._progressCache.clear();
  }

  isValidDateKey(value) {
    if (typeof value !== 'string' || !DATE_REGEX.test(value)) return false;
    const [y, m, d] = value.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
  }

  // Strict schema validation for Google Drive sync payloads.
  // Manual JSON import is intentionally removed; remote data is still untrusted.
  validateBackupSchema(imported) {
    const fail = (message) => ({ valid: false, message });

    if (!imported || typeof imported !== 'object' || Array.isArray(imported)) {
      return fail('Format data tidak valid (harus berupa objek).');
    }

    // Validate tasks array if present
    if (imported.tasks !== undefined) {
      if (!Array.isArray(imported.tasks)) {
        return fail('Daftar amalan (tasks) harus berupa array.');
      }
      if (imported.tasks.length > MAX_TASKS) {
        return fail(`Jumlah amalan melebihi batas (maks ${MAX_TASKS}).`);
      }

      const seenIds = new Set();
      for (const t of imported.tasks) {
        if (!t || typeof t !== 'object' || Array.isArray(t)) {
          return fail('Item amalan harus berupa objek.');
        }
        if (typeof t.id !== 'string' || !TASK_ID_REGEX.test(t.id)) {
          return fail('ID amalan hanya boleh berisi huruf, angka, tanda hubung, dan garis bawah (maks 64 karakter).');
        }
        if (seenIds.has(t.id)) {
          return fail(`ID amalan "${t.id}" duplikat.`);
        }
        seenIds.add(t.id);

        if (typeof t.title !== 'string' || !t.title.trim() || t.title.length > 120) {
          return fail('Judul amalan wajib diisi dan maksimal 120 karakter.');
        }
        if (typeof t.category !== 'string' || !ALLOWED_TASK_CATEGORIES.includes(t.category)) {
          return fail('Kategori amalan tidak dikenali.');
        }
        if (t.desc !== undefined && (typeof t.desc !== 'string' || t.desc.length > 250)) {
          return fail('Keterangan amalan maksimal 250 karakter.');
        }
      }
    }

    // Validate history if present
    if (imported.history !== undefined) {
      if (typeof imported.history !== 'object' || Array.isArray(imported.history)) {
        return fail('Riwayat mutabaah (history) harus berupa objek tanggal.');
      }
      const historyEntries = Object.entries(imported.history);
      if (historyEntries.length > MAX_HISTORY_DAYS) {
        return fail(`Jumlah hari riwayat melebihi batas (maks ${MAX_HISTORY_DAYS}).`);
      }

      for (const [dateKey, taskList] of historyEntries) {
        if (!this.isValidDateKey(dateKey)) {
          return fail(`Format riwayat tanggal "${dateKey}" tidak valid.`);
        }
        if (!Array.isArray(taskList)) {
          return fail(`Riwayat tanggal "${dateKey}" harus berupa array.`);
        }
        if (taskList.length > MAX_TASK_IDS_PER_DAY) {
          return fail(`Riwayat tanggal "${dateKey}" melebihi batas jumlah amalan.`);
        }
        for (const taskId of taskList) {
          if (typeof taskId !== 'string' || taskId.length > 80 || !TASK_ID_REGEX.test(taskId)) {
            return fail(`ID amalan pada riwayat "${dateKey}" tidak valid.`);
          }
        }
      }
    }

    // Validate profile if present
    if (imported.profile !== undefined) {
      if (!imported.profile || typeof imported.profile !== 'object' || Array.isArray(imported.profile)) {
        return fail('Profil harus berupa objek.');
      }
      const p = imported.profile;
      if (p.name !== undefined && (typeof p.name !== 'string' || p.name.length > 80)) {
        return fail('Nama profil maksimal 80 karakter.');
      }
      if (p.handle !== undefined && (typeof p.handle !== 'string' || p.handle.length > 50)) {
        return fail('Username handle maksimal 50 karakter.');
      }
      if (p.bio !== undefined && (typeof p.bio !== 'string' || p.bio.length > 250)) {
        return fail('Bio profil maksimal 250 karakter.');
      }
      if (p.status !== undefined && (typeof p.status !== 'string' || p.status.length > 30)) {
        return fail('Status profil maksimal 30 karakter.');
      }
      for (const imageKey of ['avatar', 'cover']) {
        if (p[imageKey] !== undefined && p[imageKey] !== '') {
          if (typeof p[imageKey] !== 'string' ||
              !p[imageKey].startsWith('data:image/') ||
              p[imageKey].length > MAX_IMAGE_DATA_URL_LENGTH) {
            return fail(`Gambar profil (${imageKey}) tidak valid atau terlalu besar.`);
          }
        }
      }
    }

    // Validate theme if present
    if (imported.theme !== undefined) {
      if (!imported.theme || typeof imported.theme !== 'object' || Array.isArray(imported.theme)) {
        return fail('Tema harus berupa objek.');
      }
      if (!OPEN_COLOR_PALETTES[imported.theme.color]) {
        return fail('Warna tema tidak dikenali.');
      }
      const normalizedMode = LEGACY_THEME_MODES[imported.theme.mode] || imported.theme.mode;
      if (!ALLOWED_THEME_MODES.includes(normalizedMode)) {
        return fail('Mode tema tidak dikenali.');
      }
    }

    if (imported.firstUseDate !== undefined && !this.isValidDateKey(imported.firstUseDate)) {
      return fail('Tanggal mulai penggunaan (firstUseDate) tidak valid.');
    }

    if (imported.themeUpdatedAt !== undefined && !Number.isFinite(Number(imported.themeUpdatedAt))) {
      return fail('Timestamp tema tidak valid.');
    }

    return { valid: true };
  }

  // Initialize
  init() {
    this.loadFromStorage();
    this.applyTheme(this.state.theme.color, this.state.theme.mode, { userInitiated: false });
    this.bindEvents();
    this.renderProfile();
    this.renderHeatmap();
    this.renderChecklist();
    this.updateStats();
    this.setupHeatmapScrollGestures();
    this.initPwaInstallPrompt();
    this.initGoogleDriveSync();
  }

  // ===================================================================
  // THEMING ENGINE (Open Color & Dark/Light Mode)
  // ===================================================================
  applyTheme(themeKey, mode, options = {}) {
    const palette = OPEN_COLOR_PALETTES[themeKey] || OPEN_COLOR_PALETTES.green;
    const c = palette.colors;
    const root = document.documentElement;
    const isYellowOrLime = themeKey === 'yellow' || themeKey === 'lime';
    // Text-safe accent shade: dark enough for AA on light surfaces, light
    // enough for AA on dark surfaces. Theme-light canvases are more saturated,
    // so they need a slightly darker accent than plain light mode.
    const strongPrimary = mode === 'light'
      ? this.mixHex(c[9], '#000000', themeKey === 'yellow' ? 0.28 : 0.12)
      : mode === 'theme-light'
        ? this.mixHex(c[9], '#000000', themeKey === 'yellow' ? 0.36 : 0.24)
        : c[4];

    if (mode === 'light') {
      // MODE TERANG STANDARD: Putih / Abu Netral
      root.style.setProperty('--bg-canvas', '#f8f9fa');
      root.style.setProperty('--bg-card', '#ffffff');
      root.style.setProperty('--bg-surface', '#f1f3f5');
      root.style.setProperty('--bg-surface-hover', '#e9ecef');
      root.style.setProperty('--border-default', '#dee2e6');
      root.style.setProperty('--border-muted', '#e9ecef');
      root.style.setProperty('--border-subtle', 'rgba(0, 0, 0, 0.06)');

      root.style.setProperty('--text-primary', '#212529');
      root.style.setProperty('--text-secondary', '#495057');
      root.style.setProperty('--text-muted', '#5c636a');
      root.style.setProperty('--text-link', strongPrimary);
      root.style.setProperty('--theme-primary-strong', strongPrimary);

      // Heatmap Levels: Kurang (Level 0) -> Penuh (Level 4)
      root.style.setProperty('--theme-level-0', '#e9ecef');
      root.style.setProperty('--theme-level-0-border', '#dee2e6');
      root.style.setProperty('--theme-level-1', c[1]); // muda
      root.style.setProperty('--theme-level-2', c[3]);
      root.style.setProperty('--theme-level-3', c[5]);
      root.style.setProperty('--theme-level-4', c[7]); // tua/penuh

      root.style.setProperty('--theme-primary', strongPrimary);
      root.style.setProperty('--theme-btn-text', '#ffffff');
      root.style.setProperty('--theme-check-icon-color', '#ffffff');
      root.style.setProperty('--theme-glow', 'rgba(0, 0, 0, 0.08)');

      root.style.setProperty('--theme-checked-bg', c[0]);
      root.style.setProperty('--theme-checked-border', c[3]);

      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#f8f9fa');
    } else if (mode === 'theme-light') {
      // MODE TERANG TEMA: Background bernuansa tema muda (misal c[2] = #ffd8a8 pada Surya Sahara)
      root.style.setProperty('--bg-canvas', c[2]);
      root.style.setProperty('--bg-card', '#ffffff');
      root.style.setProperty('--bg-surface', c[0]);
      root.style.setProperty('--bg-surface-hover', c[1]);
      root.style.setProperty('--border-default', c[3]);
      root.style.setProperty('--border-muted', c[2]);
      root.style.setProperty('--border-subtle', 'rgba(0, 0, 0, 0.08)');

      root.style.setProperty('--text-primary', '#1e1e1e');
      root.style.setProperty('--text-secondary', '#343a40');
      root.style.setProperty('--text-muted', '#495057');
      root.style.setProperty('--text-link', strongPrimary);
      root.style.setProperty('--theme-primary-strong', strongPrimary);

      root.style.setProperty('--theme-level-0', '#ffffff');
      root.style.setProperty('--theme-level-0-border', c[3]);
      root.style.setProperty('--theme-level-1', c[1]);
      root.style.setProperty('--theme-level-2', c[3]);
      root.style.setProperty('--theme-level-3', c[5]);
      root.style.setProperty('--theme-level-4', c[8]);

      root.style.setProperty('--theme-primary', strongPrimary);
      root.style.setProperty('--theme-btn-text', '#ffffff');
      root.style.setProperty('--theme-check-icon-color', '#ffffff');
      root.style.setProperty('--theme-glow', `rgba(${this.hexToRgb(c[6])}, 0.2)`);

      root.style.setProperty('--theme-checked-bg', c[1]);
      root.style.setProperty('--theme-checked-border', c[5]);

      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', c[2]);
    } else if (mode === 'theme-dark') {
      // MODE GELAP TEMA: gelap sungguhan dengan tint warna tema (bukan kartu putih).
      const canvas = this.mixHex(c[7], '#0c0e12', 0.8);
      const card = this.mixHex(c[8], '#0c0e12', 0.88);
      const surface = this.mixHex(c[7], '#0c0e12', 0.74);
      const surfaceHover = this.mixHex(c[6], '#0c0e12', 0.64);
      const borderDefault = this.mixHex(c[6], '#0c0e12', 0.5);
      const borderMuted = this.mixHex(c[7], '#0c0e12', 0.7);

      root.style.setProperty('--bg-canvas', canvas);
      root.style.setProperty('--bg-card', card);
      root.style.setProperty('--bg-surface', surface);
      root.style.setProperty('--bg-surface-hover', surfaceHover);
      root.style.setProperty('--border-default', borderDefault);
      root.style.setProperty('--border-muted', borderMuted);
      root.style.setProperty('--border-subtle', 'rgba(255, 255, 255, 0.08)');

      root.style.setProperty('--text-primary', '#f8f9fa');
      root.style.setProperty('--text-secondary', '#dee2e6');
      root.style.setProperty('--text-muted', '#adb5bd');
      root.style.setProperty('--text-link', strongPrimary);
      root.style.setProperty('--theme-primary-strong', strongPrimary);

      root.style.setProperty('--theme-level-0', this.mixHex(c[8], '#0c0e12', 0.86));
      root.style.setProperty('--theme-level-0-border', this.mixHex(c[7], '#0c0e12', 0.66));
      root.style.setProperty('--theme-level-1', c[2]);
      root.style.setProperty('--theme-level-2', c[4]);
      root.style.setProperty('--theme-level-3', c[5]);
      root.style.setProperty('--theme-level-4', c[6]);

      root.style.setProperty('--theme-primary', isYellowOrLime ? c[8] : c[5]);
      root.style.setProperty('--theme-btn-text', '#15181e');
      root.style.setProperty('--theme-check-icon-color', '#ffffff');
      root.style.setProperty('--theme-glow', `rgba(${this.hexToRgb(c[5])}, 0.35)`);

      root.style.setProperty('--theme-checked-bg', `rgba(${this.hexToRgb(c[8])}, 0.3)`);
      root.style.setProperty('--theme-checked-border', c[6]);

      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', canvas);
    } else {
      // MODE GELAP STANDARD: Hitam Elegan (#0c0e12)
      root.style.setProperty('--bg-canvas', '#0c0e12');
      root.style.setProperty('--bg-card', '#15181e');
      root.style.setProperty('--bg-surface', '#1f242c');
      root.style.setProperty('--bg-surface-hover', '#2b313b');
      root.style.setProperty('--border-default', '#2d333b');
      root.style.setProperty('--border-muted', '#1f242c');
      root.style.setProperty('--border-subtle', 'rgba(255, 255, 255, 0.08)');

      root.style.setProperty('--text-primary', '#f8f9fa');
      root.style.setProperty('--text-secondary', '#ced4da');
      root.style.setProperty('--text-muted', '#adb5bd');
      root.style.setProperty('--text-link', strongPrimary);
      root.style.setProperty('--theme-primary-strong', strongPrimary);

      // Heatmap Levels: Kurang (Level 0) -> Penuh (Level 4)
      root.style.setProperty('--theme-level-0', '#1a1e24');
      root.style.setProperty('--theme-level-0-border', '#272f38');
      root.style.setProperty('--theme-level-1', c[1]); // muda (Kurang)
      root.style.setProperty('--theme-level-2', c[3]);
      root.style.setProperty('--theme-level-3', c[5]);
      root.style.setProperty('--theme-level-4', c[7]); // tua/pekat (Penuh)

      root.style.setProperty('--theme-primary', c[5]);
      root.style.setProperty('--theme-btn-text', '#15181e');
      root.style.setProperty('--theme-check-icon-color', '#ffffff');
      root.style.setProperty('--theme-glow', `rgba(${this.hexToRgb(c[4])}, 0.35)`);

      root.style.setProperty('--theme-checked-bg', `rgba(${this.hexToRgb(c[9])}, 0.28)`);
      root.style.setProperty('--theme-checked-border', c[7]);

      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#0c0e12');
    }

    // Set Tilawah Bersama accent color (harmonis & kontras anggun)
    const isLightMode = mode === 'light' || mode === 'theme-light';
    let bersamaCol = '#22b8cf';
    let bersamaBg = 'rgba(34, 184, 207, 0.15)';
    let bersamaBorder = 'rgba(34, 184, 207, 0.45)';
    if (['green', 'teal', 'lime'].includes(themeKey)) {
      bersamaCol = isLightMode ? '#0b7285' : '#22b8cf';
      bersamaBg = isLightMode ? '#e3fafc' : 'rgba(34, 184, 207, 0.15)';
      bersamaBorder = isLightMode ? '#99e9f2' : 'rgba(34, 184, 207, 0.45)';
    } else if (['cyan', 'blue', 'indigo', 'violet', 'grape'].includes(themeKey)) {
      bersamaCol = isLightMode ? '#0b7285' : '#20c997';
      bersamaBg = isLightMode ? '#e6fcf5' : 'rgba(32, 201, 151, 0.15)';
      bersamaBorder = isLightMode ? '#96f2d7' : 'rgba(32, 201, 151, 0.45)';
    } else if (['yellow', 'orange', 'red'].includes(themeKey)) {
      bersamaCol = isLightMode ? '#0b7285' : '#12b886';
      bersamaBg = isLightMode ? '#e6fcf5' : 'rgba(18, 184, 134, 0.15)';
      bersamaBorder = isLightMode ? '#96f2d7' : 'rgba(18, 184, 134, 0.45)';
    }
    root.style.setProperty('--theme-bersama-color', bersamaCol);
    root.style.setProperty('--theme-bersama-bg', bersamaBg);
    root.style.setProperty('--theme-bersama-border', bersamaBorder);

    // Preserve unrelated body classes (e.g. modal-open scroll lock).
    const bodyClasses = document.body.className
      .split(/\s+/)
      .filter(cls => cls && !cls.startsWith('theme-') && !cls.startsWith('mode-'));
    document.body.className = [...bodyClasses, `theme-${themeKey}`, `mode-${mode}`].join(' ');

    // Update Avatar & Cover to match theme if not using custom uploaded image
    if (!this.state.profile.hasCustomAvatar || !this.state.profile.avatar || this.state.profile.avatar.startsWith('data:image/svg+xml')) {
      this.state.profile.avatar = this.getThemeAvatarSvg(themeKey, mode);
    }
    if (!this.state.profile.hasCustomCover || !this.state.profile.cover || this.state.profile.cover.startsWith('data:image/svg+xml')) {
      this.state.profile.cover = this.getThemeCoverSvg(themeKey, mode);
    }

    this.state.theme = { color: themeKey, mode: mode };
    if (options.userInitiated !== false) {
      this.state.themeUpdatedAt = Date.now();
    }
    this.saveToStorage({ skipSync: options.skipSync === true });
    this.renderProfile();
    this.renderThemeModalUI();
  }

  // Render Theme Selection Cards inside Modal
  renderThemeModalUI() {
    const currentTheme = this.state.theme?.color || 'green';
    const currentMode = this.state.theme?.mode || 'dark';

    // Toggle active state on mode buttons
    const btnLight = document.getElementById('btnModeLight');
    const btnDark = document.getElementById('btnModeDark');
    const btnThemeLight = document.getElementById('btnModeThemeLight');
    const btnThemeDark = document.getElementById('btnModeThemeDark');
    if (btnLight) btnLight.classList.toggle('active', currentMode === 'light');
    if (btnDark) btnDark.classList.toggle('active', currentMode === 'dark');
    if (btnThemeLight) btnThemeLight.classList.toggle('active', currentMode === 'theme-light');
    if (btnThemeDark) btnThemeDark.classList.toggle('active', currentMode === 'theme-dark');

    const grid = document.getElementById('themeCardsGrid');
    if (!grid) return;
    grid.innerHTML = '';

    Object.values(OPEN_COLOR_PALETTES).forEach(p => {
      const isActive = p.id === currentTheme;
      const c = p.colors;
      const card = document.createElement('div');
      card.className = `theme-card ${isActive ? 'active' : ''}`;
      
      // Swatch bar disamakan logikanya antara mode terang dan gelap: c[1] -> c[3] -> c[5] -> c[7]
      const s1 = c[1];
      const s2 = c[3];
      const s3 = c[5];
      const s4 = c[7];

      card.innerHTML = `
        <div class="theme-card-left">
          <div class="theme-swatch-bar">
            <div class="theme-swatch-dot" style="background-color: ${s1};"></div>
            <div class="theme-swatch-dot" style="background-color: ${s2};"></div>
            <div class="theme-swatch-dot" style="background-color: ${s3};"></div>
            <div class="theme-swatch-dot" style="background-color: ${s4};"></div>
          </div>
          <div class="theme-card-info">
            <span class="theme-card-name">${p.name}</span>
            <span class="theme-card-sub">${p.sub}</span>
          </div>
        </div>
        <div class="theme-card-check">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
      `;

      card.addEventListener('click', () => {
        this.applyTheme(p.id, this.state.theme.mode);
        this.showToast(`Tema diubah: ${p.name}`);
      });

      grid.appendChild(card);
    });
  }

  // ===================================================================
  // STATUS ISTIQOMAH & IMAN HANDLING
  // ===================================================================
  setStatus(newStatus) {
    if (!newStatus) return;
    this.state.profile.status = newStatus;
    this.saveToStorage();
    this.renderStatus();
    this.closeModal('modalStatusPicker');

    let toastMsg = `Kondisi status: ${newStatus}`;
    if (newStatus === 'Istiqomah') toastMsg = 'Status: Istiqomah. Terus jaga konsistensi! 🌿';
    else if (newStatus === 'Iman lagi naik') toastMsg = 'Status: Iman lagi naik! Optimalkan amalan sunnah 📈';
    else if (newStatus === 'Iman lagi turun') toastMsg = 'Status: Iman lagi turun. Perbanyak istighfar & jaga yang wajib 🌧️';

    this.showToast(toastMsg);
  }

  renderStatus() {
    const status = this.state.profile.status || 'Istiqomah';
    const pill = document.getElementById('userStatusPill');
    const text = document.getElementById('userStatusText');
    const icon = document.getElementById('userStatusIcon');

    if (!pill || !text || !icon) return;

    text.textContent = status;
    pill.className = 'user-status-pill';

    if (status === 'Istiqomah') {
      pill.classList.add('status-istiqomah');
      icon.innerHTML = `
        <svg class="icon-2d-status" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          <polyline points="9 12 11 14 15 10"></polyline>
        </svg>
      `;
    } else if (status === 'Iman lagi naik') {
      pill.classList.add('status-iman-naik');
      icon.innerHTML = `
        <svg class="icon-2d-status" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
          <polyline points="17 6 23 6 23 12"></polyline>
        </svg>
      `;
    } else if (status === 'Iman lagi turun') {
      pill.classList.add('status-iman-turun');
      icon.innerHTML = `
        <svg class="icon-2d-status" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      `;
    } else {
      pill.classList.add('status-istiqomah');
      icon.innerHTML = `
        <svg class="icon-2d-status" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="4"></circle>
        </svg>
      `;
    }

    // Synchronize modalStatusPicker active card
    document.querySelectorAll('.status-card-item').forEach(card => {
      card.classList.toggle('active', card.dataset.statusVal === status);
    });

    // Synchronize select in edit profile modal
    const sel = document.getElementById('selectProfileStatus');
    const customGroup = document.getElementById('groupCustomStatus');
    const inputCustom = document.getElementById('inputStatus');
    if (sel) {
      if (['Istiqomah', 'Iman lagi naik', 'Iman lagi turun'].includes(status)) {
        sel.value = status;
        if (customGroup) customGroup.style.display = 'none';
      } else {
        sel.value = 'custom';
        if (customGroup) customGroup.style.display = 'block';
        if (inputCustom) inputCustom.value = status;
      }
    }
  }

  // Profile Rendering
  renderProfile() {
    const p = this.state.profile;
    document.getElementById('userName').textContent = p.name || 'Hamba Allah';
    document.getElementById('userHandle').textContent = `@${p.handle || 'mutabaah'}`;
    document.getElementById('userBio').textContent = p.bio || '';
    
    this.renderStatus();

    const avatarImg = document.getElementById('avatarImage');
    if (avatarImg) {
      avatarImg.src = p.avatar || this.getThemeAvatarSvg(this.state.theme.color, this.state.theme.mode);
    }

    const coverImg = document.getElementById('coverImage');
    if (coverImg) {
      const coverUrl = p.cover || this.getThemeCoverSvg(this.state.theme.color, this.state.theme.mode);
      coverImg.style.backgroundImage = `url("${coverUrl}")`;
    }
  }

  // Get prayer execution mode for specific fardhu and date
  getPrayerMode(fardhuId, dateStr) {
    const list = this.state.history[dateStr] || [];
    if (list.includes(`fardhu-${fardhuId}-tepat-waktu`)) return 'tepat-waktu';
    if (list.includes(`fardhu-${fardhuId}-jamaah`)) return 'jamaah';
    if (list.includes(`fardhu-${fardhuId}-sendiri`)) return 'sendiri';
    return null;
  }

  // Set or toggle prayer execution mode (Sendiri, Jama'ah, Jama'ah Tepat Waktu)
  setPrayerMode(fardhuId, mode, dateStr) {
    if (!this.state.history[dateStr]) {
      this.state.history[dateStr] = [];
    }
    const list = this.state.history[dateStr];
    const allModes = ['sendiri', 'jamaah', 'tepat-waktu'];
    const targetId = `fardhu-${fardhuId}-${mode}`;
    const isAlreadyActive = list.includes(targetId);

    // Remove any existing mode for this prayer
    allModes.forEach(m => {
      const idx = list.indexOf(`fardhu-${fardhuId}-${m}`);
      if (idx > -1) list.splice(idx, 1);
    });

    const prayerName = PRAYERS_CONFIG.find(p => p.id === fardhuId)?.name || 'Shalat';

    if (!isAlreadyActive) {
      list.push(targetId);
      let modeLabel = 'Sendiri';
      if (mode === 'jamaah') modeLabel = 'Berjama\'ah';
      if (mode === 'tepat-waktu') modeLabel = 'Jama\'ah Tepat Waktu';
      this.showToast(`${prayerName}: ${modeLabel} dicatat! 🕌`);
    } else {
      this.showToast(`Pilihan ${prayerName} dibatalkan.`);
    }

    this.clearProgressCache(dateStr);
    this.saveToStorage();
    this.renderChecklist();
    this.updateHeatmapCell(dateStr);
    this.updateStats();
  }

  // Calculate daily progress with specialized prayer and tilawah weights:
  // - SHALAT (5 Fardhu tepat waktu + 5 Rawatib + 4 Sunnah shalat) = 30%
  //   * 5 Fardhu: Tepat Waktu = 4% (5x4%=20%), Jama'ah = 2.5% (5x2.5%=12.5%), Sendiri = 1% (5x1%=5%)
  //   * 5 Rawatib: 1% per amalan (5x1%=5%)
  //   * 4 Sunnah Shalat: 1.25% per amalan (4x1.25%=5%)
  //   -> Total Shalat maksimal = 20% + 5% + 5% = 30%
  // - TILAWAH: setiap 1 lembar bernilai 1%
  //   -> Tilawah 20 lembar = 20%
  //   -> Total SHALAT (30%) + TILAWAH 20 lembar (20%) = BERNILAI 50%
  // - AMALAN LAINNYA (Puasa, Dzikir, Sosial, Jasadiyah, Fikriyah, Berkarya, Custom):
  //   * Didistribusikan pada sisa 50%
  calculateDailyProgress(dateStr) {
    if (this._progressCache && this._progressCache.has(dateStr)) {
      return this._progressCache.get(dateStr);
    }

    const list = this.state.history[dateStr] || [];

    // 1. Shalat Fardhu (Maksimal 20%)
    let fardhuPercent = 0;
    let fardhuDoneCount = 0;
    const fardhuIds = ['subuh', 'zuhur', 'ashar', 'maghrib', 'isya'];
    fardhuIds.forEach(pId => {
      const mode = this.getPrayerMode(pId, dateStr);
      if (mode === 'tepat-waktu') {
        fardhuPercent += 4;
        fardhuDoneCount++;
      } else if (mode === 'jamaah') {
        fardhuPercent += 2.5;
        fardhuDoneCount++;
      } else if (mode === 'sendiri') {
        fardhuPercent += 1;
        fardhuDoneCount++;
      }
    });

    // 2. Shalat Sunnah Rawatib (5 amalan x 1% = Maksimal 5%)
    const rawatibIds = [
      'rawatib-subuh-qabliyah',
      'rawatib-zuhur-qabliyah',
      'rawatib-zuhur-badiyah',
      'rawatib-maghrib-badiyah',
      'rawatib-isya-badiyah'
    ];
    let rawatibPercent = 0;
    let rawatibDoneCount = 0;
    rawatibIds.forEach(rId => {
      if (list.includes(rId)) {
        rawatibPercent += 1;
        rawatibDoneCount++;
      }
    });

    // 3. Shalat Sunnah Lainnya (4 amalan x 1.25% = Maksimal 5%)
    const sunnahIds = [
      'sunnah-qiyamul-lail',
      'sunnah-witir',
      'sunnah-dhuha',
      'sunnah-taubat'
    ];
    let sunnahPercent = 0;
    let sunnahDoneCount = 0;
    sunnahIds.forEach(sId => {
      if (list.includes(sId)) {
        sunnahPercent += 1.25;
        sunnahDoneCount++;
      }
    });

    const shalatPercent = fardhuPercent + rawatibPercent + sunnahPercent;
    const shalatDoneCount = fardhuDoneCount + rawatibDoneCount + sunnahDoneCount;

    // 4. Tilawah: Setiap 1 lembar bernilai 1%
    const tilawahSheets = this.getTilawahSheets(dateStr);
    const tilawahPercent = tilawahSheets * 1;
    const tilawahDoneCount = tilawahSheets > 0 ? 1 : 0;

    // 5. Puasa & Target Amalan Lainnya (Maksimal 50%)
    const hasPuasa = list.some(id => typeof id === 'string' && id.startsWith('puasa-'));
    const puasaDoneCount = hasPuasa ? 1 : 0;

    // Hitung seluruh item amalan umum non-shalat, non-tilawah, non-puasa
    const otherCompletedCount = list.filter(id =>
      typeof id === 'string' &&
      !id.startsWith('fardhu-') &&
      !id.startsWith('tilawah-') &&
      !rawatibIds.includes(id) &&
      !sunnahIds.includes(id) &&
      !id.startsWith('puasa-')
    ).length;

    const otherDoneCount = puasaDoneCount + otherCompletedCount;

    // Target pembagi: 1 Puasa + tasks aktif
    const otherTargetCount = 1 + this.state.tasks.length;
    const otherWeight = otherTargetCount > 0 ? (50 / otherTargetCount) : 0;
    const otherPercent = otherDoneCount * otherWeight;

    // Total persen harian (maksimal 100%)
    const totalPercent = Math.min(100, Math.round(shalatPercent + tilawahPercent + otherPercent));
    const totalDoneCount = shalatDoneCount + tilawahDoneCount + otherDoneCount;
    const totalTargetCount = 5 + 5 + 4 + 1 + otherTargetCount;

    const result = {
      percent: totalPercent,
      doneCount: totalDoneCount,
      totalCount: totalTargetCount,
      shalatPercent: Math.round(shalatPercent * 10) / 10,
      tilawahPercent,
      otherPercent: Math.round(otherPercent * 10) / 10
    };

    if (this._progressCache) {
      this._progressCache.set(dateStr, result);
    }
    return result;
  }

  // Get Tilawah Mandiri sheet count for a given date
  getTilawahMandiriSheets(dateStr) {
    const list = this.state.history[dateStr] || [];
    for (const item of list) {
      if (typeof item === 'string' && item.startsWith('tilawah-mandiri-')) {
        const num = parseInt(item.replace('tilawah-mandiri-', ''), 10);
        if (!isNaN(num)) return num;
      }
    }
    // Backward compatibility with legacy tilawah-lembar-
    for (const item of list) {
      if (typeof item === 'string' && item.startsWith('tilawah-lembar-')) {
        const num = parseInt(item.replace('tilawah-lembar-', ''), 10);
        if (!isNaN(num)) return num;
      }
    }
    // Backward compatibility with legacy pills
    if (list.includes('tilawah-8-lembar')) return 8;
    if (list.includes('tilawah-6-lembar')) return 6;
    if (list.includes('tilawah-4-lembar')) return 4;
    if (list.includes('tilawah-2-lembar')) return 2;
    if (list.includes('tilawah-4-juz')) return 40;
    if (list.includes('tilawah-3-juz')) return 30;
    if (list.includes('tilawah-2-juz')) return 20;
    if (list.includes('tilawah-1-juz')) return 10;
    return 0;
  }

  // Get Tilawah Bersama sheet count for a given date
  getTilawahBersamaSheets(dateStr) {
    const list = this.state.history[dateStr] || [];
    for (const item of list) {
      if (typeof item === 'string' && item.startsWith('tilawah-bersama-')) {
        const num = parseInt(item.replace('tilawah-bersama-', ''), 10);
        if (!isNaN(num)) return num;
      }
    }
    return 0;
  }

  // Get total Tilawah sheets (Mandiri + Bersama)
  getTilawahSheets(dateStr) {
    return this.getTilawahMandiriSheets(dateStr) + this.getTilawahBersamaSheets(dateStr);
  }

  // Set Tilawah Mandiri sheet count for a given date
  setTilawahMandiriSheets(count, dateStr) {
    if (!this.state.history[dateStr]) {
      this.state.history[dateStr] = [];
    }
    let list = this.state.history[dateStr];
    // Filter out existing mandiri tilawah entries
    list = list.filter(item => 
      !item.startsWith('tilawah-mandiri-') &&
      !item.startsWith('tilawah-lembar-') &&
      !['tilawah-2-lembar', 'tilawah-4-lembar', 'tilawah-6-lembar', 'tilawah-8-lembar',
        'tilawah-1-juz', 'tilawah-2-juz', 'tilawah-3-juz', 'tilawah-4-juz'].includes(item)
    );

    const validCount = Math.max(0, parseInt(count, 10) || 0);
    if (validCount > 0) {
      list.push(`tilawah-mandiri-${validCount}`);
    }

    this.state.history[dateStr] = list;
    this.clearProgressCache(dateStr);
    this.saveToStorage();
    this.renderChecklist();
    this.updateHeatmapCell(dateStr);
    this.updateStats();

    if (validCount > 0) {
      this.showToast(`Tilawah Mandiri: ${validCount} Lembar ✨`);
    } else {
      this.showToast('Catatan Tilawah Mandiri direset');
    }
  }

  // Set Tilawah Bersama sheet count for a given date
  setTilawahBersamaSheets(count, dateStr) {
    if (!this.state.history[dateStr]) {
      this.state.history[dateStr] = [];
    }
    let list = this.state.history[dateStr];
    list = list.filter(item => !item.startsWith('tilawah-bersama-'));

    const validCount = Math.max(0, parseInt(count, 10) || 0);
    if (validCount > 0) {
      list.push(`tilawah-bersama-${validCount}`);
    }

    this.state.history[dateStr] = list;
    this.clearProgressCache(dateStr);
    this.saveToStorage();
    this.renderChecklist();
    this.updateHeatmapCell(dateStr);
    this.updateStats();

    if (validCount > 0) {
      this.showToast(`Tilawah Bersama: ${validCount} Lembar 👥✨`);
    } else {
      this.showToast('Catatan Tilawah Bersama direset');
    }
  }

  // Find human-readable task title for toasts across all configurations
  getTaskTitleById(taskId) {
    if (typeof taskId === 'string') {
      if (taskId.startsWith('tilawah-mandiri-')) {
        const sheets = taskId.replace('tilawah-mandiri-', '');
        return `Tilawah Mandiri ${sheets} Lembar`;
      }
      if (taskId.startsWith('tilawah-bersama-')) {
        const sheets = taskId.replace('tilawah-bersama-', '');
        return `Tilawah Bersama ${sheets} Lembar`;
      }
      if (taskId.startsWith('tilawah-lembar-')) {
        const sheets = taskId.replace('tilawah-lembar-', '');
        return `Tilawah ${sheets} Lembar`;
      }
    }

    // Check in tasks
    const t = this.state.tasks.find(x => x.id === taskId);
    if (t) return t.title;

    // Check in puasa
    const p = PUASA_CONFIG.find(x => x.id === taskId);
    if (p) return p.title;

    // Check in rawatib
    for (const prayer of PRAYERS_CONFIG) {
      const r = prayer.rawatib.find(x => x.id === taskId);
      if (r) return r.title;
    }

    // Check in sunnah shalat
    const s = SUNNAH_SHALAT_CONFIG.find(x => x.id === taskId);
    if (s) return s.title;

    // Check in tilawah lembar
    const tl = TILAWAH_LEMBAR_CONFIG.find(x => x.id === taskId);
    if (tl) return `Tilawah ${tl.label}`;

    // Check in tilawah juz
    const tj = TILAWAH_JUZ_CONFIG.find(x => x.id === taskId);
    if (tj) return `Tilawah ${tj.label}`;

    return 'Amalan';
  }

  // Update Stats: Streak, Today Rate, Total Done
  updateStats() {
    const todayStr = this.formatDate(new Date());
    const history = this.state.history;
    const todayProgress = this.calculateDailyProgress(todayStr);

    // 1. Hari Ini completion rate
    document.getElementById('statTodayRate').textContent = `${todayProgress.percent}%`;

    // 2. Total Amalan all time
    let totalAllTime = 0;
    Object.keys(history).forEach(dateKey => {
      const p = this.calculateDailyProgress(dateKey);
      totalAllTime += p.doneCount;
    });
    document.getElementById('statTotalDone').textContent = totalAllTime.toLocaleString('id-ID');

    // 3. Streak calculation
    let streak = 0;
    let checkDate = new Date();
    
    const hasToday = (history[this.formatDate(checkDate)] || []).length > 0;
    if (!hasToday) {
      checkDate.setDate(checkDate.getDate() - 1);
    }

    while (true) {
      const key = this.formatDate(checkDate);
      if (history[key] && history[key].length > 0) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }

    document.getElementById('statStreak').textContent = streak;

    // 4. Hitung Mundur Hari Besar Islam (Menuju Ramadhan & Hari Besar Berikutnya)
    const countdownInfo = this.getUpcomingIslamicCountdown();
    const ramadhanEl = document.getElementById('statRamadhanCountdown');
    const labelEl = document.getElementById('statCountdownLabel');
    const boxEl = document.getElementById('statCountdownBox');

    if (ramadhanEl) {
      ramadhanEl.textContent = countdownInfo.countText;
    }
    if (labelEl) {
      labelEl.textContent = countdownInfo.label;
    }
    if (boxEl && countdownInfo.event) {
      boxEl.title = `${countdownInfo.event.name}: ${countdownInfo.event.desc}`;
    }
  }

  // Hitung mundur hari besar Islam (Menuju Ramadhan & hari besar berikutnya)
  getUpcomingIslamicCountdown(fromDate = new Date()) {
    const cacheKey = this.formatDate(fromDate);
    if (this._countdownCache && this._countdownCache.dateKey === cacheKey) {
      return this._countdownCache.value;
    }

    const remember = (value) => {
      this._countdownCache = { dateKey: cacheKey, value };
      return value;
    };

    try {
      const start = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
      const curH = this.getHijriDateParts(start);

      // Sebelum 1 Ramadhan: fokus hitung mundur ke 1 Ramadhan (MENUJU RAMADHAN)
      // Setelah 1 Ramadhan (atau sudah masuk Ramadhan & seterusnya): hitung mundur hari besar Islam berikutnya
      const isPostRamadhan = (curH.month > 9) || (curH.month === 9 && curH.day > 1);

      const targetEvents = !isPostRamadhan
        ? ISLAMIC_EVENTS.filter(e => e.month === 9 && e.day === 1)
        : ISLAMIC_EVENTS;

      const cursor = new Date(start.getTime());
      for (let i = 0; i <= 400; i++) {
        const h = this.getHijriDateParts(cursor);
        const match = targetEvents.find(e => e.month === h.month && e.day === h.day);
        if (match) {
          if (i === 0) {
            return remember({
              days: 0,
              countText: 'HARI INI',
              label: match.countdownLabel.replace('MENUJU ', ''),
              event: match,
              targetDate: cursor
            });
          }
          return remember({
            days: i,
            countText: `-${i}`,
            label: match.countdownLabel,
            event: match,
            targetDate: cursor
          });
        }
        cursor.setDate(cursor.getDate() + 1);
      }
      return remember({ days: 0, countText: '-0', label: 'MENUJU RAMADHAN', event: null });
    } catch (e) {
      console.warn('Gagal kalkulasi hitung mundur hari besar Islam:', e);
      return remember({ days: 0, countText: '-0', label: 'MENUJU RAMADHAN', event: null });
    }
  }

  // ===================================================================
  // ACTIVITY HEATMAP GENERATOR (TAMPILKAN SEMUA & 50% LEBIH BESAR)
  // ===================================================================
  renderHeatmap() {
    const grid = document.getElementById('heatmapGrid');
    if (!grid) return;

    const wrapper = document.getElementById('heatmapWrapper');
    const previousScrollLeft = wrapper ? wrapper.scrollLeft : 0;
    const shouldScrollToToday = !this._heatmapInitialized;

    grid.innerHTML = '';

    const today = new Date();
    const todayStr = this.formatDate(today);

    // 1. Penanggalan dimulai dari tanggal 1 bulan saat pertama kali menggunakan
    if (!this.state.firstUseDate || !this.isValidDateKey(this.state.firstUseDate)) {
      this.state.firstUseDate = this.formatDate(new Date(today.getFullYear(), today.getMonth(), 1));
    }

    const firstUse = this.parseDate(this.state.firstUseDate);
    let startDate = new Date(firstUse.getFullYear(), firstUse.getMonth(), 1);

    // Align startDate to Ahad (Sunday: day 0 - permulaan pekan kalender Islam)
    const ahadOffset = startDate.getDay();
    startDate.setDate(startDate.getDate() - ahadOffset);

    // Buat grafik sampai tanggal 1 bulan Muharram tahun berikutnya agar countdown 1 Muharram berjalan
    const currentHijri = this.getHijriDateParts(today);
    const targetHijriYear = currentHijri.year + 1;

    let nextMuharramDate = new Date(today);
    for (let i = 1; i <= 400; i++) {
      nextMuharramDate.setDate(nextMuharramDate.getDate() + 1);
      const h = this.getHijriDateParts(nextMuharramDate);
      if (h.month === 1 && h.day === 1 && h.year >= targetHijriYear) {
        break;
      }
    }

    // Align endDate to Saturday (Sabtu: day 6 - penutup pekan kalender Islam)
    const endSabtuOffset = 6 - nextMuharramDate.getDay();
    const endDate = new Date(nextMuharramDate);
    endDate.setDate(nextMuharramDate.getDate() + endSabtuOffset);

    const fragment = document.createDocumentFragment();
    let cur = new Date(startDate);

    while (cur <= endDate) {
      const dateStr = this.formatDate(cur);
      const isFuture = dateStr > todayStr;
      const isToday = dateStr === todayStr;
      const isSelected = dateStr === this.state.selectedDate;

      const progress = this.calculateDailyProgress(dateStr);
      const count = isFuture ? 0 : progress.doneCount;
      const percentage = isFuture ? 0 : progress.percent;

      const hijri = this.getHijriDateParts(cur);
      const isAyyamulBidh = (hijri.day === 13 || hijri.day === 14 || hijri.day === 15);
      const islamicEvent = this.getIslamicEvent(hijri.day, hijri.month);

      const cell = document.createElement('div');
      cell.className = this.getHeatmapCellClass(percentage, count, isFuture, isSelected, isAyyamulBidh, !!islamicEvent);
      cell.dataset.date = dateStr;
      cell.dataset.count = count;
      cell.dataset.percent = percentage;
      cell.dataset.hijriDay = hijri.day;

      let eventNote = '';
      if (islamicEvent) {
        eventNote += ` • ✨ ${islamicEvent.name}`;
      }
      if (isAyyamulBidh) {
        eventNote += ` • Ayyamul Bidh (${hijri.day} ${hijri.monthName} H)`;
      }

      cell.title = isFuture
        ? `${hijri.day} ${hijri.monthName} ${hijri.year} H (${dateStr}): Hari mendatang${eventNote}`
        : `${hijri.day} ${hijri.monthName} ${hijri.year} H (${dateStr}): ${count} amalan selesai (${percentage}%)${eventNote}`;
      cell.tabIndex = 0;
      cell.setAttribute('role', 'button');
      cell.setAttribute('aria-label', cell.title);

      if (isToday) {
        cell.style.borderColor = 'var(--text-primary)';
      }

      // Penanda Hari Besar Islam & Ayyamul Bidh pada kotak grafik
      if (islamicEvent) {
        const badge = document.createElement('span');
        badge.className = 'heatmap-event-badge';
        badge.textContent = String(hijri.day);
        cell.appendChild(badge);
      } else if (isAyyamulBidh) {
        const badge = document.createElement('span');
        badge.className = 'heatmap-hijri-badge';
        badge.textContent = String(hijri.day);
        cell.appendChild(badge);
      }

      fragment.appendChild(cell);
      cur.setDate(cur.getDate() + 1);
    }

    grid.appendChild(fragment);
    this._heatmapInitialized = true;

    if (shouldScrollToToday) {
      // Auto-scroll hanya pada render pertama; re-render berikutnya tidak boleh
      // menarik posisi scroll pengguna kembali ke "hari ini".
      setTimeout(() => {
        if (!wrapper) return;
        const todayCell = grid.querySelector(`.heatmap-cell[data-date="${todayStr}"]`);
        if (todayCell) {
          const offsetLeft = todayCell.offsetLeft - wrapper.clientWidth / 2;
          wrapper.scrollTo({ left: Math.max(0, offsetLeft), behavior: 'smooth' });
        } else {
          wrapper.scrollTo({ left: wrapper.scrollWidth, behavior: 'smooth' });
        }
      }, 60);
    } else if (wrapper) {
      wrapper.scrollLeft = previousScrollLeft;
    }
  }

  getHeatmapCellClass(percentage, count, isFuture, isSelected, isAyyamulBidh, isIslamicEvent) {
    let level = 'level-0';
    if (!isFuture && count > 0) {
      if (percentage <= 25) level = 'level-1';
      else if (percentage <= 50) level = 'level-2';
      else if (percentage <= 75) level = 'level-3';
      else level = 'level-4';
    }
    return `heatmap-cell ${level} ${isSelected ? 'is-selected' : ''} ${isAyyamulBidh ? 'is-ayyamul-bidh' : ''} ${isIslamicEvent ? 'is-islamic-event' : ''}`;
  }

  // Update one heatmap cell after a checklist change instead of rebuilding ~400 cells.
  updateHeatmapCell(dateStr) {
    const grid = document.getElementById('heatmapGrid');
    if (!grid) return;
    const cell = grid.querySelector(`.heatmap-cell[data-date="${dateStr}"]`);
    if (!cell) return;

    const todayStr = this.formatDate(new Date());
    const isFuture = dateStr > todayStr;
    const isToday = dateStr === todayStr;
    const isSelected = dateStr === this.state.selectedDate;
    const progress = this.calculateDailyProgress(dateStr);
    const count = isFuture ? 0 : progress.doneCount;
    const percentage = isFuture ? 0 : progress.percent;

    const hijri = this.getHijriDateParts(this.parseDate(dateStr));
    const isAyyamulBidh = (hijri.day === 13 || hijri.day === 14 || hijri.day === 15);
    const islamicEvent = this.getIslamicEvent(hijri.day, hijri.month);

    cell.className = this.getHeatmapCellClass(percentage, count, isFuture, isSelected, isAyyamulBidh, !!islamicEvent);
    cell.dataset.count = count;
    cell.dataset.percent = percentage;
    cell.dataset.hijriDay = hijri.day;

    let eventNote = '';
    if (islamicEvent) eventNote += ` • ✨ ${islamicEvent.name}`;
    if (isAyyamulBidh) eventNote += ` • Ayyamul Bidh (${hijri.day} ${hijri.monthName} H)`;

    cell.title = isFuture
      ? `${hijri.day} ${hijri.monthName} ${hijri.year} H (${dateStr}): Hari mendatang${eventNote}`
      : `${hijri.day} ${hijri.monthName} ${hijri.year} H (${dateStr}): ${count} amalan selesai (${percentage}%)${eventNote}`;
    cell.setAttribute('aria-label', cell.title);
    cell.style.borderColor = isToday ? 'var(--text-primary)' : '';
  }

  updateHeatmapSelection(previousDate, nextDate) {
    const grid = document.getElementById('heatmapGrid');
    if (!grid) return;
    if (previousDate) {
      grid.querySelector(`.heatmap-cell[data-date="${previousDate}"]`)?.classList.remove('is-selected');
    }
    if (nextDate) {
      grid.querySelector(`.heatmap-cell[data-date="${nextDate}"]`)?.classList.add('is-selected');
    }
  }

  // Change selected date without rebuilding the entire heatmap.
  setSelectedDate(dateStr) {
    if (!this.isValidDateKey(dateStr)) return;
    const previousDate = this.state.selectedDate;
    this.state.selectedDate = dateStr;
    this.renderChecklist();
    this.updateHeatmapSelection(previousDate, dateStr);
  }

  // Horizontal Drag-to-Scroll for smooth desktop & touch experience
  setupHeatmapScrollGestures() {
    const wrapper = document.getElementById('heatmapWrapper');
    if (!wrapper || wrapper.dataset.scrollGestureBound) return;
    wrapper.dataset.scrollGestureBound = 'true';

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    wrapper.addEventListener('mousedown', (e) => {
      isDown = true;
      wrapper.style.cursor = 'grabbing';
      startX = e.pageX - wrapper.offsetLeft;
      scrollLeft = wrapper.scrollLeft;
    });

    wrapper.addEventListener('mouseleave', () => {
      isDown = false;
      wrapper.style.cursor = 'grab';
    });

    wrapper.addEventListener('mouseup', () => {
      isDown = false;
      wrapper.style.cursor = 'grab';
    });

    wrapper.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - wrapper.offsetLeft;
      const walk = (x - startX) * 1.5;
      wrapper.scrollLeft = scrollLeft - walk;
    });
  }

  // ===================================================================
  // DAILY CHECKLIST RENDERING (7 SPECIALIZED CORE CATEGORIES)
  // ===================================================================
  renderChecklist() {
    const listEl = document.getElementById('todoList');
    listEl.innerHTML = '';

    const selectedDate = this.state.selectedDate;
    const todayStr = this.formatDate(new Date());
    const isToday = selectedDate === todayStr;

    // Update Header Date Text (Utamakan Hijriyah, Masehi di bawahnya miring non-bold lebih kecil 2 font)
    const dualDate = this.formatDualDate(selectedDate, true);
    document.getElementById('selectedDateText').textContent = dualDate.hijriHeading;
    const masehiEl = document.getElementById('selectedDateMasehi');
    if (masehiEl) {
      masehiEl.textContent = dualDate.masehiSub;
    }
    const todayTag = document.getElementById('isTodayTag');
    if (todayTag) {
      todayTag.style.display = isToday ? 'inline-block' : 'none';
    }

    // Synchronize inline calendar picker input
    const datePicker = document.getElementById('datePickerInput');
    datePicker.value = selectedDate;

    // Active category (Default: Shalat)
    const category = this.state.activeCategory || 'Shalat';

    // Toggle "Tambah Target Amalan Baru" button visibility:
    // User tidak bisa menambah atau mengurangi list di kategori shalat, tilawah, dan puasa
    const addTaskBar = document.querySelector('.add-task-bar');
    if (addTaskBar) {
      addTaskBar.style.display = (category === 'Shalat' || category === 'Tilawah' || category === 'Puasa') ? 'none' : 'block';
    }

    // Synchronize Tabs selection
    const tabs = document.querySelectorAll('#categoryTabs .tab-btn');
    tabs.forEach(tab => {
      const isActive = tab.dataset.category === category;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    const completedIds = new Set(this.state.history[selectedDate] || []);

    // ---------------------------------------------------------------
    // 1. KATEGORI PERTAMA: SHALAT (5 Fardhu + Pilihan + Rawatib + Sunnah)
    // ---------------------------------------------------------------
    if (category === 'Shalat') {
      let html = '';

      // 5 Shalat Fardhu cards (Tidak ada checklist pada judul nama shalat)
      PRAYERS_CONFIG.forEach(prayer => {
        const currentMode = this.getPrayerMode(prayer.id, selectedDate);

        html += `
          <div class="prayer-card" data-fardhu="${prayer.id}">
            <div class="prayer-card-header">
              <div class="prayer-name-group">
                <span class="prayer-badge">Fardhu</span>
                <span class="prayer-title">${this.escapeHtml(prayer.name)}</span>
              </div>
              <span class="prayer-desc">${this.escapeHtml(prayer.desc)}</span>
            </div>

            <div class="prayer-options-group">
              <div class="prayer-pill-options" role="radiogroup" aria-label="Pelaksanaan ${this.escapeHtml(prayer.name)}">
                <button type="button" class="prayer-pill ${currentMode === 'sendiri' ? 'active' : ''}" data-fardhu="${prayer.id}" data-mode="sendiri" role="radio" aria-checked="${currentMode === 'sendiri'}">
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                  <span>Sendiri</span>
                </button>
                <button type="button" class="prayer-pill ${currentMode === 'jamaah' ? 'active' : ''}" data-fardhu="${prayer.id}" data-mode="jamaah" role="radio" aria-checked="${currentMode === 'jamaah'}">
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                  <span>Jama'ah</span>
                </button>
                <button type="button" class="prayer-pill ${currentMode === 'tepat-waktu' ? 'active' : ''}" data-fardhu="${prayer.id}" data-mode="tepat-waktu" role="radio" aria-checked="${currentMode === 'tepat-waktu'}">
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  <span>Jama'ah Tepat Waktu</span>
                </button>
              </div>
            </div>
        `;

        // Checklist Shalat Sunnah Rawatib di dalam list shalat
        if (prayer.rawatib && prayer.rawatib.length > 0) {
          html += `
            <div class="prayer-rawatib-list">
          `;
          prayer.rawatib.forEach(r => {
            const isChecked = completedIds.has(r.id);
            html += `
              <div class="todo-item sub-todo-item ${isChecked ? 'checked' : ''}" data-task-id="${r.id}" tabindex="0" role="checkbox" aria-checked="${isChecked}">
                <div class="todo-left">
                  <div class="custom-checkbox" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div class="todo-content">
                    <span class="todo-title">${this.escapeHtml(r.title)}</span>
                    <span class="task-desc">${this.escapeHtml(r.desc)}</span>
                  </div>
                </div>
              </div>
            `;
          });
          html += `</div>`;
        }

        html += `</div>`;
      });

      // Di Bawah shalat wajib ada checklist shalat sunnah: Qiyamul Lail, Witir, Dhuha, Taubat
      html += `
        <div class="sunnah-divider-card">
          <div class="sunnah-divider-line"></div>
          <span class="sunnah-divider-text">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            Shalat Sunnah
          </span>
          <div class="sunnah-divider-line"></div>
        </div>
      `;

      SUNNAH_SHALAT_CONFIG.forEach(s => {
        const isChecked = completedIds.has(s.id);
        html += `
          <div class="todo-item ${isChecked ? 'checked' : ''}" data-task-id="${s.id}" tabindex="0" role="checkbox" aria-checked="${isChecked}">
            <div class="todo-left">
              <div class="custom-checkbox" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <div class="todo-content">
                <span class="todo-title">${this.escapeHtml(s.title)}</span>
                <span class="task-desc">${this.escapeHtml(s.desc)}</span>
              </div>
            </div>
          </div>
        `;
      });

      listEl.innerHTML = html;
      this.updateDailyProgress();
      return;
    }

    // ---------------------------------------------------------------
    // 2. KATEGORI KEDUA: TILAWAH (Mandiri & Bersama)
    // ---------------------------------------------------------------
    if (category === 'Tilawah') {
      const sheetsMandiri = this.getTilawahMandiriSheets(selectedDate);
      const sheetsBersama = this.getTilawahBersamaSheets(selectedDate);
      let html = `
        <div class="tilawah-container">
          <!-- Card 1: Tilawah Mandiri -->
          <div class="tilawah-card card-mandiri">
            <div class="tilawah-card-header">
              <div class="tilawah-type-badge badge-mandiri">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.3">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
                <span>TILAWAH MANDIRI</span>
              </div>
            </div>
            <div class="tilawah-single-row-card stepper-mandiri">
              <button type="button" class="tilawah-stepper-btn btn-stepper-minus" id="btnTilawahMandiriMinus" aria-label="Kurangi lembar mandiri" title="Kurangi 1 lembar">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </button>
              
              <div class="tilawah-input-center">
                <input type="number" id="tilawahMandiriInput" class="tilawah-number-input" min="0" max="604" value="${sheetsMandiri}" inputmode="numeric" placeholder="0" aria-label="Jumlah lembar tilawah mandiri" />
                <span class="tilawah-unit-label">LEMBAR</span>
              </div>

              <button type="button" class="tilawah-stepper-btn btn-stepper-plus" id="btnTilawahMandiriPlus" aria-label="Tambah lembar mandiri" title="Tambah 1 lembar">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </button>
            </div>
          </div>

          <!-- Card 2: Tilawah Bersama (Warna Berbeda Mengikuti Tema) -->
          <div class="tilawah-card card-bersama">
            <div class="tilawah-card-header">
              <div class="tilawah-type-badge badge-bersama">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.3">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
                <span>TILAWAH BERSAMA</span>
              </div>
            </div>
            <div class="tilawah-single-row-card stepper-bersama">
              <button type="button" class="tilawah-stepper-btn btn-stepper-minus" id="btnTilawahBersamaMinus" aria-label="Kurangi lembar bersama" title="Kurangi 1 lembar">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </button>
              
              <div class="tilawah-input-center">
                <input type="number" id="tilawahBersamaInput" class="tilawah-number-input" min="0" max="604" value="${sheetsBersama}" inputmode="numeric" placeholder="0" aria-label="Jumlah lembar tilawah bersama" />
                <span class="tilawah-unit-label">LEMBAR</span>
              </div>

              <button type="button" class="tilawah-stepper-btn btn-stepper-plus" id="btnTilawahBersamaPlus" aria-label="Tambah lembar bersama" title="Tambah 1 lembar">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </button>
            </div>
          </div>
        </div>
      `;

      listEl.innerHTML = html;
      this.updateDailyProgress();
      return;
    }

    // ---------------------------------------------------------------
    // 3. KATEGORI KETIGA: PUASA (Otomatis Senin, Kamis & Ayyamul Bidh 13, 14, 15 Hijriyah)
    // ---------------------------------------------------------------
    if (category === 'Puasa') {
      const selectedDateObj = this.parseDate(selectedDate);
      const dayOfWeek = selectedDateObj.getDay(); // 0: Ahad, 1: Senin, 2: Selasa, 3: Rabu, 4: Kamis, 5: Jumat, 6: Sabtu
      const hijri = this.getHijriDateParts(selectedDateObj);

      const isSenin = (dayOfWeek === 1);
      const isKamis = (dayOfWeek === 4);
      const isAyyamulBidh = (hijri.day === 13 || hijri.day === 14 || hijri.day === 15);
      const hasAutoPuasaToday = isSenin || isKamis || isAyyamulBidh;

      let html = '';

      if (hasAutoPuasaToday) {
        const autoReasons = [];
        if (isSenin) autoReasons.push('Hari Senin (Sunnah Mingguan)');
        if (isKamis) autoReasons.push('Hari Kamis (Sunnah Mingguan)');
        if (isAyyamulBidh) autoReasons.push(`Ayyamul Bidh (${hijri.day} ${hijri.monthName} H)`);

        html += `
          <div class="puasa-auto-banner">
            <div class="puasa-auto-badge">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              <span>Jadwal Puasa Otomatis Hari Ini</span>
            </div>
            <div class="puasa-auto-desc">
              Hari ini bertepatan dengan <strong>${this.escapeHtml(autoReasons.join(' & '))}</strong>. Disunnahkan berpuasa untuk mengharap ridha Allah Ta'ala.
            </div>
          </div>
        `;
      }

      // Sort: items scheduled for today float to the top
      const sortedPuasa = [...PUASA_CONFIG].sort((a, b) => {
        const aIsScheduled = (a.id === 'puasa-senin' && isSenin) ||
                             (a.id === 'puasa-kamis' && isKamis) ||
                             (a.id === 'puasa-ayyamul-bidh' && isAyyamulBidh);
        const bIsScheduled = (b.id === 'puasa-senin' && isSenin) ||
                             (b.id === 'puasa-kamis' && isKamis) ||
                             (b.id === 'puasa-ayyamul-bidh' && isAyyamulBidh);
        if (aIsScheduled && !bIsScheduled) return -1;
        if (!aIsScheduled && bIsScheduled) return 1;
        return 0;
      });

      html += '<div class="puasa-list-grid">';

      sortedPuasa.forEach(item => {
        const isChecked = completedIds.has(item.id);
        const isScheduledToday = (item.id === 'puasa-senin' && isSenin) ||
                                 (item.id === 'puasa-kamis' && isKamis) ||
                                 (item.id === 'puasa-ayyamul-bidh' && isAyyamulBidh);
        const escapedItemId = this.escapeHtml(item.id);
        const itemAriaLabel = [
          this.escapeHtml(item.title),
          isScheduledToday ? 'Jadwal Hari Ini' : '',
          this.escapeHtml(item.badge),
          this.escapeHtml(item.desc),
          isChecked ? 'Selesai' : 'Belum selesai'
        ].filter(Boolean).join(' ');

        html += `
          <div class="todo-item puasa-item ${isChecked ? 'checked' : ''} ${isScheduledToday ? 'is-scheduled-today' : ''}" data-task-id="${escapedItemId}" tabindex="0" role="checkbox" aria-checked="${isChecked}" aria-label="${itemAriaLabel}">
            <div class="todo-left">
              <div class="custom-checkbox" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <div class="todo-content">
                <div class="puasa-title-row">
                  <span class="todo-title">${this.escapeHtml(item.title)}</span>
                  ${isScheduledToday ? '<span class="puasa-today-badge">Jadwal Hari Ini</span>' : ''}
                  <span class="puasa-badge">${this.escapeHtml(item.badge)}</span>
                </div>
                <span class="task-desc">${this.escapeHtml(item.desc)}</span>
              </div>
            </div>
          </div>
        `;
      });

      html += '</div>';
      listEl.innerHTML = html;
      this.updateDailyProgress();
      return;
    }

    // ---------------------------------------------------------------
    // 3 - 7. KATEGORI: Dzikir, Sosial, Jasadiyah, Fikriyah, Berkarya & Lainnya
    // ---------------------------------------------------------------
    const filteredTasks = this.state.tasks.filter(t => t.category === category);

    if (filteredTasks.length === 0) {
      listEl.innerHTML = `
        <div style="text-align:center; padding: 24px 10px; color: var(--text-muted);">
          <p style="font-size: 0.85rem;">Tidak ada amalan pada kategori "${this.escapeHtml(category)}".</p>
        </div>
      `;
    } else {
      let html = '';
      filteredTasks.forEach(task => {
        const isChecked = completedIds.has(task.id);
        const escapedTitle = this.escapeHtml(task.title);
        const escapedCategory = this.escapeHtml(task.category);
        const escapedDesc = task.desc ? `<span class="task-desc">${this.escapeHtml(task.desc)}</span>` : '';
        const escapedTaskId = this.escapeHtml(task.id);
        const taskAriaLabel = [
          escapedTitle,
          this.escapeHtml(task.desc || ''),
          task.id === 'task-sosial-sedekah' ? 'Apresiasi Creator Fidyah Lain-lain Bangun GAZA Palestina' : '',
          escapedCategory,
          isChecked ? 'Selesai' : 'Belum selesai'
        ].filter(Boolean).join(' ');

        let extraButtonsHtml = '';
        if (task.id === 'task-sosial-sedekah') {
          extraButtonsHtml = `
            <div class="sedekah-action-buttons">
              <button type="button" class="btn-sedekah-action btn-qris" data-action="open-qris" title="Apresiasi Creator via QRIS">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="3" width="7" height="7"></rect>
                  <rect x="14" y="3" width="7" height="7"></rect>
                  <rect x="14" y="14" width="7" height="7"></rect>
                  <rect x="3" y="14" width="7" height="7"></rect>
                </svg>
                <span>Apresiasi Creator</span>
              </button>
              <a href="https://sedekah.id/campaigns/tunaikan-fidyah?ref=tatag-wara-95aw&amp;utm_source=mitra&amp;utm_medium=affiliate&amp;utm_campaign=tatag-wara-95aw" target="_blank" rel="noopener noreferrer" class="btn-sedekah-action btn-fidyah" title="Tunaikan Fidyah">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="6" width="18" height="14" rx="2"></rect>
                  <path d="M3 10h18"></path>
                  <path d="M16 15h2"></path>
                </svg>
                <span>Fidyah</span>
              </a>
              <a href="https://sedekah.id/?ref=tatag-wara-95aw&amp;utm_source=mitra&amp;utm_medium=affiliate&amp;utm_campaign=tatag-wara-95aw" target="_blank" rel="noopener noreferrer" class="btn-sedekah-action btn-lainnya" title="Donasi Lain-lain">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="5" cy="12" r="1.6"></circle>
                  <circle cx="12" cy="12" r="1.6"></circle>
                  <circle cx="19" cy="12" r="1.6"></circle>
                </svg>
                <span>Lain-lain</span>
              </a>
              <a href="https://sedekah.id/campaigns/dapurpalestina?ref=tatag-wara-95aw&amp;utm_source=mitra&amp;utm_medium=affiliate&amp;utm_campaign=tatag-wara-95aw" target="_blank" rel="noopener noreferrer" class="btn-sedekah-action btn-palestina" title="Donasi Dapur Umum Palestina">
                <span class="flag-icon">🇵🇸</span>
                <span>Bangun GAZA Palestina</span>
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            </div>
          `;
        }

        html += `
          <div class="todo-item ${isChecked ? 'checked' : ''} ${task.id === 'task-sosial-sedekah' ? 'todo-item-with-actions' : ''}" data-task-id="${escapedTaskId}" tabindex="0" role="checkbox" aria-checked="${isChecked}" aria-label="${taskAriaLabel}">
            <div class="todo-left">
              <div class="custom-checkbox" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <div class="todo-content">
                <span class="todo-title">${escapedTitle}</span>
                ${escapedDesc}
                ${extraButtonsHtml}
              </div>
            </div>
            <button class="btn-delete-task" title="Hapus Target" data-id="${escapedTaskId}" aria-label="Hapus amalan ${escapedTitle}">
              <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        `;
      });
      listEl.innerHTML = html;
    }

    this.updateDailyProgress();
  }

  updateDailyProgress() {
    const selectedDate = this.state.selectedDate;
    const progress = this.calculateDailyProgress(selectedDate);

    const statusEl = document.getElementById('dailyStatusText');
    const badgeEl = document.getElementById('dailyPercentBadge');
    const barEl = document.getElementById('dailyProgressBar');

    if (statusEl) statusEl.textContent = `${progress.doneCount} dari ${progress.totalCount} amalan selesai`;
    if (badgeEl) badgeEl.textContent = `${progress.percent}%`;
    if (barEl) barEl.style.width = `${progress.percent}%`;
  }

  // Toggle Amalan Checkbox (supports tasks, rawatib, sunnah, and tilawah)
  toggleTask(taskId, dateStr) {
    if (!this.state.history[dateStr]) {
      this.state.history[dateStr] = [];
    }

    const list = this.state.history[dateStr];
    const idx = list.indexOf(taskId);

    if (idx > -1) {
      list.splice(idx, 1);
    } else {
      list.push(taskId);
      const title = this.getTaskTitleById(taskId);
      this.showToast(`Alhamdulillah, "${title}" selesai!`);
    }

    this.clearProgressCache(dateStr);
    this.saveToStorage();
    this.renderChecklist();
    this.updateHeatmapCell(dateStr);
    this.updateStats();
  }

  // Add New Custom Task
  addTask(title, category, desc) {
    if (category === 'Shalat' || category === 'Tilawah' || category === 'Puasa') {
      this.showToast('Amalan kategori Shalat, Tilawah, dan Puasa adalah standar dan tidak dapat ditambah.', 'error');
      return;
    }
    const newTask = {
      id: `custom-task-${Date.now()}`,
      title,
      category,
      desc
    };
    this.state.tasks.push(newTask);
    this.clearProgressCache();
    this.saveToStorage();
    this.renderChecklist();
    this.renderHeatmap();
    this.updateStats();
    this.showToast('Target amalan baru berhasil ditambahkan!');
  }

  // Delete Task
  deleteTask(taskId) {
    const task = this.state.tasks.find(t => t.id === taskId);
    if (task && (task.category === 'Shalat' || task.category === 'Tilawah' || task.category === 'Puasa')) {
      this.showToast('Amalan kategori Shalat, Tilawah, dan Puasa tidak dapat dihapus.', 'error');
      return;
    }
    const title = task ? task.title : 'amalan ini';
    
    if (confirm(`Hapus target "${title}" dari daftar harian?`)) {
      this.state.tasks = this.state.tasks.filter(t => t.id !== taskId);
      Object.keys(this.state.history).forEach(date => {
        this.state.history[date] = this.state.history[date].filter(id => id !== taskId);
      });
      this.clearProgressCache();
      this.saveToStorage();
      this.renderChecklist();
      this.renderHeatmap();
      this.updateStats();
      this.showToast('Target amalan telah dihapus.');
    }
  }

  resetAllData() {
    if (confirm('PERINGATAN: Seluruh data catatan mutaba\'ah akan dihapus permanen dari browser ini. Lanjutkan?')) {
      // Putuskan Drive lebih dulu agar data kosong tidak langsung dipulihkan
      // kembali dari backup cloud oleh auto-sync.
      this.disconnectGoogleDrive({ notify: false });

      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(LEGACY_STORAGE_KEY);
      this.clearProgressCache();
      const now = new Date();
      this.state.firstUseDate = this.formatDate(new Date(now.getFullYear(), now.getMonth(), 1));
      this.state.profile = {
        name: 'Hamba Allah',
        handle: 'mutabaah_warrior',
        bio: "Assalamu'alaykum, halo calon member FIRDAUS. :-) [LANGSUNG PAKAI AJA] Jangan lupa lengkapi data diri.",
        status: 'Istiqomah',
        hasCustomAvatar: false,
        hasCustomCover: false,
        avatar: this.getThemeAvatarSvg('orange', 'light'),
        cover: this.getThemeCoverSvg('orange', 'light')
      };
      this.state.theme = { color: 'orange', mode: 'light' };
      this.state.themeUpdatedAt = 0;
      this.state.tasks = [...DEFAULT_TASKS];
      this.state.history = {};
      this.state.selectedDate = this.formatDate(now);
      this.state.activeCategory = 'Shalat';
      this.saveToStorage({ skipSync: true });
      this.applyTheme('orange', 'light', { userInitiated: false, skipSync: true });
      this.renderProfile();
      this.renderHeatmap();
      this.renderChecklist();
      this.updateStats();
      this.closeModal('modalBackup');
      this.showToast('Data perangkat dihapus. Google Drive diputuskan; backup cloud tidak diubah.', 'success');
    }
  }

  // Handle Image Upload with Canvas Compression & Storage Guard
  handleImageUpload(file, type) {
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      this.showToast('Ukuran foto terlalu besar (maksimal 8MB).', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        // Optimized dimensions to save LocalStorage quota
        const maxDimension = type === 'cover' ? 600 : 200;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxDimension) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          }
        } else {
          if (height > maxDimension) {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Quality 0.72 provides great visual clarity while saving ~60-70% payload size
        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.72);

        if (type === 'cover') {
          this.state.profile.cover = compressedDataUrl;
          this.state.profile.hasCustomCover = true;
          this.showToast('Cover sampul berhasil diperbarui!');
        } else {
          this.state.profile.avatar = compressedDataUrl;
          this.state.profile.hasCustomAvatar = true;
          this.showToast('Foto profil berhasil diperbarui!');
        }

        this.saveToStorage();
        this.renderProfile();
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  // Day Detail Modal
  openDayDetail(dateStr) {
    const modal = document.getElementById('modalDayDetail');
    const title = document.getElementById('dayDetailTitle');
    const masehiEl = document.getElementById('dayDetailMasehi');
    const subtitle = document.getElementById('dayDetailSubtitle');
    const body = document.getElementById('dayDetailBody');

    const dual = this.formatDualDate(dateStr, false);
    title.textContent = dual.hijriHeading;
    if (masehiEl) {
      masehiEl.textContent = dual.masehiSub;
    }
    const targetDateObj = this.parseDate(dateStr);
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    const isFuture = targetDateObj > today;

    const completedSet = new Set(this.state.history[dateStr] || []);
    const progress = this.calculateDailyProgress(dateStr);

    subtitle.textContent = isFuture
      ? 'Hari mendatang (Belum ada amalan tercatat)'
      : `Tingkat Capaian: ${progress.percent}% (${progress.doneCount} amalan selesai)`;

    const hijri = this.getHijriDateParts(targetDateObj);
    const islamicEvent = this.getIslamicEvent(hijri.day, hijri.month);

    let listHtml = '';
    if (islamicEvent) {
      listHtml += `
        <div class="day-detail-event-card">
          <div class="day-detail-event-title">✨ ${this.escapeHtml(islamicEvent.name)}</div>
          <div class="day-detail-event-desc">${this.escapeHtml(islamicEvent.desc)}</div>
        </div>
      `;
    }

    listHtml += '<div class="day-detail-list">';

    // 1. Shalat Fardhu & Pelaksanaan
    listHtml += '<div class="day-detail-group-title">Shalat Fardhu:</div>';
    PRAYERS_CONFIG.forEach(p => {
      const mode = this.getPrayerMode(p.id, dateStr);
      let modeText = '— Belum dikerjakan';
      let isDone = false;
      if (mode === 'tepat-waktu') { modeText = '✓ Jama\'ah Tepat Waktu'; isDone = true; }
      else if (mode === 'jamaah') { modeText = '✓ Berjama\'ah'; isDone = true; }
      else if (mode === 'sendiri') { modeText = '✓ Sendiri'; isDone = true; }

      listHtml += `
        <div class="day-detail-row">
          <span>Shalat ${this.escapeHtml(p.name)}</span>
          <span style="font-weight:700; color: ${isDone ? 'var(--theme-primary)' : 'var(--text-muted)'};">
            ${modeText}
          </span>
        </div>
      `;
    });

    // 2. Shalat Sunnah Rawatib
    listHtml += '<div class="day-detail-group-title" style="margin-top:10px;">Shalat Sunnah Rawatib:</div>';
    PRAYERS_CONFIG.forEach(p => {
      p.rawatib.forEach(r => {
        const isDone = completedSet.has(r.id);
        listHtml += `
          <div class="day-detail-row">
            <span>${this.escapeHtml(r.title)}</span>
            <span style="font-weight:700; color: ${isDone ? 'var(--theme-primary)' : 'var(--text-muted)'};">
              ${isDone ? '✓ Selesai' : '— Belum'}
            </span>
          </div>
        `;
      });
    });

    // 3. Shalat Sunnah
    listHtml += '<div class="day-detail-group-title" style="margin-top:10px;">Shalat Sunnah:</div>';
    SUNNAH_SHALAT_CONFIG.forEach(s => {
      const isDone = completedSet.has(s.id);
      listHtml += `
        <div class="day-detail-row">
          <span>${this.escapeHtml(s.title)}</span>
          <span style="font-weight:700; color: ${isDone ? 'var(--theme-primary)' : 'var(--text-muted)'};">
            ${isDone ? '✓ Selesai' : '— Belum'}
          </span>
        </div>
      `;
    });

    // 4. Tilawah Al-Qur'an
    const tilawahSheets = this.getTilawahSheets(dateStr);
    if (tilawahSheets > 0) {
      listHtml += '<div class="day-detail-group-title" style="margin-top:10px;">Tilawah Al-Qur\'an:</div>';
      listHtml += `
        <div class="day-detail-row">
          <span>Tilawah: ${tilawahSheets} Lembar (${tilawahSheets * 2} Halaman)</span>
          <span style="font-weight:700; color: var(--theme-primary);">✓ Tercapai</span>
        </div>
      `;
    }

    // 5. Puasa
    const puasaDone = PUASA_CONFIG.filter(item => completedSet.has(item.id));
    if (puasaDone.length > 0) {
      listHtml += '<div class="day-detail-group-title" style="margin-top:10px;">Puasa:</div>';
      puasaDone.forEach(item => {
        listHtml += `
          <div class="day-detail-row">
            <span>${this.escapeHtml(item.title)}</span>
            <span style="font-weight:700; color: var(--theme-primary);">✓ Ditunaikan</span>
          </div>
        `;
      });
    }

    // 6. Target Amalan Lainnya
    listHtml += '<div class="day-detail-group-title" style="margin-top:10px;">Daftar Amalan Harian:</div>';
    this.state.tasks.forEach(t => {
      const isDone = completedSet.has(t.id);
      const escapedTaskTitle = this.escapeHtml(t.title);
      listHtml += `
        <div class="day-detail-row">
          <span>${escapedTaskTitle} <small style="color:var(--text-muted)">(${this.escapeHtml(t.category)})</small></span>
          <span style="font-weight:700; color: ${isDone ? 'var(--theme-primary)' : 'var(--text-muted)'};">
            ${isDone ? '✓ Selesai' : '— Belum'}
          </span>
        </div>
      `;
    });

    listHtml += '</div>';
    body.innerHTML = listHtml;

    const btnGo = document.getElementById('btnGoToDay');
    btnGo.textContent = isFuture ? 'Buka Tanggal Ini' : 'Buka & Edit Tanggal Ini';
    btnGo.onclick = () => {
      this.setSelectedDate(dateStr);
      this.closeModal('modalDayDetail');
      document.querySelector('.checklist-section').scrollIntoView({ behavior: 'smooth' });
    };

    this.openModal('modalDayDetail');
  }

  // Modal Control
  getFocusableElements(container) {
    return Array.from(container.querySelectorAll(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(el => el.offsetParent !== null || el === document.activeElement);
  }

  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    this._modalFocusStack.push(document.activeElement);
    modal.classList.add('open');
    document.body.classList.add('modal-open');

    const sheet = modal.querySelector('.modal-sheet') || modal;
    if (!sheet.hasAttribute('tabindex')) sheet.setAttribute('tabindex', '-1');

    // Move focus into the dialog so keyboard and screen-reader users stay in it.
    requestAnimationFrame(() => {
      if (!modal.classList.contains('open')) return;
      const focusable = this.getFocusableElements(modal);
      (focusable[0] || sheet).focus({ preventScroll: true });
    });
  }

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal || !modal.classList.contains('open')) return;

    modal.classList.remove('open');

    if (!document.querySelector('.modal-backdrop.open')) {
      document.body.classList.remove('modal-open');
    }

    const previousFocus = this._modalFocusStack.pop();
    if (previousFocus && typeof previousFocus.focus === 'function' && document.contains(previousFocus)) {
      previousFocus.focus({ preventScroll: true });
    }
  }

  trapModalFocus(e) {
    const activeModal = document.querySelector('.modal-backdrop.open');
    if (!activeModal || e.key !== 'Tab') return;

    const focusable = this.getFocusableElements(activeModal);
    if (focusable.length === 0) {
      e.preventDefault();
      (activeModal.querySelector('.modal-sheet') || activeModal).focus({ preventScroll: true });
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const current = document.activeElement;

    if (!activeModal.contains(current)) {
      e.preventDefault();
      first.focus({ preventScroll: true });
    } else if (e.shiftKey && current === first) {
      e.preventDefault();
      last.focus({ preventScroll: true });
    } else if (!e.shiftKey && current === last) {
      e.preventDefault();
      first.focus({ preventScroll: true });
    }
  }

  // Toast Notification (Wrapped High-Contrast Notification Card)
  showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'polite');
    toast.innerHTML = `
      <div class="toast-wrapper">
        <div class="toast-icon-box" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <div class="toast-content">
          <span class="toast-message">${this.escapeHtml(message)}</span>
        </div>
      </div>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-20px) scale(0.95)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 320);
    }, 2800);
  }

  // ===================================================================
  // PWA SHORTCUT / INSTALL BANNER (7-Detik Auto-Close)
  // ===================================================================
  // Deteksi komprehensif apakah aplikasi dibuka dari icon/shortcut yang telah di-install
  isInstalledApp() {
    // 1. Cek parameter URL dari manifest start_url (?source=pwa atau homescreen)
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('source') === 'pwa' || urlParams.get('utm_source') === 'homescreen') {
      return true;
    }

    // 2. Cek display-mode standar W3C (standalone, fullscreen, minimal-ui, window-controls-overlay)
    const displayModes = ['standalone', 'fullscreen', 'minimal-ui', 'window-controls-overlay'];
    for (const mode of displayModes) {
      if (window.matchMedia && window.matchMedia(`(display-mode: ${mode})`).matches) {
        return true;
      }
    }

    // 3. Cek iOS Safari Standalone Web App
    if (window.navigator && window.navigator.standalone === true) {
      return true;
    }

    // 4. Cek Android Trusted Web Activity (TWA)
    if (document.referrer && document.referrer.startsWith('android-app://')) {
      return true;
    }

    // 5. Cek flag status instalasi lokal yang tersimpan
    try {
      if (localStorage.getItem('mutabaah_pwa_installed') === 'true') {
        return true;
      }
    } catch (e) {}

    return false;
  }

  initPwaInstallPrompt() {
    // Jika aplikasi dibuka dari icon / shortcut yang telah di-install di HP atau Laptop, jangan tampilkan banner
    if (this.isInstalledApp()) {
      const banner = document.getElementById('pwaInstallBanner');
      if (banner) {
        banner.classList.add('hidden');
        banner.classList.remove('show');
      }
      return;
    }

    const btnInstall = document.getElementById('btnPwaInstall');
    const btnClose = document.getElementById('btnPwaClose');

    if (btnInstall) {
      btnInstall.addEventListener('click', () => this.handlePwaInstall());
    }

    if (btnClose) {
      btnClose.addEventListener('click', () => this.closePwaInstallBanner());
    }

    // Munculkan prompt jika belum terpasang dari icon, setelah jeda 700ms
    setTimeout(() => {
      this.showPwaInstallBanner();
    }, 700);
  }

  showPwaInstallBanner() {
    // Pengaman ganda: Jangan pernah muncul jika dibuka dari icon yang telah di-install
    if (this.isInstalledApp()) {
      this.closePwaInstallBanner();
      return;
    }

    const banner = document.getElementById('pwaInstallBanner');
    if (!banner) return;

    banner.classList.remove('hidden');
    void banner.offsetWidth; // Force reflow
    banner.classList.add('show');

    const badge = document.getElementById('pwaTimerBadge');
    const fill = document.getElementById('pwaTimerFill');

    if (fill) {
      fill.style.transition = 'none';
      fill.style.width = '100%';
      void fill.offsetWidth;
      fill.style.transition = 'width 7s linear';
      fill.style.width = '0%';
    }

    let seconds = 7;
    if (badge) badge.textContent = `${seconds}s`;

    if (this._pwaInterval) clearInterval(this._pwaInterval);
    this._pwaInterval = setInterval(() => {
      seconds--;
      if (badge) badge.textContent = `${seconds}s`;
      if (seconds <= 0) {
        this.closePwaInstallBanner();
      }
    }, 1000);
  }

  closePwaInstallBanner() {
    if (this._pwaInterval) {
      clearInterval(this._pwaInterval);
      this._pwaInterval = null;
    }
    const banner = document.getElementById('pwaInstallBanner');
    if (banner) {
      banner.classList.remove('show');
      setTimeout(() => {
        banner.classList.add('hidden');
      }, 360);
    }
  }

  async handlePwaInstall() {
    if (this._pwaInterval) {
      clearInterval(this._pwaInterval);
      this._pwaInterval = null;
    }

    if (window.deferredInstallPrompt) {
      window.deferredInstallPrompt.prompt();
      try {
        const choice = await window.deferredInstallPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          try {
            localStorage.setItem('mutabaah_pwa_installed', 'true');
          } catch (e) {}
          this.showToast('Alhamdulillah, aplikasi berhasil dipasang di layar Anda! 🎉');
        }
      } catch (err) {
        console.error('Install prompt choice error:', err);
      }
      window.deferredInstallPrompt = null;
      this.closePwaInstallBanner();
    } else {
      // Panduan jika browser belum/tidak mendukung prompt otomatis
      const isIos = /iphone|ipad|ipod/.test(navigator.userAgent.toLowerCase());
      if (isIos) {
        this.showToast('📱 iPhone/iPad: Ketuk ikon Bagikan ⎋ di Safari, lalu pilih "Tambah ke Layar Utama".');
      } else {
        this.showToast('💡 Buka menu browser (titik 3 di kanan atas), lalu klik "Pasang Aplikasi" / "Install".');
      }
      this.closePwaInstallBanner();
    }
  }

  // ===================================================================
  // GOOGLE DRIVE CLOUD SYNC ENGINE (Bring Your Own Storage)
  // ===================================================================
  initGoogleDriveSync() {
    this.gdrive = {
      isConnected: false,
      userEmail: '',
      userName: '',
      lastSync: null,
      token: null, // access token is kept in memory only
      tokenExpiresAt: 0
    };

    // Load non-sensitive configuration from localStorage.
    try {
      const savedConfig = localStorage.getItem(GDRIVE_CONFIG_KEY);
      if (savedConfig) {
        const parsed = JSON.parse(savedConfig) || {};
        this.gdrive = {
          ...this.gdrive,
          isConnected: parsed.isConnected === true,
          userEmail: typeof parsed.userEmail === 'string' ? parsed.userEmail : '',
          userName: typeof parsed.userName === 'string' ? parsed.userName : '',
          lastSync: Number.isFinite(Number(parsed.lastSync)) ? Number(parsed.lastSync) : null
        };

        // Migration: older versions persisted the OAuth access token. Remove it.
        if (parsed.token !== undefined || parsed.tokenExpiresAt !== undefined) {
          this.saveGdriveConfig();
        }
      }
    } catch (e) {
      console.warn('Gdrive config parse error:', e);
    }

    // Bind UI element events
    document.getElementById('btnGdriveConnect')?.addEventListener('click', () => {
      this.connectGoogleDrive();
    });

    document.getElementById('btnGdriveSyncNow')?.addEventListener('click', () => {
      this.syncGoogleDrive(true);
    });

    document.getElementById('btnGdriveDisconnect')?.addEventListener('click', () => {
      this.disconnectGoogleDrive();
    });

    this.updateGdriveUI();

    // Token tidak lagi disimpan, jadi coba pulihkan sesi secara silent saat app dibuka.
    if (this.gdrive.isConnected) {
      setTimeout(() => {
        this.restoreGoogleDriveSession();
      }, 1500);
    }
  }

  getGoogleClientId() {
    return localStorage.getItem('mutabaah_gdrive_client_id') || '1080393938692-96ap2j35ouiran6ipglof5n2vuhf7vmc.apps.googleusercontent.com';
  }

  saveGdriveConfig() {
    try {
      // Never persist access tokens. They are short-lived and readable by XSS.
      localStorage.setItem(GDRIVE_CONFIG_KEY, JSON.stringify({
        isConnected: this.gdrive.isConnected,
        userEmail: this.gdrive.userEmail,
        userName: this.gdrive.userName,
        lastSync: this.gdrive.lastSync
      }));
    } catch (e) {
      console.error('Save gdrive config error:', e);
    }
  }

  updateGdriveUI() {
    const badge = document.getElementById('gdriveStatusBadge');
    const connectedView = document.getElementById('gdriveConnectedView');
    const emailEl = document.getElementById('gdriveEmail');
    const syncTimeEl = document.getElementById('gdriveSyncTime');
    const avatarEl = document.getElementById('gdriveAvatarPlaceholder');

    if (this.gdrive.isConnected) {
      if (badge) {
        badge.textContent = '🟢 Tersambung';
        badge.className = 'gdrive-badge badge-on';
      }
      if (connectedView) connectedView.classList.remove('hidden');

      if (emailEl) emailEl.textContent = this.gdrive.userEmail || 'Akun Google Terhubung';
      if (avatarEl) {
        const initial = (this.gdrive.userName || this.gdrive.userEmail || 'G').charAt(0).toUpperCase();
        avatarEl.textContent = initial;
      }
      if (syncTimeEl) {
        if (this.gdrive.lastSync) {
          const dt = new Date(this.gdrive.lastSync);
          const timeStr = `${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
          syncTimeEl.textContent = `Terakhir sinkron: Hari ini ${timeStr}`;
        } else {
          syncTimeEl.textContent = 'Terakhir sinkron: Belum pernah';
        }
      }
    } else {
      if (badge) {
        badge.textContent = 'Belum Terhubung';
        badge.className = 'gdrive-badge badge-off';
      }
      if (connectedView) connectedView.classList.add('hidden');
    }
  }

  requestGoogleToken(promptMode = '') {
    return new Promise((resolve, reject) => {
      const clientId = this.getGoogleClientId();
      if (!clientId) {
        reject(new Error('Google OAuth Client ID belum dikonfigurasi.'));
        return;
      }
      if (!window.google || !window.google.accounts || !window.google.accounts.oauth2) {
        reject(new Error('Modul Google Identity belum siap. Coba beberapa saat lagi.'));
        return;
      }

      let settled = false;
      const finish = (fn, value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timeoutId);
        fn(value);
      };

      const timeoutId = setTimeout(() => {
        finish(reject, new Error('Waktu otorisasi Google habis. Silakan coba lagi.'));
      }, 60000);

      try {
        const tokenClient = google.accounts.oauth2.initTokenClient({
          client_id: clientId,
          scope: GDRIVE_SCOPE,
          callback: (tokenResponse) => {
            if (tokenResponse.error) {
              const detail = tokenResponse.error_description || tokenResponse.error;
              if (tokenResponse.error === 'access_denied') {
                finish(reject, new Error('Akses ditolak. Tambahkan akun Anda di "Test users" Google Cloud Console atau publikasikan consent screen.'));
              } else {
                finish(reject, new Error(`Gagal otorisasi Google: ${detail}`));
              }
              return;
            }

            this.gdrive.token = tokenResponse.access_token;
            const expiresIn = parseInt(tokenResponse.expires_in, 10) || 3600;
            this.gdrive.tokenExpiresAt = Date.now() + (expiresIn * 1000);
            finish(resolve, tokenResponse.access_token);
          }
        });

        tokenClient.requestAccessToken(promptMode ? { prompt: promptMode } : {});
      } catch (err) {
        finish(reject, err);
      }
    });
  }

  async ensureGdriveToken(options = {}) {
    const interactive = options.interactive === true;

    if (this.gdrive.token && this.gdrive.tokenExpiresAt - Date.now() > 60000) {
      return true;
    }
    if (!this.gdrive.isConnected && !interactive) {
      return false;
    }
    if (this._gdriveTokenPromise) {
      return this._gdriveTokenPromise;
    }

    this._gdriveTokenPromise = (async () => {
      try {
        await this.requestGoogleToken(interactive ? 'consent' : '');
        this.gdrive.isConnected = true;
        this._gdriveAuthNotified = false;
        this.saveGdriveConfig();
        this.updateGdriveUI();
        return true;
      } catch (err) {
        if (interactive) {
          this.showToast(err.message || 'Gagal otorisasi Google.', 'error');
        } else {
          this.markGdriveDisconnected('Sesi Google Drive berakhir. Hubungkan kembali untuk melanjutkan sinkronisasi.');
        }
        return false;
      } finally {
        this._gdriveTokenPromise = null;
      }
    })();

    return this._gdriveTokenPromise;
  }

  markGdriveDisconnected(message = '') {
    this.gdrive.isConnected = false;
    this.gdrive.token = null;
    this.gdrive.tokenExpiresAt = 0;
    this.saveGdriveConfig();
    this.updateGdriveUI();

    if (message && !this._gdriveAuthNotified) {
      this._gdriveAuthNotified = true;
      this.showToast(message, 'error');
    }
  }

  async fetchGoogleUserInfo() {
    if (!this.gdrive.token) return;
    const userRes = await fetch('https://www.googleapis.com/drive/v3/about?fields=user', {
      headers: { Authorization: `Bearer ${this.gdrive.token}` }
    });
    if (userRes.status === 401) {
      this.markGdriveDisconnected('Sesi Google Drive berakhir. Hubungkan kembali untuk melanjutkan sinkronisasi.');
      return;
    }
    if (!userRes.ok) return;

    const userData = await userRes.json();
    if (userData.user) {
      this.gdrive.userEmail = userData.user.emailAddress || '';
      this.gdrive.userName = userData.user.displayName || '';
      this.saveGdriveConfig();
      this.updateGdriveUI();
    }
  }

  async restoreGoogleDriveSession() {
    if (!this.gdrive.isConnected) return;
    const restored = await this.ensureGdriveToken({ interactive: false });
    if (!restored) return;

    try {
      if (!this.gdrive.userEmail) {
        await this.fetchGoogleUserInfo();
      }
      await this.syncGoogleDrive(false);
    } catch (e) {
      console.warn('Restore Google Drive session note:', e);
    }
  }

  async connectGoogleDrive() {
    if (this.gdrive.isConnected && this.gdrive.userEmail) {
      const confirmSwitch = confirm(`Google Drive saat ini terhubung dengan:\n${this.gdrive.userEmail}\n\nIngin menghubungkan ulang atau mengganti akun Google?`);
      if (!confirmSwitch) return;
    }

    const connected = await this.ensureGdriveToken({ interactive: true });
    if (!connected) return;

    try {
      await this.fetchGoogleUserInfo();
    } catch (e) {
      console.log('Note: User info fetch skipped', e);
    }

    this._gdriveAuthNotified = false;
    this.saveGdriveConfig();
    this.updateGdriveUI();
    this.showToast('Google Drive berhasil terhubung! Memulai sinkronisasi awal...');
    await this.syncGoogleDrive(true);
  }

  async syncGoogleDrive(isManual = false) {
    if (!this.gdrive || !this.gdrive.isConnected) {
      if (isManual) {
        this.showToast('Silakan klik Hubungkan terlebih dahulu untuk menyambungkan Google Drive.', 'info');
      }
      return;
    }

    const syncBtn = document.getElementById('btnGdriveSyncNow');
    if (syncBtn && isManual) {
      syncBtn.disabled = true;
      syncBtn.style.opacity = '0.6';
    }

    try {
      const hasToken = await this.ensureGdriveToken({ interactive: isManual });
      if (!hasToken) return;

      const token = this.gdrive.token;

      // 1. Search existing file in appDataFolder
      const searchUrl = `https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q=name='${encodeURIComponent(GDRIVE_SYNC_FILE)}'&fields=files(id,name,modifiedTime)`;
      const searchRes = await fetch(searchUrl, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!searchRes.ok) {
        if (searchRes.status === 401) {
          this.markGdriveDisconnected('Sesi Google Drive berakhir. Hubungkan kembali untuk melanjutkan sinkronisasi.');
          throw new Error('Sesi Google Drive telah berakhir. Silakan hubungkan kembali.');
        }
        throw new Error(`Gagal membaca Google Drive (HTTP ${searchRes.status})`);
      }

      const searchData = await searchRes.json();
      const existingFile = searchData.files && searchData.files.length > 0 ? searchData.files[0] : null;

      let remotePayload = null;
      if (existingFile) {
        // 2. Read remote content
        const readRes = await fetch(`https://www.googleapis.com/drive/v3/files/${existingFile.id}?alt=media`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (readRes.status === 401) {
          this.markGdriveDisconnected('Sesi Google Drive berakhir. Hubungkan kembali untuk melanjutkan sinkronisasi.');
          throw new Error('Sesi Google Drive telah berakhir. Silakan hubungkan kembali.');
        }
        if (!readRes.ok) {
          throw new Error(`Gagal membaca file sinkronisasi (HTTP ${readRes.status})`);
        }

        try {
          remotePayload = await readRes.json();
        } catch (e) {
          throw new Error('File sinkronisasi di Google Drive rusak (JSON tidak valid). Sinkronisasi dihentikan agar data tidak tertimpa.');
        }

        if (remotePayload) {
          const validation = this.validateBackupSchema(remotePayload);
          if (!validation.valid) {
            throw new Error(`Data Google Drive ditolak: ${validation.message}`);
          }
        }
      }

      // 3. Smart Merge if remote content exists
      if (remotePayload) {
        this.state.history = this.smartMergeHistory(this.state.history, remotePayload.history || {});
        this.state.tasks = this.smartMergeTasks(this.state.tasks, remotePayload.tasks || []);
        this.state.profile = this.smartMergeProfile(this.state.profile, remotePayload.profile || {});
        this.state.firstUseDate = this.mergeFirstUseDate(this.state.firstUseDate, remotePayload.firstUseDate);
        this.mergeRemoteTheme(remotePayload.theme, remotePayload.themeUpdatedAt);
        this.clearProgressCache();

        // Persist with the canonical app schema (never raw state objects).
        this.saveToStorage({ skipSync: true });

        this.renderProfile();
        this.renderHeatmap();
        this.renderChecklist();
        this.updateStats();
      }

      const payloadToUpload = {
        version: '2.0',
        updatedAt: new Date().toISOString(),
        firstUseDate: this.state.firstUseDate,
        profile: this.state.profile,
        theme: this.state.theme,
        themeUpdatedAt: this.state.themeUpdatedAt || 0,
        tasks: this.state.tasks,
        history: this.state.history
      };

      // 4. Save back to Google Drive
      if (existingFile) {
        const updateRes = await fetch(`https://www.googleapis.com/upload/drive/v3/files/${existingFile.id}?uploadType=media`, {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payloadToUpload)
        });
        if (updateRes.status === 401) {
          this.markGdriveDisconnected('Sesi Google Drive berakhir. Hubungkan kembali untuk melanjutkan sinkronisasi.');
          throw new Error('Sesi Google Drive telah berakhir. Silakan hubungkan kembali.');
        }
        if (!updateRes.ok) {
          throw new Error(`Gagal memperbarui file di Google Drive (HTTP ${updateRes.status})`);
        }
      } else {
        const boundary = '-------mutabaah' + Math.random().toString(36).substring(2);
        const delimiter = "\r\n--" + boundary + "\r\n";
        const closeDelimiter = "\r\n--" + boundary + "--";

        const multipartBody =
          delimiter +
          'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
          JSON.stringify({ name: GDRIVE_SYNC_FILE, parents: ['appDataFolder'] }) +
          delimiter +
          'Content-Type: application/json\r\n\r\n' +
          JSON.stringify(payloadToUpload) +
          closeDelimiter;

        const createRes = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': `multipart/related; boundary=${boundary}`
          },
          body: multipartBody
        });
        if (createRes.status === 401) {
          this.markGdriveDisconnected('Sesi Google Drive berakhir. Hubungkan kembali untuk melanjutkan sinkronisasi.');
          throw new Error('Sesi Google Drive telah berakhir. Silakan hubungkan kembali.');
        }
        if (!createRes.ok) {
          throw new Error(`Gagal membuat file di Google Drive (HTTP ${createRes.status})`);
        }
      }

      // 5. Success status
      this.gdrive.lastSync = Date.now();
      this.saveGdriveConfig();
      this.updateGdriveUI();

      if (isManual) {
        this.showToast('Alhamdulillah, sinkronisasi Google Drive berhasil! ☁️');
      }
    } catch (err) {
      console.error('Google Drive Sync Error:', err);
      // Notify for manual syncs and for integrity problems that stop auto-sync.
      if (isManual || /ditolak|rusak|berakhir/i.test(err.message || '')) {
        this.showToast(err.message || 'Gagal menyinkronkan ke Google Drive', 'error');
      }
    } finally {
      if (syncBtn && isManual) {
        syncBtn.disabled = false;
        syncBtn.style.opacity = '1';
      }
    }
  }

  triggerDebouncedGdriveSync() {
    if (!this.gdrive || !this.gdrive.isConnected) return;

    if (this._gdriveDebounceTimer) {
      clearTimeout(this._gdriveDebounceTimer);
    }

    this._gdriveDebounceTimer = setTimeout(() => {
      this.syncGoogleDrive(false);
    }, 3500);
  }

  mergeFirstUseDate(localDate, remoteDate) {
    const localValid = this.isValidDateKey(localDate);
    const remoteValid = this.isValidDateKey(remoteDate);
    if (localValid && remoteValid) return localDate <= remoteDate ? localDate : remoteDate;
    if (localValid) return localDate;
    if (remoteValid) return remoteDate;
    return this.state.firstUseDate;
  }

  mergeRemoteTheme(remoteTheme, remoteUpdatedAt) {
    if (!remoteTheme || typeof remoteTheme !== 'object' || Array.isArray(remoteTheme)) return;
    const remoteMode = LEGACY_THEME_MODES[remoteTheme.mode] || remoteTheme.mode;
    if (!OPEN_COLOR_PALETTES[remoteTheme.color] || !ALLOWED_THEME_MODES.includes(remoteMode)) return;

    const localUpdated = Number(this.state.themeUpdatedAt) || 0;
    const remoteUpdated = Number(remoteUpdatedAt) || 0;
    const localIsDefault = this.state.theme.color === 'orange' && this.state.theme.mode === 'light';

    // New devices (timestamp 0) inherit the cloud theme; a deliberate local
    // theme change is newer and therefore wins.
    const shouldAdopt = remoteUpdated > localUpdated ||
      (remoteUpdated === 0 && localUpdated === 0 && localIsDefault);

    if (!shouldAdopt) return;

    this.state.themeUpdatedAt = remoteUpdated;
    this.applyTheme(remoteTheme.color, remoteMode, { userInitiated: false, skipSync: true });
  }

  disconnectGoogleDrive(options = {}) {
    if (this.gdrive && this.gdrive.token && window.google?.accounts?.oauth2?.revoke) {
      try {
        google.accounts.oauth2.revoke(this.gdrive.token, () => {});
      } catch (e) {}
    }

    if (this.gdrive) {
      this.gdrive.isConnected = false;
      this.gdrive.token = null;
      this.gdrive.tokenExpiresAt = 0;
      this.gdrive.userEmail = '';
      this.gdrive.userName = '';
      this.saveGdriveConfig();
      this.updateGdriveUI();
    }
    this._gdriveAuthNotified = false;

    if (options.notify !== false) {
      this.showToast('Koneksi Google Drive telah diputuskan.');
    }
  }

  // ===================================================================
  // SMART MERGE UTILITIES (Lossless Multi-Device Conflict Resolution)
  // ===================================================================
  smartMergeHistory(localHist = {}, remoteHist = {}) {
    const merged = { ...localHist };
    for (const dateKey of Object.keys(remoteHist)) {
      if (!merged[dateKey]) {
        merged[dateKey] = [...remoteHist[dateKey]];
      } else {
        const localList = merged[dateKey] || [];
        const remoteList = remoteHist[dateKey] || [];
        const set = new Set([...localList, ...remoteList]);

        // Fardhu mode resolution: pilih level tertinggi (tepat-waktu > jamaah > sendiri)
        const fardhus = ['subuh', 'zuhur', 'ashar', 'maghrib', 'isya'];
        fardhus.forEach(pId => {
          const lMode = this.getPrayerModeFromList(pId, localList);
          const rMode = this.getPrayerModeFromList(pId, remoteList);
          const bestMode = this.getBetterPrayerMode(lMode, rMode);

          set.delete(`fardhu-${pId}-sendiri`);
          set.delete(`fardhu-${pId}-jamaah`);
          set.delete(`fardhu-${pId}-tepat-waktu`);

          if (bestMode) {
            set.add(`fardhu-${pId}-${bestMode}`);
          }
        });

        // Tilawah sheet count resolution: ambil nilai terbesar untuk Mandiri & Bersama
        const lMandiri = this.getTilawahMandiriSheetsFromList(localList);
        const rMandiri = this.getTilawahMandiriSheetsFromList(remoteList);
        const maxMandiri = Math.max(lMandiri, rMandiri);

        const lBersama = this.getTilawahBersamaSheetsFromList(localList);
        const rBersama = this.getTilawahBersamaSheetsFromList(remoteList);
        const maxBersama = Math.max(lBersama, rBersama);

        for (const item of Array.from(set)) {
          if (typeof item === 'string' && (item.startsWith('tilawah-mandiri-') || item.startsWith('tilawah-bersama-') || item.startsWith('tilawah-lembar-'))) {
            set.delete(item);
          }
        }
        if (maxMandiri > 0) {
          set.add(`tilawah-mandiri-${maxMandiri}`);
        }
        if (maxBersama > 0) {
          set.add(`tilawah-bersama-${maxBersama}`);
        }

        merged[dateKey] = Array.from(set);
      }
    }
    return merged;
  }

  getPrayerModeFromList(pId, list = []) {
    if (list.includes(`fardhu-${pId}-tepat-waktu`)) return 'tepat-waktu';
    if (list.includes(`fardhu-${pId}-jamaah`)) return 'jamaah';
    if (list.includes(`fardhu-${pId}-sendiri`)) return 'sendiri';
    return null;
  }

  getBetterPrayerMode(m1, m2) {
    const rank = { 'tepat-waktu': 3, 'jamaah': 2, 'sendiri': 1 };
    const r1 = rank[m1] || 0;
    const r2 = rank[m2] || 0;
    if (r1 === 0 && r2 === 0) return null;
    return r1 >= r2 ? m1 : m2;
  }

  getTilawahMandiriSheetsFromList(list = []) {
    for (const item of list) {
      if (typeof item === 'string' && item.startsWith('tilawah-mandiri-')) {
        const num = parseInt(item.replace('tilawah-mandiri-', ''), 10);
        if (!isNaN(num)) return num;
      }
      if (typeof item === 'string' && item.startsWith('tilawah-lembar-')) {
        const num = parseInt(item.replace('tilawah-lembar-', ''), 10);
        if (!isNaN(num)) return num;
      }
    }
    return 0;
  }

  getTilawahBersamaSheetsFromList(list = []) {
    for (const item of list) {
      if (typeof item === 'string' && item.startsWith('tilawah-bersama-')) {
        const num = parseInt(item.replace('tilawah-bersama-', ''), 10);
        if (!isNaN(num)) return num;
      }
    }
    return 0;
  }



  smartMergeTasks(localTasks = [], remoteTasks = []) {
    const taskMap = new Map();
    localTasks.forEach(t => taskMap.set(t.id, t));
    remoteTasks.forEach(t => {
      if (!taskMap.has(t.id)) {
        taskMap.set(t.id, t);
      }
    });
    return Array.from(taskMap.values());
  }

  smartMergeProfile(localProf = {}, remoteProf = {}) {
    const merged = { ...localProf };
    if (remoteProf.name && remoteProf.name !== 'Hamba Allah') {
      merged.name = remoteProf.name;
    }
    if (remoteProf.handle && remoteProf.handle !== 'mutabaah_warrior') {
      merged.handle = remoteProf.handle;
    }
    if (remoteProf.bio && (!merged.bio || merged.bio.includes('halo calon member FIRDAUS'))) {
      merged.bio = remoteProf.bio;
    }
    if (remoteProf.status) {
      merged.status = remoteProf.status;
    }
    if (remoteProf.hasCustomAvatar && remoteProf.avatar) {
      merged.hasCustomAvatar = true;
      merged.avatar = remoteProf.avatar;
    }
    if (remoteProf.hasCustomCover && remoteProf.cover) {
      merged.hasCustomCover = true;
      merged.cover = remoteProf.cover;
    }
    return merged;
  }

  // ===================================================================
  // REVIEW JUJUR 7 HARI (Rangkuman & Narasi Penuh Hikmah Tanpa Menggurui)
  // ===================================================================
  openReviewJujurModal() {
    const today = new Date();
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      days.push(d);
    }

    const startDateStr = this.formatDate(days[0]);
    const endDateStr = this.formatDate(days[6]);

    // Subtitle rentang tanggal (Utamakan Hijriyah, Masehi di bawahnya miring non-bold lebih kecil)
    const subtitleEl = document.getElementById('reviewJujurSubtitle');
    if (subtitleEl) {
      const startHijri = this.getHijriDateParts(days[0]);
      const endHijri = this.getHijriDateParts(days[6]);
      const monthNamesMasehi = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
      const startMasehi = `${days[0].getDate()} ${monthNamesMasehi[days[0].getMonth()]}`;
      const endMasehi = `${days[6].getDate()} ${monthNamesMasehi[days[6].getMonth()]} ${days[6].getFullYear()} M`;

      subtitleEl.innerHTML = `
        <span class="review-hijri-range">${startHijri.day} ${startHijri.monthName} – ${endHijri.day} ${endHijri.monthName} ${endHijri.year} H</span>
        <span class="date-masehi-sub">${startMasehi} – ${endMasehi}</span>
      `;
    }

    let totalPercentSum = 0;
    let totalAmalanDone = 0;
    let fardhuTepatWaktu = 0;
    let fardhuJamaah = 0;
    let fardhuSendiri = 0;
    let totalFardhu = 0;
    let rawatibCount = 0;
    let sunnahCount = 0;
    let tilawahCount = 0;
    let tilawahSheetsTotal = 0;
    let puasaCount = 0;
    let dzikirCount = 0;
    let sosialCount = 0;
    let jasadiyahCount = 0;
    let fikriyahCount = 0;
    let berkaryaCount = 0;

    let bestDay = null;
    let bestDayPercent = -1;
    let daysWithActivity = 0;

    days.forEach(dateObj => {
      const dateKey = this.formatDate(dateObj);
      const list = this.state.history[dateKey] || [];
      const progress = this.calculateDailyProgress(dateKey);

      totalPercentSum += progress.percent;
      totalAmalanDone += progress.doneCount;

      if (progress.doneCount > 0) daysWithActivity++;

      if (progress.percent > bestDayPercent) {
        bestDayPercent = progress.percent;
        bestDay = dateKey;
      }

      // Hitung shalat fardhu
      ['subuh', 'zuhur', 'ashar', 'maghrib', 'isya'].forEach(pId => {
        const mode = this.getPrayerMode(pId, dateKey);
        if (mode === 'tepat-waktu') { fardhuTepatWaktu++; totalFardhu++; }
        else if (mode === 'jamaah') { fardhuJamaah++; totalFardhu++; }
        else if (mode === 'sendiri') { fardhuSendiri++; totalFardhu++; }
      });

      // Hitung tilawah sheets
      const sheetsToday = this.getTilawahSheets(dateKey);
      if (sheetsToday > 0) {
        tilawahCount++;
        tilawahSheetsTotal += sheetsToday;
      }

      // Hitung amalan lainnya & puasa
      list.forEach(id => {
        if (id.startsWith('puasa-')) puasaCount++;
        else if (id.startsWith('rawatib-')) rawatibCount++;
        else if (id.startsWith('sunnah-')) sunnahCount++;
        else if (id.startsWith('tilawah-')) {
          // already counted via getTilawahSheets
        } else {
          const task = this.state.tasks.find(t => t.id === id);
          if (task) {
            if (task.category === 'Dzikir') dzikirCount++;
            else if (task.category === 'Sosial') sosialCount++;
            else if (task.category === 'Jasadiyah') jasadiyahCount++;
            else if (task.category === 'Fikriyah') fikriyahCount++;
            else if (task.category === 'Berkarya') berkaryaCount++;
          }
        }
      });
    });

    const avgPercent = Math.round(totalPercentSum / 7);
    const userName = this.state.profile.name || 'Sahabat Fillah';

    const narrative = this.generateReviewNarrative({
      userName,
      avgPercent,
      totalAmalanDone,
      daysWithActivity,
      totalFardhu,
      fardhuTepatWaktu,
      fardhuJamaah,
      fardhuSendiri,
      rawatibCount,
      sunnahCount,
      tilawahCount,
      tilawahSheetsTotal,
      puasaCount,
      dzikirCount,
      sosialCount,
      jasadiyahCount,
      fikriyahCount,
      berkaryaCount,
      bestDay: bestDay ? this.formatDualDate(bestDay).hijriHeading : null,
      bestDayPercent
    });



    // Generate 7-Day Achievement Table HTML & Text Summary (Fokus: Shalat, Tilawah, Puasa, Capaian)
    const dayNames = ['Ahad', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

    const startHijri = this.getHijriDateParts(days[0]);
    const endHijri = this.getHijriDateParts(days[days.length - 1]);
    const hijriYearText = (startHijri.year === endHijri.year) ? `${endHijri.year} H` : `${startHijri.year}-${endHijri.year} H`;
    const startMasehiYear = days[0].getFullYear();
    const endMasehiYear = days[days.length - 1].getFullYear();
    const masehiYearText = (startMasehiYear === endMasehiYear) ? `${endMasehiYear} M` : `${startMasehiYear}-${endMasehiYear} M`;
    const tableTitle = `Tabel Pencapaian 7 Hari (${hijriYearText} / ${masehiYearText})`;

    let tableRowsHtml = '';
    const tableTextLines = [];

    // Cache review data for canvas 4:5 image generation
    this._cachedReviewDaysData = {
      userName,
      tableTitle,
      hijriYearText,
      masehiYearText,
      avgPercent,
      totalAmalanDone,
      fardhuTepatWaktu,
      fardhuJamaah,
      tilawahCount,
      tilawahSheetsTotal,
      puasaCount,
      daysData: []
    };

    days.forEach(dateObj => {
      const dateKey = this.formatDate(dateObj);
      const list = this.state.history[dateKey] || [];
      const progress = this.calculateDailyProgress(dateKey);
      const isToday = dateKey === this.formatDate(today);

      const dName = dayNames[dateObj.getDay()];
      const dNum = dateObj.getDate();
      const mName = monthNames[dateObj.getMonth()];
      const hijri = this.getHijriDateParts(dateObj);

      // 1. Shalat detail (fardhu, rawatib, sunnah)
      let shalatTW = 0;
      let shalatJ = 0;
      let shalatS = 0;
      ['subuh', 'zuhur', 'ashar', 'maghrib', 'isya'].forEach(pId => {
        const mode = this.getPrayerMode(pId, dateKey);
        if (mode === 'tepat-waktu') shalatTW++;
        else if (mode === 'jamaah') shalatJ++;
        else if (mode === 'sendiri') shalatS++;
      });
      const shalatDone = shalatTW + shalatJ + shalatS;
      const rawatibDone = list.filter(id => id.startsWith('rawatib-')).length;
      const sunnahShalatDone = list.filter(id => id.startsWith('sunnah-')).length;

      const fardhuParts = [];
      if (shalatTW + shalatJ > 0) fardhuParts.push(`${shalatTW + shalatJ} Jama'ah`);
      if (shalatS > 0) fardhuParts.push(`${shalatS} Sendiri`);

      // 2. Tilawah (Mandiri & Bersama)
      const mandiriSheets = this.getTilawahMandiriSheets(dateKey);
      const bersamaSheets = this.getTilawahBersamaSheets(dateKey);
      const tilawahTotalSheets = mandiriSheets + bersamaSheets;
      let tilawahParts = [];
      if (mandiriSheets > 0) tilawahParts.push(`M: ${mandiriSheets}`);
      if (bersamaSheets > 0) tilawahParts.push(`B: ${bersamaSheets}`);
      const tilawahText = tilawahTotalSheets > 0 ? 
        (tilawahParts.length > 1 ? `${tilawahTotalSheets} Lmb (${tilawahParts.join(', ')})` : `${tilawahTotalSheets} Lembar`) : '';
      const tilawahShortText = tilawahTotalSheets > 0 ? `${tilawahTotalSheets} Lmb` : '-';

      // 3. Puasa (Icon puasa 1 saja per hari)
      const puasaItems = list.filter(id => id.startsWith('puasa-'));
      let puasaCellHtml = '<span class="text-muted">-</span>';
      let puasaTextSummary = '-';
      let puasaShortText = '-';
      if (puasaItems.length > 0) {
        const rawNames = puasaItems.map(id => {
          if (id === 'puasa-ayyamul-bidh') return 'Ayyamul Bidh';
          if (id === 'puasa-senin') return 'Senin';
          if (id === 'puasa-kamis') return 'Kamis';
          if (id === 'puasa-daud') return 'Daud';
          if (id === 'puasa-qadha') return 'Qadha';
          if (id === 'puasa-ramadhan') return 'Ramadhan';
          const cfg = PUASA_CONFIG.find(c => c.id === id);
          return cfg ? cfg.badge.replace(/^[🌾🌕]\s*/, '') : 'Sunnah';
        });
        const joinedNames = rawNames.join(', ');
        puasaCellHtml = `<span class="review-puasa-badge">🌾 ${this.escapeHtml(joinedNames)}</span>`;
        puasaTextSummary = `Puasa ${joinedNames}`;
        puasaShortText = rawNames.length === 1 && !rawNames[0].startsWith('Puasa') ? `Puasa ${rawNames[0]}` : joinedNames;
      }

      // 4. Dzikir
      const dzikirDoneTasks = list.filter(id => {
        const t = this.state.tasks.find(x => x.id === id);
        return (t && t.category === 'Dzikir') || id.startsWith('task-dzikir-');
      });
      const dzikirDone = dzikirDoneTasks.length;
      let dzikirTags = [];
      if (list.includes('task-dzikir-pagi')) dzikirTags.push('Pagi');
      if (list.includes('task-dzikir-petang')) dzikirTags.push('Petang');
      if (list.includes('task-dzikir-bada-shalat')) dzikirTags.push('Ba\'da');
      if (list.includes('task-dzikir-istighfar')) dzikirTags.push('Istighfar');
      const customDzikirCount = dzikirDoneTasks.filter(id => !['task-dzikir-pagi', 'task-dzikir-petang', 'task-dzikir-bada-shalat', 'task-dzikir-istighfar'].includes(id)).length;
      if (customDzikirCount > 0) dzikirTags.push(`+${customDzikirCount}`);
      const dzikirSummaryText = dzikirTags.length > 0 ? dzikirTags.join(', ') : '';

      // 5. Sosial
      const sosialDoneTasks = list.filter(id => {
        const t = this.state.tasks.find(x => x.id === id);
        return (t && t.category === 'Sosial') || id.startsWith('task-sosial-');
      });
      const sosialDone = sosialDoneTasks.length;
      let sosialTags = [];
      if (list.includes('task-sosial-sedekah')) sosialTags.push('Sedekah');
      if (list.includes('task-sosial-bantu')) sosialTags.push('Bantu');
      if (list.includes('task-sosial-silaturahim')) sosialTags.push('Silaturahim');
      if (list.includes('task-sosial-salam')) sosialTags.push('Salam');
      const customSosialCount = sosialDoneTasks.filter(id => !['task-sosial-sedekah', 'task-sosial-bantu', 'task-sosial-silaturahim', 'task-sosial-salam'].includes(id)).length;
      if (customSosialCount > 0) sosialTags.push(`+${customSosialCount}`);
      const sosialSummaryText = sosialTags.length > 0 ? sosialTags.join(', ') : '';

      // Badge Pct class
      let pctClass = 'pct-zero';
      if (progress.percent >= 75) pctClass = 'pct-high';
      else if (progress.percent >= 50) pctClass = 'pct-mid';
      else if (progress.percent > 0) pctClass = 'pct-low';

      tableRowsHtml += `
        <tr class="${isToday ? 'is-today-row' : ''}">
          <td>
            <strong>${dName}</strong>
            <span class="review-hijri-date">${hijri.day} ${hijri.monthName}</span>
            <span class="date-masehi-sub">${dNum} ${mName} ${dateObj.getFullYear()} M</span>
            ${isToday ? '<span class="review-today-pill">Hari ini</span>' : ''}
          </td>
          <td>
            <div class="review-shalat-group">
              <div class="review-fardhu-summary">
                <strong>${shalatDone}/5 Fardhu</strong>
                ${shalatDone > 0 ? `<span class="review-sub-info">${fardhuParts.join(', ')}</span>` : '<span class="review-sub-info text-muted">0 waktu</span>'}
              </div>
              <div class="review-sunnah-summary">
                ${rawatibDone > 0 ? `<span class="review-mini-pill">${rawatibDone} Rawatib</span>` : ''}
                ${sunnahShalatDone > 0 ? `<span class="review-mini-pill">${sunnahShalatDone} Sunnah</span>` : ''}
                ${rawatibDone === 0 && sunnahShalatDone === 0 ? '<span class="review-sub-info text-muted">Rawatib/Sunnah: -</span>' : ''}
              </div>
            </div>
          </td>
          <td>
            <div class="review-tilawah-puasa-group">
              ${tilawahTotalSheets > 0 ? `
                <div class="review-tilawah-subrow">
                  <span class="review-tilawah-badge">📖 ${tilawahTotalSheets} Lmb</span>
                  ${(mandiriSheets > 0 && bersamaSheets > 0) ? `<span class="review-sub-info">(M:${mandiriSheets}, B:${bersamaSheets})</span>` : ''}
                </div>
              ` : ''}
              ${puasaItems.length > 0 ? `
                <div class="review-puasa-subrow">
                  ${puasaCellHtml}
                </div>
              ` : ''}
              ${tilawahTotalSheets === 0 && puasaItems.length === 0 ? '<span class="text-muted">-</span>' : ''}
            </div>
          </td>
          <td>
            ${dzikirDone > 0 ? `
              <div class="review-dzikir-group">
                <span class="review-dzikir-badge">📿 ${dzikirDone} Dzikir</span>
                ${dzikirSummaryText ? `<span class="review-sub-info">${this.escapeHtml(dzikirSummaryText)}</span>` : ''}
              </div>
            ` : '<span class="text-muted">-</span>'}
          </td>
          <td>
            ${sosialDone > 0 ? `
              <div class="review-sosial-group">
                <span class="review-sosial-badge">🤝 ${sosialDone} Amal</span>
                ${sosialSummaryText ? `<span class="review-sub-info">${this.escapeHtml(sosialSummaryText)}</span>` : ''}
              </div>
            ` : '<span class="text-muted">-</span>'}
          </td>
          <td style="text-align: right;">
            <span class="review-badge-pct ${pctClass}">${progress.percent}%</span>
          </td>
        </tr>
      `;

      // Text row for clipboard
      const shalatSummaryTxt = `Fardhu ${shalatDone}/5 (${fardhuParts.length > 0 ? fardhuParts.join(', ') : '0'}), Rawatib: ${rawatibDone}, Sunnah: ${sunnahShalatDone}`;
      tableTextLines.push(`• ${dName}, ${hijri.day} ${hijri.monthName} (${dNum} ${mName} ${dateObj.getFullYear()} M)\n  - Shalat  : ${shalatSummaryTxt}\n  - Tilawah : ${tilawahText || '-'}\n  - Puasa   : ${puasaTextSummary}\n  - Dzikir  : ${dzikirDone > 0 ? `${dzikirDone} (${dzikirSummaryText})` : '-'}\n  - Sosial  : ${sosialDone > 0 ? `${sosialDone} (${sosialSummaryText})` : '-'}\n  - Capaian : ${progress.percent}%`);

      // Store in canvas cache
      this._cachedReviewDaysData.daysData.push({
        dName,
        hijriStr: `${hijri.day} ${hijri.monthName} H`,
        masehiStr: `${dNum} ${mName} ${dateObj.getFullYear()} M`,
        isToday,
        shalatDone,
        fardhuPartsText: fardhuParts.length > 0 ? fardhuParts.join(', ') : '0 waktu',
        rawatibDone,
        sunnahShalatDone,
        mandiriSheets,
        bersamaSheets,
        tilawahTotalSheets,
        tilawahText: tilawahText || '-',
        tilawahShortText,
        puasaText: puasaTextSummary,
        puasaShortText: puasaShortText || '-',
        dzikirDone,
        dzikirSummaryText,
        sosialDone,
        sosialSummaryText,
        percent: progress.percent
      });
    });

    const tableHeaderTxt = [
      `══════════════════════════════════════════════════`,
      `${tableTitle.toUpperCase()}`,
      `Nama: ${userName} | Rata-rata: ${avgPercent}%`,
      `══════════════════════════════════════════════════`
    ].join('\n');
    const tableFooterTxt = [
      `──────────────────────────────────────────────────`,
      `Rata-rata 7 Hari : ${avgPercent}% (Total ${totalAmalanDone} amalan)`,
      `Shalat Jama'ah/TW: ${fardhuTepatWaktu + fardhuJamaah}x | Tilawah: ${tilawahCount} hari (${tilawahSheetsTotal} Lembar) | Puasa: ${puasaCount} hari`,
      `══════════════════════════════════════════════════`
    ].join('\n');
    this._cachedTableText = `${tableHeaderTxt}\n${tableTextLines.join('\n\n')}\n${tableFooterTxt}`;

    const bodyEl = document.getElementById('reviewJujurBody');
    if (bodyEl) {
      bodyEl.innerHTML = `
        <div class="review-stats-grid">
          <div class="review-stat-card">
            <div class="review-stat-value">${avgPercent}%</div>
            <div class="review-stat-label">Rata-rata Capaian</div>
          </div>
          <div class="review-stat-card">
            <div class="review-stat-value">${totalAmalanDone}</div>
            <div class="review-stat-label">Total Amalan Selesai</div>
          </div>
          <div class="review-stat-card">
            <div class="review-stat-value">${fardhuTepatWaktu + fardhuJamaah}x</div>
            <div class="review-stat-label">Shalat Berjama'ah / TW</div>
          </div>
          <div class="review-stat-card">
            <div class="review-stat-value">${tilawahSheetsTotal > 0 ? `${tilawahSheetsTotal} Lmb` : `${tilawahCount}x`} / ${puasaCount} hari</div>
            <div class="review-stat-label">Tilawah & Puasa</div>
          </div>
        </div>

        <div class="review-narrative-container">
          <div class="review-narrative-header">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 20h9"></path>
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
            </svg>
            <span>Catatan Muhasabah Diri</span>
          </div>
          <div class="review-narrative-text" id="reviewNarrativeText">
            ${narrative.split('\n\n').map(p => {
              const safe = this.escapeHtml(p);
              const withBold = safe.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
              return `<p>${withBold}</p>`;
            }).join('')}
          </div>
        </div>

        <!-- Tabel Pencapaian Selama 7 Hari (Fokus: Shalat, Tilawah, Puasa, Capaian) -->
        <div class="review-table-container">
          <div class="review-table-header">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="18" height="18" rx="2"></rect>
              <line x1="3" y1="9" x2="21" y2="9"></line>
              <line x1="9" y1="21" x2="9" y2="9"></line>
            </svg>
            <span>${tableTitle}</span>
          </div>
          <div class="review-table-scroll">
            <table class="review-table">
              <thead>
                <tr>
                  <th>Hari / Tgl</th>
                  <th>Shalat</th>
                  <th>Tilawah &amp; Puasa</th>
                  <th>Dzikir</th>
                  <th>Sosial</th>
                  <th style="text-align: right;">Capaian</th>
                </tr>
              </thead>
              <tbody>
                ${tableRowsHtml}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    this.openModal('modalReviewJujur');
  }

  // Generate Review Narrative: Condense into exactly 4 paragraphs with rich bold data
  generateReviewNarrative(data) {
    const {
      userName,
      avgPercent,
      totalAmalanDone,
      daysWithActivity,
      totalFardhu,
      fardhuTepatWaktu,
      fardhuJamaah,
      fardhuSendiri,
      rawatibCount,
      sunnahCount,
      tilawahCount,
      tilawahSheetsTotal,
      puasaCount,
      dzikirCount,
      sosialCount,
      jasadiyahCount,
      fikriyahCount,
      berkaryaCount,
      bestDay,
      bestDayPercent
    } = data;

    const paragraphs = [];

    // PARAGRAF 1: Pembuka & Potret Sepekan
    let p1 = `Bismillahirrohmaanirrohiim. Assalamu’alaykum warahmatullah duhai **${userName}**... `;
    p1 += `**7 hari** baru saja bergulir, menjadi saksi bisu atas setiap hembusan nafas, ikhtiar, dan lelah yang kau persembahkan di hadapan Allah. `;
    p1 += `Dalam sepekan ini, rata-rata konsistensi ibadahmu mencapai **${avgPercent}%** dengan total **${totalAmalanDone} amalan kebaikan** yang tertoreh di lembaran catatan amal.`;
    if (bestDay && bestDayPercent > 0) {
      p1 += ` Momentum terindahmu hadir pada hari **${bestDay}** dengan capaian konsistensi menyentuh **${bestDayPercent}%**, membuktikan bahwa jiwamu senantiasa memiliki potensi istiqomah yang luar biasa.`;
    }
    paragraphs.push(p1);

    // PARAGRAF 2: Sujud & Tiang Shalat (Fardhu, Jama'ah, Rawatib, Sunnah)
    let p2 = '';
    const jamaahTotal = fardhuTepatWaktu + fardhuJamaah;
    if (totalFardhu === 0) {
      p2 = `Menatap lembaran shalat sepekan ini yang masih tampak sunyi, barangkali keletihan raga atau himpitan urusan sedang membebani pundakmu. Ketahuilah, sujud bukanlah penambah beban, melainkan oase tempat jiwa bersandar menumpahkan segenap rasa lelah. Mulailah kembali dengan satu waktu shalat terdekat; sambut seruan azan dengan bisikan hati yang tulus: 'Hamba kembali kepada-Mu, ya Rabb.'`;
    } else {
      p2 = `Dari **35 waktu shalat fardhu** sepekan ini, tercatat **${totalFardhu} waktu** berhasil kau tegakkan dengan kesungguhan hati. `;
      if (jamaahTotal > 0) {
        p2 += `Sebanyak **${jamaahTotal} kali** di antaranya kau penuhi dalam indahnya shaf jama'ah dan ketepatan waktu${fardhuSendiri > 0 ? `, sementara **${fardhuSendiri} waktu** tertunaikan sendiri di sela kesibukan` : ''}. `;
      } else {
        p2 += `Walau tertunaikan sendiri (**${fardhuSendiri} waktu**), tegaknya tiang agamamu adalah pondasi yang amat berharga. `;
      }
      if (rawatibCount + sunnahCount > 0) {
        p2 += `Keindahan sujudmu pun disempurnakan oleh **${rawatibCount + sunnahCount} amalan sunnah dan rawatib** yang laksana perhiasan pelengkap shalat fardhumu.`;
      } else {
        p2 += `Semoga di pekan mendatang, bait-bait rawatib dan shalat sunnah dapat turut menghiasi keseharianmu.`;
      }
    }
    paragraphs.push(p2);

    // PARAGRAF 3: Ruhiyah (Tilawah & Puasa) serta Amal Nyata (Sosial, Jasmani, Fikriyah, Berkarya)
    const muamalahTotal = sosialCount + jasadiyahCount + fikriyahCount + berkaryaCount;
    let p3 = '';
    const ruhiyahParts = [];
    if (tilawahSheetsTotal > 0 || tilawahCount > 0) {
      const sheetsText = tilawahSheetsTotal > 0 ? `${tilawahSheetsTotal} lembar` : `${tilawahCount} capaian`;
      ruhiyahParts.push(`bacaan **${sheetsText} Al-Qur'an**`);
    }
    if (dzikirCount > 0) {
      ruhiyahParts.push(`**${dzikirCount} untaian dzikir & doa**`);
    }
    if (puasaCount > 0) {
      ruhiyahParts.push(`**${puasaCount} hari berpuasa**`);
    }

    if (ruhiyahParts.length > 0) {
      p3 += `Lisan dan ragamu yang sempat dihidupkan oleh ${ruhiyahParts.join(', ')} menjadi penyejuk di tengah hiruk-pikuk dunia. `;
    } else {
      p3 += `Bila mushaf, bait dzikir, atau puasa sunnah belum sempat terisi optimal pekan ini, jangan berputus asa; bukalah lembaran mushaf hari ini walau sejenak. `;
    }

    if (muamalahTotal > 0) {
      p3 += `Di luar sajadah, engkau melengkapinya dengan **${muamalahTotal} ikhtiar kebaikan** (sedekah sosial, ikhtiar sehat jasmani, menuntut ilmu fikriyah, dan amanah berkarya). Setiap senyum, peluh nafkah halal, dan kebaikan sosial adalah sedekah berbobot berat di timbangan akhirat.`;
    } else {
      p3 += `Ibadah tak hanya di atas sajadah; niatkan setiap aktivitas keseharianmu sebagai ladang amal yang bernilai pahala.`;
    }
    paragraphs.push(p3);

    // PARAGRAF 4: Nasihat Muhasabah & Doa Penutup
    paragraphs.push(
      `Duhai hamba yang dirahmati Allah... Ingatlah bahwa mutaba'ah ini bukanlah vonis celaan, melainkan cermin kejujuran nurani untuk mengukur langkah kita. Hakikat istiqomah bukanlah kesempurnaan tanpa noda, melainkan ketulusan untuk selalu kembali bersujud tiap kali khilaf menyapa. Mari beristighfar atas kekurangan sepekan lalu, bersyukur atas setiap hidayah-Nya, dan melangkah ke depan dengan bismillah: niat yang lebih murni dan cinta yang lebih mendalam kepada Allah Ta'ala.`
    );

    return paragraphs.join('\n\n');
  }

  // Copy ONLY the table text to clipboard
  copyReviewTableOnly() {
    const tableText = this._cachedTableText || '';
    if (!tableText) {
      this.showToast('Tabel belum siap untuk disalin.', 'error');
      return;
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(tableText).then(() => {
        this.showToast('Alhamdulillah, tabel pencapaian 7 hari berhasil disalin!');
      }).catch(() => {
        this.fallbackCopyText(tableText, 'Alhamdulillah, tabel pencapaian 7 hari berhasil disalin!');
      });
    } else {
      this.fallbackCopyText(tableText, 'Alhamdulillah, tabel pencapaian 7 hari berhasil disalin!');
    }
  }

  // Download 7-Day Achievement Table as 4:5 Instagram Post (1080x1350 px)
  async downloadReviewImage() {
    const data = this._cachedReviewDaysData;
    if (!data || !data.daysData || data.daysData.length === 0) {
      this.showToast('Data tabel 7 hari belum tersedia.', 'error');
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');

    const themeKey = this.state.theme?.color || 'green';
    const mode = this.state.theme?.mode || 'dark';
    const palette = OPEN_COLOR_PALETTES[themeKey] || OPEN_COLOR_PALETTES.green;
    const c = palette.colors;

    const isLightMode = mode !== 'dark';
    const bgCanvas = mode === 'theme-dark' ? c[4] : (mode === 'theme-light' ? c[2] : (mode === 'light' ? '#f8f9fa' : '#0c0e12'));
    const bgCard = (mode === 'dark') ? '#15181e' : '#ffffff';
    const bgSurface = (mode === 'dark') ? '#1f242c' : (mode === 'theme-dark' ? (c[0] || '#fff4e6') : (mode === 'theme-light' ? (c[0] || '#fff4e6') : '#f1f3f5'));
    const textPrimary = (mode === 'dark') ? '#ffffff' : '#1e1e1e';
    const textSecondary = (mode === 'dark') ? '#ced4da' : '#343a40';
    const textMuted = (mode === 'dark') ? '#868e96' : '#687076';
    const borderCol = (mode === 'dark') ? '#2d333b' : (mode === 'theme-dark' ? c[5] : (mode === 'theme-light' ? c[3] : '#dee2e6'));
    const primaryCol = (mode === 'dark') ? c[5] : (themeKey === 'yellow' || themeKey === 'lime' ? c[8] : c[7]);

    // Helper: Rounded Rectangle
    const roundRect = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    };

    // 1. Draw Full Canvas Background
    ctx.fillStyle = bgCanvas;
    ctx.fillRect(0, 0, 1080, 1350);

    // 2. Draw Main White/Dark Card Container (Margins 24px)
    const cardX = 24;
    const cardY = 24;
    const cardW = 1032;
    const cardH = 1302;
    const cardR = 30;

    roundRect(cardX, cardY, cardW, cardH, cardR);
    ctx.fillStyle = bgCard;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = borderCol;
    ctx.stroke();

    // 2.5 Draw User Profile Avatar at Top-Left (Cantik & Serasi dengan Header)
    const avSize = 84;
    const avR = avSize / 2;
    const avX = cardX + 32;
    const avY = cardY + 30;

    let avatarImg = null;
    const avatarSrc = this.state.profile?.avatar || this.getThemeAvatarSvg(themeKey, mode);
    if (avatarSrc) {
      try {
        avatarImg = await new Promise((resolve) => {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null);
          img.src = avatarSrc;
        });
      } catch (err) {
        avatarImg = null;
      }
    }

    ctx.save();
    ctx.beginPath();
    ctx.arc(avX + avR, avY + avR, avR, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    if (avatarImg) {
      ctx.drawImage(avatarImg, avX, avY, avSize, avSize);
    } else {
      ctx.fillStyle = primaryCol;
      ctx.fillRect(avX, avY, avSize, avSize);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 36px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText((data.userName || 'M')[0].toUpperCase(), avX + avR, avY + avR);
      ctx.textBaseline = 'alphabetic';
    }
    ctx.restore();

    // Elegant ring border around avatar
    ctx.beginPath();
    ctx.arc(avX + avR, avY + avR, avR + 1.5, 0, Math.PI * 2);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = primaryCol;
    ctx.stroke();

    // 3. Top App Header / Badge (Tengah, Rapi)
    const badgeW = 320;
    const badgeH = 36;
    const badgeX = cardX + (cardW - badgeW) / 2;
    const badgeY = cardY + 26;
    roundRect(badgeX, badgeY, badgeW, badgeH, 18);
    ctx.fillStyle = bgSurface;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = borderCol;
    ctx.stroke();

    ctx.font = '700 15px system-ui, -apple-system, sans-serif';
    ctx.fillStyle = primaryCol;
    ctx.textAlign = 'center';
    ctx.fillText("MUTABA'AH YAUMIYAH • 7 HARI", badgeX + badgeW / 2, badgeY + 23);

    // Title: Tabel Pencapaian 7 Hari (Font Proporsional agar Tidak Menutup Foto Profil)
    ctx.font = '800 28px system-ui, -apple-system, sans-serif';
    ctx.fillStyle = textPrimary;
    ctx.textAlign = 'center';
    ctx.fillText(data.tableTitle || 'Tabel Pencapaian 7 Hari', 540, cardY + 102);

    // Subtitle: User Name & Period
    ctx.font = '600 18px system-ui, -apple-system, sans-serif';
    ctx.fillStyle = textSecondary;
    ctx.textAlign = 'center';
    ctx.fillText(`Muhasabah ${data.userName} • Evaluasi Konsistensi Amalan`, 540, cardY + 138);

    // 4. 4 KPI Stat Cards (Angka 38px, Label 16px)
    const tblX = cardX + 24;
    const tblW = cardW - 48; // 984px
    const kpiY = cardY + 168;
    const kpiH = 104;
    const kpiGap = 16;
    const kpiW = (tblW - (kpiGap * 3)) / 4; // 234px
    const kpis = [
      { val: `${data.avgPercent}%`, label: 'Rata-rata Capaian' },
      { val: `${data.totalAmalanDone}`, label: 'Total Amalan' },
      { val: `${data.fardhuTepatWaktu + data.fardhuJamaah}x`, label: "Jama'ah / TW" },
      { val: `${data.tilawahSheetsTotal || data.tilawahCount} Lmb`, label: 'Total Tilawah' }
    ];

    kpis.forEach((kpi, idx) => {
      const kX = tblX + idx * (kpiW + kpiGap);
      roundRect(kX, kpiY, kpiW, kpiH, 16);
      ctx.fillStyle = bgSurface;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = borderCol;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.font = '800 38px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = primaryCol;
      ctx.fillText(kpi.val, kX + kpiW / 2, kpiY + 48);

      ctx.font = '600 16px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = textSecondary;
      ctx.fillText(kpi.label, kX + kpiW / 2, kpiY + 82);
    });

    // 5. Table Header (6 Kolom: Tilawah & Puasa diperkecil, Sosial diperlebar)
    const thY = cardY + 296;
    const thH = 50;
    roundRect(tblX, thY, tblW, thH, 14);
    ctx.fillStyle = bgSurface;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = borderCol;
    ctx.stroke();

    ctx.font = '600 16px system-ui, -apple-system, sans-serif';
    ctx.fillStyle = textPrimary;
    ctx.textAlign = 'left';
    ctx.fillText('HARI / TGL', tblX + 16, thY + 31);
    ctx.fillText('SHALAT', tblX + 160, thY + 31);
    ctx.fillText('TILAWAH & PUASA', tblX + 380, thY + 31);
    ctx.fillText('DZIKIR', tblX + 535, thY + 31);
    ctx.fillText('SOSIAL', tblX + 710, thY + 31);
    ctx.textAlign = 'right';
    ctx.fillText('CAPAIAN', tblX + tblW - 14, thY + 31);

    // Helper: Wrap text onto multiple lines so it never overflows into next column
    const drawWrappedTags = (text, x, startY, maxWidth, lineHeight, maxLines = 2) => {
      if (!text || text === '-') {
        ctx.fillText('-', x, startY);
        return;
      }
      const words = text.split(', ');
      let currentLine = '';
      const lines = [];
      for (const word of words) {
        const testLine = currentLine ? `${currentLine}, ${word}` : word;
        if (ctx.measureText(testLine).width > maxWidth && currentLine) {
          lines.push(currentLine);
          currentLine = word;
        } else {
          currentLine = testLine;
        }
      }
      if (currentLine) {
        lines.push(currentLine);
      }
      lines.slice(0, maxLines).forEach((line, i) => {
        ctx.fillText(line, x, startY + (i * lineHeight));
      });
    };

    // 6. 7 Table Rows (Tinggi 108px, 6 Kolom Bersih & Multi-baris)
    let rowY = thY + thH + 10;
    const rowH = 108;
    const rowGap = 8;

    data.daysData.forEach((day, index) => {
      const isAlt = index % 2 === 1;
      roundRect(tblX, rowY, tblW, rowH, 14);
      ctx.fillStyle = day.isToday ? (isLightMode ? '#e7f5ff' : '#182438') : (isAlt ? bgSurface : bgCard);
      ctx.fill();
      ctx.lineWidth = day.isToday ? 2.5 : 1.5;
      ctx.strokeStyle = day.isToday ? primaryCol : borderCol;
      ctx.stroke();

      // Col 1: Hari & Tanggal (tblX + 16)
      ctx.textAlign = 'left';
      ctx.font = '500 22px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = textPrimary;
      ctx.fillText(day.dName, tblX + 16, rowY + 32);

      ctx.font = '400 16px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = primaryCol;
      ctx.fillText(day.hijriStr, tblX + 16, rowY + 58);

      ctx.font = 'italic 14px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = textMuted;
      ctx.fillText(day.masehiStr, tblX + 16, rowY + 82);

      // Col 2: Shalat (tblX + 160)
      ctx.font = '500 21px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = textPrimary;
      ctx.fillText(`${day.shalatDone}/5 Fardhu`, tblX + 160, rowY + 32);

      ctx.font = '400 15px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = textSecondary;
      ctx.fillText(day.fardhuPartsText, tblX + 160, rowY + 58);

      let sunnahTxt = [];
      if (day.rawatibDone > 0) sunnahTxt.push(`${day.rawatibDone} Rawatib`);
      if (day.sunnahShalatDone > 0) sunnahTxt.push(`${day.sunnahShalatDone} Sunnah`);
      ctx.font = '400 14px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = textMuted;
      ctx.fillText(sunnahTxt.length > 0 ? sunnahTxt.join(' • ') : 'Rawatib/Sunnah: -', tblX + 160, rowY + 82);

      // Col 3: Tilawah & Puasa (tblX + 380, Ramping & 1 Icon Puasa Saja)
      const hasTilawah = day.tilawahShortText && day.tilawahShortText !== '-';
      const hasPuasa = day.puasaShortText && day.puasaShortText !== '-';

      ctx.font = '500 18px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = hasTilawah ? primaryCol : textMuted;
      ctx.fillText(hasTilawah ? `📖 ${day.tilawahShortText}` : '📖 -', tblX + 380, rowY + 40);

      ctx.font = '500 16px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = hasPuasa ? '#2b8a3e' : textMuted;
      ctx.fillText(hasPuasa ? `🌾 ${day.puasaShortText}` : '🌾 -', tblX + 380, rowY + 74);

      // Col 4: Dzikir (tblX + 535, Multi-baris rapi)
      ctx.font = '500 20px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = day.dzikirDone > 0 ? textPrimary : textMuted;
      ctx.fillText(`${day.dzikirDone} Dzikir`, tblX + 535, rowY + 32);

      ctx.font = '400 13px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = day.dzikirDone > 0 ? textSecondary : textMuted;
      drawWrappedTags(day.dzikirSummaryText, tblX + 535, rowY + 58, 160, 22, 2);

      // Col 5: Sosial (tblX + 710, Diperlebar & Multi-baris)
      ctx.font = '500 20px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = day.sosialDone > 0 ? textPrimary : textMuted;
      ctx.fillText(`${day.sosialDone} Amal`, tblX + 710, rowY + 32);

      ctx.font = '400 13px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = day.sosialDone > 0 ? textSecondary : textMuted;
      drawWrappedTags(day.sosialSummaryText, tblX + 710, rowY + 58, 175, 22, 2);

      // Col 6: Capaian Badge Pill (tblX + tblW - 14)
      const pctBadgeW = 80;
      const pctBadgeH = 42;
      const pctBadgeX = tblX + tblW - pctBadgeW - 12;
      const pctBadgeY = rowY + (rowH - pctBadgeH) / 2;
      roundRect(pctBadgeX, pctBadgeY, pctBadgeW, pctBadgeH, 21);

      let pctBg = isLightMode ? '#e9ecef' : '#2b313b';
      let pctColor = textSecondary;
      if (day.percent >= 75) {
        pctBg = isLightMode ? '#d3f9d8' : '#143823';
        pctColor = isLightMode ? '#2b8a3e' : '#51cf66';
      } else if (day.percent >= 50) {
        pctBg = isLightMode ? '#fff3bf' : '#3d3415';
        pctColor = isLightMode ? '#e67700' : '#fcc419';
      }
      ctx.fillStyle = pctBg;
      ctx.fill();

      ctx.font = '600 21px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = pctColor;
      ctx.textAlign = 'center';
      ctx.fillText(`${day.percent}%`, pctBadgeX + pctBadgeW / 2, pctBadgeY + 28);

      rowY += rowH + rowGap;
    });

    // 7. Footer Divider & Quote (Diperkecil & Ramping)
    const footerY = cardY + cardH - 52;
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cardX + 30, footerY);
    ctx.lineTo(cardX + cardW - 30, footerY);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.font = 'italic 15px system-ui, -apple-system, sans-serif';
    ctx.fillStyle = textMuted;
    ctx.fillText('“Amalan yang paling dicintai Allah adalah yang terus-menerus walau sedikit.” (HR. Bukhari)', 540, footerY + 28);

    // 8. Trigger PNG Download
    try {
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `mutabaah-7hari-${Date.now()}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      this.showToast('Alhamdulillah, gambar tabel 7 hari (Instagram 4:5) berhasil diunduh! 📸');
    } catch (err) {
      console.error('Download error:', err);
      this.showToast('Gagal mengunduh gambar tabel.', 'error');
    }
  }

  fallbackCopyText(text, successMsg = 'Teks berhasil disalin!') {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      this.showToast(successMsg);
    } catch (e) {
      this.showToast('Gagal menyalin teks.', 'error');
    }
    document.body.removeChild(ta);
  }

  // ===================================================================
  // EVENT LISTENERS & BINDINGS
  // ===================================================================
  bindEvents() {
    // Theme Mode Switchers (Light, Dark, Terang Tema, Gelap Tema)
    const btnLight = document.getElementById('btnModeLight');
    const btnDark = document.getElementById('btnModeDark');
    const btnThemeLight = document.getElementById('btnModeThemeLight');
    const btnThemeDark = document.getElementById('btnModeThemeDark');

    btnLight?.addEventListener('click', () => {
      this.applyTheme(this.state.theme.color, 'light');
      this.showToast('Mode Terang diaktifkan');
    });

    btnDark?.addEventListener('click', () => {
      this.applyTheme(this.state.theme.color, 'dark');
      this.showToast('Mode Gelap diaktifkan');
    });

    btnThemeLight?.addEventListener('click', () => {
      this.applyTheme(this.state.theme.color, 'theme-light');
      this.showToast('Mode Terang Tema diaktifkan');
    });

    btnThemeDark?.addEventListener('click', () => {
      this.applyTheme(this.state.theme.color, 'theme-dark');
      this.showToast('Mode Gelap Tema diaktifkan');
    });

    // Theme Modal Triggers
    const openThemeModal = () => {
      this.renderThemeModalUI();
      this.openModal('modalTheme');
    };
    document.getElementById('navTheme')?.addEventListener('click', openThemeModal);

    // Review Jujur 7 Hari Modal Trigger
    document.getElementById('btnReviewJujur')?.addEventListener('click', () => {
      this.openReviewJujurModal();
    });

    // Copy Review Table Only
    document.getElementById('btnCopyNarrative')?.addEventListener('click', () => {
      this.copyReviewTableOnly();
    });

    // Download Review Table Image (Instagram 4:5)
    document.getElementById('btnDownloadImage')?.addEventListener('click', () => {
      this.downloadReviewImage();
    });

    // Status Pill click -> Open Status Modal
    const statusPill = document.getElementById('userStatusPill');
    statusPill?.addEventListener('click', () => {
      this.openModal('modalStatusPicker');
    });

    // Status Picker Options Click
    document.querySelectorAll('.status-card-item').forEach(card => {
      card.addEventListener('click', () => {
        const val = card.dataset.statusVal;
        this.setStatus(val);
      });
    });

    // Apply custom status button
    document.getElementById('btnApplyCustomStatus')?.addEventListener('click', () => {
      const input = document.getElementById('inputCustomStatus');
      const val = input.value.trim();
      if (val) {
        this.setStatus(val);
        input.value = '';
      }
    });

    // Date Navigation
    document.getElementById('btnPrevDate').addEventListener('click', () => {
      const cur = this.parseDate(this.state.selectedDate);
      cur.setDate(cur.getDate() - 1);
      this.setSelectedDate(this.formatDate(cur));
    });

    document.getElementById('btnNextDate').addEventListener('click', () => {
      const cur = this.parseDate(this.state.selectedDate);
      cur.setDate(cur.getDate() + 1);
      this.setSelectedDate(this.formatDate(cur));
    });

    // Calendar Input Change
    document.getElementById('datePickerInput').addEventListener('change', (e) => {
      if (e.target.value) {
        this.setSelectedDate(e.target.value);
      }
    });

    // Category Tabs Filter Click
    const tabs = document.querySelectorAll('#categoryTabs .tab-btn');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        this.state.activeCategory = tab.dataset.category;
        this.renderChecklist();
      });
    });

    // Global Keyboard: trap focus inside active modal; Escape closes it
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const activeModal = document.querySelector('.modal-backdrop.open');
        if (activeModal && activeModal.id) {
          this.closeModal(activeModal.id);
        }
        return;
      }
      this.trapModalFocus(e);
    });

    // Event Delegation: Heatmap Grid (Click & Keyboard Enter/Space)
    const heatmapGrid = document.getElementById('heatmapGrid');
    heatmapGrid?.addEventListener('click', (e) => {
      const cell = e.target.closest('.heatmap-cell');
      if (cell && cell.dataset.date) {
        this.openDayDetail(cell.dataset.date);
      }
    });

    heatmapGrid?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const cell = e.target.closest('.heatmap-cell');
        if (cell && cell.dataset.date) {
          e.preventDefault();
          this.openDayDetail(cell.dataset.date);
        }
      }
    });

    // Event Delegation: Daily Checklist (Prayer Pills, Tilawah Stepper, Sedekah Actions, Items, & Delete Task)
    const todoList = document.getElementById('todoList');
    todoList?.addEventListener('click', (e) => {
      // 1. Delete button
      const delBtn = e.target.closest('.btn-delete-task');
      if (delBtn && delBtn.dataset.id) {
        e.stopPropagation();
        this.deleteTask(delBtn.dataset.id);
        return;
      }

      // 2. Sedekah Subuh Actions: Apresiasi Creator (QRIS) & Gaza Link
      const qrisBtn = e.target.closest('[data-action="open-qris"]');
      if (qrisBtn) {
        e.stopPropagation();
        this.openModal('modalQris');
        return;
      }

      const palestinaLink = e.target.closest('.btn-palestina');
      if (palestinaLink) {
        e.stopPropagation();
        return; // Normal link click opens new window/tab
      }

      // 3. Tilawah Mandiri Steppers
      const btnMandiriMinus = e.target.closest('#btnTilawahMandiriMinus, #btnTilawahMinus');
      if (btnMandiriMinus) {
        e.stopPropagation();
        const cur = this.getTilawahMandiriSheets(this.state.selectedDate);
        if (cur > 0) this.setTilawahMandiriSheets(cur - 1, this.state.selectedDate);
        return;
      }

      const btnMandiriPlus = e.target.closest('#btnTilawahMandiriPlus, #btnTilawahPlus');
      if (btnMandiriPlus) {
        e.stopPropagation();
        const cur = this.getTilawahMandiriSheets(this.state.selectedDate);
        this.setTilawahMandiriSheets(cur + 1, this.state.selectedDate);
        return;
      }

      // 4. Tilawah Bersama Steppers
      const btnBersamaMinus = e.target.closest('#btnTilawahBersamaMinus');
      if (btnBersamaMinus) {
        e.stopPropagation();
        const cur = this.getTilawahBersamaSheets(this.state.selectedDate);
        if (cur > 0) this.setTilawahBersamaSheets(cur - 1, this.state.selectedDate);
        return;
      }

      const btnBersamaPlus = e.target.closest('#btnTilawahBersamaPlus');
      if (btnBersamaPlus) {
        e.stopPropagation();
        const cur = this.getTilawahBersamaSheets(this.state.selectedDate);
        this.setTilawahBersamaSheets(cur + 1, this.state.selectedDate);
        return;
      }

      // 5. Prayer execution mode pill (Sendiri, Jama'ah, Jama'ah Tepat Waktu)
      const prayerPill = e.target.closest('.prayer-pill');
      if (prayerPill && prayerPill.dataset.fardhu && prayerPill.dataset.mode) {
        this.setPrayerMode(prayerPill.dataset.fardhu, prayerPill.dataset.mode, this.state.selectedDate);
        return;
      }

      // 7. Tilawah milestone pill (legacy compatibility)
      const tilawahPill = e.target.closest('.tilawah-pill');
      if (tilawahPill && tilawahPill.dataset.taskId) {
        this.toggleTask(tilawahPill.dataset.taskId, this.state.selectedDate);
        return;
      }

      // 8. Regular or rawatib checkbox item
      const itemEl = e.target.closest('.todo-item');
      if (itemEl && itemEl.dataset.taskId) {
        this.toggleTask(itemEl.dataset.taskId, this.state.selectedDate);
      }
    });

    // Input/Change event for Tilawah Mandiri & Bersama number inputs
    todoList?.addEventListener('change', (e) => {
      if (e.target && (e.target.id === 'tilawahMandiriInput' || e.target.id === 'tilawahSheetsInput')) {
        const val = parseInt(e.target.value, 10);
        this.setTilawahMandiriSheets(isNaN(val) ? 0 : val, this.state.selectedDate);
      } else if (e.target && e.target.id === 'tilawahBersamaInput') {
        const val = parseInt(e.target.value, 10);
        this.setTilawahBersamaSheets(isNaN(val) ? 0 : val, this.state.selectedDate);
      }
    });

    todoList?.addEventListener('keydown', (e) => {
      if (e.target && (e.target.id === 'tilawahMandiriInput' || e.target.id === 'tilawahSheetsInput')) {
        if (e.key === 'Enter') {
          e.preventDefault();
          const val = parseInt(e.target.value, 10);
          this.setTilawahMandiriSheets(isNaN(val) ? 0 : val, this.state.selectedDate);
        }
        return;
      }
      if (e.target && e.target.id === 'tilawahBersamaInput') {
        if (e.key === 'Enter') {
          e.preventDefault();
          const val = parseInt(e.target.value, 10);
          this.setTilawahBersamaSheets(isNaN(val) ? 0 : val, this.state.selectedDate);
        }
        return;
      }

      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.closest('.btn-delete-task')) return;
        if (e.target.closest('[data-action="open-qris"]')) return;
        if (e.target.closest('.btn-palestina')) return;

        const prayerPill = e.target.closest('.prayer-pill');
        if (prayerPill && prayerPill.dataset.fardhu && prayerPill.dataset.mode) {
          e.preventDefault();
          this.setPrayerMode(prayerPill.dataset.fardhu, prayerPill.dataset.mode, this.state.selectedDate);
          return;
        }

        const tilawahPill = e.target.closest('.tilawah-pill');
        if (tilawahPill && tilawahPill.dataset.taskId) {
          e.preventDefault();
          this.toggleTask(tilawahPill.dataset.taskId, this.state.selectedDate);
          return;
        }

        const itemEl = e.target.closest('.todo-item');
        if (itemEl && itemEl.dataset.taskId) {
          e.preventDefault();
          this.toggleTask(itemEl.dataset.taskId, this.state.selectedDate);
        }
      }
    });

    // Generic Modal Close buttons
    document.querySelectorAll('[data-close]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.closeModal(btn.dataset.close);
      });
    });

    // Backdrop click close
    document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          this.closeModal(backdrop.id);
        }
      });
    });

    // Refresh App Button (Bust caches, update SW, reload version)
    const btnRefreshApp = document.getElementById('btnRefreshApp');
    if (btnRefreshApp) {
      btnRefreshApp.addEventListener('click', async () => {
        try {
          this.showToast('Memeriksa pembaruan & memuat ulang... 🔄');
          if ('serviceWorker' in navigator) {
            const registrations = await navigator.serviceWorker.getRegistrations();
            for (const reg of registrations) {
              await reg.update();
            }
          }
          if ('caches' in window) {
            const cacheNames = await caches.keys();
            await Promise.all(cacheNames.map(name => caches.delete(name)));
          }
          setTimeout(() => {
            window.location.reload(true);
          }, 350);
        } catch (err) {
          window.location.reload(true);
        }
      });
    }

    // Edit Profile Modal Handling
    document.getElementById('btnEditProfile').addEventListener('click', () => {
      document.getElementById('inputName').value = this.state.profile.name;
      document.getElementById('inputHandle').value = this.state.profile.handle;
      document.getElementById('inputBio').value = this.state.profile.bio;

      const currentStatus = this.state.profile.status || 'Istiqomah';
      const sel = document.getElementById('selectProfileStatus');
      const customGroup = document.getElementById('groupCustomStatus');
      const inputCustom = document.getElementById('inputStatus');

      if (['Istiqomah', 'Iman lagi naik', 'Iman lagi turun'].includes(currentStatus)) {
        sel.value = currentStatus;
        customGroup.style.display = 'none';
      } else {
        sel.value = 'custom';
        customGroup.style.display = 'block';
        inputCustom.value = currentStatus;
      }

      this.openModal('modalEditProfile');
    });

    // Select status dropdown change in edit profile modal
    document.getElementById('selectProfileStatus')?.addEventListener('change', (e) => {
      const customGroup = document.getElementById('groupCustomStatus');
      if (e.target.value === 'custom') {
        customGroup.style.display = 'block';
      } else {
        customGroup.style.display = 'none';
      }
    });

    // Form: Edit Profile Submit
    document.getElementById('formEditProfile').addEventListener('submit', (e) => {
      e.preventDefault();
      this.state.profile.name = document.getElementById('inputName').value.trim();
      this.state.profile.handle = document.getElementById('inputHandle').value.trim();
      this.state.profile.bio = document.getElementById('inputBio').value.trim();

      const selStatus = document.getElementById('selectProfileStatus').value;
      if (selStatus === 'custom') {
        this.state.profile.status = document.getElementById('inputStatus').value.trim() || 'Istiqomah';
      } else {
        this.state.profile.status = selStatus;
      }

      this.saveToStorage();
      this.renderProfile();
      this.closeModal('modalEditProfile');
      this.showToast('Profil berhasil disimpan!');
    });

    // Change Cover Photo
    const coverBtn = document.getElementById('btnChangeCover');
    const coverInput = document.getElementById('coverFileInput');
    coverBtn.addEventListener('click', () => coverInput.click());
    coverInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        this.handleImageUpload(e.target.files[0], 'cover');
      }
    });

    // Change Avatar Photo
    const avatarBtn = document.getElementById('btnChangeAvatar');
    const avatarInput = document.getElementById('avatarFileInput');
    avatarBtn.addEventListener('click', () => avatarInput.click());
    avatarInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        this.handleImageUpload(e.target.files[0], 'avatar');
      }
    });

    // Open Add Task Modal
    document.getElementById('btnOpenAddTask').addEventListener('click', () => {
      document.getElementById('formAddTask').reset();
      this.openModal('modalAddTask');
    });

    // Form: Add Task Submit
    document.getElementById('formAddTask').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('inputTaskTitle').value.trim();
      const category = document.getElementById('selectTaskCategory').value;
      const target = document.getElementById('inputTaskTarget').value.trim();
      if (title) {
        this.addTask(title, category, target);
        this.closeModal('modalAddTask');
      }
    });

    // Open Google Drive Backup Modal
    const openBackup = () => this.openModal('modalBackup');
    document.getElementById('navBackup')?.addEventListener('click', openBackup);

    // Reset Data
    document.getElementById('btnResetData').addEventListener('click', () => {
      this.resetAllData();
    });

    // Bottom Navigation Quick Links
    document.getElementById('navHome').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('navHeatmapScroll').addEventListener('click', () => {
      document.querySelector('.github-section').scrollIntoView({ behavior: 'smooth' });
    });

    // Resize event: re-render heatmap so grid dynamically fills screen width if orientation/size changes
    window.addEventListener('resize', () => {
      clearTimeout(this._resizeTimer);
      this._resizeTimer = setTimeout(() => {
        this.renderHeatmap();
      }, 150);
    });
  }
}

// Instantiate on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  window.mutabaahApp = new MutabaahApp();
});
