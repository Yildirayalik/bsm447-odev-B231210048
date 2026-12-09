import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { fetchElements } from '../api';
import ElementRow from '../components/ElementRow';

export default function ListScreen({ navigation }) {
  const [elements, setElements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  // Veriyi API'den çeker; hata olursa mesajı state'e yazar.
  function loadData() {
    setLoading(true);
    setError(null);
    fetchElements()
      .then((data) => setElements(data))
      .catch(() => setError('Veri alınamadı. İnternet bağlantınızı kontrol edin.'))
      .finally(() => setLoading(false));
  }

  // Ekran ilk açıldığında bir kez çalışır.
  useEffect(() => {
    loadData();
  }, []);

  // Arama büyük/küçük harfe duyarsız: iki taraf da küçük harfe çevrilir.
  // Ada ya da sembole göre arar (ör. "oxy" veya "na").
  const query = search.trim().toLowerCase();
  const filtered = elements.filter(
    (element) =>
      element.name.toLowerCase().includes(query) ||
      element.symbol.toLowerCase().includes(query)
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3949AB" />
        <Text style={styles.info}>Yükleniyor…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <Pressable style={styles.retryButton} onPress={loadData}>
          <Text style={styles.retryText}>Tekrar dene</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Element ara (ad veya sembol)"
        value={search}
        onChangeText={setSearch}
        autoCorrect={false}
      />

      {/* Ek kural 3: kayıt sayısı aramayla birlikte güncellenir */}
      <Text style={styles.count}>{filtered.length} kayıt</Text>

      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.number)}
        renderItem={({ item }) => (
          <ElementRow
            element={item}
            onPress={() => navigation.navigate('Detay', { element: item })}
          />
        )}
        // Ek kural 3: arama sonucu boşsa bu yazı görünür
        ListEmptyComponent={<Text style={styles.empty}>Sonuç bulunamadı</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F3F8',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  info: {
    marginTop: 12,
    color: '#616161',
  },
  error: {
    fontSize: 16,
    color: '#C62828',
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 16,
    backgroundColor: '#3949AB',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  search: {
    backgroundColor: '#fff',
    margin: 12,
    marginBottom: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    fontSize: 16,
  },
  count: {
    marginHorizontal: 16,
    marginBottom: 4,
    color: '#616161',
    fontWeight: '600',
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#757575',
  },
});
