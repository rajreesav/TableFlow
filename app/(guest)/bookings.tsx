import { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

const UPCOMING = [
  { id: '1', restaurantName: 'Toscanini', date: '2026-03-05', time: '19:00', partySize: 2, status: 'confirmed', reference: 'TF-001' },
  { id: '2', restaurantName: 'De Roos Amsterdam', date: '2026-03-08', time: '20:00', partySize: 4, status: 'confirmed', reference: 'TF-002' },
];

const PAST = [
  { id: '3', restaurantName: 'GYS Utrecht', date: '2026-02-20', time: '18:30', partySize: 2, status: 'completed', reference: 'TF-000' },
];

export default function Bookings() {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  const data = activeTab === 'upcoming' ? UPCOMING : PAST;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FEFAE0' }} showsVerticalScrollIndicator={false}>
      <View style={{ padding: 20, paddingTop: 60 }}>
        <Text style={{ fontSize: 32, fontWeight: '800', color: '#1A0A00' }}>
          My Bookings 📅
        </Text>
      </View>

      {/* Tabs */}
      <View style={{
        flexDirection: 'row', marginHorizontal: 20,
        backgroundColor: '#F0E6D0', borderRadius: 12,
        padding: 4, marginBottom: 20,
      }}>
        {(['upcoming', 'past'] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={{
              flex: 1, paddingVertical: 10,
              borderRadius: 10, alignItems: 'center',
              backgroundColor: activeTab === tab ? '#E85D04' : 'transparent',
            }}>
            <Text style={{
              fontSize: 14, fontWeight: '600',
              color: activeTab === tab ? 'white' : '#9E9E9E',
              textTransform: 'capitalize',
            }}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Cards */}
      {data.length === 0 ? (
        <View style={{ alignItems: 'center', padding: 60 }}>
          <Text style={{ fontSize: 60 }}>🍽️</Text>
          <Text style={{ fontSize: 18, fontWeight: '700', color: '#1A0A00', marginTop: 16 }}>
            No bookings yet
          </Text>
          <Text style={{ color: '#9E9E9E', marginTop: 8 }}>
            Book a table to get started!
          </Text>
        </View>
      ) : (
        data.map((booking) => (
          <View key={booking.id} style={{
            backgroundColor: 'white', marginHorizontal: 20,
            marginBottom: 16, borderRadius: 20, padding: 20,
            shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.08, shadowRadius: 12, elevation: 4,
          }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ fontSize: 18, fontWeight: '800', color: '#1A0A00' }}>
                {booking.restaurantName}
              </Text>
              <View style={{
                backgroundColor: booking.status === 'confirmed' ? '#E8FDF7' : '#F5F5F5',
                paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12,
              }}>
                <Text style={{
                  fontSize: 12, fontWeight: '700',
                  color: booking.status === 'confirmed' ? '#06D6A0' : '#9E9E9E',
                }}>
                  {booking.status === 'confirmed' ? '✅ Confirmed' : '✔ Completed'}
                </Text>
              </View>
            </View>

            <View style={{ flexDirection: 'row', gap: 20, marginTop: 14 }}>
              {[
                { label: 'DATE', value: booking.date },
                { label: 'TIME', value: booking.time },
                { label: 'GUESTS', value: `👥 ${booking.partySize}` },
              ].map((item) => (
                <View key={item.label}>
                  <Text style={{ fontSize: 11, color: '#9E9E9E' }}>{item.label}</Text>
                  <Text style={{ fontSize: 15, fontWeight: '700', color: '#1A0A00' }}>
                    {item.value}
                  </Text>
                </View>
              ))}
            </View>

            <Text style={{ fontSize: 12, color: '#9E9E9E', marginTop: 12 }}>
              Ref: {booking.reference}
            </Text>
          </View>
        ))
      )}

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}