// import React, { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { useRequestStore } from '../../store/requestStore';
// import { SERVICE_META } from '../../utils/dummyData';
// import { colors, font } from '../../utils/theme';

// export default function TrackingScreen() {
//   const navigation = useNavigation<any>();
//   const serviceType = useRequestStore((s) => s.serviceType) ?? 'vulcanizer';
//   const activeRequest = useRequestStore((s) => s.activeRequest);
//   const markArrived = useRequestStore((s) => s.markArrived);
//   const meta = SERVICE_META[serviceType];
//   const provider = activeRequest?.provider;
//   const [eta, setEta] = useState(4);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       markArrived();
//       navigation.replace('Arrived');
//     }, 3500);
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <View style={{ flex: 1, backgroundColor: colors.black }}>
//       <View style={styles.mapArea}>
//         <View style={styles.roadH} />
//         <View style={styles.roadV} />
//         <View style={styles.userPin}>
//           <View style={styles.pinPulse} />
//           <View style={styles.pinDot} />
//         </View>
//         <View style={styles.providerPinWrap}>
//           <Text style={styles.providerVehicle}>🛵</Text>
//           <View style={styles.etaBubble}>
//             <Text style={styles.etaBubbleText}>{eta} min away</Text>
//           </View>
//         </View>
//       </View>

//       <View style={styles.sheet}>
//         <View style={styles.progressRow}>
//           {['Requested', 'Matched', 'On way', 'Arrived', 'Done'].map((label, i) => (
//             <React.Fragment key={label}>
//               <View style={styles.progressStep}>
//                 <View style={[styles.progressDot, i <= 2 && styles.progressDotDone, i === 2 && styles.progressDotActive]} />
//                 <Text style={[styles.progressLabel, i === 2 && styles.progressLabelActive]}>{label}</Text>
//               </View>
//               {i < 4 && <View style={[styles.progressLine, i < 2 && styles.progressLineDone]} />}
//             </React.Fragment>
//           ))}
//         </View>

//         <View style={styles.providerRow}>
//           <View style={styles.providerAvatar}>
//             <Text style={styles.providerAvatarText}>{provider?.initials ?? 'C'}</Text>
//           </View>
//           <View style={{ flex: 1 }}>
//             <Text style={styles.providerName}>{provider?.name ?? 'Chidi Tyres'} · {meta.icon} {meta.label}</Text>
//             <Text style={styles.providerEta}>Arriving in ~{eta} minutes</Text>
//           </View>
//           <Text style={{ fontSize: 22 }}>🛵</Text>
//         </View>

//         <View style={styles.actionsRow}>
//           <TouchableOpacity style={styles.actionBtn}>
//             <Text style={styles.actionBtnText}>📞 Call</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.actionBtn}>
//             <Text style={styles.actionBtnText}>💬 Chat</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.cancelBtn}>
//             <Text style={styles.cancelBtnText}>✕ Cancel</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   mapArea: { flex: 1, backgroundColor: '#0d1a0d', position: 'relative', overflow: 'hidden' },
//   roadH: { position: 'absolute', top: '50%', left: 0, right: 0, height: 8, backgroundColor: 'rgba(255,255,255,0.06)' },
//   roadV: { position: 'absolute', left: '42%', top: 0, bottom: 0, width: 8, backgroundColor: 'rgba(255,255,255,0.06)' },
//   userPin: {
//     position: 'absolute', bottom: 60, left: '50%', marginLeft: -9,
//     alignItems: 'center', justifyContent: 'center',
//   },
//   pinPulse: { position: 'absolute', width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: 'rgba(0,200,83,0.4)' },
//   pinDot: { width: 18, height: 18, borderRadius: 9, backgroundColor: colors.green, borderWidth: 3, borderColor: '#fff' },
//   providerPinWrap: { position: 'absolute', top: 100, right: 80, alignItems: 'center', gap: 4 },
//   providerVehicle: { fontSize: 24 },
//   etaBubble: { backgroundColor: '#fff', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
//   etaBubbleText: { fontSize: 11, fontFamily: font.bold, color: colors.textDark },
//   sheet: { height: 220, backgroundColor: '#1A1A1A', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 18, gap: 14 },
//   progressRow: { flexDirection: 'row', alignItems: 'center' },
//   progressStep: { alignItems: 'center', flex: 1 },
//   progressDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#333', marginBottom: 4 },
//   progressDotDone: { backgroundColor: colors.green },
//   progressDotActive: { shadowColor: colors.green, shadowOpacity: 0.6, shadowRadius: 6 },
//   progressLabel: { fontSize: 9, color: '#777', textAlign: 'center' },
//   progressLabelActive: { color: colors.green, fontFamily: font.bold },
//   progressLine: { height: 2, flex: 1, backgroundColor: '#333', marginBottom: 14, marginHorizontal: -4 },
//   progressLineDone: { backgroundColor: colors.green },
//   providerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
//   providerAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center' },
//   providerAvatarText: { fontSize: 18, fontFamily: font.extrabold, color: colors.black },
//   providerName: { fontSize: 14, fontFamily: font.bold, color: '#fff' },
//   providerEta: { fontSize: 12, color: colors.green, fontFamily: font.semibold, marginTop: 2 },
//   actionsRow: { flexDirection: 'row', gap: 10 },
//   actionBtn: { flex: 1, backgroundColor: '#222', borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
//   actionBtnText: { fontSize: 12, fontFamily: font.bold, color: '#fff' },
//   cancelBtn: { flex: 1, borderWidth: 1.5, borderColor: '#333', borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
//   cancelBtnText: { fontSize: 12, fontFamily: font.bold, color: '#777' },
// });


import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { useRequestStore } from '../../store/requestStore';
import { SERVICE_META } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

export default function TrackingScreen() {
  const navigation      = useNavigation<any>();
  const token           = useAuthStore((s) => s.token);
  const activeRequest   = useRequestStore((s) => s.activeRequest);
  const pollRequestStatus = useRequestStore((s) => s.pollRequestStatus);
  const cancelRequest   = useRequestStore((s) => s.cancelRequest);
  const serviceType     = activeRequest?.serviceType ?? 'mechanic';
  const meta            = SERVICE_META[serviceType];
  const provider        = activeRequest?.providerId;
  const pollRef         = useRef<any>(null);
  const [currentStatus, setCurrentStatus] = useState(activeRequest?.status ?? 'accepted');

  const STATUS_LABELS = ['pending', 'accepted', 'en_route', 'arrived', 'completed'];
  const STATUS_DISPLAY = ['Requested', 'Matched', 'On way', 'Arrived', 'Done'];
  const currentIndex = STATUS_LABELS.indexOf(currentStatus);

  // Poll every 5 seconds for status updates
  useEffect(() => {
    if (!token || !activeRequest?._id) return;

    pollRef.current = setInterval(async () => {
      await pollRequestStatus(token, activeRequest._id);
      const latest = useRequestStore.getState().activeRequest?.status;
      if (latest) setCurrentStatus(latest);

      if (latest === 'arrived') {
        clearInterval(pollRef.current);
        navigation.replace('Arrived');
      }
      if (latest === 'cancelled') {
        clearInterval(pollRef.current);
        Alert.alert('Request Cancelled', 'This request has been cancelled.');
        navigation.navigate('HomeMain');
      }
    }, 5000);

    return () => clearInterval(pollRef.current);
  }, [token, activeRequest?._id]);

  const handleCancel = async () => {
    if (!token || !activeRequest?._id) return;
    Alert.alert('Cancel Request', 'Are you sure?', [
      { text: 'No' },
      {
        text: 'Yes, Cancel',
        style: 'destructive',
        onPress: async () => {
          try {
            await cancelRequest(token, activeRequest._id, 'Cancelled by user');
            clearInterval(pollRef.current);
            navigation.navigate('HomeMain');
          } catch (error: any) {
            Alert.alert('Error', error.message);
          }
        },
      },
    ]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.black }}>
      <View style={styles.mapArea}>
        <View style={styles.roadH} />
        <View style={styles.roadV} />
        <View style={styles.userPin}>
          <View style={styles.pinPulse} />
          <View style={styles.pinDot} />
        </View>
        <View style={styles.providerPinWrap}>
          <Text style={styles.providerVehicle}>🛵</Text>
          <View style={styles.etaBubble}>
            <Text style={styles.etaBubbleText}>{currentStatus === 'en_route' ? 'On the way' : currentStatus}</Text>
          </View>
        </View>
      </View>

      <View style={styles.sheet}>
        <View style={styles.progressRow}>
          {STATUS_DISPLAY.map((label, i) => (
            <React.Fragment key={label}>
              <View style={styles.progressStep}>
                <View style={[
                  styles.progressDot,
                  i <= currentIndex && styles.progressDotDone,
                  i === currentIndex && styles.progressDotActive,
                ]} />
                <Text style={[styles.progressLabel, i === currentIndex && styles.progressLabelActive]}>
                  {label}
                </Text>
              </View>
              {i < STATUS_DISPLAY.length - 1 && (
                <View style={[styles.progressLine, i < currentIndex && styles.progressLineDone]} />
              )}
            </React.Fragment>
          ))}
        </View>

        <View style={styles.providerRow}>
          <View style={styles.providerAvatar}>
            <Text style={styles.providerAvatarText}>
              {provider?.businessName?.charAt(0) ?? '?'}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.providerName}>
              {provider?.businessName ?? 'Provider'} · {meta.icon} {meta.label}
            </Text>
            <Text style={styles.providerEta}>
              {currentStatus === 'en_route' ? 'On the way to you' : currentStatus === 'accepted' ? 'Accepted your request' : currentStatus}
            </Text>
          </View>
          <Text style={{ fontSize: 22 }}>🛵</Text>
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionBtnText}>📞 Call</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionBtnText}>💬 Chat</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel}>
            <Text style={styles.cancelBtnText}>✕ Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapArea: { flex: 1, backgroundColor: '#0d1a0d', position: 'relative', overflow: 'hidden' },
  roadH: { position: 'absolute', top: '50%', left: 0, right: 0, height: 8, backgroundColor: 'rgba(255,255,255,0.06)' },
  roadV: { position: 'absolute', left: '42%', top: 0, bottom: 0, width: 8, backgroundColor: 'rgba(255,255,255,0.06)' },
  userPin: { position: 'absolute', bottom: 60, left: '50%', marginLeft: -9, alignItems: 'center', justifyContent: 'center' },
  pinPulse: { position: 'absolute', width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: 'rgba(0,200,83,0.4)' },
  pinDot: { width: 18, height: 18, borderRadius: 9, backgroundColor: colors.green, borderWidth: 3, borderColor: '#fff' },
  providerPinWrap: { position: 'absolute', top: 100, right: 80, alignItems: 'center', gap: 4 },
  providerVehicle: { fontSize: 24 },
  etaBubble: { backgroundColor: '#fff', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  etaBubbleText: { fontSize: 11, fontFamily: font.bold, color: colors.textDark, textTransform: 'capitalize' },
  sheet: { height: 220, backgroundColor: '#1A1A1A', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 18, gap: 14 },
  progressRow: { flexDirection: 'row', alignItems: 'center' },
  progressStep: { alignItems: 'center', flex: 1 },
  progressDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#333', marginBottom: 4 },
  progressDotDone: { backgroundColor: colors.green },
  progressDotActive: { shadowColor: colors.green, shadowOpacity: 0.6, shadowRadius: 6 },
  progressLabel: { fontSize: 9, color: '#777', textAlign: 'center' },
  progressLabelActive: { color: colors.green, fontFamily: font.bold },
  progressLine: { height: 2, flex: 1, backgroundColor: '#333', marginBottom: 14, marginHorizontal: -4 },
  progressLineDone: { backgroundColor: colors.green },
  providerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  providerAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center' },
  providerAvatarText: { fontSize: 18, fontFamily: font.extrabold, color: colors.black },
  providerName: { fontSize: 14, fontFamily: font.bold, color: '#fff' },
  providerEta: { fontSize: 12, color: colors.green, fontFamily: font.semibold, marginTop: 2, textTransform: 'capitalize' },
  actionsRow: { flexDirection: 'row', gap: 10 },
  actionBtn: { flex: 1, backgroundColor: '#222', borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  actionBtnText: { fontSize: 12, fontFamily: font.bold, color: '#fff' },
  cancelBtn: { flex: 1, borderWidth: 1.5, borderColor: '#333', borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  cancelBtnText: { fontSize: 12, fontFamily: font.bold, color: '#777' },
});