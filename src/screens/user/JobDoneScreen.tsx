import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useRequestStore } from '../../store/requestStore';
import { colors, font } from '../../utils/theme';

export default function JobDoneScreen() {
  const navigation = useNavigation<any>();
  const activeRequest = useRequestStore((s) => s.activeRequest);
  const resetRequest = useRequestStore((s) => s.resetRequest);
  const provider = activeRequest?.provider;

  const finish = () => {
    resetRequest();
    navigation.navigate('HomeMain');
  };

  return (
    <View style={styles.container}>
      <View style={styles.icon}><Text style={{ fontSize: 44 }}>✅</Text></View>
      <Text style={styles.title}>You're good to go!</Text>
      <Text style={styles.subtitle}>Your tyre has been fixed. Safe travels — GoWell has your back.</Text>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryLabel}>JOB SUMMARY</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.rowLabel}>Provider</Text>
          <Text style={styles.rowValue}>{provider?.name ?? 'Chidi Tyres'}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.rowLabel}>Service</Text>
          <Text style={styles.rowValue}>Vulcanizer</Text>
        </View>
        <View style={[styles.summaryRow, { borderBottomWidth: 0 }]}>
          <Text style={styles.rowLabel}>Paid</Text>
          <Text style={[styles.rowValue, { color: colors.green }]}>₦{activeRequest?.finalCost?.toLocaleString() ?? '3,200'}</Text>
        </View>
      </View>

      <TouchableOpacity onPress={finish} style={styles.cta} activeOpacity={0.85}>
        <Text style={styles.ctaText}>Back to Home</Text>
      </TouchableOpacity>
      <TouchableOpacity style={{ paddingVertical: 12 }}>
        <Text style={styles.secondary}>View Receipt</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.black, alignItems: 'center', justifyContent: 'center', padding: 24 },
  icon: { width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(0,200,83,0.12)', borderWidth: 2, borderColor: 'rgba(0,200,83,0.4)', alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  title: { fontSize: 26, fontFamily: font.extrabold, color: '#fff', textAlign: 'center', letterSpacing: -0.5, marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#999', textAlign: 'center', lineHeight: 22, marginBottom: 28 },
  summaryCard: { width: '100%', backgroundColor: '#111', borderRadius: 16, padding: 16, marginBottom: 20 },
  summaryLabel: { fontSize: 12, color: '#555', fontFamily: font.bold, marginBottom: 10 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: '#1a1a1a' },
  rowLabel: { fontSize: 13, color: '#555' },
  rowValue: { fontSize: 13, color: '#fff', fontFamily: font.semibold },
  cta: { width: '100%', backgroundColor: colors.green, borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginBottom: 4 },
  ctaText: { color: colors.black, fontSize: 16, fontFamily: font.extrabold },
  secondary: { fontSize: 14, color: '#999', fontFamily: font.semibold },
});
