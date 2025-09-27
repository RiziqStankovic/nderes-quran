import { NextApiRequest, NextApiResponse } from 'next';

const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY as string;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY as string;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (!GEMINI_API_KEY && !OPENAI_API_KEY) {
      return res.status(500).json({ error: 'No AI API key configured' });
    }

    // Analyze mood
    const mood = analyzeMood(message);
    
    // Get relevant verses
    const relevantVerses = getRelevantVerses(mood);
    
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
    6. Panjang respons sekitar 1-2 paragraf
    
    Ayat-ayat yang relevan:
    ${relevantVerses.map((verse, index) => 
      `${index + 1}. Surah ${verse.surah}:${verse.verse} - "${verse.text}" (${verse.translation})`
    ).join('\n')}
    
    Pastikan respons Anda hangat, bijaksana, dan memberikan harapan.
    `;

    // Call Gemini API directly using fetch
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
    console.log('Calling Gemini API:', apiUrl);
    
    const response = await fetch(apiUrl, {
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
      const errorText = await response.text();
      console.error('Gemini API Error Response:', errorText);
      
      // Try OpenAI as fallback
      if (OPENAI_API_KEY) {
        console.log('Trying OpenAI as fallback...');
        try {
          const openaiResponse = await tryOpenAI(prompt, OPENAI_API_KEY);
          if (openaiResponse) {
            return res.status(200).json({
              response: openaiResponse,
              verses: relevantVerses,
              mood
            });
          }
        } catch (openaiError) {
          console.error('OpenAI also failed:', openaiError);
        }
      }
      
      // Final fallback response
      const fallbackResponse = getFallbackResponse(mood, relevantVerses);
      return res.status(200).json({
        response: fallbackResponse,
        verses: relevantVerses,
        mood
      });
    }

    const data = await response.json();
    console.log('Gemini API Response:', JSON.stringify(data, null, 2));
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Maaf, tidak dapat menghasilkan respons.';

    res.status(200).json({
      response: text,
      verses: relevantVerses,
      mood
    });
  } catch (error) {
    console.error('Error in chat API:', error);
    
    // Fallback response when everything fails
    const { message } = req.body;
    const mood = analyzeMood(message || '');
    const relevantVerses = getRelevantVerses(mood);
    const fallbackResponse = getFallbackResponse(mood, relevantVerses);
    
    res.status(200).json({
      response: fallbackResponse,
      verses: relevantVerses,
      mood
    });
  }
}

function analyzeMood(message: string): string {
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
}

function getRelevantVerses(mood: string) {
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

  return verseMappings[mood as keyof typeof verseMappings] || verseMappings.biasa;
}

// Fallback response when Gemini API is unavailable
function getFallbackResponse(mood: string, verses: Array<{surah: number, verse: number, text: string, translation: string}>): string {
  const moodResponses = {
    bahagia: `Alhamdulillah, saya merasakan kebahagiaan dalam pesan Anda. ${verses.length > 0 ? `Mari kita renungkan ayat ini: "${verses[0].translation}" (Surah ${verses[0].surah}:${verses[0].verse}).` : ''} Bersyukur adalah kunci kebahagiaan yang sejati. Teruslah bersyukur atas nikmat yang Allah berikan.`,
    
    sedih: `Saya memahami perasaan sedih yang Anda rasakan. ${verses.length > 0 ? `Allah berfirman: "${verses[0].translation}" (Surah ${verses[0].surah}:${verses[0].verse}).` : ''} Ingatlah bahwa setelah kesulitan pasti ada kemudahan. Allah tidak akan memberikan cobaan di luar kemampuan hamba-Nya.`,
    
    bingung: `Saya merasakan kebingungan dalam pesan Anda. ${verses.length > 0 ? `Mari kita cari petunjuk dalam ayat ini: "${verses[0].translation}" (Surah ${verses[0].surah}:${verses[0].verse}).` : ''} Al-Quran adalah petunjuk bagi orang yang bertakwa. Mintalah petunjuk kepada Allah melalui doa dan istighfar.`,
    
    tenang: `Saya merasakan ketenangan dalam pesan Anda. ${verses.length > 0 ? `Allah berfirman: "${verses[0].translation}" (Surah ${verses[0].surah}:${verses[0].verse}).` : ''} Ketenteraman hati datang dari mengingat Allah. Teruslah berdzikir dan mendekatkan diri kepada-Nya.`,
    
    semangat: `Saya merasakan semangat yang tinggi dalam pesan Anda. ${verses.length > 0 ? `Mari kita jaga semangat ini dengan ayat ini: "${verses[0].translation}" (Surah ${verses[0].surah}:${verses[0].verse}).` : ''} Semangat yang baik harus diarahkan untuk kebaikan dan ibadah.`,
    
    biasa: `Terima kasih telah berbagi perasaan Anda. ${verses.length > 0 ? `Mari kita renungkan ayat ini: "${verses[0].translation}" (Surah ${verses[0].surah}:${verses[0].verse}).` : ''} Setiap hari adalah kesempatan untuk menjadi lebih baik dan mendekatkan diri kepada Allah.`
  };

  return moodResponses[mood as keyof typeof moodResponses] || moodResponses.biasa;
}

// Try OpenAI API as fallback
async function tryOpenAI(prompt: string, apiKey: string): Promise<string | null> {
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'Anda adalah asisten AI yang membantu memberikan nasihat dan cerita kehidupan berdasarkan Al-Quran. Berikan respons yang hangat, bijaksana, dan memberikan harapan dalam bahasa Indonesia.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 500,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      console.error('OpenAI API Error:', response.status, response.statusText);
      return null;
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || null;
  } catch (error) {
    console.error('OpenAI API Error:', error);
    return null;
  }
}
