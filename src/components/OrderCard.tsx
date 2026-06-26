import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Order } from '../types';
import { StatusBadge } from './StatusBadge';

interface Props {
  order: Order;
  onPress: () => void;
}

export function OrderCard({ order, onPress }: Props) {
  const itemSummary = order.items
    .map(i => `${i.cake.name} x${i.quantity}`)
    .join(', ');

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.header}>
        <Text style={styles.orderId}>#{order.id.slice(0, 8).toUpperCase()}</Text>
        <StatusBadge status={order.status} />
      </View>
      <Text style={styles.items} numberOfLines={2}>{itemSummary}</Text>
      <View style={styles.footer}>
        <Text style={styles.total}>₹{order.total}</Text>
        <Text style={styles.date}>
          {new Date(order.createdAt).toLocaleDateString('en-IN')}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderId: { fontWeight: '700', color: '#374151', fontSize: 14 },
  items: { color: '#6B7280', fontSize: 13, marginBottom: 10 },
  footer: { flexDirection: 'row', justifyContent: 'space-between' },
  total: { fontWeight: '700', color: '#D97706', fontSize: 15 },
  date: { color: '#9CA3AF', fontSize: 12 },
});
