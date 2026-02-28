import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function RestaurantDetail() {
  const { id } = useLocalSearchParams();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FEFAE0' }}>
      {/* Image */}
      <View style={{
        height: 250, backgroundColor: '#F4A261',
        justifyContent: 'center', alignItems: 'center',
      }}>
        <Text style={{ fontSize: 80 }}>🍽️</Text>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            position: 'absolute', top: 50, left: 20,
            backgroundColor: 'white', width: 40, height: 40,
            borderRadius: 20, justifyContent: 'center', alignItems: 'center',
          }}>
          <Text style={{ fontSize: 18 }}>←</Text>
        </TouchableOpacity>
      </View>

      <View style={{ padding: 20 }}>
        {/* Name + Rating */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ fontSize: 26, fontWeight: '800', color: '#1A0A00', flex: 1 }}>
            Toscanini
          </Text>
          <View style={{ backgroundColor: '#FFF8E1', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 }}>
            <Text style={{ fontSize: 15, fontWeight: '700', color: '#F4A100' }}>⭐ 4.4</Text>
          </View>
        </View>

        <Text style={{ fontSize: 15, color: '#9E9E9E', marginTop: 6 }}>
          Italian • Premium • Amsterdam
        </Text>

        {/* Info Row */}
        <View style={{
          flexDirection: 'row', gap: 20,
          backgroundColor: 'white', borderRadius: 16,
          padding: 16, marginTop: 20,
        }}>
          {[
            { emoji: '⏰', label: 'Hours', value: '12:00 - 22:00' },
            { emoji: '👥', label: 'Capacity', value: '80 seats' },
            { emoji: '📍', label: 'Area', value: 'Jordaan' },
          ].map((item) => (
            <View key={item.label} style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{ fontSize: 24 }}>{item.emoji}</Text>
              <Text style={{ fontSize: 11, color: '#9E9E9E', marginTop: 4 }}>{item.label}</Text>
              <Text style={{ fontSize: 12, fontWeight: '700', color: '#1A0A00', textAlign: 'center' }}>{item.value}</Text>
            </View>
          ))}
        </View>

        {/* Description */}
        <Text style={{ fontSize: 16, fontWeight: '800', color: '#1A0A00', marginTop: 20, marginBottom: 8 }}>
          About
        </Text>
        <Text style={{ fontSize: 14, color: '#9E9E9E', lineHeight: 22 }}>
          One of Amsterdam's most beloved Italian restaurants. Known for handmade pasta, wood-fired dishes, and an exceptional wine selection. Perfect for romantic dinners and special occasions.
        </Text>

        {/* Menu Preview */}
        <Text style={{ fontSize: 16, fontWeight: '800', color: '#1A0A00', marginTop: 20, marginBottom: 12 }}>
          Popular Dishes
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {[
            { name: 'Tagliatelle al Ragu', price: '€18' },
            { name: 'Risotto Funghi', price: '€16' },
            { name: 'Tiramisu', price: '€8' },
            { name: 'Burrata', price: '€12' },
          ].map((item) => (
            <View key={item.name} style={{
              backgroundColor: 'white', borderRadius: 14,
              padding: 14, marginRight: 12, width: 140,
              shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
            }}>
              <Text style={{ fontSize: 32, marginBottom: 8 }}>🍝</Text>
              <Text style={{ fontSize: 13, fontWeight: '700', color: '#1A0A00' }}>{item.name}</Text>
              <Text style={{ fontSize: 14, fontWeight: '800', color: '#E85D04', marginTop: 4 }}>{item.price}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Book Button - Always Visible */}
      <View style={{ padding: 20, paddingBottom: 40 }}>
        <TouchableOpacity
          onPress={() => router.push('/(guest)/booking/calendar')}
          style={{
            backgroundColor: '#E85D04', borderRadius: 16,
            padding: 20, alignItems: 'center',
            shadowColor: '#E85D04', shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.4, shadowRadius: 16, elevation: 8,
          }}>
          <Text style={{ color: 'white', fontSize: 18, fontWeight: '800' }}>
            Book a Table →
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}