import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { CustomerStackParamList } from '../../navigation/types';
import { Cake } from '../../types';
import { fetchCakeById } from '../../services/cakes';
import { useCartStore } from '../../store/cartStore';

type Props = {
  navigation: NativeStackNavigationProp<CustomerStackParamList, 'CakeDetail'>;
  route: RouteProp<CustomerStackParamList, 'CakeDetail'>;
};

export function CakeDetailScreen({ navigation, route }: Props) {
  const [cake, setCake] = useState<Cake | null>(null);
  const [qty, setQty] = useState(1);
  const addItem = useCartStore(s => s.addItem);

  useEffect(() => {
    fetchCakeById(route.params.cakeId).then(setCake);
  }, [route.params.cakeId]);

  if (!cake) {
    return <ActivityIndicator style={{ flex: 1 }} color="#D97706" size="large" />;
  }

  const handleAddToCart = () => {
    addItem(cake, qty);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <Image source={{ uri: cake.imageURL }} style={styles.image} />
        <View style={styles.body}>
          <Text style={styles.name}>{cake.name}</Text>
          <View style={styles.meta}>
            <Text style={styles.rating}>⭐ {cake.rating.toFixed(1)} ({cake.reviewCount} reviews)</Text>
            <Text style={styles.time}>⏱ {cake.preparationTimeMinutes} min</Text>
          </View>
          <Text style={styles.desc}>{cake.description}</Text>
          <View style={styles.tags}>
            {cake.tags.map(tag => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.qtyRow}>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => setQty(q => Math.max(1, q - 1))}>
            <Text style={styles.qtyBtnText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.qty}>{qty}</Text>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => setQty(q => q + 1)}>
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={handleAddToCart}>
          <Text style={styles.addBtnText}>Add to Cart · ₹{cake.price * qty}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBF5' },
  image: { width: '100%', height: 280, resizeMode: 'cover' },
  body: { padding: 20 },
  name: { fontSize: 24, fontWeight: '800', color: '#1F2937', marginBottom: 8 },
  meta: { flexDirection: 'row', gap: 16, marginBottom: 14 },
  rating: { color: '#6B7280', fontSize: 14 },
  time: { color: '#6B7280', fontSize: 14 },
  desc: { fontSize: 15, color: '#374151', lineHeight: 22, marginBottom: 16 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: {
    backgroundColor: '#FEF3C7',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  tagText: { color: '#92400E', fontSize: 12, fontWeight: '600' },
  footer: {
    padding: 16,
    backgroundColor: '#fff',
    flexDirection: 'row',
    gap: 12,
    borderTopWidth: 1,
    borderColor: '#F3F4F6',
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  qtyBtn: { paddingHorizontal: 16, paddingVertical: 12 },
  qtyBtnText: { fontSize: 20, color: '#374151', fontWeight: '700' },
  qty: { fontSize: 16, fontWeight: '700', paddingHorizontal: 8 },
  addBtn: {
    flex: 1,
    backgroundColor: '#D97706',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
  },
  addBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
