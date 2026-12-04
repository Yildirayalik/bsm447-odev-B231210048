import { StyleSheet, Text, View } from 'react-native';

// Geçici ekran: ileriki günlerde gerçek içerikle değiştirilecek.
export default function ListScreen({ route }) {
  return (
    <View style={styles.center}>
      <Text>Liste ekranı</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
