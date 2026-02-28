import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { sendPromoNotification } from '../../lib/notifications';

const TODAYS_BOOKINGS = [
  { id: '1', name: 'Jan de Vries', time: '18:00', party: 4, status: 'confirmed' },
  { id: '2', name: 'Maria Santos', time: '18:30', party: 2, status: 'confirmed' },
  { id: '3', name: 'Thomas Berg', time: '19:00', party: 6, status: 'pending' },
  { id: '4', name: 'Sophie K.', time: '20:00', party: 3, status: 'confirmed' },
];

const PROMO_MESSAGES = [
  '🍷 Happy Hour tonight 17:00-19:00! 50% off wines',
  '🪑 Table just available for tonight - book now!',
  '🎉 Special tasting menu this weekend - limited seats!',
];

export default function OwnerDashboard() {
  const handleSendPush = async (message: string) => {
    await sendPromoNotification(message);
    Alert.alert('✅ Sent!', 'Push notification sent to all members!');
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FEFAE0' }} showsVerticalScrollIndicator={false}>
      <View style={{ padding: 20, paddingTop: 60 }}>
        <Text style={{ fontSize: 32, fontWeight: '800', color: '#1A0A00' }}>
          Dashboard 📊
        </Text>
        <Text style={{ fontSize: 15, color: '#9E9E9E', marginTop: 4 }}>
          {new Date().toLocaleDateString('nl-NL', {
            weekday: 'long', day: 'numeric', month: 'long'
          })}
        </Text>
      </View>

      {/* Stats */}
      <View style={{ flexDirection: 'row', padding: 20, paddingTop: 0, gap: 10 }}>
        {[
          { emoji: '📅', value: '12', label: 'Bookings', color: '#E85D04' },
          { emoji: '👥', value: '38', label: 'Covers', color: '#2D6A4F' },
          { emoji: '💶', value: '€840', label: 'Revenue', color: '#0077B6' },
        ].map((stat) => (
          <View key={stat.label} style={{
            flex: 1, borderRadius: 16, padding: 14,
            alignItems: 'center', backgroundColor: stat.color,
          }}>
            <Text style={{ fontSize: 24, marginBottom: 6 }}>{stat.emoji}</Text>
            <Text style={{ fontSize: 20, fontWeight: '900', color: 'white' }}>
              {stat.value}
            </Text>
            <Text style={{ fontSize: 10, color: 'rgba(255,255,255,0.8)', textAlign: 'center', marginTop: 2 }}>
              {stat.label}
            </Text>
          </View>
        ))}
      </View>

      {/* Push Notifications - MONEY MOMENT */}
      <View style={{
        backgroundColor: 'white', margin: 20, marginTop: 0,
        borderRadius: 20, padding: 20,
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08, shadowRadius: 8, elevation: 3,
      }}>
        <Text style={{ fontSize: 18, fontWeight: '800', color: '#1A0A00' }}>
          📣 Send Push to All Members
        </Text>
        <Text style={{ fontSize: 13, color: '#9E9E9E', marginTop: 4, marginBottom: 14 }}>
          342 loyalty members will receive this
        </Text>

        {PROMO_MESSAGES.map((msg) => (
          <TouchableOpacity
            key={msg}
            onPress={() => handleSendPush(msg)}
            style={{
              backgroundColor: '#F5F5F5', padding: 14,
              borderRadius: 12, marginBottom: 10,
            }}>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#1A0A00' }}>
              {msg}
            </Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          onPress={() => Alert.alert('Custom Push', 'Feature coming soon!')}
          style={{
            backgroundColor: '#E85D04', padding: 14,
            borderRadius: 12, alignItems: 'center',
          }}>
          <Text style={{ fontSize: 15, fontWeight: '700', color: 'white' }}>
            ✏️ Custom Message
          </Text>
        </TouchableOpacity>
      </View>

      {/* Today's Bookings */}
      <Text style={{
        fontSize: 20, fontWeight: '800', color: '#1A0A00',
        marginHorizontal: 20, marginBottom: 12,
      }}>
        Today's Reservations
      </Text>

      {TODAYS_BOOKINGS.map((booking) => (
        <View key={booking.id} style={{
          flexDirection: 'row', alignItems: 'center',
          backgroundColor: 'white', marginHorizontal: 20,
          marginBottom: 10, borderRadius: 14, padding: 14, gap: 14,
          shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
        }}>
          <View style={{
            backgroundColor: '#F4A261', paddingHorizontal: 12,
            paddingVertical: 8, borderRadius: 10,
          }}>
            <Text style={{ fontSize: 15, fontWeight: '800', color: '#1A0A00' }}>
              {booking.time}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#1A0A00' }}>
              {booking.name}
            </Text>
            <Text style={{ fontSize: 13, color: '#9E9E9E', marginTop: 2 }}>
              👥 {booking.party} guests
            </Text>
          </View>
          <Text style={{ fontSize: 22 }}>
            {booking.status === 'confirmed' ? '✅' : '⏳'}
          </Text>
        </View>
      ))}

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}