import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

const PAYMENT_METHODS = [
  { id: 'ideal', emoji: '🏦', label: 'iDEAL', desc: 'ING, ABN AMRO, Rabobank' },
  { id: 'card', emoji: '💳', label: 'Credit Card', desc: 'Visa, Mastercard' },
  { id: 'apple', emoji: '🍎', label: 'Apple Pay', desc: 'Touch ID' },
  { id: 'google', emoji: '🟢', label: 'Google Pay', desc: 'Google Wallet' },

];

export default function Payment() {
  const { date, time, partySize } = useLocalSearchParams();
  const [selectedMethod, setSelectedMethod] = useState('ideal');
  const [loading, setLoading] = useState(false);

  const handlePay = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace({
        pathname: '/(guest)/booking/confirm',
        params: { date, time, partySize },
      });
    }, 1500);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FEFAE0' }}>
      {/* Header */}
      <View style={{ padding: 20, paddingTop: 60 }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ fontSize: 16, color: '#E85D04', marginBottom: 12 }}>← Back</Text>
        </TouchableOpacity>
        <Text style={{ fontSize: 28, fontWeight: '800', color: '#1A0A00' }}>
          Payment
        </Text>
      </View>

      {/* Booking Summary */}
      <View style={{
        backgroundColor: 'white', marginHorizontal: 20,
        borderRadius: 20, padding: 20, marginBottom: 20,
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08, shadowRadius: 8, elevation: 3,
      }}>
        <Text style={{ fontSize: 18, fontWeight: '800', color: '#1A0A00', marginBottom: 16 }}>
          Booking Summary
        </Text>
        {[
          { label: 'Restaurant', value: 'Toscanini' },
          { label: 'Date', value: date as string },
          { label: 'Time', value: time as string },
          { label: 'Guests', value: `${partySize} people` },
          { label: 'Reservation Fee', value: '€5.00' },
        ].map((item) => (
          <View key={item.label} style={{
            flexDirection: 'row', justifyContent: 'space-between',
            marginBottom: 10,
          }}>
            <Text style={{ fontSize: 14, color: '#9E9E9E' }}>{item.label}</Text>
            <Text style={{ fontSize: 14, fontWeight: '700', color: '#1A0A00' }}>
              {item.value}
            </Text>
          </View>
        ))}
        <View style={{
          borderTopWidth: 1, borderTopColor: '#E8D5B0',
          marginTop: 10, paddingTop: 10,
          flexDirection: 'row', justifyContent: 'space-between',
        }}>
          <Text style={{ fontSize: 16, fontWeight: '800', color: '#1A0A00' }}>Total</Text>
          <Text style={{ fontSize: 16, fontWeight: '800', color: '#E85D04' }}>€5.00</Text>
        </View>
      </View>

      {/* Payment Methods */}
      <Text style={{
        fontSize: 16, fontWeight: '700', color: '#1A0A00',
        marginHorizontal: 20, marginBottom: 12,
      }}>
        Select Payment Method
      </Text>

      {PAYMENT_METHODS.map((method) => (
        <TouchableOpacity
          key={method.id}
          onPress={() => setSelectedMethod(method.id)}
          style={{
            flexDirection: 'row', alignItems: 'center',
            backgroundColor: 'white', marginHorizontal: 20,
            marginBottom: 12, borderRadius: 16, padding: 16,
            borderWidth: 2,
            borderColor: selectedMethod === method.id ? '#E85D04' : 'transparent',
            shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
          }}>
          <Text style={{ fontSize: 36, marginRight: 14 }}>{method.emoji}</Text>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#1A0A00' }}>
              {method.label}
            </Text>
            <Text style={{ fontSize: 13, color: '#9E9E9E', marginTop: 2 }}>
              {method.desc}
            </Text>
          </View>
          <View style={{
            width: 22, height: 22, borderRadius: 11,
            borderWidth: 2,
            borderColor: selectedMethod === method.id ? '#E85D04' : '#E8D5B0',
            backgroundColor: selectedMethod === method.id ? '#E85D04' : 'white',
            justifyContent: 'center', alignItems: 'center',
          }}>
            {selectedMethod === method.id && (
              <Text style={{ color: 'white', fontSize: 12 }}>✓</Text>
            )}
          </View>
        </TouchableOpacity>
      ))}

      {/* iDEAL Banks */}
      {selectedMethod === 'ideal' && (
        <View style={{
          backgroundColor: 'white', marginHorizontal: 20,
          borderRadius: 16, padding: 16, marginBottom: 20,
        }}>
          <Text style={{ fontSize: 14, fontWeight: '700', color: '#1A0A00', marginBottom: 12 }}>
            Select your bank
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {['🟠 ING', '🟡 ABN AMRO', '🔵 Rabobank', '🟢 SNS', '🔴 Triodos', '⚪ ASN'].map((bank) => (
              <TouchableOpacity
                key={bank}
                style={{
                  backgroundColor: '#F5F5F5', paddingHorizontal: 14,
                  paddingVertical: 8, borderRadius: 10,
                }}>
                <Text style={{ fontSize: 13, fontWeight: '600', color: '#1A0A00' }}>
                  {bank}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Pay Button */}
      <TouchableOpacity
        onPress={handlePay}
        disabled={loading}
        style={{
          backgroundColor: '#E85D04', margin: 20,
          padding: 20, borderRadius: 16, alignItems: 'center',
          opacity: loading ? 0.7 : 1,
          shadowColor: '#E85D04', shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.4, shadowRadius: 16, elevation: 8,
        }}>
        <Text style={{ color: 'white', fontSize: 18, fontWeight: '800' }}>
          {loading ? 'Processing...' : 'Pay €5.00 with ' + (selectedMethod === 'ideal' ? 'iDEAL' : selectedMethod === 'card' ? 'Card' : 'Apple Pay')}
        </Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}