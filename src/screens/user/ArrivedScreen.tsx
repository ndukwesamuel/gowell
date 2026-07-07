import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useRequestStore } from '../../store/requestStore';
import { SERVICE_META } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

export default function ArrivedScreen() {
  const navigation = useNavigation<any>();
  const serviceType = useRequestStore((s) => s.serviceType) ?? 'vulcanizer';
  const activeRequest = useRequestStore((s) => s.activeRequest);
  const meta = SERVICE_META[serviceType];
  const provider = activeRequest?.provider;

  return (
    <View style={styles.container}>
      <View style={styles.icon}>
        <Text style={{ fontSize: 44 }}>{meta.icon}</Text>
      </View>
      <Text style={styles.title}>{provider?.name ?? 'Your provider'} has arrived!</Text>
      <Text style={styles.subtitle}>
        Your {meta.label.toLowerCase()} is at your location. Show them your GoWell code.
      </Text>

      <View style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Service</Text>
          <Text style={styles.summaryValue}>{meta.label}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Provider</Text>
          <Text style={styles.summaryValue}>{provider?.name ?? '—'}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Wait time</Text>
          <Text style={styles.summaryValue}>4 min</Text>
        </View>
        <View style={[styles.summaryRow, { borderBottomWidth: 0 }]}>
          <Text style={styles.summaryLabel}>Est. cost</Text>
          <Text style={[styles.summaryValue, { color: colors.green }]}>
            ₦{activeRequest?.estCostMin?.toLocaleString() ?? '2,000'} – ₦{activeRequest?.estCostMax?.toLocaleString() ?? '3,500'}
          </Text>
        </View>
      </View>

      <View style={styles.codeCard}>
        <Text style={styles.codeLabel}>YOUR CODE</Text>
        <Text style={styles.codeValue}>{activeRequest?.code ?? '7A4K'}</Text>
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Payment')} style={styles.cta} activeOpacity={0.85}>
        <Text style={styles.ctaText}>Mark as Complete</Text>
      </TouchableOpacity>
      <TouchableOpacity style={{ paddingVertical: 12 }}>
        <Text style={styles.secondaryText}>Call {provider?.name?.split(' ')[0] ?? 'provider'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: colors.black, alignItems: 'center', justifyContent: 'center', padding: 24,
  },
  icon: {
    width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(0,200,83,0.12)',
    borderWidth: 2, borderColor: 'rgba(0,200,83,0.3)', alignItems: 'center', justifyContent: 'center', marginBottom: 24,
  },
  title: { fontSize: 24, fontFamily: font.extrabold, color: '#fff', textAlign: 'center', letterSpacing: -0.5, marginBottom: 8 },
  subtitle: { fontSize: 13, color: '#999', textAlign: 'center', lineHeight: 20, marginBottom: 28, fontFamily: font.medium },
  summaryCard: { width: '100%', backgroundColor: '#111', borderRadius: 16, padding: 16, marginBottom: 16 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#1a1a1a' },
  summaryLabel: { fontSize: 13, color: '#999' },
  summaryValue: { fontSize: 13, fontFamily: font.semibold, color: '#fff' },
  codeCard: { width: '100%', backgroundColor: '#111', borderRadius: 16, padding: 20, alignItems: 'center', marginBottom: 20 },
  codeLabel: { fontSize: 11, color: '#555', fontFamily: font.bold, marginBottom: 6 },
  codeValue: { fontSize: 32, fontFamily: font.extrabold, color: colors.green, letterSpacing: 6 },
  cta: { width: '100%', backgroundColor: colors.green, borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginBottom: 4 },
  ctaText: { color: colors.black, fontSize: 16, fontFamily: font.extrabold },
  secondaryText: { fontSize: 14, color: '#999', fontFamily: font.semibold },
});
