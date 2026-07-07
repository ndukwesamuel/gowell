import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { SERVICE_META } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

const DOCUMENTS = [
  { id: 'd1', name: 'Government ID',      expiry: 'Jan 2027', status: 'verified' },
  { id: 'd2', name: 'Proof of Trade',     expiry: 'Mar 2026', status: 'verified' },
  { id: 'd3', name: 'Business Permit',    expiry: 'Dec 2025', status: 'verified' },
];

export default function ProviderDocsScreen() {
  const navigation = useNavigation<any>();
  const provider = useAuthStore((s) => s.provider);
  const meta = SERVICE_META[provider?.serviceType ?? 'mechanic'];

  return (
    <View style={{ flex: 1, backgroundColor: colors.bgLight }}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.topTitle}>Service & Docs</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>SERVICE TYPE</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 13 }}>
            <Text style={{ fontSize: 36 }}>{meta.icon}</Text>
            <View>
              <Text style={styles.serviceName}>{meta.label}</Text>
              <Text style={styles.serviceSub}>Verified provider</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionLabel}>DOCUMENTS</Text>
          {DOCUMENTS.map((doc, i) => (
            <View key={doc.id} style={[styles.docRow, i === DOCUMENTS.length - 1 && { borderBottomWidth: 0 }]}>
              <View style={styles.docIcon}><Text style={{ fontSize: 16 }}>📄</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.docName}>{doc.name}</Text>
                <Text style={styles.docExpiry}>Expires: {doc.expiry}</Text>
              </View>
              <View style={styles.verifiedTag}><Text style={styles.verifiedText}>✓ Verified</Text></View>
            </View>
          ))}
        </View>

        <View style={styles.allGoodBox}>
          <Text style={{ fontSize: 22 }}>🌟</Text>
          <Text style={styles.allGoodTitle}>All Documents Verified</Text>
          <Text style={styles.allGoodSub}>Your profile is fully approved.{'\n'}You can accept jobs anytime.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#fff', paddingTop: 54, paddingBottom: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  backBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.bgLight, alignItems: 'center', justifyContent: 'center' },
  backArrow: { fontSize: 20, fontFamily: font.bold, color: colors.textDark, marginTop: -2 },
  topTitle: { fontSize: 16, fontFamily: font.extrabold, color: colors.textDark },
  card: { backgroundColor: '#fff', borderRadius: 18, padding: 16, marginBottom: 12 },
  sectionLabel: { fontSize: 11, fontFamily: font.bold, color: '#999', letterSpacing: 0.5, marginBottom: 12 },
  serviceName: { fontSize: 16, fontFamily: font.extrabold, color: colors.textDark, letterSpacing: -0.3 },
  serviceSub: { fontSize: 12, color: '#999', marginTop: 2, fontFamily: font.medium },
  docRow: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  docIcon: { width: 36, height: 36, borderRadius: 11, backgroundColor: 'rgba(0,200,83,0.1)', alignItems: 'center', justifyContent: 'center' },
  docName: { fontSize: 13, fontFamily: font.semibold, color: colors.textDark },
  docExpiry: { fontSize: 11, color: '#999', marginTop: 1, fontFamily: font.medium },
  verifiedTag: { backgroundColor: 'rgba(0,200,83,0.1)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  verifiedText: { fontSize: 9, color: colors.greenDark, fontFamily: font.bold },
  allGoodBox: { backgroundColor: 'rgba(0,200,83,0.08)', borderWidth: 1.5, borderColor: 'rgba(0,200,83,0.2)', borderRadius: 16, padding: 18, alignItems: 'center', gap: 6 },
  allGoodTitle: { fontSize: 14, fontFamily: font.bold, color: colors.greenDark },
  allGoodSub: { fontSize: 11, color: '#999', textAlign: 'center', lineHeight: 17, fontFamily: font.medium },
});
