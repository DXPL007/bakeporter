import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { fetchAllOrders, updateOrderStatus } from '../../services/orders';
import { Order, OrderStatus } from '../../types';
import { OrderCard } from '../../components/OrderCard';
import { StatusBadge } from '../../components/StatusBadge';

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  pending: 'confirmed',
  confirmed: 'baking',
  baking: 'ready_for_pickup',
};

export function ManageOrdersScreen() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Order | null>(null);

  const load = () => {
    setLoading(true);
    fetchAllOrders().then(data => {
      setOrders(data);
      setLoading(false);
    });
  };

  useEffect(() => { load(); }, []);

  const handleAdvance = async (order: Order) => {
    const next = NEXT_STATUS[order.status];
    if (!next) return;
    Alert.alert('Update Status', `Move to "${next}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Confirm',
        onPress: async () => {
          await updateOrderStatus(order.id, next);
          load();
          setSelected(null);
        },
      },
    ]);
  };

  const handleCancel = async (order: Order) => {
    Alert.alert('Cancel Order', 'Are you sure?', [
      { text: 'No', style: 'cancel' },
      {
        text: 'Cancel Order',
        style: 'destructive',
        onPress: async () => {
          await updateOrderStatus(order.id, 'cancelled');
          load();
          setSelected(null);
        },
      },
    ]);
  };

  if (loading) {
    return <ActivityIndicator style={{ flex: 1 }} color="#D97706" size="large" />;
  }

  if (selected) {
    const next = NEXT_STATUS[selected.status];
    return (
      <View style={styles.detail}>
        <TouchableOpacity onPress={() => setSelected(null)}>
          <Text style={styles.back}>‹ Back</Text>
        </TouchableOpacity>
        <Text style={styles.orderId}>Order #{selected.id.slice(0, 8).toUpperCase()}</Text>
        <StatusBadge status={selected.status} />
        <Text style={styles.customerInfo}>
          👤 {selected.customerName} · 📞 {selected.customerPhone}
        </Text>
        <Text style={styles.address}>
          📍 {selected.deliveryAddress.line1}, {selected.deliveryAddress.city}
        </Text>
        <Text style={styles.itemsLabel}>Items:</Text>
        {selected.items.map(i => (
          <Text key={i.cake.id} style={styles.item}>
            • {i.cake.name} × {i.quantity}
          </Text>
        ))}
        <Text style={styles.total}>Total: ₹{selected.total}</Text>

        {next && (
          <TouchableOpacity style={styles.advanceBtn} onPress={() => handleAdvance(selected)}>
            <Text style={styles.advanceBtnText}>Advance to "{next.replace(/_/g, ' ')}"</Text>
          </TouchableOpacity>
        )}
        {selected.status !== 'cancelled' && selected.status !== 'delivered' && (
          <TouchableOpacity style={styles.cancelBtn} onPress={() => handleCancel(selected)}>
            <Text style={styles.cancelBtnText}>Cancel Order</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={orders}
        keyExtractor={o => o.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <OrderCard order={item} onPress={() => setSelected(item)} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBF5' },
  list: { padding: 16 },
  detail: { flex: 1, backgroundColor: '#FFFBF5', padding: 20 },
  back: { color: '#D97706', fontSize: 16, fontWeight: '600', marginBottom: 16 },
  orderId: { fontSize: 20, fontWeight: '800', color: '#1F2937', marginBottom: 8 },
  customerInfo: { fontSize: 14, color: '#374151', marginTop: 12, marginBottom: 4 },
  address: { fontSize: 14, color: '#6B7280', marginBottom: 12 },
  itemsLabel: { fontSize: 13, fontWeight: '700', color: '#9CA3AF', marginBottom: 6 },
  item: { fontSize: 14, color: '#374151', marginBottom: 4 },
  total: { fontSize: 16, fontWeight: '700', color: '#D97706', marginTop: 12, marginBottom: 24 },
  advanceBtn: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  advanceBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  cancelBtn: {
    backgroundColor: '#FEE2E2',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  cancelBtnText: { color: '#EF4444', fontWeight: '700', fontSize: 15 },
});
