// Her kategoriye ayrı bir renk ve Türkçe ad veriyoruz.
// Anahtarlar API'deki "category" alanının değerleri.
const CATEGORIES = {
  'diatomic nonmetal': { name: 'İki atomlu ametal', color: '#43A047' },
  'polyatomic nonmetal': { name: 'Çok atomlu ametal', color: '#7CB342' },
  'noble gas': { name: 'Soy gaz', color: '#8E24AA' },
  'alkali metal': { name: 'Alkali metal', color: '#E53935' },
  'alkaline earth metal': { name: 'Toprak alkali metal', color: '#FB8C00' },
  metalloid: { name: 'Yarı metal', color: '#00897B' },
  'post-transition metal': { name: 'Zayıf metal', color: '#546E7A' },
};

// Listede olmayan bir kategori gelirse gri renk ve API'deki adı kullanılır.
export function getCategory(category) {
  return CATEGORIES[category] || { name: category, color: '#9E9E9E' };
}

// API "Gas", "Solid", "Liquid" döndürüyor; Türkçeye çeviriyoruz.
const PHASES = { Gas: 'Gaz', Solid: 'Katı', Liquid: 'Sıvı' };

export function getPhase(phase) {
  return PHASES[phase] || phase;
}
