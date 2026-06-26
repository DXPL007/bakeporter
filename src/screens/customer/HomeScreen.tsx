import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CustomerStackParamList } from '../../navigation/types';
import { Cake } from '../../types';
import { fetchCakes } from '../../services/cakes';
import { CakeCard } from '../../components/CakeCard';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';

type Props = {
  navigation: NativeStackNavigationProp<CustomerStackParamList, 'CustomerHome'>;
};

const CATEGORIES = ['All', 'Birthday', 'Wedding', 'Chocolate', 'Fruit', 'Custom'];

export function HomeScreen({ navigation }: Props) {
  const [cakes, setCakes] = useState<Cake[]>([]);
  const [filtered, setFiltered] = useState<Cake[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  const addItem = useCartStore(s => s.addItem);
  const cartCount = useCartStore(s => s.items.reduce((n, i) => n + i.quantity, 0));
  const user = useAuthStore(s => s.user);

  useEffect(() => {
    fetchCakes().then(data => {
      setCakes(data);
      setFiltered(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    let result = cakes;
    if (category !== 'All') result = result.filter(c => c.category === category);
    if (search) result = result.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));
    setFiltered(result);
  }, [search, category, cakes]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {user?.name?.split(' ')[0]} 👋</Text>
          <Text style={styles.tagline}>What cake are you craving?</Text>
        </View>
        <TouchableOpacity style={styles.cartBtn} onPress={() => navigation.navigate('Cart')}>
          <Text style={styles.cartIcon}>🛒</Text>
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Search cakes..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        horizontal
        data={CATEGORIES}
        keyExtractor={c => c}
        showsHorizontalScrollIndicator={false}
        style={styles.categories}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.catChip, category === item && styles.catChipActive]}
            onPress={() => setCategory(item)}>
            <Text style={[styles.catText, category === item && styles.catTextActive]}>
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      {loading ? (
        <ActivityIndicator style={styles.loader} color="#D97706" size="large" />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={c => c.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <CakeCard
              cake={item}
              onPress={() => navigation.navigate('CakeDetail', { cakeId: item.id })}
              onAddToCart={() => addItem(item)}
            />
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>No cakes found. Try a different search.</Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBF5' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 16,
  },
  greeting: { fontSize: 20, fontWeight: '800', color: '#1F2937' },
  tagline: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  cartBtn: { padding: 8, position: 'relative' },
  cartIcon: { fontSize: 26 },
  badge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: '#EF4444',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  search: {
    marginHorizontal: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 12,
  },
  categories: { paddingLeft: 20, marginBottom: 12, flexGrow: 0 },
  catChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginRight: 8,
  },
  catChipActive: { backgroundColor: '#D97706', borderColor: '#D97706' },
  catText: { fontSize: 13, color: '#6B7280', fontWeight: '600' },
  catTextActive: { color: '#fff' },
  list: { paddingHorizontal: 20, paddingBottom: 20 },
  loader: { flex: 1, marginTop: 60 },
  empty: { textAlign: 'center', color: '#9CA3AF', marginTop: 60, fontSize: 15 },
});
