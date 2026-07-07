import React, { ActivityIndicator } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { useProviderStore } from '../../store/providerStore';
import { SERVICE_META } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

export default function NavigateToCustomerScreen() {
  const navigation  = useNavigation<any>();
  const token       = useAuthStore((s) => s.token);
  const { activeJob, markEnRoute, markArrived, isLoading } = useProviderStore();

  const serviceType = activeJob?.serviceType ?? 'mechanic';
  const meta        = SERVICE_META[serviceType as keyof typeof SERVICE_META] ?? SERVICE_META.mechanic;
  const customer    = activeJob?.userId;

  const handleEnRoute = async () => {
    if (!token || !activeJob?._id) return;
    try {
      await markEnRoute(token, activeJob._id);
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const handleArrived = async () => {
    if (!token || !activeJob?._id) return;
    try {
      await markArrived(token, activeJob._id);
      navigation.replace('OnSite');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.black }}>
      <View style={styles.mapArea}>
        <View style={styles.roadH} />
        <View style={styles.roadV} />
        <View style={styles.instructionBar}>
          <Text style={styles.instructionIcon}>↱</Text>
          <Text style={styles.instructionText}>Navigate to customer location</Text>
        </View>
        <Text style={styles.userPin}>📍</Text>
        <Text style={styles.providerPin}>🛵</Text>
      </View>

      <View style={styles.sheet}>
        <View style={styles.progressRow}>
          <View style={styles.progressItem}>
            <Text style={[styles.progressValue, { color: colors.amber }]}>{meta.icon}</Text>
            <Text style={styles.progressLabel}>Service</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.progressItem}>
            <Text style={styles.progressValue}>
              {activeJob?.location?.address?.split(',')[0] ?? 'Lagos'}
            </Text>
            <Text style={styles.progressLabel}>Destination</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.progressItem}>
            <Text style={[styles.progressValue, { color: colors.green }]}>₦3.5k+</Text>
            <Text style={styles.progressLabel}>Est. earn</Text>
          </View>
        </View>

        <View style={styles.customerRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{customer?.firstName?.charAt(0) ?? '?'}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.customerName}>
              {customer?.firstName} {customer?.lastName?.charAt(0)}. · {meta.label}
            </Text>
            <Text style={styles.customerLocation}>
              📍 {activeJob?.location?.address ?? 'Lagos'}
            </Text>
          </View>
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity onPress={handleEnRoute} style={styles.enRouteBtn}>
            <Text style={styles.enRouteBtnText}>🛵 On My Way</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleArrived}
            style={[styles.arrivedBtn, isLoading && { opacity: 0.7 }]}
            activeOpacity={0.85}
            disabled={isLoading}
          >
            <Text style={styles.arrivedBtnText}>I've Arrived ✓</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapArea: { flex: 1, backgroundColor: '#0d1a0d', position: 'relative', overflow: 'hidden' },
  roadH: { position: 'absolute', top: '50%', left: 0, right: 0, height: 8, backgroundColor: 'rgba(0,200,83,0.05)' },
  roadV: { position: 'absolute', left: '42%', top: 0, bottom: 0, width: 8, backgroundColor: 'rgba(0,200,83,0.05)' },
  instructionBar: { position: 'absolute', top: 52, left: 16, right: 16, backgroundColor: colors.amber, borderRadius: 14, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 10 },
  instructionIcon: { fontSize: 22 },
  instructionText: { flex: 1, fontSize: 14, fontFamily: font.bold, color: colors.black },
  userPin: { position: 'absolute', bottom: 100, left: '40%', fontSize: 24 },
  providerPin: { position: 'absolute', top: 100, right: 80, fontSize: 24 },
  sheet: { height: 230, backgroundColor: '#111', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 18, gap: 12 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1a1a1a', borderRadius: 12, padding: 14 },
  progressItem: { alignItems: 'center', gap: 3, flex: 1 },
  progressValue: { fontSize: 16, fontFamily: font.extrabold, color: '#fff' },
  progressLabel: { fontSize: 11, color: '#999' },
  divider: { width: 1, height: 36, backgroundColor: '#333' },
  customerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#333', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 16, fontFamily: font.extrabold },
  customerName: { fontSize: 14, fontFamily: font.bold, color: '#fff' },
  customerLocation: { fontSize: 12, color: '#999', marginTop: 2 },
  actionsRow: { flexDirection: 'row', gap: 10 },
  enRouteBtn: { flex: 1, backgroundColor: '#1a1a1a', borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  enRouteBtnText: { fontSize: 13, fontFamily: font.bold, color: '#fff' },
  arrivedBtn: { flex: 2, backgroundColor: colors.green, borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  arrivedBtnText: { fontSize: 13, fontFamily: font.extrabold, color: colors.black },
});