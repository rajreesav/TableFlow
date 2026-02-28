import { ScrollView, Text, View } from 'react-native';

const NOTIFICATIONS = [
  {
    id: '1', emoji: '✅',
    title: 'Booking Confirmed!',
    body: 'Your table at Toscanini is confirmed for March 5 at 19:00',
    time: '2 mins ago', unread: true,
  },
  {
    id: '2', emoji: '🎁',
    title: 'Stamp Earned!',
    body: 'You earned a stamp at De Roos. 4 more for a free dessert!',
    time: '1 hour ago', unread: true,
  },
  {
    id: '3', emoji: '🔔',
    title: 'Table Reminder',
    body: 'Your booking at GYS Utrecht is tomorrow at 18:30',
    time: 'Yesterday', unread: false,
  },
  {
    id: '4', emoji: '🎉',
    title: 'Special Offer!',
    body: 'Happy Hour at Bolenius tonight - 50% off wines from 17:00-19:00',
    time: '2 days ago', unread: false,
  },
];

export default function NotificationsScreen() {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#FEFAE0' }}
      showsVerticalScrollIndicator={false}
    >
      <View style={{ padding: 20, paddingTop: 60 }}>
        <Text style={{ fontSize: 32, fontWeight: '800', color: '#1A0A00' }}>
          Notifications 🔔
        </Text>
      </View>

      {NOTIFICATIONS.map((notif) => (
        <View key={notif.id} style={{
          flexDirection: 'row',
          backgroundColor: notif.unread ? 'white' : '#FFFCF2',
          marginHorizontal: 20, marginBottom: 12,
          borderRadius: 16, padding: 16, gap: 14,
          borderLeftWidth: notif.unread ? 4 : 0,
          borderLeftColor: '#E85D04',
          shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
        }}>
          <View style={{
            width: 48, height: 48, borderRadius: 24,
            backgroundColor: '#FEFAE0',
            justifyContent: 'center', alignItems: 'center',
          }}>
            <Text style={{ fontSize: 24 }}>{notif.emoji}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 15, fontWeight: '700', color: '#1A0A00' }}>
                {notif.title}
              </Text>
              {notif.unread && (
                <View style={{
                  width: 8, height: 8, borderRadius: 4,
                  backgroundColor: '#E85D04', marginTop: 4,
                }} />
              )}
            </View>
            <Text style={{ fontSize: 13, color: '#9E9E9E', marginTop: 4, lineHeight: 18 }}>
              {notif.body}
            </Text>
            <Text style={{ fontSize: 11, color: '#9E9E9E', marginTop: 6 }}>
              {notif.time}
            </Text>
          </View>
        </View>
      ))}

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}