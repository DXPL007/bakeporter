import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, ActivityIndicator, Text } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CustomerStackParamList } from '../../navigation/types';
import { Order } from '../../types';
import { fetchCustomerOrders } from '../../services/orders';
import { useAuthStore } from '../../store/authStore';
import { OrderCard } from '../../components/OrderCard';

type Props = {
  navigation: NativeStackNavigationProp<CustomerStackParamList, 'OrderHistory'>;
};

export function OrderHistoryScreen({ navigation }: Props) {
  const user = useAuthStore(s => s.user)!;
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCustomerOrders(user.uid).then(data => {
      setOrders(data);
      setLoading(false);
    });
  }, [user.uid]);

  if (loading) {
    return <ActivityIndicator style={{ flex: 1 }} color="#D97706" size="large" />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={orders}
        keyExtractor={o => o.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <OrderCard
            order={item}
            onPress={() => navigation.navigate('OrderTracking', { orderId: item.id })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🎂</Text>
            <Text style={styles.emptyText}>No orders yet. Order your first cake!</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBF5' },
  list: { padding: 16 },
  empty: { flex: 1, alignItems: 'center', paddingTop: 80 },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 15, color: '#9CA3AF' },
});
