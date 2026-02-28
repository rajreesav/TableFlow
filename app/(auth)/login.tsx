import { router } from 'expo-router';
import { useState } from 'react';
import {
    KeyboardAvoidingView, Platform, ScrollView,
    Text, TextInput, TouchableOpacity,
    View
} from 'react-native';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isOwner, setIsOwner] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleLogin = () => {
    if (isOwner) {
      router.replace('/(owner)/dashboard');
    } else {
      router.replace('/(guest)/home');
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#FEFAE0' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={{
        padding: 24, paddingTop: 80,
        justifyContent: 'center', flexGrow: 1,
      }}>
        <Text style={{ fontSize: 60, textAlign: 'center' }}>🍽️</Text>
        <Text style={{
          fontSize: 32, fontWeight: '800',
          color: '#1A0A00', textAlign: 'center',
          marginTop: 16, marginBottom: 8,
        }}>
          Welcome back
        </Text>
        <Text style={{
          fontSize: 16, color: '#9E9E9E',
          textAlign: 'center', marginBottom: 32,
        }}>
          Sign in to TableFlow
        </Text>

        {/* Toggle */}
        <View style={{
          flexDirection: 'row',
          backgroundColor: '#F0E6D0',
          borderRadius: 12, padding: 4,
          marginBottom: 24,
        }}>
          {['Guest', 'Restaurant Owner'].map((role, i) => (
            <TouchableOpacity
              key={role}
              onPress={() => setIsOwner(i === 1)}
              style={{
                flex: 1, paddingVertical: 10,
                borderRadius: 10, alignItems: 'center',
                backgroundColor: isOwner === (i === 1)
                  ? '#E85D04' : 'transparent',
              }}>
              <Text style={{
                fontSize: 14, fontWeight: '600',
                color: isOwner === (i === 1) ? 'white' : '#9E9E9E',
              }}>
                {role}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Email */}
        <TextInput
          style={{
            backgroundColor: 'white',
            borderRadius: 12, padding: 16,
            fontSize: 16, borderWidth: 1,
            borderColor: '#E8D5B0',
            color: '#1A0A00', marginBottom: 12,
          }}
          placeholder="Email address"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor="#9E9E9E"
        />

        {/* Password */}
        <View style={{ marginBottom: 20 }}>
          <TextInput
            style={{
              backgroundColor: 'white',
              borderRadius: 12, padding: 16,
              fontSize: 16, borderWidth: 1,
              borderColor: '#E8D5B0', color: '#1A0A00',
            }}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPass}
            placeholderTextColor="#9E9E9E"
          />
          <TouchableOpacity
            onPress={() => setShowPass(!showPass)}
            style={{ position: 'absolute', right: 16, top: 16 }}>
            <Text style={{ fontSize: 18 }}>
              {showPass ? '🙈' : '👁️'}
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={handleLogin}
          style={{
            backgroundColor: '#E85D04',
            borderRadius: 12, padding: 18,
            alignItems: 'center',
          }}>
          <Text style={{
            color: 'white', fontSize: 18, fontWeight: '700',
          }}>
            Sign In →
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push('/(auth)/register')}
          style={{ marginTop: 16 }}>
          <Text style={{ textAlign: 'center', color: '#9E9E9E', fontSize: 15 }}>
            Don't have an account?{' '}
            <Text style={{ color: '#E85D04', fontWeight: '700' }}>
              Sign up
            </Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}