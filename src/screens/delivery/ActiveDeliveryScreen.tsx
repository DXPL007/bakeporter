import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { DeliveryStackParamList } from '../../navigation/types';
import { Order } from '../../types';
import { subscribeToOrder, updateOrderStatus } from '../../services/orders';
import { StatusBadge } from '../../components/StatusBadge';

type Props = {
  navigation: NativeStackNavigationProp<DeliveryStackParamList, 'ActiveDelivery'>;
  route: RouteProp<DeliveryStackParamList, 'ActiveDelivery'>;
};

export function ActiveDeliveryScreen({ navigation, route }: Props) {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const unsub = subscribeToOrder(route.params.orderId, setOrder);
    return unsub;
  }, [route.params.orderId]);

  const markDelivered = async () => {
    if (!order) return;
    Alert.alert('Confirm Delivery', 'Mark this order as delivered?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delivered',
        onPress: async () => {
          await updateOrderStatus(order.id, 'delivered');
          navigation.goBack();
        },
      },
    ]);
  };

  const openMaps = () => {
    if (!order) return;
    const { lat, lng, line1, city } = order.deliveryAddress;
    const query = lat && lng ? `${lat},${lng}` : encodeURIComponent(`${line1}, ${city}`);
    Linking.openURL(`https://maps.google.com/?q=${query}`);
  };

  if (!order) {
    return (
      <View style={styles.center}>
        <Text style={styles.loading}>Loading…</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.statusBar}>
        <Text style={styles.statusLabel}>Active Delivery</Text>
        <StatusBadge status={order.status} />
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Order Details</Text>
        <Text style={styles.orderId}>#{order.id.slice(0, 8).toUpperCase()}</Text>
        {order.items.map(item => (
          <Text key={item.cake.id} style={styles.item}>
            • {item.cake.name} × {item.quantity}
          </Text>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Customer</Text>
        <Text style={styles.customerName}>{order.customerName}</Text>
        <TouchableOpacity onPress={() => Linking.openURL(`tel:${order.customerPhone}`)}>
          <Text style={styles.phone}>📞 {order.customerPhone}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Delivery Address</Text>
        <Text style={styles.address}>
          {order.deliveryAddress.line1}{'\n'}
          {order.deliveryAddress.city} - {order.deliveryAddress.pincode}
        </Text>
        <TouchableOpacity style={styles.mapsBtn} onPress={openMaps}>
          <Text style={styles.mapsBtnText}>Open in Maps</Text>
        </TouchableOpacity>
      </View>

      {order.specialInstructions ? (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Special Instructions</Text>
          <Text style={styles.instructions}>{order.specialInstructions}</Text>
        </View>
      ) : null}

      <TouchableOpacity style={styles.deliveredBtn} onPress={markDelivered}>
        <Text style={styles.deliveredBtnText}>Mark as Delivered</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBF5', padding: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  loading: { color: '#9CA3AF' },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusLabel: { fontSize: 18, fontWeight: '800', color: '#1F2937' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 11, color: '#9CA3AF', fontWeight: '700', textTransform: 'uppercase', marginBottom: 8 },
  orderId: { fontSize: 16, fontWeight: '700', color: '#374151', marginBottom: 8 },
  item: { fontSize: 14, color: '#6B7280', marginBottom: 4 },
  customerName: { fontSize: 16, fontWeight: '700', color: '#1F2937', marginBottom: 6 },
  phone: { fontSize: 14, color: '#3B82F6', fontWeight: '600' },
  address: { fontSize: 14, color: '#374151', lineHeight: 20, marginBottom: 12 },
  mapsBtn: {
    backgroundColor: '#EFF6FF',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  mapsBtnText: { color: '#3B82F6', fontWeight: '700' },
  instructions: { fontSize: 14, color: '#6B7280', fontStyle: 'italic' },
  deliveredBtn: {
    backgroundColor: '#10B981',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  deliveredBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
