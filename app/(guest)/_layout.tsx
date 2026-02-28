import { Tabs } from 'expo-router';
import { Text } from 'react-native';

export default function GuestLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#E85D04',
      tabBarInactiveTintColor: '#9E9E9E',
      tabBarStyle: {
        backgroundColor: 'white',
        borderTopWidth: 0,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 10,
        height: 80,
        paddingBottom: 16,
      },
    }}>
      <Tabs.Screen name="home"
        options={{ tabBarLabel: 'Discover',
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>🏠</Text> }} />
      <Tabs.Screen name="bookings"
        options={{ tabBarLabel: 'Bookings',
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>📅</Text> }} />
      <Tabs.Screen name="loyalty"
        options={{ tabBarLabel: 'Rewards',
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>🎁</Text> }} />
      <Tabs.Screen name="notifications"
        options={{ tabBarLabel: 'Alerts',
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>🔔</Text> }} />
      <Tabs.Screen name="restaurant"
        options={{ href: null }} />
      <Tabs.Screen name="booking"
        options={{ href: null }} />
    </Tabs>
  );
}