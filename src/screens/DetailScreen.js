import { StyleSheet, Text, View } from 'react-native';

// Geçici ekran: ileriki günlerde gerçek içerikle değiştirilecek.
export default function DetailScreen({ route }) {
  return (
    <View style={styles.center}>
      <Text>{route.params ? route.params.element.name : 'Detay ekranı'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
