import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/types';
import { signUp } from '../../services/auth';
import { UserRole } from '../../types';

type Props = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Register'>;
};

const ROLES: { key: UserRole; label: string; icon: string }[] = [
  { key: 'customer', label: 'Customer', icon: '🛍️' },
  { key: 'delivery', label: 'Delivery Partner', icon: '🚴' },
];

export function RegisterScreen({ navigation }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('customer');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !phone || !password) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    setLoading(true);
    try {
      await signUp(email.trim(), password, name, phone, role);
    } catch (e: any) {
      Alert.alert('Registration failed', e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Create Account</Text>

        <View style={styles.roleRow}>
          {ROLES.map(r => (
            <TouchableOpacity
              key={r.key}
              style={[styles.roleBtn, role === r.key && styles.roleBtnActive]}
              onPress={() => setRole(r.key)}>
              <Text style={styles.roleIcon}>{r.icon}</Text>
              <Text style={[styles.roleLabel, role === r.key && styles.roleLabelActive]}>
                {r.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {(['Name', 'Email', 'Phone', 'Password'] as const).map(field => (
          <TextInput
            key={field}
            style={styles.input}
            placeholder={field}
            value={field === 'Name' ? name : field === 'Email' ? email : field === 'Phone' ? phone : password}
            onChangeText={field === 'Name' ? setName : field === 'Email' ? setEmail : field === 'Phone' ? setPhone : setPassword}
            keyboardType={field === 'Email' ? 'email-address' : field === 'Phone' ? 'phone-pad' : 'default'}
            autoCapitalize={field === 'Email' ? 'none' : 'words'}
            secureTextEntry={field === 'Password'}
          />
        ))}

        <TouchableOpacity
          style={[styles.btn, loading && styles.btnDisabled]}
          onPress={handleRegister}
          disabled={loading}>
          <Text style={styles.btnText}>{loading ? 'Creating account…' : 'Register'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.link}>Already have an account? Sign In</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#FFFBF5' },
  container: { flexGrow: 1, padding: 24, paddingTop: 40 },
  title: { fontSize: 28, fontWeight: '800', color: '#92400E', marginBottom: 24 },
  roleRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  roleBtn: {
    flex: 1,
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    backgroundColor: '#fff',
  },
  roleBtnActive: { borderColor: '#D97706', backgroundColor: '#FEF3C7' },
  roleIcon: { fontSize: 28, marginBottom: 6 },
  roleLabel: { fontSize: 13, color: '#6B7280', fontWeight: '600' },
  roleLabelActive: { color: '#D97706' },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  btn: {
    backgroundColor: '#D97706',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 20,
  },
  btnDisabled: { opacity: 0.6 },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  link: { color: '#D97706', textAlign: 'center', fontWeight: '600' },
});
