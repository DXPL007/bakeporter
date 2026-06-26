import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { OrderStatus } from '../types';

const STATUS_CONFIG: Record<OrderStatus, { label: string; color: string }> = {
  pending: { label: 'Pending', color: '#F59E0B' },
  confirmed: { label: 'Confirmed', color: '#3B82F6' },
  baking: { label: 'Baking', color: '#8B5CF6' },
  ready_for_pickup: { label: 'Ready for Pickup', color: '#06B6D4' },
  out_for_delivery: { label: 'Out for Delivery', color: '#F97316' },
  delivered: { label: 'Delivered', color: '#10B981' },
  cancelled: { label: 'Cancelled', color: '#EF4444' },
};

interface Props {
  status: OrderStatus;
}

export function StatusBadge({ status }: Props) {
  const { label, color } = STATUS_CONFIG[status];
  return (
    <View style={[styles.badge, { backgroundColor: color + '20', borderColor: color }]}>
      <Text style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  text: { fontSize: 12, fontWeight: '600' },
});
