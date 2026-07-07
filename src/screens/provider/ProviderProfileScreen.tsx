import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { SERVICE_META } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

const MENU = [
  { icon: '✏️', label: 'Edit Profile' },
  { icon: '🔧', label: 'Service & Documents', nav: 'ProviderDocs' },
  { icon: '🏦', label: 'Bank Account' },
  { icon: '⭐', label: 'My Ratings & Reviews' },
  { icon: '🔔', label: 'Notifications' },
];

export default function ProviderProfileScreen() {
  const navigation = useNavigation<any>();
  const provider = useAuthStore((s) => s.provider);
  const logout = useAuthStore((s) => s.logout);
  const meta = SERVICE_META[provider?.serviceType ?? 'mechanic'];

  return (
    <View style={{ flex: 1, backgroundColor: colors.black }}>
      <View style={styles.hero}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{provider?.initials ?? 'E'}</Text></View>
        <Text style={styles.name}>{provider?.name ?? 'Emeka Auto Fix'}</Text>
        <Text style={styles.phone}>{provider?.phone}</Text>
        <View style={styles.pillRow}>
          <View style={styles.pill}><Text style={styles.pillText}>★ {provider?.rating ?? 4.9}</Text></View>
          <View style={styles.pill}><Text style={styles.pillText}>{provider?.totalJobs ?? 342} jobs</Text></View>
          <View style={[styles.pill, { backgroundColor: 'rgba(0,200,83,0.18)' }]}><Text style={[styles.pillText, { color: colors.green }]}>✓ Verified</Text></View>
        </View>
        <View style={styles.servicePill}>
          <Text style={styles.servicePillText}>{meta.icon} {meta.label}</Text>
        </View>
      </View>

      <ScrollView style={styles.surface} contentContainerStyle={{ padding: 18 }}>
        <View style={styles.card}>
          {MENU.map((item) => (
            <TouchableOpacity
              key={item.label}
              style={styles.menuRow}
              onPress={() => item.nav && navigation.navigate(item.nav)}
              activeOpacity={0.7}
            >
              <View style={styles.menuIcon}><Text style={{ fontSize: 16 }}>{item.icon}</Text></View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Text style={styles.chev}>›</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={[styles.menuRow, { borderBottomWidth: 0 }]} onPress={logout} activeOpacity={0.7}>
            <View style={[styles.menuIcon, { backgroundColor: 'rgba(255,59,48,0.08)' }]}><Text style={{ fontSize: 16 }}>🚪</Text></View>
            <Text style={[styles.menuLabel, { color: colors.error, fontFamily: font.bold }]}>Log Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { paddingTop: 54, paddingBottom: 32, alignItems: 'center', gap: 10, backgroundColor: colors.black },
  avatar: { width: 76, height: 76, borderRadius: 38, backgroundColor: colors.amber, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.black, fontSize: 26, fontFamily: font.extrabold },
  name: { fontSize: 20, fontFamily: font.extrabold, color: '#fff', letterSpacing: -0.4 },
  phone: { fontSize: 12, color: '#999', marginTop: -4, fontFamily: font.medium },
  pillRow: { flexDirection: 'row', gap: 8 },
  pill: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 20, paddingHorizontal: 11, paddingVertical: 4 },
  pillText: { fontSize: 11, color: '#fff', fontFamily: font.bold },
  servicePill: { backgroundColor: 'rgba(255,149,0,0.15)', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6, marginTop: 4 },
  servicePillText: { fontSize: 12, color: colors.amber, fontFamily: font.bold },
  surface: { flex: 1, backgroundColor: colors.bgLight, marginTop: -20, borderTopLeftRadius: 28, borderTopRightRadius: 28 },
  card: { backgroundColor: '#fff', borderRadius: 18, paddingHorizontal: 4 },
  menuRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  menuIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: 'rgba(255,149,0,0.08)', alignItems: 'center', justifyContent: 'center' },
  menuLabel: { flex: 1, fontSize: 13, fontFamily: font.semibold, color: colors.textDark },
  chev: { color: '#ccc', fontSize: 18 },
});
