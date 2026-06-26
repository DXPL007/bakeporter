import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { DeliveryStackParamList } from '../../navigation/types';
import { Order } from '../../types';
import { fetchAvailableOrdersForDelivery, updateOrderStatus } from '../../services/orders';
import { useAuthStore } from '../../store/authStore';
import { StatusBadge } from '../../components/StatusBadge';

type Props = {
  navigation: NativeStackNavigationProp<DeliveryStackParamList, 'DeliveryHome'>;
};

export function DeliveryHomeScreen({ navigation }: Props) {
  const user = useAuthStore(s => s.user)!;
  const [isOnline, setIsOnline] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  const loadOrders = async () => {
    setLoading(true);
    const data = await fetchAvailableOrdersForDelivery();
    setOrders(data);
    setLoading(false);
  };

  useEffect(() => {
    if (isOnline) loadOrders();
    else setOrders([]);
  }, [isOnline]);

  const handleAccept = async (order: Order) => {
    try {
      await updateOrderStatus(order.id, 'out_for_delivery', user.uid, user.name);
      navigation.navigate('ActiveDelivery', { orderId: order.id });
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hey, {user.name.split(' ')[0]} 🚴</Text>
          <Text style={styles.sub}>
            {isOnline ? 'You are online' : 'You are offline'}
          </Text>
        </View>
        <Switch
          value={isOnline}
          onValueChange={setIsOnline}
          trackColor={{ false: '#D1D5DB', true: '#10B981' }}
          thumbColor="#fff"
        />
      </View>

      {!isOnline ? (
        <View style={styles.offline}>
          <Text style={styles.offlineIcon}>😴</Text>
          <Text style={styles.offlineText}>Go online to see available orders</Text>
        </View>
      ) : loading ? (
        <ActivityIndicator style={{ flex: 1 }} color="#D97706" size="large" />
      ) : (
        <FlatList
          data={orders}
          keyExtractor={o => o.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.orderId}>#{item.id.slice(0, 8).toUpperCase()}</Text>
                <StatusBadge status={item.status} />
              </View>
              <Text style={styles.address}>
                📍 {item.deliveryAddress.line1}, {item.deliveryAddress.city}
              </Text>
              <Text style={styles.items}>
                {item.items.map(i => `${i.cake.name} x${i.quantity}`).join(', ')}
              </Text>
              <View style={styles.cardFooter}>
                <Text style={styles.earning}>Earn ₹{Math.round(item.deliveryFee * 0.8)}</Text>
                <TouchableOpacity style={styles.acceptBtn} onPress={() => handleAccept(item)}>
                  <Text style={styles.acceptBtnText}>Accept</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>No orders available right now.</Text>
              <TouchableOpacity onPress={loadOrders}>
                <Text style={styles.refresh}>Refresh</Text>
              </TouchableOpacity>
            </View>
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
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#F3F4F6',
  },
  greeting: { fontSize: 20, fontWeight: '800', color: '#1F2937' },
  sub: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  offline: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  offlineIcon: { fontSize: 60, marginBottom: 12 },
  offlineText: { fontSize: 15, color: '#9CA3AF' },
  list: { padding: 16 },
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
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  orderId: { fontWeight: '700', color: '#374151' },
  address: { fontSize: 13, color: '#6B7280', marginBottom: 4 },
  items: { fontSize: 13, color: '#9CA3AF', marginBottom: 12 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  earning: { fontSize: 16, fontWeight: '700', color: '#10B981' },
  acceptBtn: {
    backgroundColor: '#10B981',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  acceptBtnText: { color: '#fff', fontWeight: '700' },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyText: { color: '#9CA3AF', fontSize: 15, marginBottom: 12 },
  refresh: { color: '#D97706', fontWeight: '600' },
});
