import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CustomerStackParamList } from '../../navigation/types';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';
import { placeOrder } from '../../services/orders';
import { Address } from '../../types';

type Props = {
  navigation: NativeStackNavigationProp<CustomerStackParamList, 'Checkout'>;
};

export function CheckoutScreen({ navigation }: Props) {
  const user = useAuthStore(s => s.user)!;
  const { items, total, clearCart } = useCartStore();
  const deliveryFee = total() > 500 ? 0 : 49;

  const [line1, setLine1] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [instructions, setInstructions] = useState('');
  const [payment, setPayment] = useState<'cod' | 'online'>('cod');
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    if (!line1 || !city || !pincode) {
      Alert.alert('Error', 'Please fill in your delivery address.');
      return;
    }

    const address: Address = {
      label: 'Home',
      line1,
      city,
      pincode,
      lat: 0,
      lng: 0,
    };

    setLoading(true);
    try {
      const orderId = await placeOrder(
        user.uid,
        user.name,
        user.phone,
        items,
        address,
        payment,
        instructions,
      );
      clearCart();
      navigation.replace('OrderTracking', { orderId });
    } catch (e: any) {
      Alert.alert('Error', e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.section}>Delivery Address</Text>
      <TextInput style={styles.input} placeholder="Street / Building" value={line1} onChangeText={setLine1} />
      <TextInput style={styles.input} placeholder="City" value={city} onChangeText={setCity} />
      <TextInput style={styles.input} placeholder="Pincode" value={pincode} onChangeText={setPincode} keyboardType="numeric" />

      <Text style={styles.section}>Special Instructions</Text>
      <TextInput
        style={[styles.input, styles.textarea]}
        placeholder="Any notes for the baker or delivery partner?"
        value={instructions}
        onChangeText={setInstructions}
        multiline
      />

      <Text style={styles.section}>Payment Method</Text>
      <View style={styles.payRow}>
        {(['cod', 'online'] as const).map(m => (
          <TouchableOpacity
            key={m}
            style={[styles.payOption, payment === m && styles.payOptionActive]}
            onPress={() => setPayment(m)}>
            <Text style={[styles.payText, payment === m && styles.payTextActive]}>
              {m === 'cod' ? '💵 Cash on Delivery' : '💳 Online Payment'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.summary}>
        <View style={styles.row}>
          <Text style={styles.label}>Subtotal</Text>
          <Text style={styles.value}>₹{total()}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Delivery</Text>
          <Text style={[styles.value, deliveryFee === 0 && { color: '#10B981' }]}>
            {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
          </Text>
        </View>
        <View style={[styles.row, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>₹{total() + deliveryFee}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.placeBtn, loading && styles.disabled]}
        onPress={handlePlaceOrder}
        disabled={loading}>
        <Text style={styles.placeBtnText}>
          {loading ? 'Placing order…' : 'Place Order'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBF5' },
  content: { padding: 20 },
  section: { fontSize: 16, fontWeight: '700', color: '#1F2937', marginTop: 20, marginBottom: 10 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 10,
  },
  textarea: { height: 80, textAlignVertical: 'top' },
  payRow: { gap: 10 },
  payOption: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    backgroundColor: '#fff',
  },
  payOptionActive: { borderColor: '#D97706', backgroundColor: '#FEF3C7' },
  payText: { fontSize: 15, color: '#6B7280', fontWeight: '600' },
  payTextActive: { color: '#92400E' },
  summary: {
    marginTop: 24,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  label: { color: '#6B7280', fontSize: 14 },
  value: { color: '#374151', fontWeight: '600', fontSize: 14 },
  totalRow: { borderTopWidth: 1, borderColor: '#F3F4F6', paddingTop: 10, marginTop: 4 },
  totalLabel: { fontWeight: '700', fontSize: 16, color: '#1F2937' },
  totalValue: { fontWeight: '800', fontSize: 18, color: '#D97706' },
  placeBtn: {
    backgroundColor: '#D97706',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  disabled: { opacity: 0.6 },
  placeBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
