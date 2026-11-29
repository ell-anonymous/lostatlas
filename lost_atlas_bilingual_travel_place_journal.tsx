import React, {
  useState,
  useEffect,
  useMemo,
  useContext,
  createContext,
  useRef,
  useCallback
} from 'react';
import {
  Compass,
  MapPin,
  Plus,
  Search,
  Filter,
  Calendar,
  Heart,
  Trash2,
  Edit3,
  ExternalLink,
  Settings,
  LogOut,
  Globe,
  Check,
  ChevronDown,
  LayoutDashboard,
  Map,
  Tags,
  ArrowLeft,
  X,
  User,
  Lock,
  Mail,
  AlertCircle,
  CheckCircle2,
  Database,
  Copy,
  FileText,
  Navigation,
  Sparkles,
  Image as ImageIcon,
  ShieldCheck,
  Menu,
  Eye,
  EyeOff,
  Sun,
  Moon
} from 'lucide-react';

// ============================================================================
// 1. INTERNATIONALIZATION (i18n) DICTIONARY — ID (DEFAULT) & EN
// ============================================================================
const TRANSLATIONS = {
  id: {
    app: {
      name: 'LOST ATLAS',
      tagline: 'Jurnal Perjalanan & Peta Pribadi',
      footer: 'LOST ATLAS • Sistem Bilingual (id / en) • Integritas Data Terjaga'
    },
    nav: {
      dashboard: 'Dasbor',
      places: 'Tempat Saya',
      categories: 'Kategori',
      settings: 'Pengaturan',
      logout: 'Keluar',
      addPlace: 'Tambah Tempat'
    },
    language: {
      selectorLabel: 'Pilih Bahasa',
      indonesian: 'Bahasa Indonesia',
      english: 'English',
      current: 'Bahasa Aktif',
      savedLocal: 'Preferensi bahasa disimpan secara lokal.',
      savedAccount: 'Preferensi bahasa disinkronkan ke akun Anda.'
    },
    theme: {
      toggleLabel: 'Ubah Tema Tampilan',
      light: 'Mode Terang',
      dark: 'Mode Gelap',
      lightDesc: 'Kertas jurnal kartografi hangat',
      darkDesc: 'Mode malam obsidian kontras nyaman',
      sectionTitle: 'Tampilan & Preferensi Tema',
      sectionDescription: 'Pilih tema terang atau gelap untuk kenyamanan membaca jurnal perjalanan Anda.',
      currentLabel: 'Tema Saat Ini',
      savedNotice: 'Preferensi tema tampilan diperbarui.'
    },
    auth: {
      welcomeBack: 'Selamat Datang Kembali',
      loginSubtitle: 'Masuk untuk mengakses peta pribadi dan catatan perjalanan Anda.',
      createAccount: 'Buat Akun Baru',
      registerSubtitle: 'Mulai dokumentasikan setiap tempat berkesan di LOST ATLAS.',
      forgotTitle: 'Atur Ulang Kata Sandi',
      forgotSubtitle: 'Masukkan email terdaftar Anda untuk menerima tautan pemulihan.',
      nameLabel: 'Nama Lengkap',
      namePlaceholder: 'Contoh: Arka Pratama',
      emailLabel: 'Alamat Email',
      emailPlaceholder: 'nama@email.com',
      passwordLabel: 'Kata Sandi',
      passwordPlaceholder: 'Minimal 6 karakter',
      confirmPasswordLabel: 'Konfirmasi Kata Sandi',
      confirmPasswordPlaceholder: 'Ulangi kata sandi Anda',
      forgotLink: 'Lupa kata sandi?',
      loginBtn: 'Masuk ke Atlas',
      registerBtn: 'Daftar Sekarang',
      sendResetBtn: 'Kirim Tautan Pemulihan',
      demoLoginBtn: 'Masuk Cepat dengan Akun Demo',
      noAccount: 'Belum memiliki akun?',
      switchRegister: 'Daftar di sini',
      haveAccount: 'Sudah memiliki akun?',
      switchLogin: 'Masuk di sini',
      backToLogin: 'Kembali ke halaman masuk',
      guestLanguageNotice: 'Akun baru otomatis menggunakan Bahasa Indonesia sebagai bahasa bawaan.',
      errors: {
        requiredFields: 'Harap lengkapi semua kolom yang wajib diisi.',
        invalidEmail: 'Format alamat email tidak valid.',
        passwordTooShort: 'Kata sandi harus terdiri dari minimal 6 karakter.',
        passwordMismatch: 'Konfirmasi kata sandi tidak cocok.',
        invalidCredentials: 'Email atau kata sandi salah. Silakan periksa kembali.',
        emailExists: 'Alamat email ini sudah terdaftar.',
        sessionExpired: 'Sesi Anda telah berakhir. Silakan masuk kembali.'
      },
      success: {
        login: 'Berhasil masuk! Selamat datang kembali di LOST ATLAS.',
        register: 'Pendaftaran berhasil! Preferensi Bahasa Indonesia telah diaktifkan.',
        resetSent: 'Tautan pemulihan kata sandi telah dikirim ke email Anda.',
        logout: 'Anda telah keluar dari akun.'
      },
      logoutConfirmTitle: 'Konfirmasi Keluar',
      logoutConfirmBody: 'Apakah Anda yakin ingin keluar? Semua tempat tersimpan, kategori, catatan, dan preferensi bahasa Anda tetap aman.'
    },
    dashboard: {
      title: 'Dasbor Perjalanan',
      welcome: 'Halo, {{name}}',
      subtitle: 'Ringkasan seluruh destinasi, catatan lapangan, dan kenangan perjalanan Anda.',
      stats: {
        totalPlaces: 'Total Tempat',
        totalPlacesSub: 'Destinasi tersimpan',
        visitedThisYear: 'Kunjungan Tahun Ini',
        visitedThisYearSub: 'Tercatat di tahun {{year}}',
        favorites: 'Tempat Favorit',
        favoritesSub: 'Ditandai sebagai favorit',
        categoriesCount: 'Kategori Aktif',
        categoriesCountSub: 'Bawaan & kategori khusus'
      },
      recentTitle: 'Tempat Baru Ditambahkan',
      recentSubtitle: 'Catatan perjalanan terbaru dalam atlas pribadi Anda.',
      viewAll: 'Lihat Semua Tempat',
      emptyTitle: 'Belum Ada Tempat Tersimpan',
      emptySubtitle: 'Mulai petualangan Anda dengan menambahkan tempat pertama ke dalam LOST ATLAS.',
      emptyCta: 'Tambah Tempat Pertama'
    },
    places: {
      title: 'Tempat Saya',
      subtitle: 'Kelola seluruh lokasi, koordinat, dan catatan perjalanan Anda.',
      addNew: 'Tambah Tempat Baru',
      editPlace: 'Edit Tempat',
      deletePlace: 'Hapus Tempat',
      viewDetails: 'Lihat Detail',
      searchPlaceholder: 'Cari nama tempat, lokasi, atau catatan...',
      filterCategory: 'Semua Kategori',
      filterYear: 'Semua Tahun',
      sortNewest: 'Urutkan: Terbaru',
      sortOldest: 'Urutkan: Terlama',
      clearFilters: 'Reset Filter',
      showingCount: 'Menampilkan {{count}} dari {{total}} tempat',
      noResultsTitle: 'Tidak Ada Hasil Ditemukan',
      noResultsSubtitle: 'Tidak ada tempat yang cocok dengan kata kunci atau filter yang dipilih.',
      favoriteAdd: 'Tandai Favorit',
      favoriteRemove: 'Hapus dari Favorit',
      form: {
        name: 'Nama Tempat',
        namePlaceholder: 'Contoh: Kawah Bromo',
        location: 'Lokasi / Kota / Wilayah',
        locationPlaceholder: 'Contoh: Probolinggo, Jawa Timur',
        category: 'Kategori',
        visitDate: 'Tanggal Kunjungan',
        latitude: 'Garis Lintang (Latitude)',
        longitude: 'Garis Bujur (Longitude)',
        coordinatesHelp: 'Opsional. Digunakan untuk membuka titik presisi di Google Maps.',
        photoUrl: 'URL Foto Sampul',
        photoPlaceholder: 'https://images.unsplash.com/...',
        description: 'Deskripsi Singkat',
        descriptionPlaceholder: 'Ceritakan suasana atau daya tarik utama tempat ini...',
        notes: 'Catatan Pribadi',
        notesPlaceholder: 'Tips perjalanan, rute terbaik, atau kenangan khusus...',
        isFavorite: 'Simpan ke daftar tempat favorit',
        saveBtn: 'Simpan Tempat',
        updateBtn: 'Simpan Perubahan',
        cancelBtn: 'Batal'
      },
      validation: {
        nameRequired: 'Nama tempat wajib diisi.',
        locationRequired: 'Lokasi wajib diisi.',
        dateRequired: 'Tanggal kunjungan wajib diisi.',
        invalidCoords: 'Koordinat harus berupa angka valid (contoh: -7.9425 dan 112.9530).'
      },
      notifications: {
        created: 'Tempat baru berhasil disimpan ke atlas Anda.',
        updated: 'Perubahan tempat berhasil diperbarui.',
        deleted: 'Tempat berhasil dihapus.',
        favoriteUpdated: 'Status favorit diperbarui.'
      },
      deleteConfirmTitle: 'Hapus Tempat Ini?',
      deleteConfirmBody: 'Tindakan ini akan menghapus "{{name}}" secara permanen dari daftar perjalanan Anda.'
    },
    details: {
      back: 'Kembali',
      placeInfo: 'Informasi Tempat',
      location: 'Lokasi',
      coordinates: 'Koordinat Google Maps',
      noCoordinates: 'Koordinat belum dicatat',
      dateVisited: 'Tanggal Kunjungan',
      category: 'Kategori',
      description: 'Deskripsi',
      notes: 'Catatan Pribadi',
      noNotes: 'Belum ada catatan pribadi untuk tempat ini.',
      openMaps: 'Buka di Google Maps',
      copyCoords: 'Salin Koordinat',
      coordsCopied: 'Koordinat berhasil disalin ke papan klip.'
    },
    categories: {
      title: 'Kategori Tempat',
      subtitle: 'Kategori bawaan otomatis diterjemahkan tanpa mengubah data asli. Kategori khusus Anda tetap dipertahankan apa adanya.',
      predefinedTitle: 'Kategori Bawaan Sistem',
      customTitle: 'Kategori Khusus Buatan Anda',
      addCustomLabel: 'Tambah Kategori Khusus',
      addCustomPlaceholder: 'Nama kategori baru...',
      addCustomBtn: 'Tambah Kategori',
      emptyCustom: 'Belum ada kategori khusus. Tambahkan kategori sesuai gaya perjalanan Anda.',
      placesCount: '{{count}} tempat',
      preservedBadge: 'Teks Asli Terjaga',
      systemBadge: 'ID: {{id}}',
      items: {
        nature: 'Wisata Alam',
        beach: 'Pantai',
        mountain: 'Gunung',
        culinary: 'Kuliner',
        cafe: 'Kafe',
        city: 'Kota',
        historical: 'Sejarah',
        other: 'Lainnya'
      },
      notifications: {
        added: 'Kategori khusus berhasil ditambahkan.',
        deleted: 'Kategori khusus berhasil dihapus.',
        duplicate: 'Nama kategori tersebut sudah ada.'
      }
    },
    settings: {
      title: 'Pengaturan Akun',
      subtitle: 'Kelola preferensi bahasa, informasi akun, dan konfigurasi skema Supabase.',
      languageSection: {
        title: 'Preferensi Bahasa',
        description: 'Pilih bahasa antarmuka untuk seluruh halaman LOST ATLAS. Perubahan diterapkan seketika tanpa memuat ulang halaman.',
        currentLabel: 'Bahasa Saat Ini',
        syncedSupabase: 'Tersinkronisasi dengan penyimpanan preferensi pengguna'
      },
      accountSection: {
        title: 'Informasi Akun',
        name: 'Nama Pengguna',
        email: 'Email Terdaftar',
        userId: 'ID Pengguna',
        defaultLangNote: 'Bahasa bawaan akun baru: Bahasa Indonesia (id)'
      },
      supabaseSection: {
        title: 'Migrasi SQL & Kebijakan RLS Supabase',
        description: 'Gunakan skrip SQL berikut pada Supabase SQL Editor untuk membuat tabel user_preferences beserta Row Level Security (RLS).',
        copySqlBtn: 'Salin Skrip SQL',
        copiedSqlBtn: 'SQL Tersalin!'
      }
    },
    common: {
      save: 'Simpan',
      cancel: 'Batal',
      delete: 'Hapus',
      confirm: 'Konfirmasi',
      close: 'Tutup',
      loading: 'Memuat data...'
    }
  },

  en: {
    app: {
      name: 'LOST ATLAS',
      tagline: 'Personal Travel & Place Journal',
      footer: 'LOST ATLAS • Bilingual System (id / en) • User Data Integrity Preserved'
    },
    nav: {
      dashboard: 'Dashboard',
      places: 'My Places',
      categories: 'Categories',
      settings: 'Settings',
      logout: 'Logout',
      addPlace: 'Add Place'
    },
    language: {
      selectorLabel: 'Select Language',
      indonesian: 'Bahasa Indonesia',
      english: 'English',
      current: 'Active Language',
      savedLocal: 'Language preference saved locally.',
      savedAccount: 'Language preference synced to your account.'
    },
    theme: {
      toggleLabel: 'Toggle Color Theme',
      light: 'Light Mode',
      dark: 'Dark Mode',
      lightDesc: 'Warm cartographic journal parchment',
      darkDesc: 'Nocturnal obsidian low-glare palette',
      sectionTitle: 'Appearance & Theme Preferences',
      sectionDescription: 'Switch between light and dark themes for comfortable reading across your travel journal.',
      currentLabel: 'Current Theme',
      savedNotice: 'Display theme preference updated.'
    },
    auth: {
      welcomeBack: 'Welcome Back',
      loginSubtitle: 'Sign in to access your personal map and travel logs.',
      createAccount: 'Create a New Account',
      registerSubtitle: 'Start documenting every memorable place in LOST ATLAS.',
      forgotTitle: 'Reset Password',
      forgotSubtitle: 'Enter your registered email address to receive a recovery link.',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Arka Pratama',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@email.com',
      passwordLabel: 'Password',
      passwordPlaceholder: 'At least 6 characters',
      confirmPasswordLabel: 'Confirm Password',
      confirmPasswordPlaceholder: 'Re-enter your password',
      forgotLink: 'Forgot password?',
      loginBtn: 'Sign In to Atlas',
      registerBtn: 'Create Account',
      sendResetBtn: 'Send Recovery Link',
      demoLoginBtn: 'Quick Sign In with Demo Account',
      noAccount: "Don't have an account yet?",
      switchRegister: 'Register here',
      haveAccount: 'Already have an account?',
      switchLogin: 'Sign in here',
      backToLogin: 'Back to sign in',
      guestLanguageNotice: 'New accounts default to Bahasa Indonesia (id) automatically.',
      errors: {
        requiredFields: 'Please fill in all required fields.',
        invalidEmail: 'Please enter a valid email address.',
        passwordTooShort: 'Password must be at least 6 characters long.',
        passwordMismatch: 'Password confirmation does not match.',
        invalidCredentials: 'Incorrect email or password. Please try again.',
        emailExists: 'This email address is already registered.',
        sessionExpired: 'Your session has expired. Please sign in again.'
      },
      success: {
        login: 'Signed in successfully! Welcome back to LOST ATLAS.',
        register: 'Registration successful! Default language initialized to Bahasa Indonesia.',
        resetSent: 'A password recovery link has been sent to your email.',
        logout: 'You have been signed out.'
      },
      logoutConfirmTitle: 'Confirm Logout',
      logoutConfirmBody: 'Are you sure you want to log out? All your saved places, categories, notes, and language preferences remain intact.'
    },
    dashboard: {
      title: 'Travel Dashboard',
      welcome: 'Hello, {{name}}',
      subtitle: 'An overview of your saved destinations, field notes, and travel memories.',
      stats: {
        totalPlaces: 'Total Places',
        totalPlacesSub: 'Saved destinations',
        visitedThisYear: 'Visited This Year',
        visitedThisYearSub: 'Logged in {{year}}',
        favorites: 'Favorite Places',
        favoritesSub: 'Marked as favorites',
        categoriesCount: 'Active Categories',
        categoriesCountSub: 'Predefined & custom tags'
      },
      recentTitle: 'Recently Added Places',
      recentSubtitle: 'Latest travel entries recorded in your personal atlas.',
      viewAll: 'View All Places',
      emptyTitle: 'No Places Saved Yet',
      emptySubtitle: 'Begin your journey by adding your very first destination to LOST ATLAS.',
      emptyCta: 'Add Your First Place'
    },
    places: {
      title: 'My Places',
      subtitle: 'Manage all your locations, coordinates, and personal travel notes.',
      addNew: 'Add New Place',
      editPlace: 'Edit Place',
      deletePlace: 'Delete Place',
      viewDetails: 'View Details',
      searchPlaceholder: 'Search place name, location, or notes...',
      filterCategory: 'All Categories',
      filterYear: 'All Years',
      sortNewest: 'Sort: Newest First',
      sortOldest: 'Sort: Oldest First',
      clearFilters: 'Clear Filters',
      showingCount: 'Showing {{count}} of {{total}} places',
      noResultsTitle: 'No Results Found',
      noResultsSubtitle: 'No places match your current search query or selected filters.',
      favoriteAdd: 'Add to Favorites',
      favoriteRemove: 'Remove from Favorites',
      form: {
        name: 'Place Name',
        namePlaceholder: 'e.g. Mount Bromo Crater',
        location: 'Location / City / Region',
        locationPlaceholder: 'e.g. Probolinggo, East Java',
        category: 'Category',
        visitDate: 'Visit Date',
        latitude: 'Latitude',
        longitude: 'Longitude',
        coordinatesHelp: 'Optional. Used to open exact pin coordinates in Google Maps.',
        photoUrl: 'Cover Photo URL',
        photoPlaceholder: 'https://images.unsplash.com/...',
        description: 'Short Description',
        descriptionPlaceholder: 'Describe the atmosphere or highlights of this place...',
        notes: 'Personal Notes',
        notesPlaceholder: 'Travel tips, best routes, or personal memories...',
        isFavorite: 'Save to favorite places',
        saveBtn: 'Save Place',
        updateBtn: 'Save Changes',
        cancelBtn: 'Cancel'
      },
      validation: {
        nameRequired: 'Place name is required.',
        locationRequired: 'Location is required.',
        dateRequired: 'Visit date is required.',
        invalidCoords: 'Coordinates must be valid numbers (e.g. -7.9425 and 112.9530).'
      },
      notifications: {
        created: 'New place saved to your atlas.',
        updated: 'Place changes updated successfully.',
        deleted: 'Place removed from your atlas.',
        favoriteUpdated: 'Favorite status updated.'
      },
      deleteConfirmTitle: 'Delete This Place?',
      deleteConfirmBody: 'This will permanently remove "{{name}}" from your travel journal.'
    },
    details: {
      back: 'Back',
      placeInfo: 'Place Information',
      location: 'Location',
      coordinates: 'Google Maps Coordinates',
      noCoordinates: 'No coordinates recorded',
      dateVisited: 'Date Visited',
      category: 'Category',
      description: 'Description',
      notes: 'Personal Notes',
      noNotes: 'No personal notes added for this place yet.',
      openMaps: 'Open in Google Maps',
      copyCoords: 'Copy Coordinates',
      coordsCopied: 'Coordinates copied to clipboard.'
    },
    categories: {
      title: 'Place Categories',
      subtitle: 'Predefined categories translate automatically without altering database IDs. Your custom categories remain preserved verbatim.',
      predefinedTitle: 'System Predefined Categories',
      customTitle: 'Your Custom Categories',
      addCustomLabel: 'Add Custom Category',
      addCustomPlaceholder: 'New category name...',
      addCustomBtn: 'Add Category',
      emptyCustom: 'No custom categories yet. Create categories tailored to your travels.',
      placesCount: '{{count}} places',
      preservedBadge: 'Original Text Preserved',
      systemBadge: 'ID: {{id}}',
      items: {
        nature: 'Nature',
        beach: 'Beach',
        mountain: 'Mountain',
        culinary: 'Food & Dining',
        cafe: 'Cafes',
        city: 'City',
        historical: 'Historical Places',
        other: 'Other'
      },
      notifications: {
        added: 'Custom category added.',
        deleted: 'Custom category removed.',
        duplicate: 'A category with that name already exists.'
      }
    },
    settings: {
      title: 'Account Settings',
      subtitle: 'Manage your language preferences, account details, and Supabase schema configuration.',
      languageSection: {
        title: 'Language Preferences',
        description: 'Choose the interface language across LOST ATLAS. Changes apply immediately without reloading the page.',
        currentLabel: 'Current Language',
        syncedSupabase: 'Synchronized with user preference storage'
      },
      accountSection: {
        title: 'Account Information',
        name: 'Display Name',
        email: 'Registered Email',
        userId: 'User ID',
        defaultLangNote: 'Default language for new accounts: Bahasa Indonesia (id)'
      },
      supabaseSection: {
        title: 'Supabase SQL Migration & RLS Policies',
        description: 'Run this SQL script in your Supabase SQL Editor to create the user_preferences table with Row Level Security (RLS).',
        copySqlBtn: 'Copy SQL Script',
        copiedSqlBtn: 'SQL Copied!'
      }
    },
    common: {
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      confirm: 'Confirm',
      close: 'Close',
      loading: 'Loading...'
    }
  }
};

// ============================================================================
// 2. SUPABASE SQL MIGRATION & RLS POLICIES SPECIFICATION
// ============================================================================
const SUPABASE_SQL_MIGRATION = `-- 1. Create user_preferences table
CREATE TABLE IF NOT EXISTS public.user_preferences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE
        REFERENCES auth.users(id)
        ON DELETE CASCADE,
    language TEXT NOT NULL DEFAULT 'id'
        CHECK (language IN ('id', 'en')),
    theme TEXT NOT NULL DEFAULT 'light'
        CHECK (theme IN ('light', 'dark')),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;

-- 3. RLS Policies
CREATE POLICY "Users can view their own preferences"
ON public.user_preferences FOR SELECT TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own preferences"
ON public.user_preferences FOR INSERT TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own preferences"
ON public.user_preferences FOR UPDATE TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);`;

// ============================================================================
// 3. STORAGE KEYS, PREDEFINED CATEGORIES & SEED DATA
// ============================================================================
const STORAGE_KEYS = {
  LANGUAGE: 'lost_atlas_language',
  THEME: 'lost_atlas_theme',
  USERS: 'lost_atlas_users_v1',
  SESSION: 'lost_atlas_session_v1',
  USER_PREFS: 'lost_atlas_user_preferences_v1',
  PLACES_PREFIX: 'lost_atlas_places_v1_',
  CUSTOM_CATS_PREFIX: 'lost_atlas_custom_categories_v1_'
};

const PREDEFINED_CATEGORY_IDS = [
  'nature',
  'beach',
  'mountain',
  'culinary',
  'cafe',
  'city',
  'historical',
  'other'
];

const DEMO_USER = {
  id: '00000000-0000-4000-8000-000000000001',
  name: 'Arka Pratama',
  email: 'arka@lostatlas.id',
  password: 'password123'
};

const SEED_PLACES = [
  {
    id: 'place-seed-1',
    name: 'Kawah Bromo & Lautan Pasir',
    location: 'Taman Nasional Bromo Tengger Semeru, Jawa Timur',
    categoryId: 'mountain',
    visitDate: '2026-08-17',
    latitude: '-7.942493',
    longitude: '112.953012',
    photoUrl: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1000&q=80',
    description: 'Kabut pagi menyelimuti kaldera Tengger tepat sebelum matahari terbit di balik Gunung Semeru.',
    notes: 'Berangkat dari Cemoro Lawang pukul 03.00 pagi. Bawa jaket tebal karena suhu turun hingga 6°C.',
    isFavorite: true,
    createdAt: '2026-08-18T08:00:00.000Z'
  },
  {
    id: 'place-seed-2',
    name: 'Pantai Tanjung Tinggi',
    location: 'Belitung, Kepulauan Bangka Belitung',
    categoryId: 'beach',
    visitDate: '2026-05-12',
    latitude: '-2.551944',
    longitude: '107.721389',
    photoUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    description: 'Formasi batu granit raksasa di tepi perairan jernih berwarna biru kehijauan.',
    notes: 'Waktu terbaik untuk memotret adalah sore hari menjelang matahari terbenam di sisi barat pantai.',
    isFavorite: true,
    createdAt: '2026-05-14T10:30:00.000Z'
  },
  {
    id: 'place-seed-3',
    name: 'Kopi Tuku Cipete',
    location: 'Jakarta Selatan, DKI Jakarta',
    categoryId: 'cafe',
    visitDate: '2026-11-04',
    latitude: '-6.278512',
    longitude: '106.803124',
    photoUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80',
    description: 'Singgah sejenak menikmati es kopi susu tetangga sebelum melanjutkan perjalanan.',
    notes: 'Tempat singgah favorit saat menyusuri kawasan Cipete di pagi hari.',
    isFavorite: false,
    createdAt: '2026-11-04T09:15:00.000Z'
  }
];

// ============================================================================
// 4. LOCALE-AWARE DATE & NUMBER UTILITIES (TIMEZONE-SAFE CALENDAR DATES)
// ============================================================================
function formatCalendarDate(dateString, language) {
  if (!dateString) return '-';
  const parts = dateString.split('-');
  if (parts.length !== 3) return dateString;
  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  const localCalendarDate = new Date(year, month, day);
  if (Number.isNaN(localCalendarDate.getTime())) return dateString;

  const locale = language === 'id' ? 'id-ID' : 'en-US';
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(localCalendarDate);
}

function formatLocalizedNumber(num, language) {
  const locale = language === 'id' ? 'id-ID' : 'en-US';
  return new Intl.NumberFormat(locale).format(num);
}

// ============================================================================
// 5. i18n CONTEXT & HOOK WITH INDONESIAN FALLBACK
// ============================================================================
const I18nContext = createContext(null);

function resolveNestedKey(obj, keyPath) {
  return keyPath.split('.').reduce((acc, part) => {
    if (acc && typeof acc === 'object' && part in acc) {
      return acc[part];
    }
    return undefined;
  }, obj);
}

function useTranslation() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useTranslation must be used within I18nProvider');
  return ctx;
}

// ============================================================================
// 5B. THEME SWITCHER COMPONENT (LIGHT / DARK MODE)
// ============================================================================
function ThemeSwitcher({ variant = 'icon', onThemeChanged }) {
  const { t, theme, toggleTheme, setTheme } = useTranslation();
  const isDark = theme === 'dark';

  const handleSelect = (nextTheme) => {
    if (nextTheme !== theme) {
      setTheme(nextTheme);
      if (onThemeChanged) onThemeChanged(nextTheme);
    }
  };

  if (variant === 'cards') {
    const modes = [
      {
        code: 'light',
        icon: Sun,
        label: t('theme.light'),
        desc: t('theme.lightDesc')
      },
      {
        code: 'dark',
        icon: Moon,
        label: t('theme.dark'),
        desc: t('theme.darkDesc')
      }
    ];

    return (
      <div
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        role="radiogroup"
        aria-label={t('theme.toggleLabel')}
      >
        {modes.map((m) => {
          const Icon = m.icon;
          const isSelected = theme === m.code;
          return (
            <button
              key={m.code}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => handleSelect(m.code)}
              className={`flex items-center justify-between p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                isSelected
                  ? isDark
                    ? 'border-amber-500 bg-amber-500/10 text-stone-100 shadow-sm'
                    : 'border-amber-700 bg-amber-50/70 text-stone-900 shadow-sm'
                  : isDark
                  ? 'border-stone-800 bg-stone-900/70 text-stone-300 hover:border-stone-700 hover:bg-stone-800/80'
                  : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    m.code === 'dark'
                      ? 'bg-stone-800 text-amber-400 border border-stone-700'
                      : 'bg-amber-100 text-amber-800 border border-amber-200'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold text-sm sm:text-base">{m.label}</div>
                  <div className={`text-xs ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                    {m.desc}
                  </div>
                </div>
              </div>
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                  isSelected
                    ? isDark
                      ? 'bg-amber-500 border-amber-500 text-stone-950'
                      : 'bg-amber-700 border-amber-700 text-white'
                    : isDark
                    ? 'border-stone-700 bg-stone-900'
                    : 'border-stone-300 bg-white'
                }`}
              >
                {isSelected && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
              </div>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        toggleTheme();
        if (onThemeChanged) onThemeChanged(isDark ? 'light' : 'dark');
      }}
      title={isDark ? t('theme.light') : t('theme.dark')}
      aria-label={t('theme.toggleLabel')}
      className={`inline-flex items-center justify-center p-2 rounded-lg border text-sm font-medium shadow-xs transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-600/40 ${
        isDark
          ? 'border-stone-700 bg-stone-800/90 hover:bg-stone-700 text-amber-400'
          : 'border-stone-200 bg-white/90 hover:bg-stone-100 text-stone-700'
      }`}
    >
      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
}

// ============================================================================
// 6. LANGUAGE SWITCHER COMPONENT (DESKTOP & MOBILE ACCESSIBLE)
// ============================================================================
function LanguageSwitcher({ variant = 'navbar', onLanguageChanged }) {
  const { language, setLanguage, t, theme } = useTranslation();
  const isDark = theme === 'dark';
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const options = [
    { code: 'id', flag: '🇮🇩', label: 'Bahasa Indonesia', short: 'ID' },
    { code: 'en', flag: '🇬🇧', label: 'English', short: 'EN' }
  ];

  const activeOption = options.find((o) => o.code === language) || options[0];

  const handleSelect = (code) => {
    if (code !== language) {
      setLanguage(code);
      if (onLanguageChanged) {
        onLanguageChanged(code);
      }
    }
    setOpen(false);
  };

  if (variant === 'cards') {
    return (
      <div
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        role="radiogroup"
        aria-label={t('language.selectorLabel')}
      >
        {options.map((opt) => {
          const isSelected = language === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => handleSelect(opt.code)}
              className={`flex items-center justify-between p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                isSelected
                  ? isDark
                    ? 'border-amber-500 bg-amber-500/10 text-stone-100 shadow-sm'
                    : 'border-amber-700 bg-amber-50/70 text-stone-900 shadow-sm'
                  : isDark
                  ? 'border-stone-800 bg-stone-900/70 text-stone-300 hover:border-stone-700 hover:bg-stone-800/80'
                  : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl" aria-hidden="true">{opt.flag}</span>
                <div>
                  <div className="font-semibold text-sm sm:text-base">{opt.label}</div>
                  <div className={`text-xs uppercase tracking-wider font-mono ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                    {opt.code === 'id' ? 'Default • id-ID' : 'International • en-US'}
                  </div>
                </div>
              </div>
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                  isSelected
                    ? isDark
                      ? 'bg-amber-500 border-amber-500 text-stone-950'
                      : 'bg-amber-700 border-amber-700 text-white'
                    : isDark
                    ? 'border-stone-700 bg-stone-900'
                    : 'border-stone-300 bg-white'
                }`}
              >
                {isSelected && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
              </div>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('language.selectorLabel')}
        className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium shadow-xs transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-600/40 ${
          isDark
            ? 'border-stone-700 bg-stone-800/90 hover:bg-stone-700 text-stone-100'
            : 'border-stone-200 bg-white/90 hover:bg-stone-100 text-stone-800'
        }`}
      >
        <span className="text-base leading-none" aria-hidden="true">{activeOption.flag}</span>
        <span className="hidden sm:inline">{activeOption.label}</span>
        <span className="sm:hidden font-semibold">{activeOption.short}</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${isDark ? 'text-stone-400' : 'text-stone-500'} ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t('language.selectorLabel')}
          className={`absolute right-0 mt-2 w-52 rounded-xl border shadow-lg py-1.5 z-50 ${
            isDark
              ? 'bg-stone-900 border-stone-700'
              : 'bg-white border-stone-200'
          }`}
        >
          <div className={`px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider border-b ${
            isDark ? 'text-stone-400 border-stone-800' : 'text-stone-400 border-stone-100'
          }`}>
            {t('language.selectorLabel')}
          </div>
          {options.map((opt) => {
            const isSelected = language === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(opt.code)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 text-sm transition-colors cursor-pointer ${
                  isSelected
                    ? isDark
                      ? 'bg-amber-500/15 text-amber-300 font-semibold'
                      : 'bg-amber-50/90 text-amber-900 font-semibold'
                    : isDark
                    ? 'text-stone-200 hover:bg-stone-800'
                    : 'text-stone-700 hover:bg-stone-50'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className="text-base" aria-hidden="true">{opt.flag}</span>
                  <span>{opt.label}</span>
                </span>
                {isSelected && <Check className={`w-4 h-4 stroke-[2.5] ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 7. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // --- Language State (Default: Bahasa Indonesia 'id') ---
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LANGUAGE);
      if (saved === 'id' || saved === 'en') return saved;
    } catch {
      // Ignore storage access error
    }
    return 'id';
  });

  // --- Theme State (Default: Light Mode 'light') ---
  const [theme, setThemeState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage access error
    }
    return 'light';
  });

  const isDark = theme === 'dark';

  // --- Auth & User Preferences State ---
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const rawSession = localStorage.getItem(STORAGE_KEYS.SESSION);
      return rawSession ? JSON.parse(rawSession) : null;
    } catch {
      return null;
    }
  });

  // --- Navigation & UI Modals State ---
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [placeModalState, setPlaceModalState] = useState({ open: false, place: null });
  const [deleteTargetPlace, setDeleteTargetPlace] = useState(null);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // --- User Data State (Places & Custom Categories) ---
  const [places, setPlaces] = useState([]);
  const [customCategories, setCustomCategories] = useState([]);

  // Track latest language selection timestamp to prevent stale async overwrites
  const lastLanguageChangeRef = useRef(0);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(timer);
  }, [toast]);

  // --- Translation Function with Indonesian Fallback ---
  const t = useCallback(
    (key, params = {}) => {
      let raw = resolveNestedKey(TRANSLATIONS[language], key);
      if (raw === undefined) {
        raw = resolveNestedKey(TRANSLATIONS.id, key);
      }
      if (typeof raw !== 'string') {
        return key;
      }
      return raw.replace(/\{\{(\w+)\}\}/g, (_, paramKey) =>
        params[paramKey] !== undefined ? String(params[paramKey]) : ''
      );
    },
    [language]
  );

  // --- Helper: Display Category Name (Predefined Translated, Custom Verbatim) ---
  const getCategoryLabel = useCallback(
    (categoryId) => {
      if (PREDEFINED_CATEGORY_IDS.includes(categoryId)) {
        return t(`categories.items.${categoryId}`);
      }
      const custom = customCategories.find((c) => c.id === categoryId);
      return custom ? custom.name : t('categories.items.other');
    },
    [t, customCategories]
  );

  // --- Synchronize Language Preference (LocalStorage + Account Preferences) ---
  const setLanguage = (newLang) => {
    if (newLang !== 'id' && newLang !== 'en') return;
    const timestamp = Date.now();
    lastLanguageChangeRef.current = timestamp;
    setLanguageState(newLang);

    try {
      localStorage.setItem(STORAGE_KEYS.LANGUAGE, newLang);
    } catch {
      // Non-blocking fallback if storage is restricted
    }

    if (currentUser?.id) {
      try {
        const rawPrefs = localStorage.getItem(STORAGE_KEYS.USER_PREFS);
        const prefsMap = rawPrefs ? JSON.parse(rawPrefs) : {};
        prefsMap[currentUser.id] = {
          ...(prefsMap[currentUser.id] || {}),
          user_id: currentUser.id,
          language: newLang,
          theme,
          updated_at: new Date(timestamp).toISOString()
        };
        localStorage.setItem(STORAGE_KEYS.USER_PREFS, JSON.stringify(prefsMap));
      } catch {
        // Non-blocking fallback if storage fails
      }
    }
  };

  // --- Synchronize Theme Preference (LocalStorage + User Preferences) ---
  const setTheme = (newTheme) => {
    if (newTheme !== 'light' && newTheme !== 'dark') return;
    setThemeState(newTheme);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, newTheme);
    } catch {
      // Non-blocking fallback
    }
    if (currentUser?.id) {
      try {
        const rawPrefs = localStorage.getItem(STORAGE_KEYS.USER_PREFS);
        const prefsMap = rawPrefs ? JSON.parse(rawPrefs) : {};
        prefsMap[currentUser.id] = {
          ...(prefsMap[currentUser.id] || {}),
          user_id: currentUser.id,
          language,
          theme: newTheme,
          updated_at: new Date().toISOString()
        };
        localStorage.setItem(STORAGE_KEYS.USER_PREFS, JSON.stringify(prefsMap));
      } catch {
        // Non-blocking fallback
      }
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  // --- Restore Account Language & Theme Preference on Login / Session Init ---
  useEffect(() => {
    if (!currentUser?.id) return;
    try {
      const rawPrefs = localStorage.getItem(STORAGE_KEYS.USER_PREFS);
      const prefsMap = rawPrefs ? JSON.parse(rawPrefs) : {};
      const userPref = prefsMap[currentUser.id];

      if (userPref && (userPref.language === 'id' || userPref.language === 'en')) {
        // Account preference takes priority over previous guest preference
        setLanguageState(userPref.language);
        localStorage.setItem(STORAGE_KEYS.LANGUAGE, userPref.language);
      } else {
        // Initialize new/missing record with default Indonesian ('id')
        prefsMap[currentUser.id] = {
          user_id: currentUser.id,
          language: 'id',
          theme,
          updated_at: new Date().toISOString()
        };
        localStorage.setItem(STORAGE_KEYS.USER_PREFS, JSON.stringify(prefsMap));
        setLanguageState('id');
        localStorage.setItem(STORAGE_KEYS.LANGUAGE, 'id');
      }

      if (userPref && (userPref.theme === 'light' || userPref.theme === 'dark')) {
        setThemeState(userPref.theme);
        localStorage.setItem(STORAGE_KEYS.THEME, userPref.theme);
      }
    } catch {
      // Keep current state if storage read fails
    }
  }, [currentUser?.id]);

  // --- Load User Places & Custom Categories Safely Without Overwriting ---
  useEffect(() => {
    if (!currentUser?.id) {
      setPlaces([]);
      setCustomCategories([]);
      return;
    }

    const placesKey = `${STORAGE_KEYS.PLACES_PREFIX}${currentUser.id}`;
    const catsKey = `${STORAGE_KEYS.CUSTOM_CATS_PREFIX}${currentUser.id}`;

    try {
      const rawPlaces = localStorage.getItem(placesKey);
      if (rawPlaces !== null) {
        setPlaces(JSON.parse(rawPlaces));
      } else if (currentUser.id === DEMO_USER.id) {
        localStorage.setItem(placesKey, JSON.stringify(SEED_PLACES));
        setPlaces(SEED_PLACES);
      } else {
        setPlaces([]);
      }

      const rawCats = localStorage.getItem(catsKey);
      setCustomCategories(rawCats ? JSON.parse(rawCats) : []);
    } catch {
      setPlaces([]);
      setCustomCategories([]);
    }
  }, [currentUser?.id]);

  const persistPlaces = (updatedPlaces) => {
    setPlaces(updatedPlaces);
    if (!currentUser?.id) return;
    try {
      localStorage.setItem(
        `${STORAGE_KEYS.PLACES_PREFIX}${currentUser.id}`,
        JSON.stringify(updatedPlaces)
      );
    } catch {
      // Ignore storage quota errors
    }
  };

  const persistCustomCategories = (updatedCats) => {
    setCustomCategories(updatedCats);
    if (!currentUser?.id) return;
    try {
      localStorage.setItem(
        `${STORAGE_KEYS.CUSTOM_CATS_PREFIX}${currentUser.id}`,
        JSON.stringify(updatedCats)
      );
    } catch {
      // Ignore storage quota errors
    }
  };

  // --- Authentication Handlers ---
  const handleAuthenticated = (userObj, isNewRegistration = false) => {
    try {
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(userObj));
      const rawPrefs = localStorage.getItem(STORAGE_KEYS.USER_PREFS);
      const prefsMap = rawPrefs ? JSON.parse(rawPrefs) : {};

      if (isNewRegistration || !prefsMap[userObj.id]) {
        // New user registration defaults to Bahasa Indonesia ('id')
        prefsMap[userObj.id] = {
          user_id: userObj.id,
          language: 'id',
          theme,
          updated_at: new Date().toISOString()
        };
        localStorage.setItem(STORAGE_KEYS.USER_PREFS, JSON.stringify(prefsMap));
        setLanguageState('id');
        localStorage.setItem(STORAGE_KEYS.LANGUAGE, 'id');
      } else {
        const savedLang = prefsMap[userObj.id].language;
        if (savedLang === 'id' || savedLang === 'en') {
          setLanguageState(savedLang);
          localStorage.setItem(STORAGE_KEYS.LANGUAGE, savedLang);
        }
        const savedTheme = prefsMap[userObj.id].theme;
        if (savedTheme === 'light' || savedTheme === 'dark') {
          setThemeState(savedTheme);
          localStorage.setItem(STORAGE_KEYS.THEME, savedTheme);
        }
      }
    } catch {
      // Ignore storage error
    }

    setCurrentUser(userObj);
    setActiveTab('dashboard');
    setSelectedPlace(null);
  };

  const handleLogoutConfirm = () => {
    // Preserve user_preferences, localStorage language, places, and custom categories
    try {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    } catch {
      // Ignore error
    }
    setCurrentUser(null);
    setSelectedPlace(null);
    setLogoutModalOpen(false);
    setMobileMenuOpen(false);
    showToast(t('auth.success.logout'), 'success');
  };

  // --- Place CRUD Handlers ---
  const handleSavePlace = (placePayload) => {
    if (placeModalState.place) {
      const updatedList = places.map((p) =>
        p.id === placeModalState.place.id ? { ...p, ...placePayload } : p
      );
      persistPlaces(updatedList);
      if (selectedPlace?.id === placeModalState.place.id) {
        setSelectedPlace({ ...selectedPlace, ...placePayload });
      }
      showToast(t('places.notifications.updated'), 'success');
    } else {
      const newPlace = {
        ...placePayload,
        id: `place-${Date.now()}`,
        createdAt: new Date().toISOString()
      };
      persistPlaces([newPlace, ...places]);
      showToast(t('places.notifications.created'), 'success');
    }
    setPlaceModalState({ open: false, place: null });
  };

  const handleDeletePlaceConfirm = () => {
    if (!deleteTargetPlace) return;
    const updatedList = places.filter((p) => p.id !== deleteTargetPlace.id);
    persistPlaces(updatedList);
    if (selectedPlace?.id === deleteTargetPlace.id) {
      setSelectedPlace(null);
    }
    setDeleteTargetPlace(null);
    showToast(t('places.notifications.deleted'), 'success');
  };

  const handleToggleFavorite = (placeId) => {
    const updatedList = places.map((p) =>
      p.id === placeId ? { ...p, isFavorite: !p.isFavorite } : p
    );
    persistPlaces(updatedList);
    if (selectedPlace?.id === placeId) {
      setSelectedPlace((prev) => (prev ? { ...prev, isFavorite: !prev.isFavorite } : null));
    }
    showToast(t('places.notifications.favoriteUpdated'), 'success');
  };

  // --- Custom Category Handlers ---
  const handleAddCustomCategory = (rawName) => {
    const trimmed = rawName.trim();
    if (!trimmed) return false;
    const existsPredefined = PREDEFINED_CATEGORY_IDS.some(
      (id) =>
        TRANSLATIONS.id.categories.items[id].toLowerCase() === trimmed.toLowerCase() ||
        TRANSLATIONS.en.categories.items[id].toLowerCase() === trimmed.toLowerCase()
    );
    const existsCustom = customCategories.some(
      (c) => c.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (existsPredefined || existsCustom) {
      showToast(t('categories.notifications.duplicate'), 'error');
      return false;
    }

    const newCat = {
      id: `custom-${Date.now()}`,
      name: trimmed // Stored verbatim, never overwritten on language change
    };
    persistCustomCategories([...customCategories, newCat]);
    showToast(t('categories.notifications.added'), 'success');
    return true;
  };

  const handleDeleteCustomCategory = (catId) => {
    persistCustomCategories(customCategories.filter((c) => c.id !== catId));
    // Reassign affected places safely to 'other'
    const updatedPlaces = places.map((p) =>
      p.categoryId === catId ? { ...p, categoryId: 'other' } : p
    );
    persistPlaces(updatedPlaces);
    showToast(t('categories.notifications.deleted'), 'success');
  };

  const openCreatePlaceModal = () => setPlaceModalState({ open: true, place: null });
  const openEditPlaceModal = (place) => setPlaceModalState({ open: true, place });

  const i18nContextValue = useMemo(
    () => ({
      language,
      setLanguage,
      theme,
      setTheme,
      toggleTheme,
      t,
      getCategoryLabel
    }),
    [language, theme, t, customCategories, currentUser]
  );

  return (
    <I18nContext.Provider value={i18nContextValue}>
      <div
        className={`min-h-screen font-sans antialiased transition-colors duration-200 flex flex-col ${
          isDark
            ? 'bg-stone-950 text-stone-100 selection:bg-amber-500/30 selection:text-amber-200'
            : 'bg-[#F7F5F0] text-stone-900 selection:bg-amber-200 selection:text-stone-900'
        }`}
      >
        {/* Subtle Cartographic Top Accent Bar */}
        <div
          className={`h-1 w-full bg-gradient-to-r ${
            isDark
              ? 'from-stone-900 via-amber-500 to-stone-900'
              : 'from-stone-800 via-amber-700 to-stone-800'
          }`}
        />

        {!currentUser ? (
          <AuthView
            onAuthenticated={handleAuthenticated}
            showToast={showToast}
          />
        ) : (
          <>
            {/* Top Navigation Bar */}
            <header
              className={`sticky top-0 z-30 backdrop-blur-md border-b transition-colors ${
                isDark
                  ? 'bg-stone-950/90 border-stone-800'
                  : 'bg-[#F7F5F0]/95 border-stone-200/90'
              }`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
                {/* Brand Logo */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPlace(null);
                    setActiveTab('dashboard');
                  }}
                  className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-xs transition-colors ${
                      isDark
                        ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30 group-hover:bg-amber-500/25'
                        : 'bg-stone-900 text-amber-400 group-hover:bg-stone-800'
                    }`}
                  >
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <span
                      className={`font-bold tracking-wider text-base sm:text-lg block leading-none ${
                        isDark ? 'text-stone-100' : 'text-stone-900'
                      }`}
                    >
                      {t('app.name')}
                    </span>
                    <span
                      className={`text-[10px] font-mono uppercase tracking-widest hidden sm:block mt-0.5 ${
                        isDark ? 'text-stone-400' : 'text-stone-500'
                      }`}
                    >
                      {language === 'id' ? 'ATLAS PRIBADI' : 'PERSONAL ATLAS'}
                    </span>
                  </div>
                </button>

                {/* Desktop Primary Navigation */}
                <nav className="hidden md:flex items-center gap-1" aria-label="Main Navigation">
                  {[
                    { id: 'dashboard', icon: LayoutDashboard, label: t('nav.dashboard') },
                    { id: 'places', icon: Map, label: t('nav.places') },
                    { id: 'categories', icon: Tags, label: t('nav.categories') },
                    { id: 'settings', icon: Settings, label: t('nav.settings') }
                  ].map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id && !selectedPlace;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSelectedPlace(null);
                          setActiveTab(item.id);
                        }}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                          isActive
                            ? isDark
                              ? 'bg-amber-500 text-stone-950 font-semibold shadow-xs'
                              : 'bg-stone-900 text-white shadow-xs'
                            : isDark
                            ? 'text-stone-300 hover:text-white hover:bg-stone-800/80'
                            : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/60'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>

                {/* Right Controls: Add Place CTA, Theme Toggle, Language Switcher, Logout, Mobile Menu */}
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <button
                    type="button"
                    onClick={openCreatePlaceModal}
                    className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium shadow-xs transition-colors cursor-pointer ${
                      isDark
                        ? 'bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold'
                        : 'bg-amber-700 hover:bg-amber-800 text-white'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t('nav.addPlace')}</span>
                  </button>

                  <ThemeSwitcher
                    onThemeChanged={() => showToast(t('theme.savedNotice'), 'success')}
                  />

                  <LanguageSwitcher
                    onLanguageChanged={() =>
                      showToast(t('language.savedAccount'), 'success')
                    }
                  />

                  <button
                    type="button"
                    onClick={() => setLogoutModalOpen(true)}
                    title={t('nav.logout')}
                    aria-label={t('nav.logout')}
                    className={`hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                      isDark
                        ? 'border-stone-700 bg-stone-800/90 hover:bg-red-950/70 hover:text-red-300 hover:border-red-800 text-stone-300'
                        : 'border-stone-200 bg-white hover:bg-red-50 hover:text-red-700 hover:border-red-200 text-stone-600'
                    }`}
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden lg:inline">{t('nav.logout')}</span>
                  </button>

                  {/* Mobile Menu Toggle */}
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen((prev) => !prev)}
                    aria-label="Toggle Menu"
                    aria-expanded={mobileMenuOpen}
                    className={`md:hidden p-2 rounded-lg border cursor-pointer ${
                      isDark
                        ? 'border-stone-700 bg-stone-800 text-stone-200 hover:bg-stone-700'
                        : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Mobile Navigation Drawer */}
              {mobileMenuOpen && (
                <div
                  className={`md:hidden border-t px-4 py-3 space-y-1.5 shadow-lg ${
                    isDark
                      ? 'border-stone-800 bg-stone-900'
                      : 'border-stone-200 bg-white'
                  }`}
                >
                  {[
                    { id: 'dashboard', icon: LayoutDashboard, label: t('nav.dashboard') },
                    { id: 'places', icon: Map, label: t('nav.places') },
                    { id: 'categories', icon: Tags, label: t('nav.categories') },
                    { id: 'settings', icon: Settings, label: t('nav.settings') }
                  ].map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id && !selectedPlace;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSelectedPlace(null);
                          setActiveTab(item.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
                          isActive
                            ? isDark
                              ? 'bg-amber-500 text-stone-950 font-semibold'
                              : 'bg-stone-900 text-white'
                            : isDark
                            ? 'text-stone-200 hover:bg-stone-800'
                            : 'text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}

                  <div
                    className={`pt-2 border-t flex flex-col gap-2 ${
                      isDark ? 'border-stone-800' : 'border-stone-100'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        openCreatePlaceModal();
                      }}
                      className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold cursor-pointer ${
                        isDark
                          ? 'bg-amber-500 text-stone-950'
                          : 'bg-amber-700 text-white'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                      <span>{t('nav.addPlace')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setLogoutModalOpen(true);
                      }}
                      className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium cursor-pointer ${
                        isDark
                          ? 'border-red-900/80 bg-red-950/60 text-red-300'
                          : 'border-red-200 bg-red-50/70 text-red-700'
                      }`}
                    >
                      <LogOut className="w-4 h-4" />
                      <span>{t('nav.logout')}</span>
                    </button>
                  </div>
                </div>
              )}
            </header>

            {/* Main Content Area */}
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
              {selectedPlace ? (
                <PlaceDetailsView
                  place={selectedPlace}
                  onBack={() => setSelectedPlace(null)}
                  onEdit={() => openEditPlaceModal(selectedPlace)}
                  onDelete={() => setDeleteTargetPlace(selectedPlace)}
                  onToggleFavorite={() => handleToggleFavorite(selectedPlace.id)}
                  showToast={showToast}
                />
              ) : activeTab === 'dashboard' ? (
                <DashboardView
                  user={currentUser}
                  places={places}
                  customCategories={customCategories}
                  onOpenAddPlace={openCreatePlaceModal}
                  onViewAllPlaces={() => setActiveTab('places')}
                  onSelectPlace={(p) => setSelectedPlace(p)}
                  onToggleFavorite={handleToggleFavorite}
                />
              ) : activeTab === 'places' ? (
                <PlacesListView
                  places={places}
                  customCategories={customCategories}
                  onOpenAddPlace={openCreatePlaceModal}
                  onSelectPlace={(p) => setSelectedPlace(p)}
                  onEditPlace={openEditPlaceModal}
                  onDeletePlace={(p) => setDeleteTargetPlace(p)}
                  onToggleFavorite={handleToggleFavorite}
                />
              ) : activeTab === 'categories' ? (
                <CategoriesView
                  places={places}
                  customCategories={customCategories}
                  onAddCustomCategory={handleAddCustomCategory}
                  onDeleteCustomCategory={handleDeleteCustomCategory}
                />
              ) : (
                <SettingsView
                  user={currentUser}
                  onLogoutClick={() => setLogoutModalOpen(true)}
                  showToast={showToast}
                />
              )}
            </main>

            {/* Footer */}
            <footer
              className={`border-t py-5 px-4 sm:px-6 lg:px-8 mt-12 transition-colors ${
                isDark
                  ? 'border-stone-800 bg-stone-900/60 text-stone-400'
                  : 'border-stone-200/80 bg-white/60 text-stone-500'
              }`}
            >
              <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <Compass className={`w-4 h-4 ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />
                  <span>{t('app.footer')}</span>
                </div>
                <div className="font-mono">
                  {language === 'id' ? 'Bahasa Indonesia (id-ID)' : 'English (en-US)'} •{' '}
                  {isDark ? t('theme.dark') : t('theme.light')}
                </div>
              </div>
            </footer>
          </>
        )}

        {/* Create / Edit Place Modal */}
        {placeModalState.open && (
          <PlaceFormModal
            initialData={placeModalState.place}
            customCategories={customCategories}
            onClose={() => setPlaceModalState({ open: false, place: null })}
            onSave={handleSavePlace}
          />
        )}

        {/* Delete Place Confirmation Dialog */}
        {deleteTargetPlace && (
          <ConfirmDialog
            title={t('places.deleteConfirmTitle')}
            body={t('places.deleteConfirmBody', { name: deleteTargetPlace.name })}
            confirmLabel={t('common.delete')}
            cancelLabel={t('common.cancel')}
            variant="danger"
            onConfirm={handleDeletePlaceConfirm}
            onCancel={() => setDeleteTargetPlace(null)}
          />
        )}

        {/* Logout Confirmation Dialog */}
        {logoutModalOpen && (
          <ConfirmDialog
            title={t('auth.logoutConfirmTitle')}
            body={t('auth.logoutConfirmBody')}
            confirmLabel={t('nav.logout')}
            cancelLabel={t('common.cancel')}
            variant="danger"
            onConfirm={handleLogoutConfirm}
            onCancel={() => setLogoutModalOpen(false)}
          />
        )}

        {/* Toast Notification Banner */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 max-w-sm w-[calc(100vw-2.5rem)]"
          >
            <div
              className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${
                toast.type === 'error'
                  ? 'bg-red-950 text-red-100 border-red-800'
                  : 'bg-stone-900 text-stone-50 border-stone-700'
              }`}
            >
              {toast.type === 'error' ? (
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              )}
              <span className="flex-1">{toast.message}</span>
              <button
                type="button"
                onClick={() => setToast(null)}
                aria-label={t('common.close')}
                className="text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </I18nContext.Provider>
  );
}

// ============================================================================
// 8. AUTHENTICATION VIEW (LOGIN, REGISTER, FORGOT PASSWORD & GUEST SWITCHER)
// ============================================================================
function AuthView({ onAuthenticated, showToast }) {
  const { t, language, theme } = useTranslation();
  const isDark = theme === 'dark';
  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'forgot'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const resetForm = () => {
    setErrorMsg('');
    setPassword('');
    setConfirmPassword('');
  };

  const switchMode = (nextMode) => {
    resetForm();
    setMode(nextMode);
  };

  const getStoredUsers = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.USERS);
      const list = raw ? JSON.parse(raw) : [];
      if (!list.some((u) => u.email === DEMO_USER.email)) {
        return [DEMO_USER, ...list];
      }
      return list;
    } catch {
      return [DEMO_USER];
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (mode === 'forgot') {
      if (!trimmedEmail) {
        setErrorMsg(t('auth.errors.requiredFields'));
        return;
      }
      if (!emailRegex.test(trimmedEmail)) {
        setErrorMsg(t('auth.errors.invalidEmail'));
        return;
      }
      showToast(t('auth.success.resetSent'), 'success');
      switchMode('login');
      return;
    }

    if (!trimmedEmail || !password || (mode === 'register' && !name.trim())) {
      setErrorMsg(t('auth.errors.requiredFields'));
      return;
    }
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMsg(t('auth.errors.invalidEmail'));
      return;
    }
    if (password.length < 6) {
      setErrorMsg(t('auth.errors.passwordTooShort'));
      return;
    }

    const users = getStoredUsers();

    if (mode === 'register') {
      if (password !== confirmPassword) {
        setErrorMsg(t('auth.errors.passwordMismatch'));
        return;
      }
      if (users.some((u) => u.email === trimmedEmail)) {
        setErrorMsg(t('auth.errors.emailExists'));
        return;
      }

      const newUser = {
        id: `usr-${Date.now()}`,
        name: name.trim(),
        email: trimmedEmail,
        password
      };

      try {
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([...users, newUser]));
      } catch {
        // Ignore storage error
      }

      // New user defaults to Bahasa Indonesia ('id')
      showToast(TRANSLATIONS.id.auth.success.register, 'success');
      onAuthenticated({ id: newUser.id, name: newUser.name, email: newUser.email }, true);
      return;
    }

    // Login mode
    const foundUser = users.find(
      (u) => u.email === trimmedEmail && u.password === password
    );
    if (!foundUser) {
      setErrorMsg(t('auth.errors.invalidCredentials'));
      return;
    }

    // Determine target language for toast immediately
    let targetLang = language;
    try {
      const rawPrefs = localStorage.getItem(STORAGE_KEYS.USER_PREFS);
      const prefsMap = rawPrefs ? JSON.parse(rawPrefs) : {};
      if (prefsMap[foundUser.id]?.language) {
        targetLang = prefsMap[foundUser.id].language;
      } else {
        targetLang = 'id';
      }
    } catch {
      targetLang = 'id';
    }

    showToast(TRANSLATIONS[targetLang]?.auth.success.login || t('auth.success.login'), 'success');
    onAuthenticated({ id: foundUser.id, name: foundUser.name, email: foundUser.email }, false);
  };

  const handleDemoLogin = () => {
    let targetLang = 'id';
    try {
      const rawPrefs = localStorage.getItem(STORAGE_KEYS.USER_PREFS);
      const prefsMap = rawPrefs ? JSON.parse(rawPrefs) : {};
      if (prefsMap[DEMO_USER.id]?.language) {
        targetLang = prefsMap[DEMO_USER.id].language;
      }
    } catch {
      targetLang = 'id';
    }

    showToast(TRANSLATIONS[targetLang]?.auth.success.login || t('auth.success.login'), 'success');
    onAuthenticated(
      { id: DEMO_USER.id, name: DEMO_USER.name, email: DEMO_USER.email },
      false
    );
  };

  return (
    <div
      className={`min-h-screen flex flex-col justify-between transition-colors ${
        isDark ? 'bg-stone-950 text-stone-100' : 'bg-[#F7F5F0] text-stone-900'
      }`}
    >
      {/* Top Bar with Theme & Language Switchers for Unauthenticated Visitors */}
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center ${
              isDark
                ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                : 'bg-stone-900 text-amber-400'
            }`}
          >
            <Compass className="w-5 h-5" />
          </div>
          <span
            className={`font-bold tracking-wider text-lg ${
              isDark ? 'text-stone-100' : 'text-stone-900'
            }`}
          >
            {t('app.name')}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <ThemeSwitcher
            onThemeChanged={() => showToast(t('theme.savedNotice'), 'success')}
          />
          <LanguageSwitcher
            onLanguageChanged={() => showToast(t('language.savedLocal'), 'success')}
          />
        </div>
      </div>

      {/* Main Auth Card */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div
          className={`max-w-md w-full rounded-2xl border shadow-sm p-6 sm:p-8 transition-colors ${
            isDark
              ? 'bg-stone-900 border-stone-800'
              : 'bg-white border-stone-200/90'
          }`}
        >
          <div className="mb-6">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium mb-3 ${
                isDark
                  ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                  : 'bg-amber-50 text-amber-800 border-amber-200/80'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              {t('app.tagline')}
            </span>
            <h1
              className={`text-2xl font-bold tracking-tight ${
                isDark ? 'text-stone-100' : 'text-stone-900'
              }`}
            >
              {mode === 'login' && t('auth.welcomeBack')}
              {mode === 'register' && t('auth.createAccount')}
              {mode === 'forgot' && t('auth.forgotTitle')}
            </h1>
            <p className={`text-sm mt-1 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              {mode === 'login' && t('auth.loginSubtitle')}
              {mode === 'register' && t('auth.registerSubtitle')}
              {mode === 'forgot' && t('auth.forgotSubtitle')}
            </p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className={`mb-4 p-3 rounded-xl border text-sm flex items-start gap-2.5 ${
                isDark
                  ? 'bg-red-950/60 border-red-800/80 text-red-300'
                  : 'bg-red-50 border-red-200 text-red-700'
              }`}
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
                  {t('auth.nameLabel')}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t('auth.namePlaceholder')}
                    className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 ${
                      isDark
                        ? 'bg-stone-950 border-stone-700 text-stone-100 placeholder-stone-500 focus:border-amber-500'
                        : 'bg-white border-stone-300 text-stone-900 focus:border-amber-700'
                    }`}
                  />
                </div>
              </div>
            )}

            <div>
              <label className={`block text-sm font-medium mb-1.5 ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
                {t('auth.emailLabel')}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('auth.emailPlaceholder')}
                  className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 ${
                    isDark
                      ? 'bg-stone-950 border-stone-700 text-stone-100 placeholder-stone-500 focus:border-amber-500'
                      : 'bg-white border-stone-300 text-stone-900 focus:border-amber-700'
                  }`}
                />
              </div>
            </div>

            {mode !== 'forgot' && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className={`block text-sm font-medium ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
                    {t('auth.passwordLabel')}
                  </label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => switchMode('forgot')}
                      className={`text-xs font-medium hover:underline cursor-pointer ${
                        isDark ? 'text-amber-400' : 'text-amber-800'
                      }`}
                    >
                      {t('auth.forgotLink')}
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t('auth.passwordPlaceholder')}
                    className={`w-full pl-10 pr-10 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 ${
                      isDark
                        ? 'bg-stone-950 border-stone-700 text-stone-100 placeholder-stone-500 focus:border-amber-500'
                        : 'bg-white border-stone-300 text-stone-900 focus:border-amber-700'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Toggle Password Visibility"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-500 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {mode === 'register' && (
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
                  {t('auth.confirmPasswordLabel')}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder={t('auth.confirmPasswordPlaceholder')}
                    className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 ${
                      isDark
                        ? 'bg-stone-950 border-stone-700 text-stone-100 placeholder-stone-500 focus:border-amber-500'
                        : 'bg-white border-stone-300 text-stone-900 focus:border-amber-700'
                    }`}
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className={`w-full py-2.5 px-4 rounded-xl font-semibold text-sm shadow-xs transition-colors cursor-pointer ${
                isDark
                  ? 'bg-amber-500 hover:bg-amber-400 text-stone-950'
                  : 'bg-stone-900 hover:bg-stone-800 text-white'
              }`}
            >
              {mode === 'login' && t('auth.loginBtn')}
              {mode === 'register' && t('auth.registerBtn')}
              {mode === 'forgot' && t('auth.sendResetBtn')}
            </button>
          </form>

          {mode === 'login' && (
            <div className="mt-3">
              <button
                type="button"
                onClick={handleDemoLogin}
                className={`w-full py-2.5 px-4 rounded-xl border font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                  isDark
                    ? 'border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300'
                    : 'border-amber-300 bg-amber-50/80 hover:bg-amber-100/80 text-amber-900'
                }`}
              >
                <Sparkles className={`w-4 h-4 ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />
                <span>{t('auth.demoLoginBtn')}</span>
              </button>
            </div>
          )}

          <div
            className={`mt-6 pt-5 border-t text-center text-sm ${
              isDark ? 'border-stone-800 text-stone-400' : 'border-stone-100 text-stone-600'
            }`}
          >
            {mode === 'login' && (
              <>
                {t('auth.noAccount')}{' '}
                <button
                  type="button"
                  onClick={() => switchMode('register')}
                  className={`font-semibold hover:underline cursor-pointer ${
                    isDark ? 'text-amber-400' : 'text-amber-800'
                  }`}
                >
                  {t('auth.switchRegister')}
                </button>
              </>
            )}
            {mode === 'register' && (
              <>
                {t('auth.haveAccount')}{' '}
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className={`font-semibold hover:underline cursor-pointer ${
                    isDark ? 'text-amber-400' : 'text-amber-800'
                  }`}
                >
                  {t('auth.switchLogin')}
                </button>
                <p className="text-xs text-stone-500 mt-2">
                  {t('auth.guestLanguageNotice')}
                </p>
              </>
            )}
            {mode === 'forgot' && (
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`font-semibold hover:underline cursor-pointer ${
                  isDark ? 'text-amber-400' : 'text-amber-800'
                }`}
              >
                {t('auth.backToLogin')}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="text-center py-4 text-xs text-stone-500">
        {t('app.footer')}
      </div>
    </div>
  );
}

// ============================================================================
// 9. DASHBOARD VIEW
// ============================================================================
function DashboardView({
  user,
  places,
  customCategories,
  onOpenAddPlace,
  onViewAllPlaces,
  onSelectPlace,
  onToggleFavorite
}) {
  const { t, language, getCategoryLabel, theme } = useTranslation();
  const isDark = theme === 'dark';
  const currentYear = new Date().getFullYear();

  const stats = useMemo(() => {
    const total = places.length;
    const visitedThisYear = places.filter((p) =>
      p.visitDate?.startsWith(String(currentYear))
    ).length;
    const favorites = places.filter((p) => p.isFavorite).length;
    const totalCategories = PREDEFINED_CATEGORY_IDS.length + customCategories.length;
    return { total, visitedThisYear, favorites, totalCategories };
  }, [places, customCategories, currentYear]);

  const recentPlaces = useMemo(() => {
    return [...places]
      .sort((a, b) => (b.visitDate || '').localeCompare(a.visitDate || ''))
      .slice(0, 3);
  }, [places]);

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div
        className={`rounded-2xl border p-6 sm:p-8 shadow-2xs relative overflow-hidden transition-colors ${
          isDark
            ? 'bg-stone-900 border-stone-800'
            : 'bg-white border-stone-200/90'
        }`}
      >
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div
              className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full border mb-3 ${
                isDark
                  ? 'text-amber-300 bg-amber-500/10 border-amber-500/30'
                  : 'text-amber-800 bg-amber-50 border-amber-200/70'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{t('dashboard.title')}</span>
            </div>
            <h1
              className={`text-2xl sm:text-3xl font-bold tracking-tight ${
                isDark ? 'text-stone-100' : 'text-stone-900'
              }`}
            >
              {t('dashboard.welcome', { name: user.name })}
            </h1>
            <p
              className={`text-sm sm:text-base mt-1.5 max-w-2xl ${
                isDark ? 'text-stone-400' : 'text-stone-600'
              }`}
            >
              {t('dashboard.subtitle')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenAddPlace}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold shadow-xs transition-colors cursor-pointer ${
                isDark
                  ? 'bg-amber-500 hover:bg-amber-400 text-stone-950'
                  : 'bg-stone-900 hover:bg-stone-800 text-white'
              }`}
            >
              <Plus className={`w-4 h-4 ${isDark ? 'text-stone-950' : 'text-amber-400'}`} />
              <span>{t('places.addNew')}</span>
            </button>
            <button
              type="button"
              onClick={onViewAllPlaces}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                isDark
                  ? 'border-stone-700 bg-stone-800 hover:bg-stone-700 text-stone-200'
                  : 'border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-800'
              }`}
            >
              <Map className={`w-4 h-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`} />
              <span>{t('dashboard.viewAll')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Summary Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          className={`rounded-2xl border p-5 shadow-2xs transition-colors ${
            isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200/90'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className={`text-sm font-medium ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
              {t('dashboard.stats.totalPlaces')}
            </span>
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                isDark ? 'bg-stone-800 text-stone-300' : 'bg-stone-100 text-stone-700'
              }`}
            >
              <MapPin className="w-4 h-4" />
            </div>
          </div>
          <div className={`mt-3 text-3xl font-bold ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
            {formatLocalizedNumber(stats.total, language)}
          </div>
          <div className="mt-1 text-xs text-stone-500">
            {t('dashboard.stats.totalPlacesSub')}
          </div>
        </div>

        <div
          className={`rounded-2xl border p-5 shadow-2xs transition-colors ${
            isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200/90'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className={`text-sm font-medium ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
              {t('dashboard.stats.visitedThisYear')}
            </span>
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                isDark ? 'bg-amber-500/15 text-amber-400' : 'bg-amber-50 text-amber-800'
              }`}
            >
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className={`mt-3 text-3xl font-bold ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
            {formatLocalizedNumber(stats.visitedThisYear, language)}
          </div>
          <div className="mt-1 text-xs text-stone-500">
            {t('dashboard.stats.visitedThisYearSub', { year: currentYear })}
          </div>
        </div>

        <div
          className={`rounded-2xl border p-5 shadow-2xs transition-colors ${
            isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200/90'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className={`text-sm font-medium ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
              {t('dashboard.stats.favorites')}
            </span>
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                isDark ? 'bg-rose-500/15 text-rose-400' : 'bg-rose-50 text-rose-600'
              }`}
            >
              <Heart className="w-4 h-4" />
            </div>
          </div>
          <div className={`mt-3 text-3xl font-bold ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
            {formatLocalizedNumber(stats.favorites, language)}
          </div>
          <div className="mt-1 text-xs text-stone-500">
            {t('dashboard.stats.favoritesSub')}
          </div>
        </div>

        <div
          className={`rounded-2xl border p-5 shadow-2xs transition-colors ${
            isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200/90'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className={`text-sm font-medium ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
              {t('dashboard.stats.categoriesCount')}
            </span>
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                isDark ? 'bg-emerald-500/15 text-emerald-400' : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              <Tags className="w-4 h-4" />
            </div>
          </div>
          <div className={`mt-3 text-3xl font-bold ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
            {formatLocalizedNumber(stats.totalCategories, language)}
          </div>
          <div className="mt-1 text-xs text-stone-500">
            {t('dashboard.stats.categoriesCountSub')}
          </div>
        </div>
      </div>

      {/* Recently Added Places Section */}
      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className={`text-xl font-bold ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
              {t('dashboard.recentTitle')}
            </h2>
            <p className={`text-sm mt-0.5 ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
              {t('dashboard.recentSubtitle')}
            </p>
          </div>
          {places.length > 0 && (
            <button
              type="button"
              onClick={onViewAllPlaces}
              className={`text-sm font-semibold hover:underline cursor-pointer ${
                isDark ? 'text-amber-400 hover:text-amber-300' : 'text-amber-800 hover:text-amber-900'
              }`}
            >
              {t('dashboard.viewAll')} →
            </button>
          )}
        </div>

        {places.length === 0 ? (
          <div
            className={`rounded-2xl border border-dashed p-10 text-center ${
              isDark
                ? 'bg-stone-900 border-stone-700'
                : 'bg-white border-stone-300'
            }`}
          >
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3 ${
                isDark ? 'bg-amber-500/15 text-amber-400' : 'bg-amber-50 text-amber-800'
              }`}
            >
              <Compass className="w-6 h-6" />
            </div>
            <h3 className={`text-lg font-bold ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
              {t('dashboard.emptyTitle')}
            </h3>
            <p className={`text-sm max-w-md mx-auto mt-1 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              {t('dashboard.emptySubtitle')}
            </p>
            <button
              type="button"
              onClick={onOpenAddPlace}
              className={`mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer ${
                isDark
                  ? 'bg-amber-500 hover:bg-amber-400 text-stone-950'
                  : 'bg-amber-700 hover:bg-amber-800 text-white'
              }`}
            >
              <Plus className="w-4 h-4" />
              <span>{t('dashboard.emptyCta')}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {recentPlaces.map((place) => (
              <article
                key={place.id}
                onClick={() => onSelectPlace(place)}
                className={`group rounded-2xl border overflow-hidden shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col ${
                  isDark
                    ? 'bg-stone-900 border-stone-800 hover:border-stone-700'
                    : 'bg-white border-stone-200/90 hover:border-stone-300'
                }`}
              >
                <div className={`relative h-44 overflow-hidden ${isDark ? 'bg-stone-800' : 'bg-stone-200'}`}>
                  {place.photoUrl ? (
                    <img
                      src={place.photoUrl}
                      alt={place.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-stone-500">
                      <ImageIcon className="w-8 h-8" />
                    </div>
                  )}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-stone-900/85 backdrop-blur-xs text-white text-xs font-medium">
                    {getCategoryLabel(place.categoryId)}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(place.id);
                    }}
                    aria-label={
                      place.isFavorite
                        ? t('places.favoriteRemove')
                        : t('places.favoriteAdd')
                    }
                    className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-xs cursor-pointer ${
                      isDark ? 'bg-stone-900/90 hover:bg-stone-900' : 'bg-white/90 hover:bg-white'
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        place.isFavorite
                          ? 'fill-rose-500 text-rose-500'
                          : isDark
                          ? 'text-stone-300'
                          : 'text-stone-600'
                      }`}
                    />
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      className={`font-bold text-base transition-colors line-clamp-1 ${
                        isDark
                          ? 'text-stone-100 group-hover:text-amber-400'
                          : 'text-stone-900 group-hover:text-amber-800'
                      }`}
                    >
                      {place.name}
                    </h3>
                    <div className={`flex items-center gap-1.5 text-xs mt-1 ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                      <MapPin className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />
                      <span className="truncate">{place.location}</span>
                    </div>
                    {place.description && (
                      <p className={`text-sm mt-2.5 line-clamp-2 ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
                        {place.description}
                      </p>
                    )}
                  </div>

                  <div
                    className={`mt-4 pt-3 border-t flex items-center justify-between text-xs ${
                      isDark ? 'border-stone-800 text-stone-400' : 'border-stone-100 text-stone-500'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatCalendarDate(place.visitDate, language)}
                    </span>
                    <span className={`font-semibold ${isDark ? 'text-amber-400' : 'text-amber-800'}`}>
                      {t('places.viewDetails')} →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// ============================================================================
// 10. PLACES LIST VIEW (SEARCH, FILTER BY CATEGORY/YEAR, SORT, CRUD CARDS)
// ============================================================================
function PlacesListView({
  places,
  customCategories,
  onOpenAddPlace,
  onSelectPlace,
  onEditPlace,
  onDeletePlace,
  onToggleFavorite
}) {
  const { t, language, getCategoryLabel, theme } = useTranslation();
  const isDark = theme === 'dark';
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [yearFilter, setYearFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('newest');

  const availableYears = useMemo(() => {
    const years = new Set();
    places.forEach((p) => {
      if (p.visitDate && p.visitDate.length >= 4) {
        years.add(p.visitDate.slice(0, 4));
      }
    });
    return Array.from(years).sort((a, b) => b.localeCompare(a));
  }, [places]);

  const filteredPlaces = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return places
      .filter((place) => {
        if (categoryFilter !== 'all' && place.categoryId !== categoryFilter) {
          return false;
        }
        if (yearFilter !== 'all' && !place.visitDate?.startsWith(yearFilter)) {
          return false;
        }
        if (!q) return true;
        return (
          place.name.toLowerCase().includes(q) ||
          place.location.toLowerCase().includes(q) ||
          (place.description && place.description.toLowerCase().includes(q)) ||
          (place.notes && place.notes.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        const cmp = (a.visitDate || '').localeCompare(b.visitDate || '');
        return sortOrder === 'newest' ? -cmp : cmp;
      });
  }, [places, searchQuery, categoryFilter, yearFilter, sortOrder]);

  const hasActiveFilters =
    searchQuery.trim() !== '' || categoryFilter !== 'all' || yearFilter !== 'all';

  const clearFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setYearFilter('all');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className={`text-2xl sm:text-3xl font-bold tracking-tight ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
            {t('places.title')}
          </h1>
          <p className={`text-sm mt-1 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>{t('places.subtitle')}</p>
        </div>
        <button
          type="button"
          onClick={onOpenAddPlace}
          className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold shadow-xs transition-colors cursor-pointer self-start sm:self-auto ${
            isDark
              ? 'bg-amber-500 hover:bg-amber-400 text-stone-950'
              : 'bg-amber-700 hover:bg-amber-800 text-white'
          }`}
        >
          <Plus className="w-4 h-4" />
          <span>{t('places.addNew')}</span>
        </button>
      </div>

      {/* Search & Filter Toolbar */}
      <div
        className={`rounded-2xl border p-4 shadow-2xs space-y-3 transition-colors ${
          isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200/90'
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('places.searchPlaceholder')}
              className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 ${
                isDark
                  ? 'border-stone-700 bg-stone-950 text-stone-100 placeholder-stone-500 focus:border-amber-500'
                  : 'border-stone-200 bg-stone-50/70 focus:bg-white text-stone-900 focus:border-amber-700'
              }`}
            />
          </div>

          {/* Category Filter */}
          <div className="md:col-span-3 relative">
            <Filter className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label={t('places.filterCategory')}
              className={`w-full pl-9 pr-8 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 ${
                isDark
                  ? 'border-stone-700 bg-stone-950 text-stone-100'
                  : 'border-stone-200 bg-stone-50/70 focus:bg-white text-stone-800'
              }`}
            >
              <option value="all">{t('places.filterCategory')}</option>
              {PREDEFINED_CATEGORY_IDS.map((catId) => (
                <option key={catId} value={catId}>
                  {t(`categories.items.${catId}`)}
                </option>
              ))}
              {customCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Year Filter */}
          <div className="md:col-span-2">
            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              aria-label={t('places.filterYear')}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 ${
                isDark
                  ? 'border-stone-700 bg-stone-950 text-stone-100'
                  : 'border-stone-200 bg-stone-50/70 focus:bg-white text-stone-800'
              }`}
            >
              <option value="all">{t('places.filterYear')}</option>
              {availableYears.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Selector */}
          <div className="md:col-span-2">
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              aria-label="Sort Places"
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 ${
                isDark
                  ? 'border-stone-700 bg-stone-950 text-stone-100'
                  : 'border-stone-200 bg-stone-50/70 focus:bg-white text-stone-800'
              }`}
            >
              <option value="newest">{t('places.sortNewest')}</option>
              <option value="oldest">{t('places.sortOldest')}</option>
            </select>
          </div>
        </div>

        <div className={`flex flex-wrap items-center justify-between gap-2 pt-1 text-xs ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
          <span>
            {t('places.showingCount', {
              count: formatLocalizedNumber(filteredPlaces.length, language),
              total: formatLocalizedNumber(places.length, language)
            })}
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className={`font-semibold hover:underline cursor-pointer ${isDark ? 'text-amber-400' : 'text-amber-800'}`}
            >
              {t('places.clearFilters')}
            </button>
          )}
        </div>
      </div>

      {/* Places Grid or Empty State */}
      {filteredPlaces.length === 0 ? (
        <div
          className={`rounded-2xl border border-dashed p-10 text-center ${
            isDark ? 'bg-stone-900 border-stone-700' : 'bg-white border-stone-300'
          }`}
        >
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3 ${
              isDark ? 'bg-stone-800 text-stone-400' : 'bg-stone-100 text-stone-500'
            }`}
          >
            <Search className="w-6 h-6" />
          </div>
          <h3 className={`text-lg font-bold ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
            {t('places.noResultsTitle')}
          </h3>
          <p className={`text-sm max-w-md mx-auto mt-1 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            {t('places.noResultsSubtitle')}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className={`mt-4 px-4 py-2 rounded-xl border text-sm font-medium cursor-pointer ${
                isDark
                  ? 'border-stone-700 text-stone-200 hover:bg-stone-800'
                  : 'border-stone-300 text-stone-700 hover:bg-stone-50'
              }`}
            >
              {t('places.clearFilters')}
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPlaces.map((place) => (
            <article
              key={place.id}
              className={`rounded-2xl border overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col ${
                isDark
                  ? 'bg-stone-900 border-stone-800 hover:border-stone-700'
                  : 'bg-white border-stone-200/90'
              }`}
            >
              <div
                onClick={() => onSelectPlace(place)}
                className={`relative h-48 overflow-hidden cursor-pointer group ${
                  isDark ? 'bg-stone-800' : 'bg-stone-200'
                }`}
              >
                {place.photoUrl ? (
                  <img
                    src={place.photoUrl}
                    alt={place.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-stone-500">
                    <ImageIcon className="w-9 h-9" />
                  </div>
                )}
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-stone-900/85 backdrop-blur-xs text-white text-xs font-medium">
                  {getCategoryLabel(place.categoryId)}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(place.id);
                  }}
                  aria-label={
                    place.isFavorite
                      ? t('places.favoriteRemove')
                      : t('places.favoriteAdd')
                  }
                  className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-xs cursor-pointer ${
                    isDark ? 'bg-stone-900/90 hover:bg-stone-900' : 'bg-white/90 hover:bg-white'
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${
                      place.isFavorite
                        ? 'fill-rose-500 text-rose-500'
                        : isDark
                        ? 'text-stone-300'
                        : 'text-stone-600'
                    }`}
                  />
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectPlace(place)}
                    className={`text-left font-bold text-lg transition-colors line-clamp-1 cursor-pointer ${
                      isDark
                        ? 'text-stone-100 hover:text-amber-400'
                        : 'text-stone-900 hover:text-amber-800'
                    }`}
                  >
                    {place.name}
                  </button>
                  <div className={`flex items-center gap-1.5 text-xs mt-1 ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                    <MapPin className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />
                    <span className="truncate">{place.location}</span>
                  </div>
                  <div className={`flex items-center gap-1.5 text-xs mt-1 ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                    <Calendar className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                    <span>{formatCalendarDate(place.visitDate, language)}</span>
                  </div>
                  {place.description && (
                    <p className={`text-sm mt-3 line-clamp-2 ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
                      {place.description}
                    </p>
                  )}
                </div>

                {/* Card Footer Actions */}
                <div
                  className={`mt-4 pt-3 border-t flex items-center justify-between gap-2 ${
                    isDark ? 'border-stone-800' : 'border-stone-100'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectPlace(place)}
                    className={`text-xs font-semibold cursor-pointer ${
                      isDark
                        ? 'text-amber-400 hover:text-amber-300'
                        : 'text-amber-800 hover:text-amber-900'
                    }`}
                  >
                    {t('places.viewDetails')}
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onEditPlace(place)}
                      title={t('places.editPlace')}
                      aria-label={t('places.editPlace')}
                      className={`p-2 rounded-lg transition-colors cursor-pointer ${
                        isDark
                          ? 'text-stone-400 hover:text-stone-100 hover:bg-stone-800'
                          : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100'
                      }`}
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeletePlace(place)}
                      title={t('places.deletePlace')}
                      aria-label={t('places.deletePlace')}
                      className={`p-2 rounded-lg transition-colors cursor-pointer ${
                        isDark
                          ? 'text-stone-400 hover:text-red-400 hover:bg-red-950/60'
                          : 'text-stone-500 hover:text-red-700 hover:bg-red-50'
                      }`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 11. PLACE DETAILS VIEW (PRESERVES USER-GENERATED CONTENT VERBATIM)
// ============================================================================
function PlaceDetailsView({
  place,
  onBack,
  onEdit,
  onDelete,
  onToggleFavorite,
  showToast
}) {
  const { t, language, getCategoryLabel, theme } = useTranslation();
  const isDark = theme === 'dark';

  const hasCoordinates =
    place.latitude !== undefined &&
    place.longitude !== undefined &&
    String(place.latitude).trim() !== '' &&
    String(place.longitude).trim() !== '';

  const googleMapsUrl = hasCoordinates
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${place.latitude},${place.longitude}`
      )}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${place.name} ${place.location}`
      )}`;

  const handleCopyCoords = () => {
    if (!hasCoordinates) return;
    const text = `${place.latitude}, ${place.longitude}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast(t('details.coordsCopied'), 'success');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-medium cursor-pointer ${
            isDark
              ? 'border-stone-700 bg-stone-900 hover:bg-stone-800 text-stone-200'
              : 'border-stone-200 bg-white hover:bg-stone-50 text-stone-700'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('details.back')}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleFavorite}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-sm font-medium cursor-pointer ${
              place.isFavorite
                ? isDark
                  ? 'border-rose-800 bg-rose-950/70 text-rose-300'
                  : 'border-rose-200 bg-rose-50 text-rose-700'
                : isDark
                ? 'border-stone-700 bg-stone-900 text-stone-200 hover:bg-stone-800'
                : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
            }`}
          >
            <Heart
              className={`w-4 h-4 ${
                place.isFavorite ? 'fill-rose-500 text-rose-500' : ''
              }`}
            />
            <span className="hidden sm:inline">
              {place.isFavorite
                ? t('places.favoriteRemove')
                : t('places.favoriteAdd')}
            </span>
          </button>

          <button
            type="button"
            onClick={onEdit}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-sm font-medium cursor-pointer ${
              isDark
                ? 'border-stone-700 bg-stone-900 hover:bg-stone-800 text-stone-200'
                : 'border-stone-200 bg-white hover:bg-stone-50 text-stone-800'
            }`}
          >
            <Edit3 className="w-4 h-4" />
            <span>{t('places.editPlace')}</span>
          </button>

          <button
            type="button"
            onClick={onDelete}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-sm font-medium cursor-pointer ${
              isDark
                ? 'border-red-900/80 bg-red-950/60 hover:bg-red-950 text-red-300'
                : 'border-red-200 bg-red-50/70 hover:bg-red-100 text-red-700'
            }`}
          >
            <Trash2 className="w-4 h-4" />
            <span>{t('places.deletePlace')}</span>
          </button>
        </div>
      </div>

      {/* Main Place Card */}
      <div
        className={`rounded-2xl border overflow-hidden shadow-xs transition-colors ${
          isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200/90'
        }`}
      >
        {place.photoUrl && (
          <div className={`h-64 sm:h-80 w-full relative ${isDark ? 'bg-stone-800' : 'bg-stone-200'}`}>
            <img
              src={place.photoUrl}
              alt={place.name}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <span
              className={`inline-block px-3 py-1 rounded-lg border text-xs font-semibold mb-2.5 ${
                isDark
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                  : 'bg-amber-50 text-amber-800 border-amber-200/80'
              }`}
            >
              {getCategoryLabel(place.categoryId)}
            </span>
            {/* User-generated place name preserved untouched */}
            <h1 className={`text-2xl sm:text-3xl font-bold ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
              {place.name}
            </h1>
          </div>

          {/* Metadata Grid */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl border ${
              isDark
                ? 'bg-stone-950/80 border-stone-800'
                : 'bg-stone-50 border-stone-200/70'
            }`}
          >
            <div>
              <div className={`text-xs font-medium flex items-center gap-1.5 ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                <MapPin className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />
                <span>{t('details.location')}</span>
              </div>
              <div className={`text-sm font-semibold mt-1 ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
                {place.location}
              </div>
            </div>

            <div>
              <div className={`text-xs font-medium flex items-center gap-1.5 ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                <Calendar className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />
                <span>{t('details.dateVisited')}</span>
              </div>
              <div className={`text-sm font-semibold mt-1 ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
                {formatCalendarDate(place.visitDate, language)}
              </div>
            </div>

            <div>
              <div className={`text-xs font-medium flex items-center gap-1.5 ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                <Navigation className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />
                <span>{t('details.coordinates')}</span>
              </div>
              <div className={`text-sm font-mono font-semibold mt-1 ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
                {hasCoordinates
                  ? `${place.latitude}, ${place.longitude}`
                  : t('details.noCoordinates')}
              </div>
            </div>
          </div>

          {/* Google Maps Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                isDark
                  ? 'bg-amber-500 hover:bg-amber-400 text-stone-950'
                  : 'bg-stone-900 hover:bg-stone-800 text-white'
              }`}
            >
              <ExternalLink className={`w-4 h-4 ${isDark ? 'text-stone-950' : 'text-amber-400'}`} />
              <span>{t('details.openMaps')}</span>
            </a>

            {hasCoordinates && (
              <button
                type="button"
                onClick={handleCopyCoords}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium cursor-pointer ${
                  isDark
                    ? 'border-stone-700 bg-stone-800 hover:bg-stone-700 text-stone-200'
                    : 'border-stone-200 bg-white hover:bg-stone-50 text-stone-700'
                }`}
              >
                <Copy className="w-4 h-4" />
                <span>{t('details.copyCoords')}</span>
              </button>
            )}
          </div>

          {/* User-generated Description (Untouched) */}
          {place.description && (
            <div className={`space-y-2 pt-2 border-t ${isDark ? 'border-stone-800' : 'border-stone-100'}`}>
              <h2 className={`text-sm font-bold uppercase tracking-wider ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                {t('details.description')}
              </h2>
              <p className={`text-sm sm:text-base leading-relaxed whitespace-pre-line ${isDark ? 'text-stone-200' : 'text-stone-800'}`}>
                {place.description}
              </p>
            </div>
          )}

          {/* User-generated Personal Notes (Untouched) */}
          <div className={`space-y-2 pt-2 border-t ${isDark ? 'border-stone-800' : 'border-stone-100'}`}>
            <h2 className={`text-sm font-bold uppercase tracking-wider flex items-center gap-1.5 ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
              <FileText className={`w-4 h-4 ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />
              <span>{t('details.notes')}</span>
            </h2>
            <div
              className={`p-4 rounded-xl border text-sm leading-relaxed whitespace-pre-line ${
                isDark
                  ? 'bg-amber-500/10 border-amber-500/25 text-stone-200'
                  : 'bg-amber-50/50 border-amber-200/70 text-stone-800'
              }`}
            >
              {place.notes && place.notes.trim() !== ''
                ? place.notes
                : t('details.noNotes')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 12. PLACE CREATE / EDIT MODAL
// ============================================================================
function PlaceFormModal({ initialData, customCategories, onClose, onSave }) {
  const { t, theme } = useTranslation();
  const isDark = theme === 'dark';
  const isEditing = Boolean(initialData);

  const [name, setName] = useState(initialData?.name || '');
  const [location, setLocation] = useState(initialData?.location || '');
  const [categoryId, setCategoryId] = useState(initialData?.categoryId || 'nature');
  const [visitDate, setVisitDate] = useState(
    initialData?.visitDate || new Date().toISOString().slice(0, 10)
  );
  const [latitude, setLatitude] = useState(initialData?.latitude || '');
  const [longitude, setLongitude] = useState(initialData?.longitude || '');
  const [photoUrl, setPhotoUrl] = useState(initialData?.photoUrl || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [notes, setNotes] = useState(initialData?.notes || '');
  const [isFavorite, setIsFavorite] = useState(Boolean(initialData?.isFavorite));
  const [formError, setFormError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim()) {
      setFormError(t('places.validation.nameRequired'));
      return;
    }
    if (!location.trim()) {
      setFormError(t('places.validation.locationRequired'));
      return;
    }
    if (!visitDate) {
      setFormError(t('places.validation.dateRequired'));
      return;
    }

    const latStr = String(latitude).trim();
    const lngStr = String(longitude).trim();
    if (latStr || lngStr) {
      const latNum = Number(latStr);
      const lngNum = Number(lngStr);
      if (
        Number.isNaN(latNum) ||
        Number.isNaN(lngNum) ||
        latNum < -90 ||
        latNum > 90 ||
        lngNum < -180 ||
        lngNum > 180
      ) {
        setFormError(t('places.validation.invalidCoords'));
        return;
      }
    }

    onSave({
      name: name.trim(),
      location: location.trim(),
      categoryId,
      visitDate,
      latitude: latStr,
      longitude: lngStr,
      photoUrl: photoUrl.trim(),
      description: description.trim(),
      notes: notes.trim(),
      isFavorite
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
    >
      <div
        className={`rounded-2xl border max-w-2xl w-full shadow-xl overflow-hidden my-8 ${
          isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200'
        }`}
      >
        <div
          className={`px-6 py-4 border-b flex items-center justify-between ${
            isDark ? 'border-stone-800 bg-stone-950/60' : 'border-stone-200 bg-stone-50'
          }`}
        >
          <h2 className={`text-lg font-bold ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
            {isEditing ? t('places.editPlace') : t('places.addNew')}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className={`p-1.5 rounded-lg cursor-pointer ${
              isDark
                ? 'text-stone-400 hover:text-stone-100 hover:bg-stone-800'
                : 'text-stone-500 hover:text-stone-900 hover:bg-stone-200/70'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {formError && (
            <div
              className={`p-3 rounded-xl border text-sm flex items-center gap-2 ${
                isDark
                  ? 'bg-red-950/60 border-red-800 text-red-300'
                  : 'bg-red-50 border-red-200 text-red-700'
              }`}
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
                {t('places.form.name')} *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('places.form.namePlaceholder')}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 ${
                  isDark
                    ? 'bg-stone-950 border-stone-700 text-stone-100 placeholder-stone-500 focus:border-amber-500'
                    : 'bg-white border-stone-300 text-stone-900 focus:border-amber-700'
                }`}
              />
            </div>

            <div>
              <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
                {t('places.form.location')} *
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder={t('places.form.locationPlaceholder')}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 ${
                  isDark
                    ? 'bg-stone-950 border-stone-700 text-stone-100 placeholder-stone-500 focus:border-amber-500'
                    : 'bg-white border-stone-300 text-stone-900 focus:border-amber-700'
                }`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
                {t('places.form.category')}
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 ${
                  isDark
                    ? 'bg-stone-950 border-stone-700 text-stone-100 focus:border-amber-500'
                    : 'bg-white border-stone-300 text-stone-900 focus:border-amber-700'
                }`}
              >
                {PREDEFINED_CATEGORY_IDS.map((catId) => (
                  <option key={catId} value={catId}>
                    {t(`categories.items.${catId}`)}
                  </option>
                ))}
                {customCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
                {t('places.form.visitDate')} *
              </label>
              <input
                type="date"
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 ${
                  isDark
                    ? 'bg-stone-950 border-stone-700 text-stone-100 focus:border-amber-500'
                    : 'bg-white border-stone-300 text-stone-900 focus:border-amber-700'
                }`}
              />
            </div>
          </div>

          {/* Coordinates */}
          <div
            className={`p-3.5 rounded-xl border space-y-2.5 ${
              isDark
                ? 'bg-stone-950/80 border-stone-800'
                : 'bg-stone-50 border-stone-200/80'
            }`}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={`block text-xs font-semibold mb-1 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                  {t('places.form.latitude')}
                </label>
                <input
                  type="text"
                  value={latitude}
                  onChange={(e) => setLatitude(e.target.value)}
                  placeholder="-7.942493"
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-mono focus:outline-none focus:ring-2 focus:ring-amber-600/30 ${
                    isDark
                      ? 'border-stone-700 bg-stone-900 text-stone-100'
                      : 'border-stone-300 bg-white text-stone-900'
                  }`}
                />
              </div>
              <div>
                <label className={`block text-xs font-semibold mb-1 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                  {t('places.form.longitude')}
                </label>
                <input
                  type="text"
                  value={longitude}
                  onChange={(e) => setLongitude(e.target.value)}
                  placeholder="112.953012"
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-mono focus:outline-none focus:ring-2 focus:ring-amber-600/30 ${
                    isDark
                      ? 'border-stone-700 bg-stone-900 text-stone-100'
                      : 'border-stone-300 bg-white text-stone-900'
                  }`}
                />
              </div>
            </div>
            <p className="text-xs text-stone-500">{t('places.form.coordinatesHelp')}</p>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
              {t('places.form.photoUrl')}
            </label>
            <input
              type="url"
              value={photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)}
              placeholder={t('places.form.photoPlaceholder')}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 ${
                isDark
                  ? 'bg-stone-950 border-stone-700 text-stone-100 placeholder-stone-500 focus:border-amber-500'
                  : 'bg-white border-stone-300 text-stone-900 focus:border-amber-700'
              }`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
              {t('places.form.description')}
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('places.form.descriptionPlaceholder')}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 ${
                isDark
                  ? 'bg-stone-950 border-stone-700 text-stone-100 placeholder-stone-500 focus:border-amber-500'
                  : 'bg-white border-stone-300 text-stone-900 focus:border-amber-700'
              }`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
              {t('places.form.notes')}
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t('places.form.notesPlaceholder')}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 ${
                isDark
                  ? 'bg-stone-950 border-stone-700 text-stone-100 placeholder-stone-500 focus:border-amber-500'
                  : 'bg-white border-stone-300 text-stone-900 focus:border-amber-700'
              }`}
            />
          </div>

          <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isFavorite}
              onChange={(e) => setIsFavorite(e.target.checked)}
              className="w-4 h-4 rounded border-stone-400 text-amber-600 focus:ring-amber-500"
            />
            <span className={`text-sm font-medium ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
              {t('places.form.isFavorite')}
            </span>
          </label>

          <div
            className={`pt-4 border-t flex items-center justify-end gap-2.5 ${
              isDark ? 'border-stone-800' : 'border-stone-200'
            }`}
          >
            <button
              type="button"
              onClick={onClose}
              className={`px-4 py-2.5 rounded-xl border text-sm font-medium cursor-pointer ${
                isDark
                  ? 'border-stone-700 text-stone-300 hover:bg-stone-800'
                  : 'border-stone-300 text-stone-700 hover:bg-stone-50'
              }`}
            >
              {t('places.form.cancelBtn')}
            </button>
            <button
              type="submit"
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer ${
                isDark
                  ? 'bg-amber-500 hover:bg-amber-400 text-stone-950'
                  : 'bg-stone-900 hover:bg-stone-800 text-white'
              }`}
            >
              {isEditing ? t('places.form.updateBtn') : t('places.form.saveBtn')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 13. CATEGORIES MANAGEMENT VIEW
// ============================================================================
function CategoriesView({
  places,
  customCategories,
  onAddCustomCategory,
  onDeleteCustomCategory
}) {
  const { t, language, theme } = useTranslation();
  const isDark = theme === 'dark';
  const [newCatName, setNewCatName] = useState('');

  const countPlacesForCategory = (catId) =>
    places.filter((p) => p.categoryId === catId).length;

  const handleCreate = (e) => {
    e.preventDefault();
    if (onAddCustomCategory(newCatName)) {
      setNewCatName('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className={`text-2xl sm:text-3xl font-bold tracking-tight ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
          {t('categories.title')}
        </h1>
        <p className={`text-sm mt-1 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>{t('categories.subtitle')}</p>
      </div>

      {/* Predefined Categories (Translated dynamically, ID preserved) */}
      <section
        className={`rounded-2xl border p-6 shadow-2xs space-y-4 transition-colors ${
          isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200/90'
        }`}
      >
        <h2 className={`text-lg font-bold ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
          {t('categories.predefinedTitle')}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PREDEFINED_CATEGORY_IDS.map((id) => (
            <div
              key={id}
              className={`flex items-center justify-between p-3.5 rounded-xl border ${
                isDark
                  ? 'border-stone-800 bg-stone-950/70'
                  : 'border-stone-200/80 bg-stone-50/70'
              }`}
            >
              <div>
                <div className={`font-semibold text-sm ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
                  {t(`categories.items.${id}`)}
                </div>
                <div className="text-[11px] font-mono text-stone-500 mt-0.5">
                  {t('categories.systemBadge', { id })}
                </div>
              </div>
              <span
                className={`px-2.5 py-1 rounded-lg border text-xs font-medium ${
                  isDark
                    ? 'bg-stone-900 border-stone-700 text-stone-300'
                    : 'bg-white border-stone-200 text-stone-700'
                }`}
              >
                {t('categories.placesCount', {
                  count: formatLocalizedNumber(countPlacesForCategory(id), language)
                })}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Custom User-Created Categories (Preserved Verbatim) */}
      <section
        className={`rounded-2xl border p-6 shadow-2xs space-y-5 transition-colors ${
          isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200/90'
        }`}
      >
        <div>
          <h2 className={`text-lg font-bold ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
            {t('categories.customTitle')}
          </h2>
        </div>

        <form onSubmit={handleCreate} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            placeholder={t('categories.addCustomPlaceholder')}
            aria-label={t('categories.addCustomLabel')}
            className={`flex-1 px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 ${
              isDark
                ? 'bg-stone-950 border-stone-700 text-stone-100 placeholder-stone-500 focus:border-amber-500'
                : 'bg-white border-stone-300 text-stone-900 focus:border-amber-700'
            }`}
          />
          <button
            type="submit"
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer ${
              isDark
                ? 'bg-amber-500 hover:bg-amber-400 text-stone-950'
                : 'bg-amber-700 hover:bg-amber-800 text-white'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>{t('categories.addCustomBtn')}</span>
          </button>
        </form>

        {customCategories.length === 0 ? (
          <p className="text-sm text-stone-500 italic py-2">
            {t('categories.emptyCustom')}
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {customCategories.map((cat) => (
              <div
                key={cat.id}
                className={`flex items-center justify-between p-3.5 rounded-xl border ${
                  isDark
                    ? 'border-amber-500/30 bg-amber-500/10'
                    : 'border-amber-200/80 bg-amber-50/40'
                }`}
              >
                <div>
                  <div className={`font-semibold text-sm ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
                    {cat.name}
                  </div>
                  <div className={`text-[11px] mt-0.5 ${isDark ? 'text-amber-300' : 'text-amber-800'}`}>
                    {t('categories.preservedBadge')} •{' '}
                    {t('categories.placesCount', {
                      count: formatLocalizedNumber(
                        countPlacesForCategory(cat.id),
                        language
                      )
                    })}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteCustomCategory(cat.id)}
                  aria-label={t('common.delete')}
                  className={`p-2 rounded-lg transition-colors cursor-pointer ${
                    isDark
                      ? 'text-stone-400 hover:text-red-400 hover:bg-red-950/60'
                      : 'text-stone-500 hover:text-red-700 hover:bg-red-50'
                  }`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// ============================================================================
// 14. SETTINGS VIEW (THEME, LANGUAGE PREFERENCES, ACCOUNT INFO & SUPABASE SQL)
// ============================================================================
function SettingsView({ user, onLogoutClick, showToast }) {
  const { t, language, theme } = useTranslation();
  const isDark = theme === 'dark';
  const [sqlCopied, setSqlCopied] = useState(false);

  const handleCopySql = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(SUPABASE_SQL_MIGRATION).catch(() => {});
    }
    setSqlCopied(true);
    setTimeout(() => setSqlCopied(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className={`text-2xl sm:text-3xl font-bold tracking-tight ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
          {t('settings.title')}
        </h1>
        <p className={`text-sm mt-1 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>{t('settings.subtitle')}</p>
      </div>

      {/* Appearance & Theme Preferences Section */}
      <section
        className={`rounded-2xl border p-6 shadow-2xs space-y-4 transition-colors ${
          isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200/90'
        }`}
      >
        <div>
          <h2 className={`text-lg font-bold flex items-center gap-2 ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
            {isDark ? (
              <Moon className="w-5 h-5 text-amber-400" />
            ) : (
              <Sun className="w-5 h-5 text-amber-700" />
            )}
            <span>{t('theme.sectionTitle')}</span>
          </h2>
          <p className={`text-sm mt-1 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            {t('theme.sectionDescription')}
          </p>
        </div>

        <ThemeSwitcher
          variant="cards"
          onThemeChanged={() => showToast(t('theme.savedNotice'), 'success')}
        />

        <div
          className={`pt-2 flex flex-wrap items-center justify-between gap-2 text-xs border-t ${
            isDark ? 'border-stone-800 text-stone-400' : 'border-stone-100 text-stone-500'
          }`}
        >
          <div>
            <span className={`font-semibold ${isDark ? 'text-stone-200' : 'text-stone-700'}`}>
              {t('theme.currentLabel')}:
            </span>{' '}
            {isDark ? t('theme.dark') : t('theme.light')}
          </div>
          <div className={`inline-flex items-center gap-1.5 font-medium ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
            <ShieldCheck className="w-4 h-4" />
            <span>{t('settings.languageSection.syncedSupabase')}</span>
          </div>
        </div>
      </section>

      {/* Language Preferences Section */}
      <section
        className={`rounded-2xl border p-6 shadow-2xs space-y-4 transition-colors ${
          isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200/90'
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className={`text-lg font-bold flex items-center gap-2 ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
              <Globe className={`w-5 h-5 ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />
              <span>{t('settings.languageSection.title')}</span>
            </h2>
            <p className={`text-sm mt-1 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              {t('settings.languageSection.description')}
            </p>
          </div>
        </div>

        <LanguageSwitcher
          variant="cards"
          onLanguageChanged={() => showToast(t('language.savedAccount'), 'success')}
        />

        <div
          className={`pt-2 flex flex-wrap items-center justify-between gap-2 text-xs border-t ${
            isDark ? 'border-stone-800 text-stone-400' : 'border-stone-100 text-stone-500'
          }`}
        >
          <div>
            <span className={`font-semibold ${isDark ? 'text-stone-200' : 'text-stone-700'}`}>
              {t('settings.languageSection.currentLabel')}:
            </span>{' '}
            {language === 'id' ? '🇮🇩 Bahasa Indonesia (id)' : '🇬🇧 English (en)'}
          </div>
          <div className={`inline-flex items-center gap-1.5 font-medium ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
            <ShieldCheck className="w-4 h-4" />
            <span>{t('settings.languageSection.syncedSupabase')}</span>
          </div>
        </div>
      </section>

      {/* Account Information Section */}
      <section
        className={`rounded-2xl border p-6 shadow-2xs space-y-4 transition-colors ${
          isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200/90'
        }`}
      >
        <h2 className={`text-lg font-bold flex items-center gap-2 ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
          <User className={`w-5 h-5 ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />
          <span>{t('settings.accountSection.title')}</span>
        </h2>

        <div
          className={`grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl border text-sm ${
            isDark
              ? 'bg-stone-950/80 border-stone-800'
              : 'bg-stone-50 border-stone-200/70'
          }`}
        >
          <div>
            <div className="text-xs text-stone-500">
              {t('settings.accountSection.name')}
            </div>
            <div className={`font-semibold mt-0.5 ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>{user.name}</div>
          </div>
          <div>
            <div className="text-xs text-stone-500">
              {t('settings.accountSection.email')}
            </div>
            <div className={`font-semibold mt-0.5 ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>{user.email}</div>
          </div>
          <div>
            <div className="text-xs text-stone-500">
              {t('settings.accountSection.userId')}
            </div>
            <div className={`font-mono text-xs mt-1 truncate ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
              {user.id}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span className="text-xs text-stone-500">
            {t('settings.accountSection.defaultLangNote')}
          </span>
          <button
            type="button"
            onClick={onLogoutClick}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold cursor-pointer ${
              isDark
                ? 'border-red-900/80 bg-red-950/60 hover:bg-red-950 text-red-300'
                : 'border-red-200 bg-red-50 hover:bg-red-100 text-red-700'
            }`}
          >
            <LogOut className="w-4 h-4" />
            <span>{t('nav.logout')}</span>
          </button>
        </div>
      </section>

      {/* Supabase SQL Schema & RLS Inspector */}
      <section
        className={`rounded-2xl border p-6 shadow-2xs space-y-4 transition-colors ${
          isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200/90'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className={`text-lg font-bold flex items-center gap-2 ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
              <Database className={`w-5 h-5 ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />
              <span>{t('settings.supabaseSection.title')}</span>
            </h2>
            <p className={`text-sm mt-1 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              {t('settings.supabaseSection.description')}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopySql}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold shrink-0 cursor-pointer self-start sm:self-auto ${
              isDark
                ? 'bg-amber-500 hover:bg-amber-400 text-stone-950'
                : 'bg-stone-900 hover:bg-stone-800 text-white'
            }`}
          >
            {sqlCopied ? (
              <>
                <Check className={`w-4 h-4 ${isDark ? 'text-stone-950' : 'text-emerald-400'}`} />
                <span>{t('settings.supabaseSection.copiedSqlBtn')}</span>
              </>
            ) : (
              <>
                <Copy className={`w-4 h-4 ${isDark ? 'text-stone-950' : 'text-amber-400'}`} />
                <span>{t('settings.supabaseSection.copySqlBtn')}</span>
              </>
            )}
          </button>
        </div>

        <pre className="p-4 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs font-mono overflow-x-auto leading-relaxed">
          <code>{SUPABASE_SQL_MIGRATION}</code>
        </pre>
      </section>
    </div>
  );
}

// ============================================================================
// 15. ACCESSIBLE CONFIRMATION MODAL (REPLACES window.confirm)
// ============================================================================
function ConfirmDialog({
  title,
  body,
  confirmLabel,
  cancelLabel,
  variant = 'danger',
  onConfirm,
  onCancel
}) {
  const { theme } = useTranslation();
  const isDark = theme === 'dark';

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        className={`rounded-2xl border max-w-md w-full p-6 shadow-xl space-y-4 ${
          isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200'
        }`}
      >
        <h3 className={`text-lg font-bold ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>{title}</h3>
        <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>{body}</p>
        <div className="pt-2 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className={`px-4 py-2 rounded-xl border text-sm font-medium cursor-pointer ${
              isDark
                ? 'border-stone-700 text-stone-300 hover:bg-stone-800'
                : 'border-stone-300 text-stone-700 hover:bg-stone-50'
            }`}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer ${
              variant === 'danger'
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : isDark
                ? 'bg-amber-500 hover:bg-amber-400 text-stone-950'
                : 'bg-stone-900 hover:bg-stone-800 text-white'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}