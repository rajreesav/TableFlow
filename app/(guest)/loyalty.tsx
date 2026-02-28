import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

const REWARDS = [
  { id: '1', title: 'Free Dessert', stamps: 5, emoji: '🍮', unlocked: true },
  { id: '2', title: '10% Off Next Visit', stamps: 10, emoji: '💰', unlocked: false },
  { id: '3', title: 'Priority Booking', stamps: 15, emoji: '⭐', unlocked: false },
  { id: '4', title: 'Free Main Course', stamps: 20, emoji: '🍽️', unlocked: false },
];

const currentStamps = 6;

export default function Loyalty() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FEFAE0' }} showsVerticalScrollIndicator={false}>
      <View style={{ padding: 20, paddingTop: 60 }}>
        <Text style={{ fontSize: 32, fontWeight: '800', color: '#1A0A00' }}>
          Your Rewards 🎁
        </Text>
        <Text style={{ fontSize: 16, color: '#9E9E9E', marginTop: 4 }}>
          Earn stamps with every visit
        </Text>
      </View>

      {/* Stamp Card */}
      <View style={{
        backgroundColor: '#E85D04', margin: 20,
        borderRadius: 24, padding: 24,
      }}>
        <Text style={{ fontSize: 20, fontWeight: '800', color: 'white' }}>
          Stamp Card
        </Text>
        <Text style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>
          TableFlow Rewards
        </Text>

        <View style={{
          flexDirection: 'row', flexWrap: 'wrap',
          gap: 12, marginTop: 20, marginBottom: 16,
        }}>
          {Array.from({ length: 10 }).map((_, i) => (
            <View key={i} style={{
              width: 44, height: 44, borderRadius: 22,
              justifyContent: 'center', alignItems: 'center',
              backgroundColor: i < currentStamps
                ? 'rgba(255,255,255,0.3)'
                : 'rgba(255,255,255,0.1)',
              borderWidth: i < currentStamps ? 0 : 1,
              borderColor: 'rgba(255,255,255,0.3)',
            }}>
              <Text style={{ fontSize: 20 }}>
                {i < currentStamps ? '✅' : '○'}
              </Text>
            </View>
          ))}
        </View>

        <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)' }}>
          {currentStamps}/10 stamps • {10 - currentStamps} more for next reward
        </Text>
      </View>

      {/* Points Balance */}
      <View style={{
        backgroundColor: '#2D6A4F', marginHorizontal: 20,
        borderRadius: 20, padding: 20, alignItems: 'center',
      }}>
        <Text style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)' }}>Total Points</Text>
        <Text style={{ fontSize: 48, fontWeight: '900', color: 'white', marginVertical: 4 }}>
          1,240
        </Text>
        <Text style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)' }}>≈ €12.40 in rewards</Text>
      </View>

      {/* Rewards List */}
      <Text style={{
        fontSize: 20, fontWeight: '800', color: '#1A0A00',
        margin: 20, marginBottom: 12,
      }}>
        Available Rewards
      </Text>

      {REWARDS.map((reward) => (
        <View key={reward.id} style={{
          flexDirection: 'row', alignItems: 'center',
          backgroundColor: 'white', marginHorizontal: 20,
          marginBottom: 12, borderRadius: 16, padding: 16,
          gap: 14, opacity: reward.unlocked ? 1 : 0.6,
          shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
        }}>
          <Text style={{ fontSize: 36 }}>{reward.emoji}</Text>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#1A0A00' }}>
              {reward.title}
            </Text>
            <Text style={{ fontSize: 13, color: '#9E9E9E', marginTop: 2 }}>
              {reward.stamps} stamps required
            </Text>
          </View>
          <TouchableOpacity style={{
            paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12,
            backgroundColor: reward.unlocked ? '#E85D04' : '#F0F0F0',
          }}>
            <Text style={{
              fontSize: 13, fontWeight: '700',
              color: reward.unlocked ? 'white' : '#9E9E9E',
            }}>
              {reward.unlocked ? 'Claim' : '🔒'}
            </Text>
          </TouchableOpacity>
        </View>
      ))}

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}