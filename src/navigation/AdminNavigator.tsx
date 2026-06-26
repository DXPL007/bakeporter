import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AdminStackParamList } from './types';
import { AdminHomeScreen } from '../screens/admin/AdminHomeScreen';
import { ManageOrdersScreen } from '../screens/admin/ManageOrdersScreen';
import { ManageCakesScreen } from '../screens/admin/ManageCakesScreen';
import { ManageUsersScreen } from '../screens/admin/ManageUsersScreen';

const Stack = createNativeStackNavigator<AdminStackParamList>();

export function AdminNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#FFFBF5' },
        headerTintColor: '#92400E',
        headerTitleStyle: { fontWeight: '700' },
      }}>
      <Stack.Screen name="AdminHome" component={AdminHomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="ManageOrders" component={ManageOrdersScreen} options={{ title: 'Manage Orders' }} />
      <Stack.Screen name="ManageCakes" component={ManageCakesScreen} options={{ title: 'Manage Cakes' }} />
      <Stack.Screen name="ManageUsers" component={ManageUsersScreen} options={{ title: 'Manage Users' }} />
    </Stack.Navigator>
  );
}
