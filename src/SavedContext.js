import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Kaydedilen elementler telefonda bu anahtarla saklanır.
const STORAGE_KEY = 'kaydedilen_elementler';

const SavedContext = createContext(null);

// Kaydedilenler listesini tüm ekranlara dağıtan sağlayıcı (provider).
export function SavedProvider({ children }) {
  const [saved, setSaved] = useState([]);

  // Uygulama açılınca daha önce kaydedilenleri AsyncStorage'dan oku.
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((json) => {
      if (json) {
        setSaved(JSON.parse(json));
      }
    });
  }, []);

  // Listeyi hem state'e hem de telefona yazar.
  function updateSaved(newList) {
    setSaved(newList);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
  }

  // Element daha önce kaydedilmiş mi? (anahtar: atom numarası)
  function isSaved(number) {
    return saved.some((element) => element.number === number);
  }

  // Kayıtlıysa çıkarır, kayıtlı değilse ekler.
  function toggleSaved(element) {
    if (isSaved(element.number)) {
      updateSaved(saved.filter((item) => item.number !== element.number));
    } else {
      updateSaved([...saved, element]);
    }
  }

  return (
    <SavedContext.Provider value={{ saved, isSaved, toggleSaved }}>
      {children}
    </SavedContext.Provider>
  );
}

// Ekranlarda kısaca useSaved() yazarak kullanmak için.
export function useSaved() {
  return useContext(SavedContext);
}
