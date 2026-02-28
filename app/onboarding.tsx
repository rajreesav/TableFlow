import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Dimensions, FlatList, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const slides = [
  { id: '1', emoji: '📅', title: 'Book Instantly', subtitle: 'Reserve your table in 2 taps.\nNo phone calls. No waiting.', bg: '#E85D04' },
  { id: '2', emoji: '🎁', title: 'Earn Rewards', subtitle: 'Collect stamps with every visit.\nUnlock free meals and discounts.', bg: '#2D6A4F' },
  { id: '3', emoji: '💳', title: 'Pay with iDEAL', subtitle: 'Secure Dutch payments.\niDEAL, card, or Apple Pay.', bg: '#0077B6' },
];

export default function Onboarding() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
      setCurrentIndex(currentIndex + 1);
    } else {
      router.replace('/(auth)/login');
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          setCurrentIndex(Math.round(e.nativeEvent.contentOffset.x / width));
        }}
        renderItem={({ item }) => (
          <View style={{ width, flex: 1, backgroundColor: item.bg, justifyContent: 'center', alignItems: 'center', padding: 40 }}>
            <Text style={{ fontSize: 100, marginBottom: 32 }}>{item.emoji}</Text>
            <Text style={{ fontSize: 36, fontWeight: '800', color: 'white', textAlign: 'center', marginBottom: 16 }}>{item.title}</Text>
            <Text style={{ fontSize: 18, color: 'rgba(255,255,255,0.85)', textAlign: 'center', lineHeight: 28 }}>{item.subtitle}</Text>
          </View>
        )}
        keyExtractor={(item) => item.id}
      />

      {/* Dots */}
      <View style={{ flexDirection: 'row', position: 'absolute', bottom: 120, alignSelf: 'center' }}>
        {slides.map((_, i) => (
          <View key={i} style={{
            width: 10, height: 10, borderRadius: 5, marginHorizontal: 4,
            backgroundColor: i === currentIndex ? 'white' : 'rgba(255,255,255,0.4)',
          }} />
        ))}
      </View>

      <TouchableOpacity
        onPress={handleNext}
        style={{ position: 'absolute', bottom: 48, left: 32, right: 32, backgroundColor: 'white', paddingVertical: 18, borderRadius: 16, alignItems: 'center' }}>
        <Text style={{ fontSize: 18, fontWeight: '700', color: '#E85D04' }}>
          {currentIndex === slides.length - 1 ? 'Get Started 🚀' : 'Next →'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}