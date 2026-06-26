import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AdminStackParamList } from '../../navigation/types';
import { fetchAllOrders } from '../../services/orders';
import { Order, OrderStatus } from '../../types';
import { signOut } from '../../services/auth';

type Props = {
  navigation: NativeStackNavigationProp<AdminStackParamList, 'AdminHome'>;
};

export function AdminHomeScreen({ navigation }: Props) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllOrders().then(data => {
      setOrders(data);
      setLoading(false);
    });
  }, []);

  const countByStatus = (status: OrderStatus) =>
    orders.filter(o => o.status === status).length;

  const revenue = orders
    .filter(o => o.status === 'delivered')
    .reduce((sum, o) => sum + o.total, 0);

  const tiles = [
    { label: 'Total Orders', value: orders.length, color: '#3B82F6', icon: '📋' },
    { label: 'Pending', value: countByStatus('pending'), color: '#F59E0B', icon: '⏳' },
    { label: 'Delivering', value: countByStatus('out_for_delivery'), color: '#F97316', icon: '🚴' },
    { label: 'Delivered', value: countByStatus('delivered'), color: '#10B981', icon: '✅' },
    { label: 'Revenue', value: `₹${revenue.toLocaleString('en-IN')}`, color: '#8B5CF6', icon: '💰' },
    { label: 'Cancelled', value: countByStatus('cancelled'), color: '#EF4444', icon: '❌' },
  ];

  if (loading) {
    return <ActivityIndicator style={{ flex: 1 }} color="#D97706" size="large" />;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Admin Dashboard</Text>
        <TouchableOpacity onPress={() => signOut()}>
          <Text style={styles.logout}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        {tiles.map(tile => (
          <View key={tile.label} style={[styles.tile, { borderLeftColor: tile.color }]}>
            <Text style={styles.tileIcon}>{tile.icon}</Text>
            <Text style={[styles.tileValue, { color: tile.color }]}>{tile.value}</Text>
            <Text style={styles.tileLabel}>{tile.label}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.section}>Quick Actions</Text>
      <View style={styles.actions}>
        {[
          { label: 'Manage Orders', icon: '📦', screen: 'ManageOrders' as const },
          { label: 'Manage Cakes', icon: '🎂', screen: 'ManageCakes' as const },
          { label: 'Manage Users', icon: '👥', screen: 'ManageUsers' as const },
        ].map(action => (
          <TouchableOpacity
            key={action.screen}
            style={styles.actionBtn}
            onPress={() => navigation.navigate(action.screen)}>
            <Text style={styles.actionIcon}>{action.icon}</Text>
            <Text style={styles.actionLabel}>{action.label}</Text>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBF5' },
  content: { padding: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 24, fontWeight: '800', color: '#1F2937' },
  logout: { color: '#EF4444', fontWeight: '600' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
  tile: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    width: '47%',
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  tileIcon: { fontSize: 24, marginBottom: 8 },
  tileValue: { fontSize: 22, fontWeight: '800', marginBottom: 2 },
  tileLabel: { fontSize: 12, color: '#6B7280' },
  section: { fontSize: 16, fontWeight: '700', color: '#1F2937', marginBottom: 12 },
  actions: { gap: 10 },
  actionBtn: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  actionIcon: { fontSize: 22, marginRight: 12 },
  actionLabel: { flex: 1, fontSize: 15, fontWeight: '600', color: '#374151' },
  chevron: { fontSize: 20, color: '#D1D5DB' },
});
