// import React, { useState } from 'react';
// import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { useRequestStore } from '../../store/requestStore';
// import { SERVICE_META } from '../../utils/dummyData';
// import { colors, font } from '../../utils/theme';

// export default function RequestHelpScreen() {
//   const navigation = useNavigation<any>();
//   const serviceType = useRequestStore((s) => s.serviceType) ?? 'mechanic';
//   const setIssue = useRequestStore((s) => s.setIssue);
//   const startRequest = useRequestStore((s) => s.startRequest);
//   const startMatching = useRequestStore((s) => s.startMatching);

//   const [issue, setIssueLocal] = useState('');
//   const meta = SERVICE_META[serviceType];

//   const findProvider = () => {
//     setIssue(issue);
//     startRequest();
//     startMatching();
//     navigation.navigate('Matching');
//   };

//   return (
//     <View style={{ flex: 1, backgroundColor: colors.black }}>
//       <View style={styles.mapArea}>
//         <View style={styles.roadH} />
//         <View style={styles.roadV} />
//         <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
//           <Text style={styles.backArrow}>‹</Text>
//         </TouchableOpacity>
//         <Text style={styles.carIcon}>🚗</Text>
//         <View style={styles.pinYou}>
//           <View style={styles.pinPulse} />
//           <View style={styles.pinDot} />
//         </View>
//       </View>

//       <View style={styles.sheet}>
//         <View style={styles.sheetHandle} />
//         <View style={styles.typeTag}>
//           <Text style={styles.typeTagText}>{meta.icon} {meta.label}</Text>
//         </View>
//         <Text style={styles.title}>Where are you?</Text>
//         <Text style={styles.subtitle}>Your location is detected automatically</Text>

//         <View style={styles.locationRow}>
//           <View style={styles.locDot} />
//           <View style={{ flex: 1 }}>
//             <Text style={styles.locLabel}>Your location</Text>
//             <Text style={styles.locValue}>Lekki Phase 1, Lagos</Text>
//           </View>
//           <Text style={styles.editIcon}>✎</Text>
//         </View>

//         <View style={styles.descInput}>
//           <Text style={styles.descLabel}>Describe the issue (optional)</Text>
//           <TextInput
//             value={issue}
//             onChangeText={setIssueLocal}
//             placeholder="e.g. flat tyre, front right..."
//             placeholderTextColor="#444"
//             style={styles.descTextInput}
//           />
//         </View>

//         <TouchableOpacity onPress={findProvider} style={styles.cta} activeOpacity={0.85}>
//           <Text style={styles.ctaText}>Find {meta.label} Now {meta.icon}</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   mapArea: { height: 320, backgroundColor: '#0d1a0d', position: 'relative', overflow: 'hidden' },
//   roadH: { position: 'absolute', top: '50%', left: 0, right: 0, height: 8, backgroundColor: 'rgba(255,255,255,0.08)' },
//   roadV: { position: 'absolute', left: '40%', top: 0, bottom: 0, width: 8, backgroundColor: 'rgba(255,255,255,0.08)' },
//   backBtn: {
//     position: 'absolute', top: 50, left: 20, width: 40, height: 40, borderRadius: 20,
//     backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center',
//     shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 8, elevation: 6, zIndex: 5,
//   },
//   backArrow: { fontSize: 20, fontFamily: font.bold, color: colors.textDark },
//   carIcon: { position: 'absolute', bottom: 100, left: '50%', marginLeft: -15, fontSize: 30 },
//   pinYou: {
//     position: 'absolute', bottom: 50, left: '50%', marginLeft: -9,
//     alignItems: 'center', justifyContent: 'center',
//   },
//   pinPulse: { position: 'absolute', width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: 'rgba(0,200,83,0.4)' },
//   pinDot: { width: 18, height: 18, borderRadius: 9, backgroundColor: colors.green, borderWidth: 3, borderColor: '#fff' },
//   sheet: {
//     flex: 1, backgroundColor: '#1A1A1A', borderTopLeftRadius: 28, borderTopRightRadius: 28,
//     marginTop: -28, padding: 20,
//   },
//   sheetHandle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#333', alignSelf: 'center', marginBottom: 20 },
//   typeTag: {
//     alignSelf: 'flex-start', backgroundColor: 'rgba(0,200,83,0.15)', borderWidth: 1, borderColor: 'rgba(0,200,83,0.3)',
//     borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5, marginBottom: 14,
//   },
//   typeTagText: { fontSize: 12, fontFamily: font.bold, color: colors.green },
//   title: { fontSize: 22, fontFamily: font.extrabold, color: '#fff', letterSpacing: -0.5, marginBottom: 4 },
//   subtitle: { fontSize: 13, color: '#999', fontFamily: font.medium, marginBottom: 20 },
//   locationRow: {
//     flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#222',
//     borderRadius: 14, padding: 14, marginBottom: 12,
//   },
//   locDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.green },
//   locLabel: { fontSize: 11, color: '#999', fontFamily: font.medium },
//   locValue: { fontSize: 14, color: '#fff', fontFamily: font.semibold, marginTop: 2 },
//   editIcon: { fontSize: 14, color: '#555' },
//   descInput: { backgroundColor: '#222', borderRadius: 14, padding: 14, marginBottom: 20 },
//   descLabel: { fontSize: 11, color: '#999', fontFamily: font.medium, marginBottom: 6 },
//   descTextInput: { fontSize: 14, color: '#fff', fontFamily: font.medium, padding: 0 },
//   cta: {
//     backgroundColor: colors.green, borderRadius: 14, paddingVertical: 18, alignItems: 'center',
//   },
//   ctaText: { color: colors.black, fontSize: 16, fontFamily: font.extrabold },
// });


import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { useRequestStore } from '../../store/requestStore';
import { SERVICE_META } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

export default function RequestHelpScreen() {
  const navigation  = useNavigation<any>();
  const token       = useAuthStore((s) => s.token);
  const serviceType = useRequestStore((s) => s.serviceType) ?? 'mechanic';
  const createRequest = useRequestStore((s) => s.createRequest);
  const isLoading   = useRequestStore((s) => s.isLoading);

  const [issue, setIssue] = useState('');
  const meta = SERVICE_META[serviceType];

  const findProvider = async () => {
    if (!token) return;
    try {
      await createRequest(token, {
        serviceType,
        description: issue,
        longitude:   3.4170,  // Lagos default — replace with real GPS later
        latitude:    6.4385,
        address:     'Lekki Phase 1, Lagos',
      });
      navigation.navigate('Matching');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.black }}>
      <View style={styles.mapArea}>
        <View style={styles.roadH} />
        <View style={styles.roadV} />
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.carIcon}>🚗</Text>
        <View style={styles.pinYou}>
          <View style={styles.pinPulse} />
          <View style={styles.pinDot} />
        </View>
      </View>

      <View style={styles.sheet}>
        <View style={styles.sheetHandle} />
        <View style={styles.typeTag}>
          <Text style={styles.typeTagText}>{meta.icon} {meta.label}</Text>
        </View>
        <Text style={styles.title}>Where are you?</Text>
        <Text style={styles.subtitle}>Your location is detected automatically</Text>

        <View style={styles.locationRow}>
          <View style={styles.locDot} />
          <View style={{ flex: 1 }}>
            <Text style={styles.locLabel}>Your location</Text>
            <Text style={styles.locValue}>Lekki Phase 1, Lagos</Text>
          </View>
          <Text style={styles.editIcon}>✎</Text>
        </View>

        <View style={styles.descInput}>
          <Text style={styles.descLabel}>Describe the issue (optional)</Text>
          <TextInput
            value={issue}
            onChangeText={setIssue}
            placeholder="e.g. flat tyre, front right..."
            placeholderTextColor="#444"
            style={styles.descTextInput}
          />
        </View>

        <TouchableOpacity
          onPress={findProvider}
          style={[styles.cta, isLoading && { opacity: 0.7 }]}
          activeOpacity={0.85}
          disabled={isLoading}
        >
          {isLoading
            ? <ActivityIndicator color={colors.black} />
            : <Text style={styles.ctaText}>Find {meta.label} Now {meta.icon}</Text>
          }
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapArea: { height: 320, backgroundColor: '#0d1a0d', position: 'relative', overflow: 'hidden' },
  roadH: { position: 'absolute', top: '50%', left: 0, right: 0, height: 8, backgroundColor: 'rgba(255,255,255,0.08)' },
  roadV: { position: 'absolute', left: '40%', top: 0, bottom: 0, width: 8, backgroundColor: 'rgba(255,255,255,0.08)' },
  backBtn: { position: 'absolute', top: 50, left: 20, width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 8, elevation: 6, zIndex: 5 },
  backArrow: { fontSize: 20, fontFamily: font.bold, color: colors.textDark },
  carIcon: { position: 'absolute', bottom: 100, left: '50%', marginLeft: -15, fontSize: 30 },
  pinYou: { position: 'absolute', bottom: 50, left: '50%', marginLeft: -9, alignItems: 'center', justifyContent: 'center' },
  pinPulse: { position: 'absolute', width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: 'rgba(0,200,83,0.4)' },
  pinDot: { width: 18, height: 18, borderRadius: 9, backgroundColor: colors.green, borderWidth: 3, borderColor: '#fff' },
  sheet: { flex: 1, backgroundColor: '#1A1A1A', borderTopLeftRadius: 28, borderTopRightRadius: 28, marginTop: -28, padding: 20 },
  sheetHandle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#333', alignSelf: 'center', marginBottom: 20 },
  typeTag: { alignSelf: 'flex-start', backgroundColor: 'rgba(0,200,83,0.15)', borderWidth: 1, borderColor: 'rgba(0,200,83,0.3)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5, marginBottom: 14 },
  typeTagText: { fontSize: 12, fontFamily: font.bold, color: colors.green },
  title: { fontSize: 22, fontFamily: font.extrabold, color: '#fff', letterSpacing: -0.5, marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#999', fontFamily: font.medium, marginBottom: 20 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#222', borderRadius: 14, padding: 14, marginBottom: 12 },
  locDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.green },
  locLabel: { fontSize: 11, color: '#999', fontFamily: font.medium },
  locValue: { fontSize: 14, color: '#fff', fontFamily: font.semibold, marginTop: 2 },
  editIcon: { fontSize: 14, color: '#555' },
  descInput: { backgroundColor: '#222', borderRadius: 14, padding: 14, marginBottom: 20 },
  descLabel: { fontSize: 11, color: '#999', fontFamily: font.medium, marginBottom: 6 },
  descTextInput: { fontSize: 14, color: '#fff', fontFamily: font.medium, padding: 0 },
  cta: { backgroundColor: colors.green, borderRadius: 14, paddingVertical: 18, alignItems: 'center' },
  ctaText: { color: colors.black, fontSize: 16, fontFamily: font.extrabold },
});