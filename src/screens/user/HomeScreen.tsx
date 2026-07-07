// import React from 'react';
// import {
//   View, Text, StyleSheet, TouchableOpacity,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { useAuthStore } from '../../store/authStore';
// import { useRequestStore } from '../../store/requestStore';
// import { NEARBY_PROVIDERS, SERVICE_META, ServiceType } from '../../utils/dummyData';
// import { colors, font } from '../../utils/theme';

// const SERVICES: ServiceType[] = ['mechanic', 'vulcanizer', 'tow'];

// export default function HomeScreen() {
//   const navigation = useNavigation<any>();
//   const user = useAuthStore((s) => s.user);
//   const setServiceType = useRequestStore((s) => s.setServiceType);

//   const selectService = (type: ServiceType) => {
//     setServiceType(type);
//     navigation.navigate('RequestHelp');
//   };

//   return (
//     <View style={{ flex: 1, backgroundColor: '#fff' }}>
//       {/* Fake map area */}
//       <View style={styles.mapArea}>
//         <View style={styles.road1} />
//         <View style={styles.road2} />
//         <View style={styles.roadV1} />
//         <View style={styles.roadV2} />

//         <View style={styles.pinYou}>
//           <View style={styles.pinPulse} />
//           <View style={styles.pinDot} />
//         </View>

//         <View style={styles.greetingBubble}>
//           <Text style={styles.greetingText}>Good morning</Text>
//           <Text style={styles.greetingName}>{user?.firstName ?? 'there'} 👋</Text>
//         </View>

//         <TouchableOpacity style={styles.sosFab} activeOpacity={0.8}>
//           <Text style={styles.sosText}>SOS</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Bottom sheet */}
//       <View style={styles.sheet}>
//         <View style={styles.sheetHandle} />
//         <Text style={styles.sheetTitle}>Need help?</Text>
//         <Text style={styles.sheetSub}>Choose the help you need right now</Text>

//         <View style={styles.serviceRow}>
//           {SERVICES.map((type) => (
//             <TouchableOpacity
//               key={type}
//               style={styles.serviceBtn}
//               onPress={() => selectService(type)}
//               activeOpacity={0.8}
//             >
//               <Text style={styles.serviceIcon}>{SERVICE_META[type].icon}</Text>
//               <Text style={styles.serviceLabel}>{SERVICE_META[type].label}</Text>
//             </TouchableOpacity>
//           ))}
//         </View>

//         <View style={styles.nearbyHeader}>
//           <Text style={styles.nearbyTitle}>Nearby providers</Text>
//           <Text style={styles.nearbyCount}>{NEARBY_PROVIDERS.length} online</Text>
//         </View>

//         {NEARBY_PROVIDERS.slice(0, 2).map((p) => (
//           <View key={p.id} style={styles.providerChip}>
//             <View style={styles.providerAvatar}>
//               <Text style={{ fontSize: 16 }}>{SERVICE_META[p.serviceType].icon}</Text>
//             </View>
//             <View style={{ flex: 1 }}>
//               <Text style={styles.providerName}>{p.name}</Text>
//               <Text style={styles.providerMeta}>⭐ {p.rating} · {SERVICE_META[p.serviceType].label} · Verified</Text>
//             </View>
//             <Text style={styles.providerDist}>{p.distanceKm}km</Text>
//           </View>
//         ))}
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   mapArea: {
//     flex: 1, backgroundColor: '#1a2a1a', position: 'relative', overflow: 'hidden',
//   },
//   road1: { position: 'absolute', top: '40%', left: 0, right: 0, height: 8, backgroundColor: 'rgba(255,255,255,0.08)' },
//   road2: { position: 'absolute', top: '65%', left: 0, right: 0, height: 8, backgroundColor: 'rgba(255,255,255,0.08)' },
//   roadV1: { position: 'absolute', left: '30%', top: 0, bottom: 0, width: 8, backgroundColor: 'rgba(255,255,255,0.08)' },
//   roadV2: { position: 'absolute', left: '70%', top: 0, bottom: 0, width: 8, backgroundColor: 'rgba(255,255,255,0.08)' },
//   pinYou: {
//     position: 'absolute', bottom: '30%', left: '50%', marginLeft: -9,
//     alignItems: 'center', justifyContent: 'center',
//   },
//   pinPulse: {
//     position: 'absolute', width: 40, height: 40, borderRadius: 20,
//     borderWidth: 2, borderColor: 'rgba(0,200,83,0.4)',
//   },
//   pinDot: {
//     width: 18, height: 18, borderRadius: 9, backgroundColor: colors.green,
//     borderWidth: 3, borderColor: '#fff',
//     shadowColor: colors.green, shadowOpacity: 0.6, shadowRadius: 12, shadowOffset: { width: 0, height: 0 },
//   },
//   greetingBubble: {
//     position: 'absolute', top: 50, left: 20,
//   },
//   greetingText: { fontSize: 12, color: 'rgba(255,255,255,0.6)', fontFamily: font.medium },
//   greetingName: { fontSize: 20, fontFamily: font.extrabold, color: '#fff', marginTop: 2 },
//   sosFab: {
//     position: 'absolute', bottom: 16, right: 16, backgroundColor: colors.error,
//     borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8,
//     shadowColor: colors.error, shadowOpacity: 0.4, shadowRadius: 16, shadowOffset: { width: 0, height: 4 }, elevation: 8,
//   },
//   sosText: { color: '#fff', fontSize: 12, fontFamily: font.extrabold, letterSpacing: 1 },
//   sheet: {
//     backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28,
//     marginTop: -28, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16,
//     shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 24, shadowOffset: { width: 0, height: -4 },
//   },
//   sheetHandle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#E5E5E5', alignSelf: 'center', marginBottom: 16 },
//   sheetTitle: { fontSize: 18, fontFamily: font.extrabold, color: colors.textDark, marginBottom: 2 },
//   sheetSub: { fontSize: 13, color: '#999', fontFamily: font.medium, marginBottom: 16 },
//   serviceRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
//   serviceBtn: {
//     flex: 1, backgroundColor: colors.black, borderRadius: 16, paddingVertical: 16,
//     alignItems: 'center', gap: 8,
//   },
//   serviceIcon: { fontSize: 24 },
//   serviceLabel: { fontSize: 11, fontFamily: font.bold, color: '#fff', textAlign: 'center' },
//   nearbyHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
//   nearbyTitle: { fontSize: 14, fontFamily: font.bold, color: colors.textDark },
//   nearbyCount: { fontSize: 12, fontFamily: font.semibold, color: colors.green },
//   providerChip: {
//     flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10,
//     backgroundColor: colors.bgLight, borderRadius: 12, marginBottom: 8,
//   },
//   providerAvatar: {
//     width: 36, height: 36, borderRadius: 18, backgroundColor: '#222',
//     alignItems: 'center', justifyContent: 'center',
//   },
//   providerName: { fontSize: 13, fontFamily: font.semibold, color: colors.textDark },
//   providerMeta: { fontSize: 11, color: '#999', marginTop: 1, fontFamily: font.medium },
//   providerDist: { fontSize: 12, fontFamily: font.bold, color: colors.green },
// });


import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { useRequestStore, ServiceType } from '../../store/requestStore';
import { apiCall } from '../../utils/api';
import { SERVICE_META } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

const SERVICES: ServiceType[] = ['mechanic', 'vulcanizer', 'tow'];

export default function HomeScreen() {
  const navigation    = useNavigation<any>();
  const user          = useAuthStore((s) => s.user);
  const token         = useAuthStore((s) => s.token);
  const setServiceType = useRequestStore((s) => s.setServiceType);

  const [providers, setProviders]   = useState<any[]>([]);
  const [loadingProviders, setLoadingProviders] = useState(false);

  // Fetch nearby providers on mount — using Lagos default coords
  useEffect(() => {
    const fetchNearby = async () => {
      if (!token) return;
      setLoadingProviders(true);
      try {
        const response = await apiCall(
          '/providers/nearby?longitude=3.4170&latitude=6.4385&radius=10000',
          { method: 'GET', token }
        );
        setProviders(response.data.providers ?? []);
      } catch (_) {
        setProviders([]);
      } finally {
        setLoadingProviders(false);
      }
    };
    fetchNearby();
  }, [token]);

  const selectService = (type: ServiceType) => {
    setServiceType(type);
    navigation.navigate('RequestHelp');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* Fake map area */}
      <View style={styles.mapArea}>
        <View style={styles.road1} />
        <View style={styles.road2} />
        <View style={styles.roadV1} />
        <View style={styles.roadV2} />

        <View style={styles.pinYou}>
          <View style={styles.pinPulse} />
          <View style={styles.pinDot} />
        </View>

        <View style={styles.greetingBubble}>
          <Text style={styles.greetingText}>Good morning</Text>
          <Text style={styles.greetingName}>{user?.firstName ?? 'there'} 👋</Text>
        </View>

        <TouchableOpacity style={styles.sosFab} activeOpacity={0.8}>
          <Text style={styles.sosText}>SOS</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom sheet */}
      <View style={styles.sheet}>
        <View style={styles.sheetHandle} />
        <Text style={styles.sheetTitle}>Need help?</Text>
        <Text style={styles.sheetSub}>Choose the help you need right now</Text>

        <View style={styles.serviceRow}>
          {SERVICES.map((type) => (
            <TouchableOpacity
              key={type}
              style={styles.serviceBtn}
              onPress={() => selectService(type)}
              activeOpacity={0.8}
            >
              <Text style={styles.serviceIcon}>{SERVICE_META[type].icon}</Text>
              <Text style={styles.serviceLabel}>{SERVICE_META[type].label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.nearbyHeader}>
          <Text style={styles.nearbyTitle}>Nearby providers</Text>
          {loadingProviders
            ? <ActivityIndicator size="small" color={colors.green} />
            : <Text style={styles.nearbyCount}>{providers.length} online</Text>
          }
        </View>

        {providers.slice(0, 2).map((p) => {
          const meta = SERVICE_META[p.serviceType as ServiceType];
          const user = p.userId;
          return (
            <View key={p._id} style={styles.providerChip}>
              <View style={styles.providerAvatar}>
                <Text style={{ fontSize: 16 }}>{meta?.icon ?? '🔧'}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.providerName}>{p.businessName}</Text>
                <Text style={styles.providerMeta}>
                  ⭐ {p.rating} · {meta?.label ?? p.serviceType} · {p.isVerified ? 'Verified' : 'Unverified'}
                </Text>
              </View>
              <Text style={styles.providerDist}>{p.status}</Text>
            </View>
          );
        })}

        {providers.length === 0 && !loadingProviders && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No providers online nearby right now</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapArea: { flex: 1, backgroundColor: '#1a2a1a', position: 'relative', overflow: 'hidden' },
  road1: { position: 'absolute', top: '40%', left: 0, right: 0, height: 8, backgroundColor: 'rgba(255,255,255,0.08)' },
  road2: { position: 'absolute', top: '65%', left: 0, right: 0, height: 8, backgroundColor: 'rgba(255,255,255,0.08)' },
  roadV1: { position: 'absolute', left: '30%', top: 0, bottom: 0, width: 8, backgroundColor: 'rgba(255,255,255,0.08)' },
  roadV2: { position: 'absolute', left: '70%', top: 0, bottom: 0, width: 8, backgroundColor: 'rgba(255,255,255,0.08)' },
  pinYou: { position: 'absolute', bottom: '30%', left: '50%', marginLeft: -9, alignItems: 'center', justifyContent: 'center' },
  pinPulse: { position: 'absolute', width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: 'rgba(0,200,83,0.4)' },
  pinDot: { width: 18, height: 18, borderRadius: 9, backgroundColor: colors.green, borderWidth: 3, borderColor: '#fff', shadowColor: colors.green, shadowOpacity: 0.6, shadowRadius: 12, shadowOffset: { width: 0, height: 0 } },
  greetingBubble: { position: 'absolute', top: 50, left: 20 },
  greetingText: { fontSize: 12, color: 'rgba(255,255,255,0.6)', fontFamily: font.medium },
  greetingName: { fontSize: 20, fontFamily: font.extrabold, color: '#fff', marginTop: 2 },
  sosFab: { position: 'absolute', bottom: 16, right: 16, backgroundColor: colors.error, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8, shadowColor: colors.error, shadowOpacity: 0.4, shadowRadius: 16, shadowOffset: { width: 0, height: 4 }, elevation: 8 },
  sosText: { color: '#fff', fontSize: 12, fontFamily: font.extrabold, letterSpacing: 1 },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28, marginTop: -28, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 24, shadowOffset: { width: 0, height: -4 } },
  sheetHandle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#E5E5E5', alignSelf: 'center', marginBottom: 16 },
  sheetTitle: { fontSize: 18, fontFamily: font.extrabold, color: colors.textDark, marginBottom: 2 },
  sheetSub: { fontSize: 13, color: '#999', fontFamily: font.medium, marginBottom: 16 },
  serviceRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  serviceBtn: { flex: 1, backgroundColor: colors.black, borderRadius: 16, paddingVertical: 16, alignItems: 'center', gap: 8 },
  serviceIcon: { fontSize: 24 },
  serviceLabel: { fontSize: 11, fontFamily: font.bold, color: '#fff', textAlign: 'center' },
  nearbyHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  nearbyTitle: { fontSize: 14, fontFamily: font.bold, color: colors.textDark },
  nearbyCount: { fontSize: 12, fontFamily: font.semibold, color: colors.green },
  providerChip: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, backgroundColor: colors.bgLight, borderRadius: 12, marginBottom: 8 },
  providerAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#222', alignItems: 'center', justifyContent: 'center' },
  providerName: { fontSize: 13, fontFamily: font.semibold, color: colors.textDark },
  providerMeta: { fontSize: 11, color: '#999', marginTop: 1, fontFamily: font.medium },
  providerDist: { fontSize: 11, fontFamily: font.bold, color: colors.green, textTransform: 'capitalize' },
  emptyState: { paddingVertical: 12, alignItems: 'center' },
  emptyText: { fontSize: 12, color: '#999', fontFamily: font.medium },
});