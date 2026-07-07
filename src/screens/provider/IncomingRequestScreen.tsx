import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { useProviderStore } from '../../store/providerStore';
import { SERVICE_META } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

export default function IncomingRequestScreen() {
  const navigation  = useNavigation<any>();
  const token       = useAuthStore((s) => s.token);
  const { activeJob, acceptRequest, isLoading } = useProviderStore();
  const [countdown, setCountdown] = useState(30);

  const serviceType = activeJob?.serviceType ?? 'mechanic';
  const meta        = SERVICE_META[serviceType as keyof typeof SERVICE_META] ?? SERVICE_META.mechanic;
  const customer    = activeJob?.userId;

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          navigation.goBack();
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleAccept = async () => {
    if (!token || !activeJob?._id) return;
    try {
      await acceptRequest(token, activeJob._id);
      navigation.replace('NavigateToCustomer');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const handleDecline = () => navigation.goBack();

  return (
    <View style={{ flex: 1, backgroundColor: colors.black }}>
      <View style={styles.mapArea}>
        <View style={styles.roadH} />
        <View style={styles.roadV} />
        <View style={styles.userPin}>
          <View style={styles.pinPulse} />
          <View style={styles.pinDot} />
        </View>
        <Text style={styles.providerPin}>{meta.icon}</Text>
        <View style={styles.distBubble}>
          <Text style={styles.distText}>
            📍 {activeJob?.location?.address ?? 'Lagos'}
          </Text>
        </View>
      </View>

      <View style={styles.sheet}>
        <View style={styles.topRow}>
          <View style={styles.handle} />
          <View style={styles.countdownCircle}>
            <Text style={styles.countdownText}>{countdown}</Text>
          </View>
        </View>

        <View style={styles.newRequestTag}>
          <Text style={styles.newRequestTagText}>🔔 New Request · {meta.label}</Text>
        </View>
        <Text style={styles.title}>Customer needs help!</Text>

        <View style={styles.customerCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {customer?.firstName?.charAt(0) ?? '?'}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.customerName}>
              {customer?.firstName} {customer?.lastName?.charAt(0)}.
            </Text>
            <Text style={styles.customerMeta}>
              📍 {activeJob?.location?.address ?? 'Lagos'}
            </Text>
            {activeJob?.description ? (
              <Text style={styles.customerDesc}>"{activeJob.description}"</Text>
            ) : null}
          </View>
        </View>

        <View style={styles.detailRow}>
          <View style={styles.detailChip}>
            <Text style={styles.detailLabel}>Service</Text>
            <Text style={[styles.detailValue, { fontSize: 13 }]}>{meta.label}</Text>
          </View>
          <View style={styles.detailChip}>
            <Text style={styles.detailLabel}>Est. earn</Text>
            <Text style={[styles.detailValue, { color: colors.green }]}>₦3,500+</Text>
          </View>
          <View style={styles.detailChip}>
            <Text style={styles.detailLabel}>Type</Text>
            <Text style={styles.detailValue}>{meta.icon}</Text>
          </View>
        </View>

        <View style={styles.btnRow}>
          <TouchableOpacity onPress={handleDecline} style={styles.declineBtn} activeOpacity={0.8}>
            <Text style={styles.declineText}>✕ Decline</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleAccept}
            style={[styles.acceptBtn, isLoading && { opacity: 0.7 }]}
            activeOpacity={0.85}
            disabled={isLoading}
          >
            {isLoading
              ? <ActivityIndicator color={colors.black} />
              : <Text style={styles.acceptText}>✓ Accept Job</Text>
            }
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapArea: { height: 340, backgroundColor: '#0d1a0d', position: 'relative', overflow: 'hidden' },
  roadH: { position: 'absolute', top: '40%', left: 0, right: 0, height: 8, backgroundColor: 'rgba(0,200,83,0.05)' },
  roadV: { position: 'absolute', left: '52%', top: 0, bottom: 0, width: 8, backgroundColor: 'rgba(0,200,83,0.05)' },
  userPin: { position: 'absolute', bottom: 80, left: '42%', alignItems: 'center', justifyContent: 'center' },
  pinPulse: { position: 'absolute', width: 36, height: 36, borderRadius: 18, borderWidth: 2, borderColor: 'rgba(0,200,83,0.4)' },
  pinDot: { width: 14, height: 14, borderRadius: 7, backgroundColor: '#fff', borderWidth: 2, borderColor: colors.green },
  providerPin: { position: 'absolute', top: 60, right: 60, fontSize: 26 },
  distBubble: { position: 'absolute', bottom: 30, alignSelf: 'center', backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 7, maxWidth: '80%' },
  distText: { fontSize: 11, fontFamily: font.bold, color: colors.textDark },
  sheet: { flex: 1, backgroundColor: '#111', borderTopLeftRadius: 28, borderTopRightRadius: 28, marginTop: -28, padding: 20, gap: 14 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  handle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#222' },
  countdownCircle: { width: 44, height: 44, borderRadius: 22, borderWidth: 3, borderColor: colors.amber, alignItems: 'center', justifyContent: 'center' },
  countdownText: { fontSize: 16, fontFamily: font.extrabold, color: colors.amber },
  newRequestTag: { alignSelf: 'flex-start', backgroundColor: 'rgba(255,149,0,0.12)', borderWidth: 1, borderColor: 'rgba(255,149,0,0.3)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  newRequestTagText: { fontSize: 12, fontFamily: font.bold, color: colors.amber },
  title: { fontSize: 22, fontFamily: font.extrabold, color: '#fff', letterSpacing: -0.5 },
  customerCard: { backgroundColor: '#1a1a1a', borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#333', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 20, fontFamily: font.extrabold },
  customerName: { fontSize: 15, fontFamily: font.bold, color: '#fff' },
  customerMeta: { fontSize: 12, color: '#999', marginTop: 2 },
  customerDesc: { fontSize: 11, color: '#666', marginTop: 3, fontStyle: 'italic' },
  detailRow: { flexDirection: 'row', gap: 8 },
  detailChip: { flex: 1, backgroundColor: '#1a1a1a', borderRadius: 12, padding: 12, gap: 3 },
  detailLabel: { fontSize: 10, color: '#999', fontFamily: font.semibold, textTransform: 'uppercase' },
  detailValue: { fontSize: 15, fontFamily: font.extrabold, color: '#fff' },
  btnRow: { flexDirection: 'row', gap: 10, marginTop: 4 },
  declineBtn: { flex: 1, borderWidth: 1.5, borderColor: '#333', borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  declineText: { fontSize: 15, fontFamily: font.bold, color: '#999' },
  acceptBtn: { flex: 2, backgroundColor: colors.green, borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  acceptText: { fontSize: 15, fontFamily: font.extrabold, color: colors.black },
});