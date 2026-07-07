import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { colors, font } from '../../utils/theme';

export default function ProviderRatingScreen() {
  const navigation = useNavigation<any>();
  const provider = useAuthStore((s) => s.provider);

  return (
    <View style={{ flex: 1, backgroundColor: '#0d0d0d' }}>
      <View style={styles.header}>
        <Text style={styles.emoji}>🌟</Text>
        <Text style={styles.title}>Esther rated you!</Text>
        <Text style={styles.sub}>Here's the feedback from your last job</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.starsRow}>
          {[1, 2, 3, 4, 5].map((s) => (
            <Text key={s} style={styles.star}>⭐</Text>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Customer said</Text>
          <Text style={styles.cardValue}>"Fast arrival, knew exactly what the problem was. Very professional!"</Text>
          <View style={styles.tagsRow}>
            <View style={styles.tag}><Text style={styles.tagText}>Fast arrival</Text></View>
            <View style={styles.tag}><Text style={styles.tagText}>Professional</Text></View>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statChip}>
            <Text style={styles.statValue}>{provider?.rating ?? 4.9}</Text>
            <Text style={styles.statLabel}>Avg. rating</Text>
          </View>
          <View style={styles.statChip}>
            <Text style={styles.statValue}>{provider?.totalJobs ?? 342}</Text>
            <Text style={styles.statLabel}>Total jobs</Text>
          </View>
          <View style={styles.statChip}>
            <Text style={styles.statValue}>98%</Text>
            <Text style={styles.statLabel}>Completion</Text>
          </View>
        </View>

        <View style={styles.badgeRow}>
          <Text style={{ fontSize: 22 }}>🏅</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.badgeTitle}>Top Provider Badge</Text>
            <Text style={styles.badgeSub}>Maintain 4.8+ rating to keep your badge</Text>
          </View>
          <Text style={styles.badgeActive}>Active ✓</Text>
        </View>

        <TouchableOpacity onPress={() => navigation.navigate('ProviderHomeMain')} style={styles.cta} activeOpacity={0.85}>
          <Text style={styles.ctaText}>Back to Dashboard →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: colors.black, paddingTop: 52, paddingBottom: 24, alignItems: 'center', borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  emoji: { fontSize: 52, marginBottom: 12 },
  title: { fontSize: 22, fontFamily: font.extrabold, color: '#fff', letterSpacing: -0.5 },
  sub: { fontSize: 13, color: '#999', marginTop: 4 },
  body: { flex: 1, padding: 20, gap: 16 },
  starsRow: { flexDirection: 'row', justifyContent: 'center', gap: 6 },
  star: { fontSize: 36 },
  card: { backgroundColor: '#1a1a1a', borderRadius: 14, padding: 16 },
  cardLabel: { fontSize: 11, color: '#999', fontFamily: font.bold, textTransform: 'uppercase', marginBottom: 6 },
  cardValue: { fontSize: 14, color: '#fff', fontStyle: 'italic', lineHeight: 20 },
  tagsRow: { flexDirection: 'row', gap: 6, marginTop: 8 },
  tag: { backgroundColor: 'rgba(0,200,83,0.12)', borderWidth: 1, borderColor: 'rgba(0,200,83,0.25)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  tagText: { fontSize: 11, fontFamily: font.semibold, color: colors.green },
  statsRow: { flexDirection: 'row', gap: 8 },
  statChip: { flex: 1, backgroundColor: '#1a1a1a', borderRadius: 12, padding: 12, alignItems: 'center' },
  statValue: { fontSize: 18, fontFamily: font.extrabold, color: '#fff' },
  statLabel: { fontSize: 10, color: '#999', marginTop: 2 },
  badgeRow: { backgroundColor: '#1a1a1a', borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 },
  badgeTitle: { fontSize: 14, fontFamily: font.bold, color: '#fff' },
  badgeSub: { fontSize: 12, color: '#999', marginTop: 2 },
  badgeActive: { fontSize: 12, fontFamily: font.bold, color: colors.amber },
  cta: { backgroundColor: colors.amber, borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginTop: 'auto' },
  ctaText: { color: colors.black, fontSize: 16, fontFamily: font.extrabold },
});
