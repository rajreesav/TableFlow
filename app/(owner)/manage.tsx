import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';

const ALL_BOOKINGS = [
  { id: '1', name: 'Jan de Vries', date: 'Today', time: '18:00', party: 4, phone: '+31 6 1234 5678', status: 'confirmed' },
  { id: '2', name: 'Maria Santos', date: 'Today', time: '18:30', party: 2, phone: '+31 6 2345 6789', status: 'confirmed' },
  { id: '3', name: 'Thomas Berg', date: 'Today', time: '19:00', party: 6, phone: '+31 6 3456 7890', status: 'pending' },
  { id: '4', name: 'Sophie K.', date: 'Tomorrow', time: '20:00', party: 3, phone: '+31 6 4567 8901', status: 'confirmed' },
  { id: '5', name: 'Erik Janssen', date: 'Tomorrow', time: '19:30', party: 5, phone: '+31 6 5678 9012', status: 'confirmed' },
];

export default function ManageBookings() {
  const handleAction = (action: string, name: string) => {
    Alert.alert(`${action}`, `${name}'s booking has been ${action.toLowerCase()}!`);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FEFAE0' }} showsVerticalScrollIndicator={false}>
      <View style={{ padding: 20, paddingTop: 60 }}>
        <Text style={{ fontSize: 32, fontWeight: '800', color: '#1A0A00' }}>
          Manage Bookings 📋
        </Text>
        <Text style={{ fontSize: 15, color: '#9E9E9E', marginTop: 4 }}>
          {ALL_BOOKINGS.length} total reservations
        </Text>
      </View>

      {ALL_BOOKINGS.map((booking) => (
        <View key={booking.id} style={{
          backgroundColor: 'white', marginHorizontal: 20,
          marginBottom: 14, borderRadius: 20, padding: 18,
          shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.08, shadowRadius: 8, elevation: 3,
        }}>
          {/* Top Row */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <Text style={{ fontSize: 18, fontWeight: '800', color: '#1A0A00' }}>
              {booking.name}
            </Text>
            <View style={{
              backgroundColor: booking.status === 'confirmed' ? '#E8FDF7' : '#FFF8E1',
              paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10,
            }}>
              <Text style={{
                fontSize: 12, fontWeight: '700',
                color: booking.status === 'confirmed' ? '#06D6A0' : '#F4A100',
              }}>
                {booking.status === 'confirmed' ? '✅ Confirmed' : '⏳ Pending'}
              </Text>
            </View>
          </View>

          {/* Details */}
          <View style={{ flexDirection: 'row', gap: 20, marginBottom: 12 }}>
            {[
              { label: 'DATE', value: booking.date },
              { label: 'TIME', value: booking.time },
              { label: 'GUESTS', value: `👥 ${booking.party}` },
            ].map((item) => (
              <View key={item.label}>
                <Text style={{ fontSize: 10, color: '#9E9E9E' }}>{item.label}</Text>
                <Text style={{ fontSize: 14, fontWeight: '700', color: '#1A0A00' }}>
                  {item.value}
                </Text>
              </View>
            ))}
          </View>

          {/* Phone */}
          <TouchableOpacity
            onPress={() => Alert.alert('Call', `Calling ${booking.phone}...`)}
            style={{ marginBottom: 14 }}>
            <Text style={{ fontSize: 13, color: '#0077B6', fontWeight: '600' }}>
              📞 {booking.phone}
            </Text>
          </TouchableOpacity>

          {/* Action Buttons */}
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TouchableOpacity
              onPress={() => handleAction('✅ Seated', booking.name)}
              style={{
                flex: 1, backgroundColor: '#E8FDF7',
                padding: 10, borderRadius: 10, alignItems: 'center',
              }}>
              <Text style={{ fontSize: 12, fontWeight: '700', color: '#06D6A0' }}>
                ✅ Seated
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleAction('✏️ Modified', booking.name)}
              style={{
                flex: 1, backgroundColor: '#FFF8E1',
                padding: 10, borderRadius: 10, alignItems: 'center',
              }}>
              <Text style={{ fontSize: 12, fontWeight: '700', color: '#F4A100' }}>
                ✏️ Modify
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleAction('❌ Cancelled', booking.name)}
              style={{
                flex: 1, backgroundColor: '#FFF0F0',
                padding: 10, borderRadius: 10, alignItems: 'center',
              }}>
              <Text style={{ fontSize: 12, fontWeight: '700', color: '#EF233C' }}>
                ❌ Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}
