// import React, { useEffect } from 'react';
// import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { useRequestStore } from '../../store/requestStore';
// import { SERVICE_META } from '../../utils/dummyData';
// import { colors, font } from '../../utils/theme';

// export default function MatchingScreen() {
//   const navigation = useNavigation<any>();
//   const serviceType = useRequestStore((s) => s.serviceType) ?? 'vulcanizer';
//   const activeRequest = useRequestStore((s) => s.activeRequest);
//   const confirmMatch = useRequestStore((s) => s.confirmMatch);
//   const meta = SERVICE_META[serviceType];

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       confirmMatch();
//       navigation.replace('Tracking');
//     }, 2500);
//     return () => clearTimeout(timer);
//   }, []);

//   const provider = activeRequest?.provider;

//   return (
//     <View style={{ flex: 1, backgroundColor: colors.black }}>
//       <View style={styles.mapArea}>
//         <View style={styles.roadH} />
//         <View style={styles.roadV} />
//         <View style={styles.userPin}>
//           <View style={styles.pinPulse} />
//           <View style={styles.pinDot} />
//         </View>
//         <Text style={styles.providerPin}>{meta.icon}</Text>
//         <View style={styles.routeLine} />
//       </View>

//       <View style={styles.sheet}>
//         <View style={styles.statusRow}>
//           <View style={styles.spinner} />
//           <Text style={styles.statusText}>Finding nearest provider…</Text>
//         </View>

//         <Text style={styles.title}>Matching you with a {meta.label.toLowerCase()}</Text>

//         <View style={styles.providerCard}>
//           <View style={styles.providerAvatar}>
//             <Text style={styles.providerAvatarText}>{provider?.initials ?? 'C'}</Text>
//           </View>
//           <View style={{ flex: 1 }}>
//             <Text style={styles.providerName}>{provider?.name ?? 'Chidi Tyres'}</Text>
//             <Text style={styles.providerRole}>Verified {meta.label} · {provider?.rating ?? 4.9} ⭐</Text>
//             <View style={styles.providerStats}>
//               <Text style={styles.providerStat}>📍 {provider?.distanceKm ?? 0.8}km away</Text>
//               <Text style={styles.providerStat}>✅ {provider?.jobs ?? 0} jobs</Text>
//             </View>
//           </View>
//         </View>

//         <View style={styles.etaRow}>
//           <View style={styles.etaChip}>
//             <Text style={styles.etaLabel}>ETA</Text>
//             <Text style={styles.etaValue}>{provider?.eta ?? 4} <Text style={styles.etaUnit}>min</Text></Text>
//           </View>
//           <View style={styles.etaChip}>
//             <Text style={styles.etaLabel}>Distance</Text>
//             <Text style={styles.etaValue}>{provider?.distanceKm ?? 0.8} <Text style={styles.etaUnit}>km</Text></Text>
//           </View>
//           <View style={styles.etaChip}>
//             <Text style={styles.etaLabel}>Est. Cost</Text>
//             <Text style={styles.etaValue}>₦2k <Text style={styles.etaUnit}>+</Text></Text>
//           </View>
//         </View>

//         <TouchableOpacity onPress={() => navigation.goBack()} style={styles.cancelBtn}>
//           <Text style={styles.cancelText}>Cancel Request</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   mapArea: { height: 380, backgroundColor: '#0d1a0d', position: 'relative', overflow: 'hidden' },
//   roadH: { position: 'absolute', top: '55%', left: 0, right: 0, height: 8, backgroundColor: 'rgba(255,255,255,0.06)' },
//   roadV: { position: 'absolute', left: '38%', top: 0, bottom: 0, width: 8, backgroundColor: 'rgba(255,255,255,0.06)' },
//   userPin: {
//     position: 'absolute', bottom: 100, left: '45%', marginLeft: -9,
//     alignItems: 'center', justifyContent: 'center',
//   },
//   pinPulse: { position: 'absolute', width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: 'rgba(0,200,83,0.4)' },
//   pinDot: { width: 18, height: 18, borderRadius: 9, backgroundColor: colors.green, borderWidth: 3, borderColor: '#fff' },
//   providerPin: { position: 'absolute', top: 80, right: 80, fontSize: 22 },
//   routeLine: {
//     position: 'absolute', bottom: 115, left: '48%', width: 120, height: 2,
//     backgroundColor: 'rgba(0,200,83,0.4)', transform: [{ rotate: '-35deg' }],
//   },
//   sheet: { flex: 1, backgroundColor: '#1A1A1A', borderTopLeftRadius: 28, borderTopRightRadius: 28, marginTop: -28, padding: 20, gap: 14 },
//   statusRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
//   spinner: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: 'rgba(0,200,83,0.3)', borderTopColor: colors.green },
//   statusText: { fontSize: 14, color: colors.green, fontFamily: font.bold },
//   title: { fontSize: 20, fontFamily: font.extrabold, color: '#fff', letterSpacing: -0.4 },
//   providerCard: { backgroundColor: '#222', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 14 },
//   providerAvatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center' },
//   providerAvatarText: { fontSize: 20, fontFamily: font.extrabold, color: colors.black },
//   providerName: { fontSize: 15, fontFamily: font.bold, color: '#fff' },
//   providerRole: { fontSize: 12, color: '#999', marginTop: 2, fontFamily: font.medium },
//   providerStats: { flexDirection: 'row', gap: 12, marginTop: 6 },
//   providerStat: { fontSize: 11, color: '#999', fontFamily: font.medium },
//   etaRow: { flexDirection: 'row', gap: 10 },
//   etaChip: { flex: 1, backgroundColor: '#222', borderRadius: 12, padding: 12, gap: 2 },
//   etaLabel: { fontSize: 10, color: '#999', fontFamily: font.medium },
//   etaValue: { fontSize: 17, fontFamily: font.extrabold, color: '#fff' },
//   etaUnit: { fontSize: 12, fontFamily: font.medium, color: '#999' },
//   cancelBtn: { borderWidth: 1.5, borderColor: '#333', borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
//   cancelText: { color: '#999', fontFamily: font.bold, fontSize: 13 },
// });


import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { useRequestStore } from '../../store/requestStore';
import { SERVICE_META } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

export default function MatchingScreen() {
  const navigation      = useNavigation<any>();
  const token           = useAuthStore((s) => s.token);
  const serviceType     = useRequestStore((s) => s.serviceType) ?? 'mechanic';
  const activeRequest   = useRequestStore((s) => s.activeRequest);
  const pollRequestStatus = useRequestStore((s) => s.pollRequestStatus);
  const cancelRequest   = useRequestStore((s) => s.cancelRequest);
  const meta            = SERVICE_META[serviceType];
  const pollRef         = useRef<any>(null);

  // Poll every 5 seconds to check if a provider accepted
  useEffect(() => {
    if (!token || !activeRequest?._id) return;

    pollRef.current = setInterval(async () => {
      await pollRequestStatus(token, activeRequest._id);
      const status = useRequestStore.getState().activeRequest?.status;

      if (status === 'accepted' || status === 'en_route') {
        clearInterval(pollRef.current);
        navigation.replace('Tracking');
      }
    }, 5000);

    return () => clearInterval(pollRef.current);
  }, [token, activeRequest?._id]);

  const handleCancel = async () => {
    if (!token || !activeRequest?._id) {
      navigation.goBack();
      return;
    }
    try {
      await cancelRequest(token, activeRequest._id, 'Cancelled by user');
      clearInterval(pollRef.current);
      navigation.goBack();
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const provider = activeRequest?.providerId;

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
        <View style={styles.routeLine} />
      </View>

      <View style={styles.sheet}>
        <View style={styles.statusRow}>
          <View style={styles.spinner} />
          <Text style={styles.statusText}>Waiting for a provider to accept…</Text>
        </View>

        <Text style={styles.title}>Finding a {meta.label.toLowerCase()} near you</Text>

        {provider ? (
          <View style={styles.providerCard}>
            <View style={styles.providerAvatar}>
              <Text style={styles.providerAvatarText}>
                {provider.businessName?.charAt(0) ?? '?'}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.providerName}>{provider.businessName}</Text>
              <Text style={styles.providerRole}>
                {SERVICE_META[provider.serviceType]?.label ?? provider.serviceType} · ⭐ {provider.rating}
              </Text>
            </View>
          </View>
        ) : (
          <View style={styles.waitingCard}>
            <Text style={styles.waitingText}>
              Your request is live — nearby providers can see it and will accept shortly.
            </Text>
            <View style={styles.requestCodeRow}>
              <Text style={styles.requestCodeLabel}>Request ID</Text>
              <Text style={styles.requestCode}>
                {activeRequest?._id?.slice(-6).toUpperCase() ?? '------'}
              </Text>
            </View>
          </View>
        )}

        <View style={styles.etaRow}>
          <View style={styles.etaChip}>
            <Text style={styles.etaLabel}>Service</Text>
            <Text style={styles.etaValue}>{meta.icon}</Text>
          </View>
          <View style={styles.etaChip}>
            <Text style={styles.etaLabel}>Status</Text>
            <Text style={[styles.etaValue, { fontSize: 13 }]}>
              {activeRequest?.status ?? 'pending'}
            </Text>
          </View>
          <View style={styles.etaChip}>
            <Text style={styles.etaLabel}>Est. Cost</Text>
            <Text style={styles.etaValue}>₦2k <Text style={styles.etaUnit}>+</Text></Text>
          </View>
        </View>

        <TouchableOpacity onPress={handleCancel} style={styles.cancelBtn}>
          <Text style={styles.cancelText}>Cancel Request</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapArea: { height: 380, backgroundColor: '#0d1a0d', position: 'relative', overflow: 'hidden' },
  roadH: { position: 'absolute', top: '55%', left: 0, right: 0, height: 8, backgroundColor: 'rgba(255,255,255,0.06)' },
  roadV: { position: 'absolute', left: '38%', top: 0, bottom: 0, width: 8, backgroundColor: 'rgba(255,255,255,0.06)' },
  userPin: { position: 'absolute', bottom: 100, left: '45%', marginLeft: -9, alignItems: 'center', justifyContent: 'center' },
  pinPulse: { position: 'absolute', width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: 'rgba(0,200,83,0.4)' },
  pinDot: { width: 18, height: 18, borderRadius: 9, backgroundColor: colors.green, borderWidth: 3, borderColor: '#fff' },
  providerPin: { position: 'absolute', top: 80, right: 80, fontSize: 22 },
  routeLine: { position: 'absolute', bottom: 115, left: '48%', width: 120, height: 2, backgroundColor: 'rgba(0,200,83,0.4)', transform: [{ rotate: '-35deg' }] },
  sheet: { flex: 1, backgroundColor: '#1A1A1A', borderTopLeftRadius: 28, borderTopRightRadius: 28, marginTop: -28, padding: 20, gap: 14 },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  spinner: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: 'rgba(0,200,83,0.3)', borderTopColor: colors.green },
  statusText: { fontSize: 13, color: colors.green, fontFamily: font.bold },
  title: { fontSize: 20, fontFamily: font.extrabold, color: '#fff', letterSpacing: -0.4 },
  providerCard: { backgroundColor: '#222', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 14 },
  providerAvatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center' },
  providerAvatarText: { fontSize: 20, fontFamily: font.extrabold, color: colors.black },
  providerName: { fontSize: 15, fontFamily: font.bold, color: '#fff' },
  providerRole: { fontSize: 12, color: '#999', marginTop: 2, fontFamily: font.medium },
  waitingCard: { backgroundColor: '#222', borderRadius: 16, padding: 16, gap: 12 },
  waitingText: { fontSize: 13, color: '#999', lineHeight: 20, fontFamily: font.medium },
  requestCodeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  requestCodeLabel: { fontSize: 11, color: '#555', fontFamily: font.semibold },
  requestCode: { fontSize: 14, fontFamily: font.extrabold, color: colors.green },
  etaRow: { flexDirection: 'row', gap: 10 },
  etaChip: { flex: 1, backgroundColor: '#222', borderRadius: 12, padding: 12, gap: 2 },
  etaLabel: { fontSize: 10, color: '#999', fontFamily: font.medium },
  etaValue: { fontSize: 17, fontFamily: font.extrabold, color: '#fff' },
  etaUnit: { fontSize: 12, fontFamily: font.medium, color: '#999' },
  cancelBtn: { borderWidth: 1.5, borderColor: '#333', borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  cancelText: { color: '#999', fontFamily: font.bold, fontSize: 13 },
});