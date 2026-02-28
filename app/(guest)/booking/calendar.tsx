import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';

const TIME_SLOTS = [
  '12:00', '12:30', '13:00', '13:30',
  '18:00', '18:30', '19:00', '19:30',
  '20:00', '20:30', '21:00', '21:30',
];

export default function BookingCalendar() {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [partySize, setPartySize] = useState(2);

  const DATES = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      day: d.toLocaleDateString('en', { weekday: 'short' }),
      date: d.getDate().toString(),
      full: d.toISOString().split('T')[0],
    };
  });

  const handleDateSelect = (full: string) => {
    setSelectedDate(full);
    setSelectedTime('');
  };

  const handleContinue = () => {
    if (!selectedDate || !selectedTime) {
      Alert.alert('Please select date and time');
      return;
    }
    router.push({
      pathname: '/(guest)/booking/payment',
      params: { date: selectedDate, time: selectedTime, partySize },
    });
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FEFAE0' }}>
      {/* Header */}
      <View style={{ padding: 20, paddingTop: 60 }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ fontSize: 16, color: '#E85D04', marginBottom: 12 }}>← Back</Text>
        </TouchableOpacity>
        <Text style={{ fontSize: 28, fontWeight: '800', color: '#1A0A00' }}>
          Choose Date & Time
        </Text>
        <Text style={{ fontSize: 15, color: '#9E9E9E', marginTop: 4 }}>
          Toscanini • Amsterdam
        </Text>
      </View>

      {/* Date Picker */}
      <Text style={{ fontSize: 16, fontWeight: '700', color: '#1A0A00', marginHorizontal: 20, marginBottom: 12 }}>
        Select Date
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}>
        {DATES.map((d) => (
          <TouchableOpacity
            key={d.full}
            onPress={() => handleDateSelect(d.full)}
            style={{
              alignItems: 'center', padding: 14,
              borderRadius: 16, minWidth: 60,
              backgroundColor: selectedDate === d.full ? '#E85D04' : 'white',
              shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
            }}>
            <Text style={{
              fontSize: 12, fontWeight: '600',
              color: selectedDate === d.full ? 'rgba(255,255,255,0.8)' : '#9E9E9E',
            }}>
              {d.day}
            </Text>
            <Text style={{
              fontSize: 22, fontWeight: '800', marginTop: 4,
              color: selectedDate === d.full ? 'white' : '#1A0A00',
            }}>
              {d.date}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Time Slots */}
      {selectedDate ? (
        <View style={{ padding: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: '700', color: '#1A0A00', marginBottom: 12 }}>
            Select Time
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {TIME_SLOTS.map((time) => (
              <TouchableOpacity
                key={time}
                onPress={() => setSelectedTime(time)}
                style={{
                  width: '22%', paddingVertical: 12,
                  backgroundColor: selectedTime === time ? '#E85D04' : 'white',
                  borderRadius: 12, alignItems: 'center',
                  borderWidth: 1.5,
                  borderColor: selectedTime === time ? '#E85D04' : '#E8D5B0',
                }}>
                <Text style={{
                  fontSize: 14, fontWeight: '600',
                  color: selectedTime === time ? 'white' : '#1A0A00',
                }}>
                  {time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ) : (
        <View style={{ padding: 20, alignItems: 'center' }}>
          <Text style={{ fontSize: 40 }}>👆</Text>
          <Text style={{ fontSize: 15, color: '#9E9E9E', marginTop: 8 }}>
            Select a date to see available times
          </Text>
        </View>
      )}

      {/* Party Size */}
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: '#1A0A00', marginBottom: 14 }}>
          Party Size
        </Text>
        <View style={{
          flexDirection: 'row', alignItems: 'center',
          justifyContent: 'center', gap: 24,
        }}>
          <TouchableOpacity
            onPress={() => setPartySize(Math.max(1, partySize - 1))}
            style={{
              width: 52, height: 52, backgroundColor: '#E85D04',
              borderRadius: 26, justifyContent: 'center', alignItems: 'center',
            }}>
            <Text style={{ fontSize: 28, color: 'white', fontWeight: '600' }}>−</Text>
          </TouchableOpacity>
          <Text style={{
            fontSize: 22, fontWeight: '700', color: '#1A0A00',
            minWidth: 100, textAlign: 'center',
          }}>
            {partySize} people
          </Text>
          <TouchableOpacity
            onPress={() => setPartySize(Math.min(12, partySize + 1))}
            style={{
              width: 52, height: 52, backgroundColor: '#E85D04',
              borderRadius: 26, justifyContent: 'center', alignItems: 'center',
            }}>
            <Text style={{ fontSize: 28, color: 'white', fontWeight: '600' }}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Continue Button */}
      <TouchableOpacity
        onPress={handleContinue}
        style={{
          backgroundColor: '#E85D04', margin: 20,
          padding: 18, borderRadius: 16, alignItems: 'center',
          opacity: selectedDate && selectedTime ? 1 : 0.5,
        }}>
        <Text style={{ color: 'white', fontSize: 18, fontWeight: '700' }}>
          Continue to Payment →
        </Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}