import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, ActivityIndicator, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { useProviderStore } from '../../store/providerStore';
import { SERVICE_META } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

export default function ProviderHomeScreen() {
  const navigation      = useNavigation<any>();
  const token           = useAuthStore((s) => s.token);
  const user            = useAuthStore((s) => s.user);
  const { profile, availableRequests, fetchProfile, fetchAvailable, updateStatus, updateLocation, setActiveJob, isLoading } = useProviderStore();

  const [online, setOnline]       = useState(false);
  const pollRef                   = useRef<any>(null);
  const serviceType               = profile?.serviceType ?? 'mechanic';
  const meta                      = SERVICE_META[serviceType as keyof typeof SERVICE_META] ?? SERVICE_META.mechanic;

  // Load provider profile on mount
  useEffect(() => {
    if (token) fetchProfile(token);
  }, [token]);

  // Set online status from profile
  useEffect(() => {
    if (profile) setOnline(profile.status === 'online');
  }, [profile]);

  // Poll for available requests every 10s when online
  useEffect(() => {
    if (online && token) {
      fetchAvailable(token);
      pollRef.current = setInterval(() => fetchAvailable(token), 10000);
    } else {
      clearInterval(pollRef.current);
    }
    return () => clearInterval(pollRef.current);
  }, [online, token]);

  const toggleOnline = async () => {
    if (!token) return;
    const newStatus = online ? 'offline' : 'online';
    try {
      await updateStatus(token, newStatus);
      // Also send a default Lagos location when going online
      if (newStatus === 'online') {
        await updateLocation(token, 3.4170, 6.4385);
      }
      setOnline(!online);
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const handleSelectRequest = (request: any) => {
    setActiveJob(request);
    navigation.navigate('IncomingRequest');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.black }}>
      <View style={styles.statusBar}>
        <View>
          <Text style={styles.greeting}>Good morning</Text>
          <Text style={styles.providerName}>{profile?.businessName ?? user?.firstName ?? 'Provider'} 👋</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
          <TouchableOpacity onPress={toggleOnline} style={[styles.onlineBadge, !online && styles.offlineBadge]}>
            <Text style={[styles.onlineText, !online && styles.offlineText]}>
              {online ? '● ONLINE' : '○ OFFLINE'}
            </Text>
          </TouchableOpacity>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {profile?.businessName?.charAt(0) ?? user?.firstName?.charAt(0) ?? 'P'}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.earningsBox}>
        <Text style={{ fontSize: 20 }}>💰</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.earningsLabel}>Total earnings</Text>
          <Text style={styles.earningsValue}>₦{(profile?.earnings?.total ?? 0).toLocaleString()}</Text>
        </View>
        <Text style={styles.jobsCount}>{profile?.totalJobs ?? 0} jobs</Text>
      </View>

      <View style={styles.mapArea}>
        <View style={styles.roadH1} />
        <View style={styles.roadH2} />
        <View style={styles.roadV1} />
        <View style={styles.roadV2} />
        <View style={styles.myPin}>
          <View style={styles.pinPulse} />
          <View style={styles.pinDot} />
        </View>

        {/* Available requests floating cards */}
        {online && availableRequests.length > 0 && (
          <View style={styles.requestsOverlay}>
            <Text style={styles.requestsOverlayTitle}>
              {availableRequests.length} request{availableRequests.length > 1 ? 's' : ''} nearby
            </Text>
          </View>
        )}

        <View style={styles.waitingBubble}>
          <View style={[styles.liveDot, { backgroundColor: online ? colors.green : '#666' }]} />
          <Text style={styles.waitingText}>
            {online
              ? availableRequests.length > 0
                ? `${availableRequests.length} request(s) available near you`
                : `Waiting for ${meta.label.toLowerCase()} requests…`
              : 'You are offline — tap to go online'}
          </Text>
        </View>
      </View>

      {/* Available requests list */}
      {online && (
        <View style={styles.requestsSection}>
          {isLoading && availableRequests.length === 0 ? (
            <ActivityIndicator color={colors.amber} style={{ padding: 16 }} />
          ) : availableRequests.length > 0 ? (
            <FlatList
              data={availableRequests}
              keyExtractor={(item) => item._id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 14, gap: 10 }}
              renderItem={({ item }) => {
                const reqMeta = SERVICE_META[item.serviceType as keyof typeof SERVICE_META] ?? SERVICE_META.mechanic;
                const customer = item.userId;
                return (
                  <TouchableOpacity
                    style={styles.requestCard}
                    onPress={() => handleSelectRequest(item)}
                    activeOpacity={0.85}
                  >
                    <View style={styles.requestCardTop}>
                      <Text style={styles.requestCardIcon}>{reqMeta.icon}</Text>
                      <View style={styles.requestCardBadge}>
                        <Text style={styles.requestCardBadgeText}>{reqMeta.label}</Text>
                      </View>
                    </View>
                    <Text style={styles.requestCardCustomer}>
                      {customer?.firstName} {customer?.lastName?.charAt(0)}.
                    </Text>
                    <Text style={styles.requestCardAddr} numberOfLines={1}>
                      📍 {item.location?.address ?? 'Lagos'}
                    </Text>
                    {item.description ? (
                      <Text style={styles.requestCardDesc} numberOfLines={1}>{item.description}</Text>
                    ) : null}
                    <TouchableOpacity
                      style={styles.requestCardBtn}
                      onPress={() => handleSelectRequest(item)}
                    >
                      <Text style={styles.requestCardBtnText}>View Request</Text>
                    </TouchableOpacity>
                  </TouchableOpacity>
                );
              }}
            />
          ) : null}
        </View>
      )}

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statVal}>{profile?.totalJobs ?? 0}</Text>
          <Text style={styles.statLabel}>Total Jobs</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statVal}>{profile?.isVerified ? '✓' : '⏳'}</Text>
          <Text style={styles.statLabel}>Verified</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statVal, { color: colors.amber }]}>{profile?.rating ?? 0}★</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  statusBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 54, paddingHorizontal: 16, paddingBottom: 12 },
  greeting: { fontSize: 11, color: '#666', fontFamily: font.semibold },
  providerName: { fontSize: 17, fontFamily: font.extrabold, color: '#fff', letterSpacing: -0.3 },
  onlineBadge: { backgroundColor: 'rgba(0,200,83,0.18)', borderWidth: 1, borderColor: 'rgba(0,200,83,0.35)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  offlineBadge: { backgroundColor: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.12)' },
  onlineText: { fontSize: 11, fontFamily: font.bold, color: colors.green },
  offlineText: { color: '#777' },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.amber, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.black, fontSize: 12, fontFamily: font.extrabold },
  earningsBox: { backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 13, padding: 12, margin: 16, marginTop: 4, flexDirection: 'row', alignItems: 'center', gap: 10 },
  earningsLabel: { fontSize: 11, color: '#999' },
  earningsValue: { fontSize: 18, fontFamily: font.extrabold, color: '#fff' },
  jobsCount: { fontSize: 11, color: '#999', fontFamily: font.medium },
  mapArea: { flex: 1, backgroundColor: '#0d1a0d', position: 'relative', overflow: 'hidden', minHeight: 120 },
  roadH1: { position: 'absolute', top: '38%', left: 0, right: 0, height: 8, backgroundColor: 'rgba(0,200,83,0.06)' },
  roadH2: { position: 'absolute', top: '65%', left: 0, right: 0, height: 8, backgroundColor: 'rgba(0,200,83,0.06)' },
  roadV1: { position: 'absolute', left: '35%', top: 0, bottom: 0, width: 8, backgroundColor: 'rgba(0,200,83,0.06)' },
  roadV2: { position: 'absolute', left: '65%', top: 0, bottom: 0, width: 8, backgroundColor: 'rgba(0,200,83,0.06)' },
  myPin: { position: 'absolute', top: '45%', left: '48%', alignItems: 'center', justifyContent: 'center' },
  pinPulse: { position: 'absolute', width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: 'rgba(255,149,0,0.4)' },
  pinDot: { width: 18, height: 18, borderRadius: 9, backgroundColor: colors.amber, borderWidth: 3, borderColor: '#fff' },
  requestsOverlay: { position: 'absolute', top: 10, alignSelf: 'center', backgroundColor: 'rgba(0,0,0,0.7)', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 5 },
  requestsOverlayTitle: { fontSize: 11, color: colors.amber, fontFamily: font.bold },
  waitingBubble: { position: 'absolute', bottom: 14, left: 14, right: 14, backgroundColor: '#fff', borderRadius: 16, paddingVertical: 11, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 8 },
  liveDot: { width: 7, height: 7, borderRadius: 3.5 },
  waitingText: { fontSize: 12, fontFamily: font.semibold, color: colors.textDark, flex: 1 },
  requestsSection: { maxHeight: 170, backgroundColor: '#0d0d0d', paddingVertical: 10 },
  requestCard: { width: 200, backgroundColor: '#1a1a1a', borderRadius: 14, padding: 12, gap: 4, borderWidth: 1, borderColor: 'rgba(255,149,0,0.2)' },
  requestCardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  requestCardIcon: { fontSize: 22 },
  requestCardBadge: { backgroundColor: 'rgba(255,149,0,0.15)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 2 },
  requestCardBadgeText: { fontSize: 10, color: colors.amber, fontFamily: font.bold },
  requestCardCustomer: { fontSize: 13, fontFamily: font.bold, color: '#fff' },
  requestCardAddr: { fontSize: 11, color: '#999', fontFamily: font.medium },
  requestCardDesc: { fontSize: 11, color: '#666', fontStyle: 'italic' },
  requestCardBtn: { backgroundColor: colors.amber, borderRadius: 8, paddingVertical: 7, alignItems: 'center', marginTop: 4 },
  requestCardBtnText: { fontSize: 11, fontFamily: font.extrabold, color: colors.black },
  statsRow: { flexDirection: 'row', backgroundColor: '#0D0D0D', padding: 14, gap: 10, borderTopWidth: 1, borderTopColor: '#1a1a1a' },
  statBox: { flex: 1, alignItems: 'center' },
  statVal: { fontSize: 18, fontFamily: font.extrabold, color: '#fff' },
  statLabel: { fontSize: 10, color: '#999', marginTop: 2, fontFamily: font.medium },
});