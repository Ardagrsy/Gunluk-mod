import { User, Mood, ProfileId } from './types';

export const PROFILES: Record<ProfileId, User> = {
  sekerliKola: {
    id: 'sekerliKola',
    name: 'Şekerli Kola',
    password: '1905',
    passwordHint: 'En sevdiğin takımın kuruluş yılı?',
    avatar: 'https://api.dicebear.com/8.x/adventurer/svg?seed=Mimi&backgroundColor=f0abfc,ffdfbf,ffd5dc,c0aede,d1d4f9',
    ticTacToeSymbol: '💖',
  },
  ardagorsoyy: {
    id: 'ardagorsoyy',
    name: 'ardagorsoyy',
    password: '1901',
    passwordHint: 'Tanıştığımız senenin son iki hanesi, tersten?',
    avatar: 'https://api.dicebear.com/8.x/adventurer/svg?seed=Arda&backgroundColor=bbf7d0,bae6fd,d1d4f9,f3e2c6',
    ticTacToeSymbol: '⭐',
  },
};

export const MOODS: Mood[] = [
  { id: 'happy', emoji: '😊', label: 'Mutlu' },
  { id: 'sad', emoji: '😢', label: 'Üzgün' },
  { id: 'angry', emoji: '😠', label: 'Sinirli' },
  { id: 'loved', emoji: '🥰', label: 'Aşık' },
  { id: 'playful', emoji: '😜', label: 'Oyunbaz' },
  { id: 'tired', emoji: '😴', label: 'Yorgun' },
];

export const MOOD_RESPONSES: Record<string, string> = {
  happy: 'Harika! Senin mutluluğun benim de mutluluğum. Günüme neşe kattın!',
  sad: 'Neyin var aşkım? Gel sarılayım hemen geçsin. Unutma, ben hep yanındayım.',
  angry: 'Derin bir nefes al... Kime kızdın bakayım? Gel de o sinirini benden çıkar, ama yavaş ol!',
  loved: 'Ben de sana aşığım! Kalbim yerinden çıkacak gibi atıyor seni düşününce.',
  playful: 'Demek bugün yaramazlık modundasın... Aklından neler geçiyor bakalım?',
  tired: 'Kıyamam sana, çok mu yoruldun? Gel omzuma yaslan, bütün yorgunluğunu alayım.',
};

export const EMOJI_OPTIONS = ['💖', '🎉', '😂', '😍', '✨', '🍕', '✈️', '🏆', '🎵', '🌙'];

export const COUPLE_CHALLENGE_QUESTIONS: string[] = [
  "En sevdiği yemek nedir?",
  "Bir süper gücü olsa ne seçerdi?",
  "En büyük korkusu nedir?",
  "Çocukken en sevdiği çizgi film neydi?",
  "Onu en çok ne güldürür?",
  "Gizli bir yeteneği var mı?",
  "İdeal bir hafta sonu tatili onun için nasıldır?",
  "En çok gurur duyduğu başarısı nedir?",
  "Eğer bir hayvan olsaydı, hangisi olurdu?",
];

export const THIS_OR_THAT_QUESTIONS: { optionA: string; optionB: string }[] = [
  { optionA: "Film Gecesi", optionB: "Dışarıda Akşam Yemeği" },
  { optionA: "Dağ Evi", optionB: "Sahil Kenarı" },
  { optionA: "Kahve", optionB: "Çay" },
  { optionA: "Tatlı", optionB: "Tuzlu" },
  { optionA: "Kedi", optionB: "Köpek" },
  { optionA: "Yaz", optionB: "Kış" },
  { optionA: "Komedi Filmi", optionB: "Korku Filmi" },
  { optionA: "Erken Kalkmak", optionB: "Geç Uyanmak" },
  { optionA: "Pizza", optionB: "Hamburger" },
  { optionA: "Kitap Okumak", optionB: "Dizi İzlemek" },
];


// FIX: Add missing DAILY_TIPS constant.
export const DAILY_TIPS: string[] = [
  "Bugün birbirinize beklenmedik bir iltifat edin.",
  "Birlikte yeni bir aktivite deneyin, belki de daha önce hiç yapmadığınız bir şey!",
  "Partnerinize neden minnettar olduğunuzu söyleyin.",
  "Bugün sadece birbirinize odaklanmak için 15 dakika ayırın, telefonlar kapalı!",
  "Birlikte eski fotoğraflarınıza bakın ve güzel anıları yad edin.",
  "Partnerinizin en sevdiği atıştırmalıktan alarak ona küçük bir sürpriz yapın.",
  "Birbirinizin hayallerini ve hedeflerini konuşun.",
  "Bugün birbirinizin en sevdiği şarkıyı dinleyin.",
  "Küçük bir el masajı harikalar yaratabilir.",
  "Akşam yemeğini birlikte hazırlamayı deneyin."
];