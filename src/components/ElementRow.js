import { Pressable, StyleSheet, Text, View } from 'react-native';
import { getCategory } from '../categories';

// Listede ve Kaydedilenler'de kullanılan tek bir element satırı.
// Listede ve Kaydedilenler'de kullanılan tek bir element satırı.
// Listede ve Kaydedilenler'de kullanılan tek bir element satırı.

export default function ElementRow({ element, onPress }) {
  const category = getCategory(element.category);

  return (
    <Pressable style={styles.row} onPress={onPress}>
      {/* Kategori rengindeki kare: üstte atom numarası, ortada sembol */}
      <View style={[styles.tile, { backgroundColor: category.color }]}>
        <Text style={styles.number}>{element.number}</Text>
        <Text style={styles.symbol}>{element.symbol}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name}>{element.name}</Text>
        <Text style={styles.category}>{category.name}</Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    marginHorizontal: 12,
    marginVertical: 5,
    borderRadius: 12,
  },
  tile: {
    width: 56,
    height: 56,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  number: {
    position: 'absolute',
    top: 4,
    left: 6,
    color: '#fff',
    fontSize: 11,
  },
  symbol: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  info: {
    flex: 1,
    marginLeft: 14,
  },
  name: {
    fontSize: 17,
    fontWeight: '600',
    color: '#212121',
  },
  category: {
    fontSize: 13,
    color: '#757575',
    marginTop: 2,
  },
  arrow: {
    fontSize: 26,
    color: '#BDBDBD',
  },
});
