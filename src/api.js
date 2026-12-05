// K10 Periyodik Tablo - veri GitHub'daki tek bir JSON dosyasından çekilir.
const API_URL =
  'https://raw.githubusercontent.com/Bowserinator/Periodic-Table-JSON/master/PeriodicTableJSON.json';

// Varyant a: sadece 1., 2. ve 3. periyottaki elementler (toplam 18 element).
export async function fetchElements() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Sunucu hatası: ' + response.status);
  }

  const data = await response.json();

  // Dosyadaki tüm elementler data.elements dizisinde; periyoda göre süzüyoruz.
  return data.elements.filter((element) => element.period >= 1 && element.period <= 3);
}
