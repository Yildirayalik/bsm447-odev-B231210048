import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { getCategory, getPhase } from '../categories';

// Detay ekranı, elementi navigasyon parametresiyle (route.params) alır.
export default function DetailScreen({ route }) {
  const { element } = route.params;

  const category = getCategory(element.category);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={[styles.tile, { backgroundColor: category.color }]}>
        <Text style={styles.tileNumber}>{element.number}</Text>
        <Text style={styles.tileSymbol}>{element.symbol}</Text>
        <Text style={styles.tileName}>{element.name}</Text>
      </View>

      <View style={styles.card}>
        {/* Atom kütlesi 2 basamağa yuvarlanır */}
        <InfoRow label="Atom kütlesi" value={element.atomic_mass.toFixed(2)} />
        <InfoRow label="Kategori" value={category.name} />
        <InfoRow label="Hal" value={getPhase(element.phase)} />
        <InfoRow label="Elektron dizilimi" value={element.electron_configuration_semantic} />
        {/* Bazı elementlerde discovered_by null geliyor */}
        <InfoRow label="Keşfeden" value={element.discovered_by || 'Bilinmiyor'} />
      </View>

      <View style={styles.card}>
        <Text style={styles.summaryTitle}>Özet</Text>
        <Text style={styles.summary}>{element.summary}</Text>
      </View>

    </ScrollView>
  );
}

// Detaydaki "etiket - değer" satırı.
function InfoRow({ label, value }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F3F8',
  },
  content: {
    padding: 16,
  },
  tile: {
    alignSelf: 'center',
    width: 150,
    height: 150,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  tileNumber: {
    position: 'absolute',
    top: 10,
    left: 14,
    color: '#fff',
    fontSize: 16,
  },
  tileSymbol: {
    color: '#fff',
    fontSize: 56,
    fontWeight: 'bold',
  },
  tileName: {
    color: '#fff',
    fontSize: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E0E0E0',
  },
  label: {
    color: '#757575',
    fontSize: 15,
  },
  value: {
    flexShrink: 1,
    marginLeft: 12,
    textAlign: 'right',
    fontSize: 15,
    fontWeight: '600',
    color: '#212121',
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  summary: {
    fontSize: 15,
    lineHeight: 22,
    color: '#424242',
  },
});
