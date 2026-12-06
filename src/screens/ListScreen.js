import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { fetchElements } from '../api';
import ElementRow from '../components/ElementRow';

export default function ListScreen({ navigation }) {
  const [elements, setElements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
      <FlatList
        data={elements}
        keyExtractor={(item) => String(item.number)}
        renderItem={({ item }) => (
          <ElementRow
            element={item}
            onPress={() => navigation.navigate('Detay', { element: item })}
          />
        )}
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
});
