import { router } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView, Platform, ScrollView,
    Text, TextInput, TouchableOpacity
} from 'react-native';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    if (!name || !email || !password) {
      Alert.alert('Please fill all fields');
      return;
    }
    Alert.alert('Success!', 'Account created!');
    router.replace('/(auth)/login');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#FEFAE0' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={{
        padding: 24, paddingTop: 80,
        flexGrow: 1, justifyContent: 'center',
      }}>
        <Text style={{ fontSize: 60, textAlign: 'center' }}>🍽️</Text>
        <Text style={{
          fontSize: 32, fontWeight: '800',
          color: '#1A0A00', textAlign: 'center',
          marginTop: 16, marginBottom: 32,
        }}>
          Create Account
        </Text>

        {[
          { placeholder: 'Full name', value: name, setter: setName },
          { placeholder: 'Email address', value: email, setter: setEmail },
          { placeholder: 'Password (min 6 chars)', value: password, setter: setPassword },
        ].map((field, i) => (
          <TextInput
            key={i}
            style={{
              backgroundColor: 'white',
              borderRadius: 12, padding: 16,
              fontSize: 16, borderWidth: 1,
              borderColor: '#E8D5B0',
              color: '#1A0A00', marginBottom: 12,
            }}
            placeholder={field.placeholder}
            value={field.value}
            onChangeText={field.setter}
            keyboardType={field.placeholder.includes('Email') ? 'email-address' : 'default'}
            autoCapitalize={field.placeholder.includes('Email') ? 'none' : 'words'}
            secureTextEntry={field.placeholder.includes('Password')}
            placeholderTextColor="#9E9E9E"
          />
        ))}

        <TouchableOpacity
          onPress={handleRegister}
          style={{
            backgroundColor: '#E85D04',
            borderRadius: 12, padding: 18,
            alignItems: 'center', marginTop: 8,
          }}>
          <Text style={{ color: 'white', fontSize: 18, fontWeight: '700' }}>
            Create Account
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.back()}
          style={{ marginTop: 16 }}>
          <Text style={{ textAlign: 'center', color: '#9E9E9E' }}>
            Already have an account?{' '}
            <Text style={{ color: '#E85D04', fontWeight: '700' }}>Sign in</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}