# Setup Guide - Nderes Quran

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd nderes-quran
npm install
```

### 2. Setup Environment Variables

Buat file `.env.local` di root project:

```env
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
```

**Cara mendapatkan Gemini API Key:**

1. Kunjungi [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Login dengan akun Google
3. Klik "Create API Key"
4. Copy API key dan paste ke `.env.local`

### 3. Run Development Server

```bash
npm run dev
```

### 4. Open Browser

Kunjungi [http://localhost:3000](http://localhost:3000)

## 📋 Features

### ✅ Completed Features

- [x] **Pembaca Al-Quran**: Baca Al-Quran dengan terjemahan bahasa Indonesia
- [x] **Audio Player**: Dengarkan bacaan Al-Quran
- [x] **AI Companion**: Chat dengan AI yang memberikan nasihat berdasarkan Al-Quran
- [x] **Sistem Favorit**: Simpan ayat-ayat favorit
- [x] **Pencarian**: Cari surah dan ayat
- [x] **Responsive Design**: Tampilan optimal di semua perangkat
- [x] **Modern UI**: Interface indah dengan animasi smooth
- [x] **Error Handling**: Error boundary dan toast notifications

### 🔧 Technical Features

- [x] TypeScript support
- [x] Tailwind CSS 4
- [x] Framer Motion animations
- [x] React Hot Toast notifications
- [x] Local storage untuk favorit
- [x] API integration (Quran.com + Gemini)
- [x] Error boundary
- [x] Loading states
- [x] Mobile responsive

## 🛠️ Development Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 📁 Project Structure

```
nderes-quran/
├── components/          # React components
│   ├── ui/             # Base UI components
│   ├── QuranReader.tsx # Quran reader component
│   ├── AIChat.tsx      # AI chat component
│   ├── Favorites.tsx   # Favorites component
│   ├── ErrorBoundary.tsx # Error handling
│   └── LoadingSpinner.tsx # Loading component
├── lib/                # Utilities and API
│   ├── api.ts          # Quran API functions
│   ├── gemini.ts       # Gemini AI functions
│   └── utils.ts        # Helper functions
├── pages/              # Next.js pages
│   ├── api/            # API routes
│   │   └── chat.ts     # AI chat API
│   └── index.tsx       # Home page
├── styles/             # Global styles
│   └── globals.css     # CSS with Arabic font support
└── public/             # Static assets
```

## 🎨 UI Components

### Base Components

- **Button**: Animated button with variants
- **Card**: Flexible card component
- **Input**: Form input with validation
- **Textarea**: Textarea with character count

### Feature Components

- **QuranReader**: Main Quran reading interface
- **AIChat**: AI conversation interface
- **Favorites**: Favorites management
- **ErrorBoundary**: Error handling
- **LoadingSpinner**: Loading states

## 🔌 API Integration

### Quran.com API

- **Surahs**: Get list of surahs
- **Verses**: Get verses by surah
- **Translations**: Get Indonesian translations
- **Audio**: Get audio files for verses

### Google Gemini AI

- **Chat API**: AI conversation endpoint
- **Mood Analysis**: Analyze user mood
- **Verse Suggestions**: Suggest relevant verses

## 🎯 Usage Examples

### Reading Quran

1. Select a surah from the list
2. View verses with Arabic text and translation
3. Click play button to hear audio
4. Click heart to add to favorites

### AI Chat

1. Type your feelings or questions
2. AI responds with Islamic advice
3. View referenced Quranic verses
4. See mood analysis

### Managing Favorites

1. View all favorited verses
2. Play audio for any verse
3. Remove individual favorites
4. Clear all favorites

## 🐛 Troubleshooting

### Common Issues

**1. "Gemini API key not configured"**

- Check if `.env.local` exists
- Verify `NEXT_PUBLIC_GEMINI_API_KEY` is set
- Restart development server

**2. "Failed to fetch Quran data"**

- Check internet connection
- Quran.com API might be down
- Check browser console for errors

**3. Audio not playing**

- Check internet connection
- Browser might block autoplay
- Try clicking play button manually

**4. Favorites not saving**

- Check if localStorage is enabled
- Clear browser cache and try again

### Debug Mode

Set `NODE_ENV=development` to see detailed error messages in ErrorBoundary.

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

1. Run `npm run build`
2. Upload `out` folder to your hosting
3. Configure environment variables

## 📞 Support

If you encounter any issues:

1. Check this setup guide
2. Check browser console for errors
3. Verify all environment variables are set
4. Create an issue in the repository

---

**Happy coding! 🎉**
