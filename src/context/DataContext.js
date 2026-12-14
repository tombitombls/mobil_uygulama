// src/context/DataContext.js
// Karakter verisini GitHub'dan TEK SEFER çeker ve tüm ekranlarla paylaşır.

import React, { createContext, useContext, useEffect, useState } from 'react';

// Verinin çekileceği adres (PDF'te verilen API URL)
const API_URL =
  'https://gist.githubusercontent.com/canmese/b342a0ac9755ad2637aeee42aef67dbb/raw/0f9ac3a7be53c31afcbfe51e56e200b13a944821/game-data.json';

// 1) Context'i oluşturuyoruz: veriyi taşıyacak "ortak kutu".
const DataContext = createContext(null);

// 2) Provider: Kutuyu dolduran ve içindekileri alt bileşenlere dağıtan bileşen.
//    { children } = Provider'ın içine yazılan her şey (bizim için: tüm uygulama).
export function DataProvider({ children }) {
  // useState ile üç durum tutuyoruz:
  const [characters, setCharacters] = useState([]); // Gelen karakter listesi (başta boş dizi)
  const [loading, setLoading] = useState(true);     // Veri yükleniyor mu? (başta evet)
  const [error, setError] = useState(null);         // Hata mesajı (başta hata yok)

  // useEffect: Bileşen ekrana ilk geldiğinde çalışır.
  // Sondaki boş dizi [] sayesinde SADECE BİR KEZ çalışır -> veri bir kez çekilir.
  useEffect(() => {
    // useEffect'in kendisi async olamaz, bu yüzden içinde async bir fonksiyon tanımlayıp çağırıyoruz.
    const fetchCharacters = async () => {
      try {
        // fetch varsayılan olarak GET isteği atar.
        const response = await fetch(API_URL);

        // response.ok: Durum kodu 200-299 arasıysa true. Değilse (404, 500...) hata fırlatıyoruz.
        if (!response.ok) {
          throw new Error('Sunucu hatası: ' + response.status);
        }

        // Gelen cevabı JSON'dan JavaScript nesnesine çeviriyoruz.
        const json = await response.json();

        // GEÇİCİ: Verinin yapısını görmek için terminale yazdırıyoruz (ilk 800 karakter).
        // Yapıyı öğrendikten sonra bu satırı sileceğiz.
        console.log('VERI ORNEGI:', JSON.stringify(json).slice(0, 800));

        // Veri doğrudan bir dizi mi, yoksa { characters: [...] } gibi bir nesnenin içinde mi?
        // JSON'u görünce bu satırı kesinleştireceğiz.
        const list = Array.isArray(json) ? json : json.characters;

        setCharacters(list ?? []); // ?? : list undefined/null ise boş dizi kullan
      } catch (err) {
        // İnternet yoksa, adres yanlışsa ya da yukarıda hata fırlattıysak buraya düşer.
        setError(err.message);
      } finally {
        // Başarılı da olsa hatalı da olsa yükleme bitti.
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []); // <- boş bağımlılık dizisi = sadece ilk açılışta çalış

  // Detay ekranı için: id'si verilen karakteri, ZATEN ÇEKİLMİŞ listeden bulur (yeni istek yok).
  // String() ile çeviriyoruz ki id sayı da olsa yazı da olsa karşılaştırma doğru çalışsın.
  const getCharacterById = (id) =>
    characters.find((c) => String(c.id) === String(id));

  // value: Context'i kullanan her ekranın erişebileceği şeyler.
  return (
    <DataContext.Provider value={{ characters, loading, error, getCharacterById }}>
      {children}
    </DataContext.Provider>
  );
}

// 3) Kolay kullanım için özel hook.
//    Ekranlarda useContext(DataContext) yazmak yerine sadece useData() yazacağız.
export function useData() {
  return useContext(DataContext);
}