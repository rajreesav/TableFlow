import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View, Alert, Linking } from 'react-native';
import * as Calender from 'expo-calendar';


export default function Confirm() {
  const { date, time, partySize } = useLocalSearchParams();

  const reference = 'TF-' + Math.random().toString(36).substring(2, 7).toUpperCase();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FEFAE0' }}>
      {/* Success Header */}
      <View style={{
        backgroundColor: '#E85D04', padding: 40,
        paddingTop: 80, alignItems: 'center',
      }}>
        <Text style={{ fontSize: 80 }}>🎉</Text>
        <Text style={{
          fontSize: 28, fontWeight: '900',
          color: 'white', marginTop: 16, textAlign: 'center',
        }}>
          Booking Confirmed!
        </Text>
        <Text style={{
          fontSize: 16, color: 'rgba(255,255,255,0.8)',
          marginTop: 8, textAlign: 'center',
        }}>
          Your table is reserved
        </Text>
      </View>

      {/* Booking Card */}
      <View style={{
        backgroundColor: 'white', marginHorizontal: 20,
        marginTop: -20, borderRadius: 24, padding: 24,
        shadowColor: '#000', shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.12, shadowRadius: 20, elevation: 8,
      }}>
        {/* QR Code Placeholder */}
        <View style={{
          backgroundColor: '#F5F5F5', borderRadius: 16,
          padding: 30, alignItems: 'center', marginBottom: 20,
        }}>
          <Text style={{ fontSize: 80 }}>📱</Text>
          <Text style={{ fontSize: 13, color: '#9E9E9E', marginTop: 8 }}>
            Show this at the restaurant
          </Text>
          <Text style={{
            fontSize: 22, fontWeight: '900',
            color: '#1A0A00', marginTop: 8, letterSpacing: 4,
          }}>
            {reference}
          </Text>
        </View>

        {/* Details */}
        {[
          { emoji: '🍽️', label: 'Restaurant', value: 'Toscanini' },
          { emoji: '📅', label: 'Date', value: date as string },
          { emoji: '⏰', label: 'Time', value: time as string },
          { emoji: '👥', label: 'Guests', value: `${partySize} people` },
          { emoji: '💶', label: 'Paid', value: '€5.00' },
        ].map((item) => (
          <View key={item.label} style={{
            flexDirection: 'row', alignItems: 'center',
            paddingVertical: 12,
            borderBottomWidth: 1, borderBottomColor: '#F5F5F5',
          }}>
            <Text style={{ fontSize: 22, marginRight: 12 }}>{item.emoji}</Text>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 12, color: '#9E9E9E' }}>{item.label}</Text>
              <Text style={{ fontSize: 15, fontWeight: '700', color: '#1A0A00' }}>
                {item.value}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* Loyalty Earned */}
      <View style={{
        backgroundColor: '#2D6A4F', marginHorizontal: 20,
        marginTop: 16, borderRadius: 20, padding: 20,
        flexDirection: 'row', alignItems: 'center', gap: 14,
      }}>
        <Text style={{ fontSize: 40 }}>⭐</Text>
        <View>
          <Text style={{ fontSize: 16, fontWeight: '800', color: 'white' }}>
            Stamp Earned!
          </Text>
          <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 2 }}>
            4 more stamps for a free dessert!
          </Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={{ padding: 20, gap: 12 }}>
        <TouchableOpacity style={{
          backgroundColor: '#E85D04', padding: 18,
          borderRadius: 16, alignItems: 'center',
        }}>
          <Text style={{ color: 'white', fontSize: 16, fontWeight: '700' }}>
            📅 Add to Calendar
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={{
          backgroundColor: 'white', padding: 18,
          borderRadius: 16, alignItems: 'center',
          borderWidth: 1.5, borderColor: '#E8D5B0',
        }}>
          <Text style={{ color: '#1A0A00', fontSize: 16, fontWeight: '700' }}>
            🗺️ Get Directions
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.replace('/(guest)/home')}
          style={{ padding: 18, alignItems: 'center' }}>
          <Text style={{ color: '#9E9E9E', fontSize: 15 }}>
            Back to Home
          </Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}
