# Nderes Quran

Aplikasi web modern untuk membaca, mendengarkan, dan memahami Al-Quran dengan AI companion yang memberikan nasihat berdasarkan ayat-ayat suci.

## ✨ Fitur

- 📖 **Pembaca Al-Quran**: Baca Al-Quran dengan terjemahan bahasa Indonesia
- 🔊 **Audio Player**: Dengarkan bacaan Al-Quran dengan berbagai reciter
- 🤖 **AI Companion**: Chat dengan AI yang memberikan nasihat berdasarkan Al-Quran
- 💝 **Favorit**: Simpan ayat-ayat favorit
- 🔍 **Pencarian**: Cari surah dan ayat dengan mudah
- 📱 **Responsive**: Tampilan yang optimal di semua perangkat
- 🎨 **Modern UI**: Interface yang indah dengan animasi smooth
- 🌙 **Dark Mode**: Tema gelap yang nyaman untuk mata
- 🔤 **Font Arabic**: Font khusus untuk teks Arab yang indah

## 🚀 Teknologi

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4, Framer Motion
- **AI**: Google Gemini Pro
- **API**: Quran.com API
- **Icons**: Lucide React

## 📋 Prasyarat

- Node.js 18+
- npm atau yarn
- API Key Google Gemini

## 🛠️ Instalasi

1. **Clone repository**

   ```bash
   git clone <repository-url>
   cd nderes-quran
   ```

2. **Install dependencies**

   ```bash
   npm install
   # atau
   yarn install
   ```

3. **Setup environment variables**

   Buat file `.env.local` di root project:

   ```env
   NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
   NEXT_PUBLIC_QURAN_API_BASE=https://api.quran.com/api/v4
   NEXT_PUBLIC_QURAN_AUDIO_API=https://verses.quran.com
   ```

   **Cara mendapatkan Gemini API Key:**

   1. Kunjungi [Google AI Studio](https://makersuite.google.com/app/apikey)
   2. Login dengan akun Google
   3. Klik "Create API Key"
   4. Copy API key dan paste ke `.env.local`

4. **Jalankan development server**

   ```bash
   npm run dev
   # atau
   yarn dev
   ```

5. **Buka browser**

   Kunjungi [http://localhost:3000](http://localhost:3000)

## 📁 Struktur Project

```
nderes-quran/
├── components/          # Komponen React
│   ├── ui/             # Komponen UI dasar
│   ├── QuranReader.tsx # Pembaca Al-Quran
│   └── AIChat.tsx      # Chat AI
├── lib/                # Utilities dan API
│   ├── api.ts          # Quran API functions
│   ├── gemini.ts       # Gemini AI functions
│   └── utils.ts        # Helper functions
├── pages/              # Next.js pages
│   ├── api/            # API routes
│   └── index.tsx       # Home page
├── styles/             # Global styles
└── public/             # Static assets
```

## 🎯 Cara Penggunaan

### Membaca Al-Quran

1. Pilih tab "Al-Quran" di navigasi
2. Cari surah yang ingin dibaca
3. Klik surah untuk melihat daftar ayat
4. Klik tombol play untuk mendengarkan audio
5. Klik hati untuk menandai ayat favorit

### Chat dengan AI

1. Pilih tab "AI Companion"
2. Ketik perasaan atau pertanyaan Anda
3. AI akan memberikan nasihat berdasarkan Al-Quran
4. Lihat referensi ayat yang relevan

### Dark Mode

1. Klik tombol tema (☀️/🌙) di header
2. Tema akan otomatis tersimpan di browser
3. Tema akan mengikuti preferensi sistem secara default

## 🔧 Konfigurasi

### Mengubah Reciter Audio

Edit file `lib/api.ts` dan ubah `reciterId` di function `getAudio()`.

### Mengubah Terjemahan

Edit file `lib/api.ts` dan ubah parameter `language` di function `getTranslations()`.

### Mengubah Tema

Edit file `styles/globals.css` untuk mengubah warna dan styling.

## 🐛 Troubleshooting

### Error "Gemini API key not configured"

- Pastikan file `.env.local` sudah dibuat
- Pastikan `NEXT_PUBLIC_GEMINI_API_KEY` sudah diisi dengan benar
- Restart development server

### Error "Failed to fetch Quran data"

- Periksa koneksi internet
- API Quran.com mungkin sedang maintenance

### Audio tidak bisa diputar

- Periksa koneksi internet
- Browser mungkin memblokir autoplay audio

## 🤝 Kontribusi

1. Fork repository
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📄 Lisensi

Project ini menggunakan lisensi MIT. Lihat file `LICENSE` untuk detail.

## 🙏 Acknowledgments

- [Quran.com API](https://quran.com/api) untuk data Al-Quran
- [Google Gemini](https://ai.google.dev/) untuk AI capabilities
- [Next.js](https://nextjs.org/) untuk framework
- [Tailwind CSS](https://tailwindcss.com/) untuk styling

## 📞 Support

Jika ada pertanyaan atau masalah, silakan buat issue di repository ini.

---

**Dibuat dengan ❤️ untuk umat Islam**
