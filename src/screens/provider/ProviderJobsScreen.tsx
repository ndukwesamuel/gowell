import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { useAuthStore } from '../../store/authStore';
import { useProviderStore } from '../../store/providerStore';
import { SERVICE_META } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

export default function ProviderJobsScreen() {
  const token        = useAuthStore((s) => s.token);
  const { fetchMyJobs, isLoading } = useProviderStore();
  const [jobs, setJobs] = useState<any[]>([]);

  useEffect(() => {
    const load = async () => {
      if (!token) return;
      const data = await fetchMyJobs(token);
      setJobs(data);
    };
    load();
  }, [token]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.black }}>
      <View style={styles.topBar}>
        <Text style={styles.topTitle}>My Jobs</Text>
      </View>

      {isLoading && jobs.length === 0 ? (
        <View style={styles.loading}>
          <ActivityIndicator color={colors.amber} size="large" />
        </View>
      ) : (
        <FlatList
          data={jobs}
          keyExtractor={(item) => item._id}
          contentContainerStyle={{ padding: 14 }}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>No jobs yet</Text>
            </View>
          }
          renderItem={({ item }) => {
            const meta     = SERVICE_META[item.serviceType as keyof typeof SERVICE_META] ?? SERVICE_META.mechanic;
            const customer = item.userId;
            return (
              <View style={styles.card}>
                <View style={styles.cardTop}>
                  <View style={styles.row}>
                    <View style={styles.avatar}>
                      <Text style={styles.avatarText}>
                        {customer?.firstName?.charAt(0) ?? '?'}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.customerName}>
                        {customer?.firstName} {customer?.lastName?.charAt(0) ?? ''}.
                      </Text>
                      <Text style={styles.time}>
                        {new Date(item.createdAt).toLocaleDateString('en-NG', {
                          day: '2-digit', month: 'short', year: 'numeric',
                        })}
                      </Text>
                    </View>
                  </View>
                  <Text style={[styles.earn, item.status === 'cancelled' && { color: colors.error }]}>
                    {item.status === 'cancelled'
                      ? 'Cancelled'
                      : item.finalCost
                        ? `₦${(item.finalCost * 0.9).toLocaleString()}`
                        : item.status}
                  </Text>
                </View>
                <View style={styles.routeRow}>
                  <Text style={styles.locationText}>{item.location?.address ?? '—'}</Text>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{meta.icon} {meta.label}</Text>
                  </View>
                </View>
              </View>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: { backgroundColor: '#0D0D0D', paddingTop: 54, paddingBottom: 14, paddingHorizontal: 18, borderBottomWidth: 1, borderBottomColor: '#1a1a1a' },
  topTitle: { fontSize: 18, fontFamily: font.extrabold, color: '#fff' },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  empty: { flex: 1, alignItems: 'center', paddingTop: 60 },
  emptyText: { fontSize: 14, color: '#999', fontFamily: font.medium },
  card: { backgroundColor: '#1a1a1a', borderRadius: 16, padding: 14, marginBottom: 10 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#333', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 12, fontFamily: font.extrabold },
  customerName: { fontSize: 13, fontFamily: font.bold, color: '#fff' },
  time: { fontSize: 11, color: '#999', fontFamily: font.medium },
  earn: { fontSize: 16, fontFamily: font.extrabold, color: colors.green },
  routeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingLeft: 45 },
  locationText: { fontSize: 12, color: '#999', fontFamily: font.medium },
  badge: { backgroundColor: 'rgba(255,149,0,0.1)', borderRadius: 20, paddingHorizontal: 9, paddingVertical: 3 },
  badgeText: { fontSize: 10, color: colors.amber, fontFamily: font.bold },
});