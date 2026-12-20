// src/constants/theme.js
// Uygulamanın tüm renkleri, boşlukları ve köşe yuvarlaklıkları burada tanımlanır.
// Ekranlar renkleri buradan alır; tasarımı değiştirmek için sadece bu dosyayı düzenlemek yeterli.

// ---- RENKLER ----
export const COLORS = {
  background: '#14121F', // Uygulamanın genel koyu arka planı
  card: '#221F33',       // Karakter kartlarının arka planı (arka plandan biraz açık)
  primary: '#F5B342',    // Ana vurgu rengi (butonlar, başlıklar) - altın sarısı
  text: '#FFFFFF',       // Ana yazı rengi
  textMuted: '#A09CB8',  // İkincil yazılar (rol, açıklama gibi daha sönük metinler)
  danger: '#E5484D',     // "Çıkar" butonu ve hata mesajları için kırmızı
  disabled: '#4A4660',   // Pasif buton rengi (takım dolunca)
  border: '#2E2A45',     // İnce çerçeve ve ayırıcı çizgiler
};

// ---- ZORLUK ETİKETİ RENKLERİ ----
// Karakter kartındaki renkli zorluk etiketi için.
// Anahtarlar JSON'daki zorluk değerleriyle AYNI yazılmalı (JSON'u görünce güncelleyeceğiz).
export const DIFFICULTY_COLORS = {
  Kolay: '#3DD68C',     // yeşil
  Orta: '#F5B342',      // sarı
  Zor: '#FF8A3D',       // turuncu
  'Çok Zor': '#E5484D', // kırmızı (adında boşluk olduğu için tırnak içinde)
};

// ---- STAT BAR RENKLERİ ----
// Detay ekranındaki her stat barı kendi rengiyle gösterilir.
export const STAT_COLORS = {
  power: '#E5484D',   // Güç - kırmızı
  defense: '#4C8DFF', // Savunma - mavi
  magic: '#B36BFF',   // Büyü - mor
  speed: '#3DD68C',   // Hız - yeşil
};

// ---- BOŞLUKLAR ----
// padding / margin için rastgele sayılar yerine bunları kullanırız; tasarım tutarlı olur.
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

// ---- KÖŞE YUVARLAKLIĞI ----
export const RADIUS = {
  sm: 8,     // Küçük etiketler
  md: 14,    // Kartlar ve butonlar
  pill: 999, // Tamamen yuvarlak (hap şeklinde) etiketler
};