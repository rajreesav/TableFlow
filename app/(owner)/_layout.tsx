import { Tabs } from 'expo-router';
import { Text } from 'react-native';

export default function OwnerLayout() {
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
      <Tabs.Screen name="dashboard"
        options={{ tabBarLabel: 'Dashboard',
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>📊</Text> }} />
      <Tabs.Screen name="manage"
        options={{ tabBarLabel: 'Bookings',
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>📋</Text> }} />
    </Tabs>
  );
}