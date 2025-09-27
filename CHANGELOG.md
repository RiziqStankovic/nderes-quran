# Changelog - Nderes Quran

## [1.1.0] - 2024-12-19

### ✨ New Features

- 🌙 **Dark Mode Support**: Tema gelap yang nyaman untuk mata
- 🔤 **Arabic Font**: Font Amiri untuk teks Arab yang indah
- 🎨 **Improved UI**: Warna teks yang lebih kontras dan mudah dibaca
- 🔧 **Theme Toggle**: Tombol untuk beralih antara tema terang dan gelap

### 🐛 Bug Fixes

- ✅ **Fixed undefined surah names**: Menangani data surah yang undefined
- ✅ **Fixed Arabic text display**: Teks Arab sekarang tampil dengan benar
- ✅ **Fixed text colors**: Warna teks surah tidak lagi putih
- ✅ **Improved error handling**: Menangani data API yang tidak lengkap

### 🎨 UI/UX Improvements

- 📱 **Better mobile experience**: Navigasi mobile yang lebih responsif
- 🎯 **Improved accessibility**: Kontras warna yang lebih baik
- ⚡ **Smooth animations**: Transisi tema yang halus
- 🔍 **Better search**: Pencarian surah yang lebih robust

### 🛠️ Technical Improvements

- 🔧 **TypeScript fixes**: Perbaikan type safety
- 📦 **Better error boundaries**: Error handling yang lebih baik
- 🎨 **CSS variables**: Sistem warna yang konsisten
- 📱 **Responsive design**: Tampilan optimal di semua perangkat

## [1.0.0] - 2024-12-19

### 🎉 Initial Release

- 📖 **Quran Reader**: Pembaca Al-Quran dengan terjemahan
- 🔊 **Audio Player**: Pemutar audio bacaan Al-Quran
- 🤖 **AI Companion**: Chat dengan AI berdasarkan Al-Quran
- 💝 **Favorites System**: Sistem favorit untuk ayat
- 🔍 **Search Functionality**: Pencarian surah dan ayat
- 📱 **Responsive Design**: Tampilan responsif
- 🎨 **Modern UI**: Interface modern dengan animasi

### 🛠️ Technical Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4, Framer Motion
- **AI**: Google Gemini Pro
- **API**: Quran.com API
- **Icons**: Lucide React

---

## How to Update

1. **Pull latest changes:**

   ```bash
   git pull origin main
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Update environment variables:**

   - Copy `env.example` to `.env.local`
   - Add your Gemini API key

4. **Run development server:**
   ```bash
   npm run dev
   ```

## Breaking Changes

- None in this version

## Migration Guide

- No migration needed for existing users
- Dark mode preference will be automatically detected from system settings
- All existing favorites will be preserved
