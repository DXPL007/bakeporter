import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CustomerStackParamList } from '../../navigation/types';
import { useCartStore } from '../../store/cartStore';

type Props = {
  navigation: NativeStackNavigationProp<CustomerStackParamList, 'Cart'>;
};

export function CartScreen({ navigation }: Props) {
  const { items, updateQuantity, removeItem, total } = useCartStore();
  const deliveryFee = total() > 500 ? 0 : 49;

  if (items.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyIcon}>🛒</Text>
        <Text style={styles.emptyText}>Your cart is empty</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.browseLink}>Browse Cakes</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={i => i.cake.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image source={{ uri: item.cake.imageURL }} style={styles.img} />
            <View style={styles.info}>
              <Text style={styles.name} numberOfLines={1}>{item.cake.name}</Text>
              <Text style={styles.price}>₹{item.cake.price}</Text>
            </View>
            <View style={styles.qty}>
              <TouchableOpacity onPress={() => updateQuantity(item.cake.id, item.quantity - 1)}>
                <Text style={styles.qBtn}>−</Text>
              </TouchableOpacity>
              <Text style={styles.qNum}>{item.quantity}</Text>
              <TouchableOpacity onPress={() => updateQuantity(item.cake.id, item.quantity + 1)}>
                <Text style={styles.qBtn}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <View style={styles.summary}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal</Text>
          <Text style={styles.summaryValue}>₹{total()}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Delivery fee</Text>
          <Text style={[styles.summaryValue, deliveryFee === 0 && { color: '#10B981' }]}>
            {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
          </Text>
        </View>
        <View style={[styles.summaryRow, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>₹{total() + deliveryFee}</Text>
        </View>
        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={() => navigation.navigate('Checkout')}>
          <Text style={styles.checkoutText}>Proceed to Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBF5' },
  list: { padding: 16, paddingBottom: 8 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 3,
  },
  img: { width: 60, height: 60, borderRadius: 10, marginRight: 12 },
  info: { flex: 1 },
  name: { fontSize: 14, fontWeight: '700', color: '#1F2937' },
  price: { fontSize: 13, color: '#D97706', fontWeight: '600', marginTop: 4 },
  qty: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qBtn: { fontSize: 22, color: '#D97706', fontWeight: '700', paddingHorizontal: 4 },
  qNum: { fontSize: 16, fontWeight: '700', color: '#374151' },
  summary: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopWidth: 1,
    borderColor: '#F3F4F6',
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  summaryLabel: { color: '#6B7280', fontSize: 14 },
  summaryValue: { color: '#374151', fontSize: 14, fontWeight: '600' },
  totalRow: { borderTopWidth: 1, borderColor: '#F3F4F6', paddingTop: 10, marginTop: 4 },
  totalLabel: { fontSize: 16, fontWeight: '700', color: '#1F2937' },
  totalValue: { fontSize: 18, fontWeight: '800', color: '#D97706' },
  checkoutBtn: {
    backgroundColor: '#D97706',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 14,
  },
  checkoutText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFBF5' },
  emptyIcon: { fontSize: 60, marginBottom: 12 },
  emptyText: { fontSize: 18, color: '#6B7280', marginBottom: 16 },
  browseLink: { color: '#D97706', fontSize: 15, fontWeight: '600' },
});
