import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useWalletStore } from '../../store/walletStore';
import { colors, font } from '../../utils/theme';

const QUICK_AMOUNTS = [1000, 2000, 5000, 10000];
const PAY_METHODS = [
  { id: 'paystack',    label: 'Paystack',    sub: 'Card / Bank transfer', color: '#00C3F7', tag: 'PS' },
  { id: 'flutterwave', label: 'Flutterwave', sub: 'Card / Transfer',      color: '#F5A623', tag: 'FW' },
  { id: 'ussd',        label: 'USSD',        sub: 'Bank shortcode',       color: colors.green, tag: '*' },
];

export default function AddMoneyScreen() {
  const navigation = useNavigation<any>();
  const addMoney = useWalletStore((s) => s.addMoney);
  const [amount, setAmount] = useState(5000);
  const [method, setMethod] = useState('paystack');

  const pay = () => {
    addMoney(amount);
    navigation.goBack();
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bgLight }}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.topTitle}>Add Money</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 18 }}>
        <View style={styles.amountCard}>
          <Text style={styles.amountLabel}>Amount to add</Text>
          <Text style={styles.amountValue}>₦{amount.toLocaleString()}</Text>
        </View>

        <View style={styles.quickRow}>
          {QUICK_AMOUNTS.map((a) => (
            <TouchableOpacity
              key={a}
              onPress={() => setAmount(a)}
              style={[styles.quickBtn, amount === a && styles.quickBtnSel]}
            >
              <Text style={[styles.quickText, amount === a && styles.quickTextSel]}>₦{a.toLocaleString()}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionLabel}>PAYMENT METHOD</Text>

        {PAY_METHODS.map((m) => {
          const sel = method === m.id;
          return (
            <TouchableOpacity
              key={m.id}
              onPress={() => setMethod(m.id)}
              style={[styles.payRow, sel && styles.payRowSel]}
              activeOpacity={0.8}
            >
              <View style={[styles.payLogo, { backgroundColor: m.color }]}>
                <Text style={styles.payLogoText}>{m.tag}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.payLabel}>{m.label}</Text>
                <Text style={styles.paySub}>{m.sub}</Text>
              </View>
              {sel && <View style={styles.checkCircle}><Text style={{ color: '#fff', fontSize: 10, fontFamily: font.bold }}>✓</Text></View>}
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity onPress={pay} style={styles.payBtn} activeOpacity={0.85}>
          <Text style={styles.payBtnText}>Pay ₦{amount.toLocaleString()}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#fff', paddingTop: 54, paddingBottom: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  backBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.bgLight, alignItems: 'center', justifyContent: 'center' },
  backArrow: { fontSize: 20, fontFamily: font.bold, color: colors.textDark, marginTop: -2 },
  topTitle: { fontSize: 16, fontFamily: font.extrabold, color: colors.textDark },
  amountCard: { backgroundColor: 'rgba(0,200,83,0.08)', borderWidth: 1.5, borderColor: 'rgba(0,200,83,0.15)', borderRadius: 20, padding: 22, alignItems: 'center', marginBottom: 14 },
  amountLabel: { fontSize: 12, color: colors.greenDark, fontFamily: font.bold, marginBottom: 6 },
  amountValue: { fontSize: 38, fontFamily: font.extrabold, color: colors.textDark, letterSpacing: -1.5 },
  quickRow: { flexDirection: 'row', gap: 8, marginBottom: 18 },
  quickBtn: { flex: 1, paddingVertical: 10, borderRadius: 12, borderWidth: 1.5, borderColor: 'rgba(0,0,0,0.07)', backgroundColor: '#fff', alignItems: 'center' },
  quickBtnSel: { borderColor: colors.green, backgroundColor: 'rgba(0,200,83,0.08)' },
  quickText: { fontSize: 12, fontFamily: font.bold, color: '#999' },
  quickTextSel: { color: colors.green },
  sectionLabel: { fontSize: 12, fontFamily: font.bold, color: '#999', letterSpacing: 0.5, marginBottom: 10 },
  payRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 13, borderRadius: 16, borderWidth: 1.5, borderColor: 'rgba(0,0,0,0.07)', marginBottom: 10, backgroundColor: '#fff' },
  payRowSel: { borderColor: colors.green, backgroundColor: 'rgba(0,200,83,0.04)' },
  payLogo: { width: 46, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  payLogoText: { fontSize: 9, fontFamily: font.extrabold, color: '#fff' },
  payLabel: { fontSize: 14, fontFamily: font.bold, color: colors.textDark },
  paySub: { fontSize: 11, color: '#999', fontFamily: font.medium },
  checkCircle: { width: 18, height: 18, borderRadius: 9, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center' },
  payBtn: { backgroundColor: colors.green, borderRadius: 16, paddingVertical: 15, alignItems: 'center', marginTop: 8 },
  payBtnText: { color: colors.black, fontSize: 14, fontFamily: font.extrabold },
});
