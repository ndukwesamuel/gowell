import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useRequestStore } from '../../store/requestStore';
import { useWalletStore } from '../../store/walletStore';
import { colors, font } from '../../utils/theme';

const PAY_METHODS = [
  { id: 'cash',     icon: '💵', label: 'Cash',          sub: 'Pay the provider directly' },
  { id: 'transfer',  icon: '🏦', label: 'Bank Transfer', sub: 'Instant via USSD or transfer' },
  { id: 'card',      icon: '💳', label: 'Card',          sub: 'Debit or credit card' },
];

export default function PaymentScreen() {
  const navigation = useNavigation<any>();
  const activeRequest = useRequestStore((s) => s.activeRequest);
  const completeJob = useRequestStore((s) => s.completeJob);
  const deductPayment = useWalletStore((s) => s.deductPayment);
  const [method, setMethod] = useState('cash');

  const total = activeRequest?.finalCost ?? 3200;
  const fee = Math.round(total * 0.1);

  const confirm = () => {
    deductPayment(total, `Service — ${activeRequest?.customerLocation ?? 'Lekki Phase 1'}`);
    completeJob();
    navigation.navigate('Rating');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#0d0d0d' }}>
      <View style={styles.hero}>
        <Text style={styles.heroLabel}>TOTAL TO PAY</Text>
        <Text style={styles.heroAmount}>₦{total.toLocaleString()}</Text>
        <Text style={styles.heroSub}>{activeRequest?.issue ?? 'Service charge'}</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 24, gap: 12 }}>
        <Text style={styles.sectionLabel}>Pay with</Text>

        {PAY_METHODS.map((m) => {
          const sel = method === m.id;
          return (
            <TouchableOpacity
              key={m.id}
              onPress={() => setMethod(m.id)}
              style={[styles.payRow, sel && styles.payRowSel]}
              activeOpacity={0.8}
            >
              <Text style={{ fontSize: 22 }}>{m.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.payLabel}>{m.label}</Text>
                <Text style={styles.paySub}>{m.sub}</Text>
              </View>
              {sel && <View style={styles.checkCircle}><Text style={styles.checkText}>✓</Text></View>}
            </TouchableOpacity>
          );
        })}

        <View style={styles.feeRow}>
          <Text style={styles.feeLabel}>Service fee (GoWell)</Text>
          <Text style={styles.feeValue}>₦{fee.toLocaleString()}</Text>
        </View>

        <TouchableOpacity onPress={confirm} style={styles.cta} activeOpacity={0.85}>
          <Text style={styles.ctaText}>Confirm ₦{total.toLocaleString()} →</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.black, paddingTop: 60, paddingBottom: 28, paddingHorizontal: 24, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  heroLabel: { fontSize: 13, color: '#555', fontFamily: font.semibold, marginBottom: 6 },
  heroAmount: { fontSize: 48, fontFamily: font.extrabold, color: '#fff', letterSpacing: -2 },
  heroSub: { fontSize: 13, color: colors.green, marginTop: 6 },
  sectionLabel: { fontSize: 14, fontFamily: font.bold, color: '#fff', marginBottom: 4 },
  payRow: {
    backgroundColor: '#1a1a1a', borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12,
    borderWidth: 1.5, borderColor: 'transparent',
  },
  payRowSel: { borderColor: colors.green },
  payLabel: { fontSize: 14, fontFamily: font.semibold, color: '#fff' },
  paySub: { fontSize: 12, color: '#666', marginTop: 1 },
  checkCircle: { width: 18, height: 18, borderRadius: 9, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center' },
  checkText: { fontSize: 10, color: colors.black, fontFamily: font.bold },
  feeRow: {
    backgroundColor: '#1a1a1a', borderRadius: 14, padding: 14, flexDirection: 'row',
    justifyContent: 'space-between', alignItems: 'center', marginTop: 4,
  },
  feeLabel: { fontSize: 13, color: '#999' },
  feeValue: { fontSize: 13, fontFamily: font.bold, color: '#fff' },
  cta: { backgroundColor: colors.green, borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginTop: 6 },
  ctaText: { color: colors.black, fontSize: 16, fontFamily: font.extrabold },
});
