const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY as string;

export interface AIResponse {
  response: string;
  verses: {
    surah: number;
    verse: number;
    text: string;
    translation: string;
  }[];
  mood: 'bahagia' | 'sedih' | 'biasa' | 'bingung' | 'tenang' | 'semangat';
}

// Fungsi untuk menganalisis mood dari pesan
const analyzeMood = (message: string): AIResponse['mood'] => {
  const happyWords = ['senang', 'bahagia', 'gembira', 'suka', 'senang', 'bangga', 'puas', 'bersyukur'];
  const sadWords = ['sedih', 'kecewa', 'menyesal', 'susah', 'sulit', 'berat', 'tertekan', 'putus asa'];
  const confusedWords = ['bingung', 'ragu', 'tidak tahu', 'kebingungan', 'tidak yakin', 'heran'];
  const calmWords = ['tenang', 'damai', 'nyaman', 'relaks', 'santai', 'tentram'];
  const excitedWords = ['semangat', 'antusias', 'bersemangat', 'motivasi', 'inspirasi', 'energik'];

  const lowerMessage = message.toLowerCase();
  
  if (happyWords.some(word => lowerMessage.includes(word))) return 'bahagia';
  if (sadWords.some(word => lowerMessage.includes(word))) return 'sedih';
  if (confusedWords.some(word => lowerMessage.includes(word))) return 'bingung';
  if (calmWords.some(word => lowerMessage.includes(word))) return 'tenang';
  if (excitedWords.some(word => lowerMessage.includes(word))) return 'semangat';
  
  return 'biasa';
};

// Fungsi untuk mendapatkan ayat Al-Quran yang relevan berdasarkan mood dan konteks
const getRelevantVerses = async (mood: AIResponse['mood']) => {
  const verseMappings = {
    bahagia: [
      { surah: 2, verse: 152, text: "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ", translation: "Maka ingatlah kepada-Ku, niscaya Aku ingat kepadamu, dan bersyukurlah kepada-Ku, dan janganlah kamu ingkar kepada-Ku." },
      { surah: 13, verse: 28, text: "الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُمْ بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", translation: "Orang-orang yang beriman dan hati mereka menjadi tenteram dengan mengingat Allah. Ingatlah, hanya dengan mengingat Allah hati menjadi tenteram." }
    ],
    sedih: [
      { surah: 94, verse: 5, text: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", translation: "Maka sesungguhnya bersama kesulitan ada kemudahan." },
      { surah: 2, verse: 286, text: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا", translation: "Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya." }
    ],
    bingung: [
      { surah: 2, verse: 2, text: "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ", translation: "Kitab (Al-Quran) ini tidak ada keraguan padanya; petunjuk bagi mereka yang bertakwa." },
      { surah: 3, verse: 190, text: "إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ", translation: "Sesungguhnya dalam penciptaan langit dan bumi, dan pergantian malam dan siang terdapat tanda-tanda bagi orang yang berakal." }
    ],
    tenang: [
      { surah: 13, verse: 28, text: "الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُمْ بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", translation: "Orang-orang yang beriman dan hati mereka menjadi tenteram dengan mengingat Allah. Ingatlah, hanya dengan mengingat Allah hati menjadi tenteram." },
      { surah: 2, verse: 255, text: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ", translation: "Allah, tidak ada Tuhan selain Dia. Yang Maha Hidup, Yang Maha Pencipta." }
    ],
    semangat: [
      { surah: 94, verse: 5, text: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", translation: "Maka sesungguhnya bersama kesulitan ada kemudahan." },
      { surah: 65, verse: 3, text: "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ", translation: "Dan barangsiapa bertawakal kepada Allah, niscaya Allah akan mencukupkan (keperluannya)." }
    ],
    biasa: [
      { surah: 2, verse: 255, text: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ", translation: "Allah, tidak ada Tuhan selain Dia. Yang Maha Hidup, Yang Maha Pencipta." },
      { surah: 1, verse: 1, text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", translation: "Dengan nama Allah Yang Maha Pengasih, Maha Penyayang." }
    ]
  };

  return verseMappings[mood] || verseMappings.biasa;
};

// Fungsi utama untuk berinteraksi dengan AI
export const chatWithAI = async (message: string): Promise<AIResponse> => {
  try {
    if (!GEMINI_API_KEY) {
      throw new Error('Gemini API key not configured');
    }
    
    const mood = analyzeMood(message);
    const relevantVerses = await getRelevantVerses(mood);
    
    const prompt = `
    Anda adalah asisten AI yang membantu memberikan nasihat dan cerita kehidupan berdasarkan Al-Quran. 
    Pengguna mengirim pesan: "${message}"
    
    Mood yang terdeteksi: ${mood}
    
    Berikan respons yang:
    1. Empati dan memahami perasaan pengguna
    2. Memberikan nasihat berdasarkan nilai-nilai Islam
    3. Menceritakan kisah atau analogi yang relevan
    4. Mengaitkan dengan ayat Al-Quran yang sudah disediakan
    5. Menggunakan bahasa Indonesia yang santun dan mudah dipahami
    6. Panjang respons sekitar 2-3 paragraf
    
    Ayat-ayat yang relevan:
    ${relevantVerses.map((verse, index) => 
      `${index + 1}. Surah ${verse.surah}:${verse.verse} - "${verse.text}" (${verse.translation})`
    ).join('\n')}
    
    Pastikan respons Anda hangat, bijaksana, dan memberikan harapan.
    `;

    // Call Gemini API directly using fetch
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Maaf, tidak dapat menghasilkan respons.';

    return {
      response: text,
      verses: relevantVerses,
      mood
    };
  } catch (error) {
    console.error('Error chatting with AI:', error);
    throw new Error('Gagal berkomunikasi dengan AI. Silakan coba lagi.');
  }
};

// Fungsi untuk mendapatkan saran ayat berdasarkan situasi
export const getVerseSuggestion = async (situation: string): Promise<AIResponse> => {
  try {
    if (!GEMINI_API_KEY) {
      throw new Error('Gemini API key not configured');
    }
    
    const prompt = `
    Berikan saran ayat Al-Quran yang tepat untuk situasi: "${situation}"
    
    Berikan:
    1. 2-3 ayat yang relevan dengan situasi tersebut
    2. Penjelasan singkat mengapa ayat tersebut cocok
    3. Nasihat praktis berdasarkan ayat tersebut
    
    Format respons dalam bahasa Indonesia yang mudah dipahami.
    `;

    // Call Gemini API directly using fetch
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Maaf, tidak dapat menghasilkan respons.';

    return {
      response: text,
      verses: [], // Akan diisi dengan ayat yang relevan
      mood: 'biasa'
    };
  } catch (error) {
    console.error('Error getting verse suggestion:', error);
    throw new Error('Gagal mendapatkan saran ayat. Silakan coba lagi.');
  }
};
