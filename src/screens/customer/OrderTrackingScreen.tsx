import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { CustomerStackParamList } from '../../navigation/types';
import { Order, OrderStatus } from '../../types';
import { subscribeToOrder } from '../../services/orders';
import { StatusBadge } from '../../components/StatusBadge';

type Props = {
  navigation: NativeStackNavigationProp<CustomerStackParamList, 'OrderTracking'>;
  route: RouteProp<CustomerStackParamList, 'OrderTracking'>;
};

const STEPS: { status: OrderStatus; label: string; icon: string }[] = [
  { status: 'pending', label: 'Order Placed', icon: '📝' },
  { status: 'confirmed', label: 'Confirmed', icon: '✅' },
  { status: 'baking', label: 'Baking', icon: '👨‍🍳' },
  { status: 'ready_for_pickup', label: 'Ready for Pickup', icon: '📦' },
  { status: 'out_for_delivery', label: 'Out for Delivery', icon: '🚴' },
  { status: 'delivered', label: 'Delivered', icon: '🎉' },
];

const STATUS_ORDER = STEPS.map(s => s.status);

export function OrderTrackingScreen({ route }: Props) {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const unsub = subscribeToOrder(route.params.orderId, setOrder);
    return unsub;
  }, [route.params.orderId]);

  if (!order) {
    return (
      <View style={styles.center}>
        <Text style={styles.loadingText}>Loading order…</Text>
      </View>
    );
  }

  const currentIdx = STATUS_ORDER.indexOf(order.status);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.orderId}>Order #{order.id.slice(0, 8).toUpperCase()}</Text>
        <StatusBadge status={order.status} />
      </View>

      <View style={styles.steps}>
        {STEPS.map((step, idx) => {
          const done = idx <= currentIdx;
          const active = idx === currentIdx;
          return (
            <View key={step.status} style={styles.step}>
              <View style={styles.stepLeft}>
                <View style={[styles.dot, done && styles.dotDone, active && styles.dotActive]}>
                  <Text style={styles.dotIcon}>{done ? step.icon : '○'}</Text>
                </View>
                {idx < STEPS.length - 1 && (
                  <View style={[styles.line, done && styles.lineDone]} />
                )}
              </View>
              <Text style={[styles.stepLabel, done && styles.stepLabelDone, active && styles.stepLabelActive]}>
                {step.label}
              </Text>
            </View>
          );
        })}
      </View>

      {order.deliveryPartnerName && (
        <View style={styles.partnerCard}>
          <Text style={styles.partnerTitle}>Your Delivery Partner</Text>
          <Text style={styles.partnerName}>🚴 {order.deliveryPartnerName}</Text>
        </View>
      )}

      <View style={styles.addressCard}>
        <Text style={styles.addressTitle}>Delivery Address</Text>
        <Text style={styles.addressText}>
          {order.deliveryAddress.line1}, {order.deliveryAddress.city} - {order.deliveryAddress.pincode}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBF5', padding: 20 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  loadingText: { color: '#9CA3AF', fontSize: 16 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },
  orderId: { fontSize: 18, fontWeight: '800', color: '#1F2937' },
  steps: { backgroundColor: '#fff', borderRadius: 16, padding: 20, marginBottom: 16 },
  step: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 0 },
  stepLeft: { alignItems: 'center', width: 44 },
  dot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotDone: { backgroundColor: '#FEF3C7' },
  dotActive: { backgroundColor: '#D97706' },
  dotIcon: { fontSize: 16 },
  line: { width: 2, height: 28, backgroundColor: '#E5E7EB', marginVertical: 2 },
  lineDone: { backgroundColor: '#D97706' },
  stepLabel: { flex: 1, fontSize: 14, color: '#9CA3AF', paddingTop: 8, paddingLeft: 10 },
  stepLabelDone: { color: '#374151' },
  stepLabelActive: { color: '#D97706', fontWeight: '700' },
  partnerCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  partnerTitle: { fontSize: 12, color: '#9CA3AF', marginBottom: 6, fontWeight: '600' },
  partnerName: { fontSize: 16, fontWeight: '700', color: '#1F2937' },
  addressCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
  },
  addressTitle: { fontSize: 12, color: '#9CA3AF', marginBottom: 6, fontWeight: '600' },
  addressText: { fontSize: 14, color: '#374151' },
});
