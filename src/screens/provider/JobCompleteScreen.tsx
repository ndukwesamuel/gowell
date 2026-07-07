import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useProviderStore } from '../../store/providerStore';
import { colors, font } from '../../utils/theme';

export default function JobCompleteScreen() {
  const navigation   = useNavigation<any>();
  const { jobSummary } = useProviderStore();

  const finalCost      = jobSummary?.finalCost      ?? 3200;
  const goWellFee      = jobSummary?.goWellFee      ?? Math.round(finalCost * 0.1);
  const providerEarning= jobSummary?.providerEarning ?? finalCost - goWellFee;

  const goHome = () => navigation.navigate('ProviderHomeMain');

  return (
    <View style={{ flex: 1, backgroundColor: colors.black, alignItems: 'center', padding: 24 }}>
      <View style={styles.hero}>
        <Text style={styles.heroLabel}>JOB COMPLETE 🎉</Text>
        <Text style={styles.heroAmount}>₦{providerEarning.toLocaleString()}</Text>
        <Text style={styles.heroSub}>Your payout for this job</Text>
      </View>

      <View style={styles.breakdownCard}>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Customer paid</Text>
          <Text style={styles.rowValue}>₦{finalCost.toLocaleString()}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>GoWell fee (10%)</Text>
          <Text style={[styles.rowValue, { color: colors.error }]}>– ₦{goWellFee.toLocaleString()}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Your earnings</Text>
          <Text style={[styles.rowValue, { color: colors.green }]}>₦{providerEarning.toLocaleString()}</Text>
        </View>
        <View style={[styles.row, { borderBottomWidth: 0 }]}>
          <Text style={styles.rowLabel}>Payment method</Text>
          <Text style={styles.rowValue}>Cash</Text>
        </View>
      </View>

      <View style={styles.streakBox}>
        <Text style={styles.streakIcon}>🔥</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.streakTitle}>Great work!</Text>
          <Text style={styles.streakSub}>Keep accepting jobs to grow your earnings</Text>
        </View>
        <Text style={{ fontSize: 20, color: '#fff' }}>→</Text>
      </View>

      <TouchableOpacity onPress={goHome} style={styles.doneBtn} activeOpacity={0.85}>
        <Text style={styles.doneBtnText}>Back to Dashboard →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { width: '100%', backgroundColor: colors.black, paddingTop: 36, paddingBottom: 28, alignItems: 'center' },
  heroLabel: { fontSize: 13, color: '#555', fontFamily: font.semibold, marginBottom: 8 },
  heroAmount: { fontSize: 52, fontFamily: font.extrabold, color: colors.green, letterSpacing: -2 },
  heroSub: { fontSize: 14, color: '#999', marginTop: 4 },
  breakdownCard: { width: '100%', backgroundColor: '#111', borderRadius: 16, padding: 16, marginBottom: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#1a1a1a' },
  rowLabel: { fontSize: 13, color: '#999' },
  rowValue: { fontSize: 13, fontFamily: font.bold, color: '#fff' },
  streakBox: { width: '100%', backgroundColor: 'rgba(0,200,83,0.08)', borderWidth: 1, borderColor: 'rgba(0,200,83,0.2)', borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 },
  streakIcon: { fontSize: 24 },
  streakTitle: { fontSize: 14, fontFamily: font.bold, color: colors.green },
  streakSub: { fontSize: 12, color: '#999', marginTop: 2 },
  doneBtn: { width: '100%', backgroundColor: colors.green, borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginTop: 'auto' },
  doneBtnText: { color: colors.black, fontSize: 16, fontFamily: font.extrabold },
});