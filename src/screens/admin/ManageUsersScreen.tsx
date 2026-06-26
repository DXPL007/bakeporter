import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { firestore, Collections } from '../../services/firebase';
import { User } from '../../types';

export function ManageUsersScreen() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'customer' | 'delivery' | 'admin'>('all');

  useEffect(() => {
    firestore()
      .collection(Collections.USERS)
      .get()
      .then(snap => {
        setUsers(snap.docs.map(d => d.data() as User));
        setLoading(false);
      });
  }, []);

  const filtered = filter === 'all' ? users : users.filter(u => u.role === filter);

  const ROLE_COLORS = {
    customer: '#3B82F6',
    delivery: '#10B981',
    admin: '#8B5CF6',
  };

  if (loading) {
    return <ActivityIndicator style={{ flex: 1 }} color="#D97706" size="large" />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.filters}>
        {(['all', 'customer', 'delivery', 'admin'] as const).map(f => (
          <TouchableOpacity
            key={f}
            style={[styles.chip, filter === f && styles.chipActive]}
            onPress={() => setFilter(f)}>
            <Text style={[styles.chipText, filter === f && styles.chipTextActive]}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={u => u.uid}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={[styles.avatar, { backgroundColor: ROLE_COLORS[item.role] + '20' }]}>
              <Text style={styles.avatarText}>{item.name.charAt(0).toUpperCase()}</Text>
            </View>
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.email}>{item.email}</Text>
              <Text style={styles.phone}>{item.phone}</Text>
            </View>
            <View style={[styles.roleBadge, { backgroundColor: ROLE_COLORS[item.role] + '20' }]}>
              <Text style={[styles.roleText, { color: ROLE_COLORS[item.role] }]}>{item.role}</Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No users found.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBF5' },
  filters: { flexDirection: 'row', padding: 16, gap: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  chipActive: { backgroundColor: '#D97706', borderColor: '#D97706' },
  chipText: { fontSize: 13, color: '#6B7280', fontWeight: '600' },
  chipTextActive: { color: '#fff' },
  list: { paddingHorizontal: 16, paddingBottom: 20 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: { fontSize: 18, fontWeight: '700', color: '#374151' },
  info: { flex: 1 },
  name: { fontSize: 15, fontWeight: '700', color: '#1F2937' },
  email: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  phone: { fontSize: 12, color: '#9CA3AF' },
  roleBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  roleText: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase' },
  empty: { textAlign: 'center', color: '#9CA3AF', marginTop: 60 },
});
