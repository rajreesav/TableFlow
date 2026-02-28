import { router } from 'expo-router';
import { useState } from 'react';
import {
    FlatList,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

const CATEGORIES = [
  { id: '1', emoji: '🍕', label: 'Italian' },
  { id: '2', emoji: '🇳🇱', label: 'Dutch' },
  { id: '3', emoji: '🍣', label: 'Asian' },
  { id: '4', emoji: '🍔', label: 'Burgers' },
  { id: '5', emoji: '🥗', label: 'Healthy' },
  { id: '6', emoji: '🍷', label: 'Wine Bar' },
];

const RESTAURANTS = [
  { id: '1', name: 'De Roos Amsterdam', cuisine: 'Vegetarian', rating: 4.3, price: 'budget', city: 'Amsterdam' },
  { id: '2', name: 'Toscanini', cuisine: 'Italian', rating: 4.4, price: 'premium', city: 'Amsterdam' },
  { id: '3', name: 'Bolenius', cuisine: 'Dutch', rating: 4.4, price: 'premium', city: 'Amsterdam' },
  { id: '4', name: 'GYS Utrecht', cuisine: 'Seafood', rating: 4.3, price: 'mid', city: 'Utrecht' },
  { id: '5', name: 'Op Smaak', cuisine: 'Dutch', rating: 4.5, price: 'mid', city: 'Utrecht' },
];

export default function Home() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('');

  const filtered = RESTAURANTS.filter(r => {
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory ? r.cuisine.includes(activeCategory) : true;
    return matchSearch && matchCat;
  });

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#FEFAE0' }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={{
        flexDirection: 'row', justifyContent: 'space-between',
        alignItems: 'center', padding: 20, paddingTop: 60,
      }}>
        <View>
          <Text style={{ fontSize: 24, fontWeight: '800', color: '#1A0A00' }}>
            Good evening! 👋
          </Text>
          <Text style={{ fontSize: 14, color: '#9E9E9E', marginTop: 2 }}>
            📍 Amsterdam
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => router.push('/(guest)/notifications')}
          style={{
            width: 44, height: 44, backgroundColor: 'white',
            borderRadius: 22, justifyContent: 'center', alignItems: 'center',
            shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1, shadowRadius: 4, elevation: 3,
          }}>
          <Text style={{ fontSize: 20 }}>🔔</Text>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={{
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: 'white', margin: 20, marginTop: 0,
        borderRadius: 16, padding: 14,
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08, shadowRadius: 8, elevation: 3,
      }}>
        <Text style={{ fontSize: 18, marginRight: 10 }}>🔍</Text>
        <TextInput
          style={{ flex: 1, fontSize: 16, color: '#1A0A00' }}
          placeholder="Search restaurants..."
          value={search}
          onChangeText={setSearch}
          placeholderTextColor="#9E9E9E"
        />
      </View>

      {/* Categories */}
      <FlatList
        data={CATEGORIES}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => setActiveCategory(activeCategory === item.label ? '' : item.label)}
            style={{
              flexDirection: 'row', alignItems: 'center',
              backgroundColor: activeCategory === item.label ? '#E85D04' : 'white',
              paddingHorizontal: 16, paddingVertical: 10,
              borderRadius: 24, gap: 6,
              shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
            }}>
            <Text style={{ fontSize: 16 }}>{item.emoji}</Text>
            <Text style={{
              fontSize: 14, fontWeight: '600',
              color: activeCategory === item.label ? 'white' : '#1A0A00',
            }}>
              {item.label}
            </Text>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
      />

      {/* Restaurants */}
      <Text style={{
        fontSize: 20, fontWeight: '800', color: '#1A0A00',
        margin: 20, marginBottom: 12,
      }}>
        🔥 Popular Near You
      </Text>

      {filtered.map((r) => (
        <TouchableOpacity
          key={r.id}
          onPress={() => router.push(`/(guest)/restaurant/${r.id}`)}
          activeOpacity={0.9}
          style={{
            backgroundColor: 'white', marginHorizontal: 20,
            marginBottom: 16, borderRadius: 20, overflow: 'hidden',
            shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1, shadowRadius: 12, elevation: 5,
          }}>
          {/* Image */}
          <View style={{
            height: 180, backgroundColor: '#F4A261',
            justifyContent: 'center', alignItems: 'center',
          }}>
            <Text style={{ fontSize: 72, textAlign: 'center' }}>🍽️</Text>
          </View>

          <View style={{ padding: 16 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ fontSize: 18, fontWeight: '800', color: '#1A0A00' }}>
                {r.name}
              </Text>
              <View style={{ backgroundColor: '#FFF8E1', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 }}>
                <Text style={{ fontSize: 13, fontWeight: '700', color: '#F4A100' }}>
                  ⭐ {r.rating}
                </Text>
              </View>
            </View>
            <Text style={{ fontSize: 14, color: '#9E9E9E', marginTop: 4 }}>{r.cuisine}</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
              <Text style={{ fontSize: 14, fontWeight: '700', color: '#2D6A4F' }}>
                {r.price === 'budget' ? '€' : r.price === 'mid' ? '€€' : '€€€'}
              </Text>
              <Text style={{ fontSize: 13, color: '#9E9E9E' }}>📍 {r.city}</Text>
            </View>
          </View>
        </TouchableOpacity>
      ))}

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}