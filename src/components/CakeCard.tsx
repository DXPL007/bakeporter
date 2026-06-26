import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Cake } from '../types';

interface Props {
  cake: Cake;
  onPress: () => void;
  onAddToCart: () => void;
}

export function CakeCard({ cake, onPress, onAddToCart }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <Image source={{ uri: cake.imageURL }} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={1}>{cake.name}</Text>
        <Text style={styles.desc} numberOfLines={2}>{cake.description}</Text>
        <View style={styles.footer}>
          <Text style={styles.price}>₹{cake.price}</Text>
          <TouchableOpacity style={styles.addBtn} onPress={onAddToCart}>
            <Text style={styles.addBtnText}>+ Add</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: { width: '100%', height: 160, resizeMode: 'cover' },
  body: { padding: 12 },
  name: { fontSize: 16, fontWeight: '700', color: '#1F2937', marginBottom: 4 },
  desc: { fontSize: 13, color: '#6B7280', marginBottom: 10 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  price: { fontSize: 18, fontWeight: '800', color: '#D97706' },
  addBtn: {
    backgroundColor: '#D97706',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },
});
