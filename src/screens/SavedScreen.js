import { FlatList, StyleSheet, Text, View } from 'react-native';
import ElementRow from '../components/ElementRow';
import { useSaved } from '../SavedContext';

// Kaydedilen elementler AsyncStorage'dan gelir; uygulama kapanıp açılınca durur.
export default function SavedScreen({ navigation }) {
  const { saved } = useSaved();

  return (
    <View style={styles.container}>
      <FlatList
        data={saved}
        keyExtractor={(item) => String(item.number)}
        renderItem={({ item }) => (
          <ElementRow
            element={item}
            onPress={() => navigation.navigate('Detay', { element: item })}
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.empty}>Henüz kaydedilen element yok.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F3F8',
  },
  listContent: {
    paddingVertical: 8,
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#757575',
  },
});
