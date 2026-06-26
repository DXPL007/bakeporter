import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  Switch,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { Cake } from '../../types';
import { fetchCakes, createCake, updateCake, deleteCake } from '../../services/cakes';

const EMPTY_CAKE: Omit<Cake, 'id'> = {
  name: '',
  description: '',
  price: 0,
  imageURL: '',
  category: 'Birthday',
  rating: 5,
  reviewCount: 0,
  available: true,
  preparationTimeMinutes: 60,
  tags: [],
};

export function ManageCakesScreen() {
  const [cakes, setCakes] = useState<Cake[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Cake> | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    fetchCakes().then(data => { setCakes(data); setLoading(false); });
  };

  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    if (!editing?.name || !editing.price) {
      Alert.alert('Error', 'Name and price are required.');
      return;
    }
    setSaving(true);
    try {
      if (editing.id) {
        await updateCake(editing.id, editing);
      } else {
        await createCake({ ...EMPTY_CAKE, ...editing } as Omit<Cake, 'id'>);
      }
      setEditing(null);
      load();
    } catch (e: any) {
      Alert.alert('Error', e.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (cake: Cake) => {
    Alert.alert('Delete Cake', `Delete "${cake.name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteCake(cake.id);
          load();
        },
      },
    ]);
  };

  if (editing !== null) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={() => setEditing(null)}>
          <Text style={styles.back}>‹ Back</Text>
        </TouchableOpacity>
        <Text style={styles.formTitle}>{editing.id ? 'Edit Cake' : 'New Cake'}</Text>

        {[
          { label: 'Name', key: 'name' as const, kb: 'default' as const },
          { label: 'Description', key: 'description' as const, kb: 'default' as const },
          { label: 'Image URL', key: 'imageURL' as const, kb: 'url' as const },
          { label: 'Category', key: 'category' as const, kb: 'default' as const },
        ].map(f => (
          <View key={f.key}>
            <Text style={styles.label}>{f.label}</Text>
            <TextInput
              style={styles.input}
              value={String(editing[f.key] ?? '')}
              onChangeText={v => setEditing(e => ({ ...e, [f.key]: v }))}
              keyboardType={f.kb}
            />
          </View>
        ))}

        <Text style={styles.label}>Price (₹)</Text>
        <TextInput
          style={styles.input}
          value={String(editing.price ?? '')}
          onChangeText={v => setEditing(e => ({ ...e, price: Number(v) }))}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Preparation Time (min)</Text>
        <TextInput
          style={styles.input}
          value={String(editing.preparationTimeMinutes ?? '')}
          onChangeText={v => setEditing(e => ({ ...e, preparationTimeMinutes: Number(v) }))}
          keyboardType="numeric"
        />

        <View style={styles.row}>
          <Text style={styles.label}>Available</Text>
          <Switch
            value={editing.available ?? true}
            onValueChange={v => setEditing(e => ({ ...e, available: v }))}
          />
        </View>

        <TouchableOpacity
          style={[styles.saveBtn, saving && styles.disabled]}
          onPress={handleSave}
          disabled={saving}>
          <Text style={styles.saveBtnText}>{saving ? 'Saving…' : 'Save Cake'}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  if (loading) {
    return <ActivityIndicator style={{ flex: 1 }} color="#D97706" size="large" />;
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addBtn} onPress={() => setEditing({})}>
        <Text style={styles.addBtnText}>+ Add New Cake</Text>
      </TouchableOpacity>
      <FlatList
        data={cakes}
        keyExtractor={c => c.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardInfo}>
              <Text style={styles.cakeName}>{item.name}</Text>
              <Text style={styles.cakePrice}>₹{item.price} · {item.category}</Text>
            </View>
            <View style={styles.cardActions}>
              <TouchableOpacity onPress={() => setEditing(item)}>
                <Text style={styles.editText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDelete(item)}>
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBF5' },
  content: { padding: 20, paddingBottom: 40 },
  back: { color: '#D97706', fontWeight: '600', fontSize: 16, marginBottom: 16 },
  formTitle: { fontSize: 22, fontWeight: '800', color: '#1F2937', marginBottom: 20 },
  label: { fontSize: 13, color: '#6B7280', fontWeight: '600', marginBottom: 4 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 14,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  saveBtn: {
    backgroundColor: '#D97706',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  disabled: { opacity: 0.6 },
  saveBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  addBtn: {
    margin: 16,
    backgroundColor: '#D97706',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  addBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  list: { paddingHorizontal: 16, paddingBottom: 20 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  cardInfo: { flex: 1 },
  cakeName: { fontSize: 15, fontWeight: '700', color: '#1F2937' },
  cakePrice: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  cardActions: { flexDirection: 'row', gap: 16 },
  editText: { color: '#3B82F6', fontWeight: '600' },
  deleteText: { color: '#EF4444', fontWeight: '600' },
});
