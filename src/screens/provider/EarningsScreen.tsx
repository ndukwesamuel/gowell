import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { PROVIDER_EARNINGS, PROVIDER_JOB_HISTORY, SERVICE_META } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

export default function EarningsScreen() {
  const maxAmount = Math.max(...PROVIDER_EARNINGS.weeklyChart.map((d) => d.amount));
  const todayIndex = PROVIDER_EARNINGS.weeklyChart.length - 1;

  return (
    <View style={{ flex: 1, backgroundColor: colors.black }}>
      <View style={styles.hero}>
        <Text style={styles.weekLabel}>THIS WEEK</Text>
        <Text style={styles.weekValue}>₦{PROVIDER_EARNINGS.thisWeek.toLocaleString()}</Text>
        <View style={{ flexDirection: 'row', gap: 16, marginTop: 10 }}>
          <View>
            <Text style={styles.miniLabel}>Last week</Text>
            <Text style={styles.miniValue}>₦{PROVIDER_EARNINGS.lastWeek.toLocaleString()}</Text>
          </View>
          <View style={styles.upPill}><Text style={styles.upText}>↑ 21%</Text></View>
        </View>

        <View style={styles.barChart}>
          {PROVIDER_EARNINGS.weeklyChart.map((d, i) => (
            <View key={d.day} style={styles.barCol}>
              <View
                style={[
                  styles.bar,
                  { height: Math.max(8, (d.amount / maxAmount) * 60) },
                  i === todayIndex && styles.barActive,
                ]}
              />
              <Text style={[styles.barLabel, i === todayIndex && styles.barLabelActive]}>{d.day}</Text>
            </View>
          ))}
        </View>
      </View>

      <ScrollView style={styles.surface} contentContainerStyle={{ padding: 18 }}>
        <View style={styles.statsRow}>
          <View style={styles.statBox}><Text style={styles.statVal}>58</Text><Text style={styles.statLabel}>Jobs</Text></View>
          <View style={styles.statBox}><Text style={styles.statVal}>97%</Text><Text style={styles.statLabel}>Acceptance</Text></View>
          <View style={styles.statBox}><Text style={[styles.statVal, { color: colors.amber }]}>4.9★</Text><Text style={styles.statLabel}>Rating</Text></View>
        </View>

        <Text style={styles.sectionLabel}>RECENT JOBS</Text>

        <View style={styles.card}>
          {PROVIDER_JOB_HISTORY.map((t, i) => {
            const meta = SERVICE_META[t.serviceType];
            return (
              <View key={t.id} style={[styles.jobRow, i === PROVIDER_JOB_HISTORY.length - 1 && { borderBottomWidth: 0 }]}>
                <View style={styles.badge}><Text style={styles.badgeText}>{meta.icon}</Text></View>
                <Text style={styles.jobLocation}>{t.location}</Text>
                <Text style={styles.jobEarn}>₦{t.earn.toLocaleString()}</Text>
              </View>
            );
          })}
        </View>

        <TouchableOpacity style={styles.withdrawBtn} activeOpacity={0.85}>
          <Text style={styles.withdrawText}>Withdraw Earnings</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { paddingTop: 54, paddingBottom: 26, paddingHorizontal: 18, backgroundColor: colors.black },
  weekLabel: { fontSize: 11, color: '#666', fontFamily: font.bold, letterSpacing: 0.5 },
  weekValue: { fontSize: 32, fontFamily: font.extrabold, color: '#fff', letterSpacing: -1, marginTop: 4 },
  miniLabel: { fontSize: 11, color: '#666' },
  miniValue: { fontSize: 15, fontFamily: font.bold, color: '#ccc' },
  upPill: { backgroundColor: 'rgba(0,200,83,0.15)', borderRadius: 14, paddingHorizontal: 9, paddingVertical: 3, alignSelf: 'flex-start' },
  upText: { fontSize: 11, fontFamily: font.bold, color: colors.green },
  barChart: { flexDirection: 'row', alignItems: 'flex-end', gap: 5, height: 60, marginTop: 16 },
  barCol: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', height: '100%', gap: 4 },
  bar: { width: '100%', borderRadius: 5, backgroundColor: '#222' },
  barActive: { backgroundColor: colors.amber },
  barLabel: { fontSize: 9, color: '#555', fontFamily: font.semibold },
  barLabelActive: { color: colors.amber, fontFamily: font.bold },
  surface: { flex: 1, backgroundColor: colors.bgLight, marginTop: -16, borderTopLeftRadius: 28, borderTopRightRadius: 28 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 18 },
  statBox: { flex: 1, backgroundColor: '#fff', borderRadius: 14, paddingVertical: 12, alignItems: 'center' },
  statVal: { fontSize: 16, fontFamily: font.extrabold, color: colors.textDark },
  statLabel: { fontSize: 10, color: '#999', marginTop: 2, fontFamily: font.medium },
  sectionLabel: { fontSize: 12, fontFamily: font.bold, color: '#999', letterSpacing: 0.5, marginBottom: 10 },
  card: { backgroundColor: '#fff', borderRadius: 16, paddingHorizontal: 14 },
  jobRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  badge: { backgroundColor: 'rgba(255,149,0,0.1)', borderRadius: 20, paddingHorizontal: 8, paddingVertical: 5 },
  badgeText: { fontSize: 13 },
  jobLocation: { flex: 1, fontSize: 12, color: colors.textDark, fontFamily: font.medium },
  jobEarn: { fontSize: 13, fontFamily: font.bold, color: colors.green },
  withdrawBtn: { borderWidth: 1.5, borderColor: colors.amber, borderRadius: 16, paddingVertical: 14, alignItems: 'center', marginTop: 16, backgroundColor: 'rgba(255,149,0,0.05)' },
  withdrawText: { color: colors.amber, fontSize: 13, fontFamily: font.bold },
});
