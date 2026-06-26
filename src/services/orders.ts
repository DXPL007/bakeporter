import firestore from '@react-native-firebase/firestore';
import { Collections } from './firebase';
import { Order, OrderStatus, CartItem, Address } from '../types';

export async function placeOrder(
  customerId: string,
  customerName: string,
  customerPhone: string,
  items: CartItem[],
  deliveryAddress: Address,
  paymentMethod: 'cod' | 'online',
  specialInstructions?: string,
): Promise<string> {
  const subtotal = items.reduce(
    (sum, i) => sum + i.cake.price * i.quantity,
    0,
  );
  const deliveryFee = subtotal > 500 ? 0 : 49;

  const order: Omit<Order, 'id'> = {
    customerId,
    customerName,
    customerPhone,
    items,
    status: 'pending',
    deliveryAddress,
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
    paymentMethod,
    paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
    specialInstructions,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const ref = await firestore().collection(Collections.ORDERS).add(order);
  return ref.id;
}

export async function fetchCustomerOrders(customerId: string): Promise<Order[]> {
  const snap = await firestore()
    .collection(Collections.ORDERS)
    .where('customerId', '==', customerId)
    .orderBy('createdAt', 'desc')
    .get();
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Order));
}

export async function fetchAllOrders(): Promise<Order[]> {
  const snap = await firestore()
    .collection(Collections.ORDERS)
    .orderBy('createdAt', 'desc')
    .get();
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Order));
}

export async function fetchAvailableOrdersForDelivery(): Promise<Order[]> {
  const snap = await firestore()
    .collection(Collections.ORDERS)
    .where('status', '==', 'ready_for_pickup')
    .get();
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Order));
}

export async function updateOrderStatus(
  orderId: string,
  status: OrderStatus,
  deliveryPartnerId?: string,
  deliveryPartnerName?: string,
) {
  const update: Partial<Order> = { status, updatedAt: new Date() };
  if (deliveryPartnerId) update.deliveryPartnerId = deliveryPartnerId;
  if (deliveryPartnerName) update.deliveryPartnerName = deliveryPartnerName;
  return firestore().collection(Collections.ORDERS).doc(orderId).update(update);
}

export function subscribeToOrder(
  orderId: string,
  onUpdate: (order: Order) => void,
) {
  return firestore()
    .collection(Collections.ORDERS)
    .doc(orderId)
    .onSnapshot(snap => {
      if (snap.exists) {
        onUpdate({ id: snap.id, ...snap.data() } as Order);
      }
    });
}
