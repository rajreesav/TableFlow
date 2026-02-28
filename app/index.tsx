import { router } from 'expo-router';
import { useEffect } from 'react';
import { Animated, Text, View } from 'react-native';

export default function Index() {
  const fade = new Animated.Value(0);
  const scale = new Animated.Value(0.5);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, friction: 4, useNativeDriver: true }),
    ]).start();
    setTimeout(() => router.replace('/onboarding'), 2200);
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: '#E85D04', justifyContent: 'center', alignItems: 'center' }}>
      <Animated.View style={{ alignItems: 'center', opacity: fade, transform: [{ scale }] }}>
        <Text style={{ fontSize: 80 }}>🍽️</Text>
        <Text style={{ fontSize: 48, fontWeight: '800', color: 'white' }}>TableFlow</Text>
        <Text style={{ fontSize: 18, color: 'rgba(255,255,255,0.8)', marginTop: 8 }}>Reserve. Dine. Earn.</Text>
      </Animated.View>
    </View>
  );
}