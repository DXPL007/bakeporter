import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DeliveryStackParamList } from './types';
import { DeliveryHomeScreen } from '../screens/delivery/DeliveryHomeScreen';
import { ActiveDeliveryScreen } from '../screens/delivery/ActiveDeliveryScreen';

const Stack = createNativeStackNavigator<DeliveryStackParamList>();

export function DeliveryNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#FFFBF5' },
        headerTintColor: '#92400E',
        headerTitleStyle: { fontWeight: '700' },
      }}>
      <Stack.Screen name="DeliveryHome" component={DeliveryHomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="ActiveDelivery" component={ActiveDeliveryScreen} options={{ title: 'Active Delivery' }} />
    </Stack.Navigator>
  );
}
