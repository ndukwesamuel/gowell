// import React, { useState } from 'react';
// import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
// import { JOB_HISTORY, SERVICE_META } from '../../utils/dummyData';
// import { colors, font } from '../../utils/theme';

// const TABS = ['All', 'This Week', 'This Month'];

// export default function JobHistoryScreen() {
//   const [tab, setTab] = useState('All');

//   return (
//     <View style={{ flex: 1, backgroundColor: colors.bgLight }}>
//       <View style={styles.topBar}>
//         <Text style={styles.topTitle}>My Jobs</Text>
//       </View>

//       <View style={styles.tabRow}>
//         {TABS.map((t) => (
//           <TouchableOpacity key={t} onPress={() => setTab(t)} style={styles.tabItem}>
//             <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>{t}</Text>
//             {tab === t && <View style={styles.tabUnderline} />}
//           </TouchableOpacity>
//         ))}
//       </View>

//       <FlatList
//         data={JOB_HISTORY}
//         keyExtractor={(item) => item.id}
//         contentContainerStyle={{ padding: 14 }}
//         renderItem={({ item }) => {
//           const meta = SERVICE_META[item.serviceType];
//           return (
//             <View style={styles.card}>
//               <View style={styles.cardTop}>
//                 <View style={styles.row}>
//                   <View style={styles.avatar}><Text style={styles.avatarText}>{item.initials}</Text></View>
//                   <View>
//                     <Text style={styles.providerName}>{item.providerName}</Text>
//                     <Text style={styles.time}>{item.date}, {item.time}</Text>
//                   </View>
//                 </View>
//                 <Text style={[styles.cost, item.status === 'cancelled' && { color: colors.error }]}>
//                   {item.status === 'cancelled' ? 'Cancelled' : `₦${item.cost.toLocaleString()}`}
//                 </Text>
//               </View>
//               <View style={styles.routeRow}>
//                 <Text style={styles.locationText}>{item.location}</Text>
//                 <View style={styles.badge}><Text style={styles.badgeText}>{meta.icon} {meta.label}</Text></View>
//               </View>
//             </View>
//           );
//         }}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   topBar: { backgroundColor: '#fff', paddingTop: 54, paddingBottom: 14, paddingHorizontal: 18, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
//   topTitle: { fontSize: 18, fontFamily: font.extrabold, color: colors.textDark },
//   tabRow: { flexDirection: 'row', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
//   tabItem: { flex: 1, alignItems: 'center', paddingVertical: 12 },
//   tabText: { fontSize: 12, color: '#999', fontFamily: font.semibold },
//   tabTextActive: { color: colors.green, fontFamily: font.bold },
//   tabUnderline: { height: 2.5, backgroundColor: colors.green, width: '60%', marginTop: 6, borderRadius: 2 },
//   card: { backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 10 },
//   cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
//   row: { flexDirection: 'row', alignItems: 'center', gap: 9 },
//   avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.black, alignItems: 'center', justifyContent: 'center' },
//   avatarText: { color: '#fff', fontSize: 12, fontFamily: font.extrabold },
//   providerName: { fontSize: 13, fontFamily: font.bold, color: colors.textDark },
//   time: { fontSize: 11, color: '#999', fontFamily: font.medium },
//   cost: { fontSize: 16, fontFamily: font.extrabold, color: colors.green },
//   routeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingLeft: 45 },
//   locationText: { fontSize: 12, color: '#999', fontFamily: font.medium },
//   badge: { backgroundColor: 'rgba(0,200,83,0.1)', borderRadius: 20, paddingHorizontal: 9, paddingVertical: 3 },
//   badgeText: { fontSize: 10, color: colors.greenDark, fontFamily: font.bold },
// });



import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useAuthStore } from '../../store/authStore';
import { useRequestStore } from '../../store/requestStore';
import { SERVICE_META } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

const TABS = ['All', 'Completed', 'Cancelled'];

export default function JobHistoryScreen() {
  const token           = useAuthStore((s) => s.token);
  const fetchMyRequests = useRequestStore((s) => s.fetchMyRequests);
  const isLoading       = useRequestStore((s) => s.isLoading);

  const [tab,      setTab]      = useState('All');
  const [requests, setRequests] = useState<any[]>([]);

  useEffect(() => {
    const load = async () => {
      if (!token) return;
      const data = await fetchMyRequests(token);
      setRequests(data);
    };
    load();
  }, [token]);

  const filtered = requests.filter((r) => {
    if (tab === 'All')       return true;
    if (tab === 'Completed') return r.status === 'completed';
    if (tab === 'Cancelled') return r.status === 'cancelled';
    return true;
  });

  return (
    <View style={{ flex: 1, backgroundColor: colors.bgLight }}>
      <View style={styles.topBar}>
        <Text style={styles.topTitle}>My Jobs</Text>
      </View>

      <View style={styles.tabRow}>
        {TABS.map((t) => (
          <TouchableOpacity key={t} onPress={() => setTab(t)} style={styles.tabItem}>
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>{t}</Text>
            {tab === t && <View style={styles.tabUnderline} />}
          </TouchableOpacity>
        ))}
      </View>

      {isLoading ? (
        <View style={styles.loading}>
          <ActivityIndicator color={colors.green} size="large" />
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item._id}
          contentContainerStyle={{ padding: 14 }}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>No jobs yet</Text>
            </View>
          }
          renderItem={({ item }) => {
            const meta     = SERVICE_META[item.serviceType as keyof typeof SERVICE_META];
            const provider = item.providerId;
            return (
              <View style={styles.card}>
                <View style={styles.cardTop}>
                  <View style={styles.row}>
                    <View style={styles.avatar}>
                      <Text style={styles.avatarText}>
                        {provider?.businessName?.charAt(0) ?? '?'}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.providerName}>
                        {provider?.businessName ?? 'Unassigned'}
                      </Text>
                      <Text style={styles.time}>
                        {new Date(item.createdAt).toLocaleDateString('en-NG', {
                          day: '2-digit', month: 'short', year: 'numeric',
                        })}
                      </Text>
                    </View>
                  </View>
                  <Text style={[styles.cost, item.status === 'cancelled' && { color: colors.error }]}>
                    {item.status === 'cancelled'
                      ? 'Cancelled'
                      : item.finalCost
                        ? `₦${item.finalCost.toLocaleString()}`
                        : item.status}
                  </Text>
                </View>
                <View style={styles.routeRow}>
                  <Text style={styles.locationText}>{item.location?.address ?? '—'}</Text>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{meta?.icon} {meta?.label ?? item.serviceType}</Text>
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
  topBar: { backgroundColor: '#fff', paddingTop: 54, paddingBottom: 14, paddingHorizontal: 18, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  topTitle: { fontSize: 18, fontFamily: font.extrabold, color: colors.textDark },
  tabRow: { flexDirection: 'row', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  tabItem: { flex: 1, alignItems: 'center', paddingVertical: 12 },
  tabText: { fontSize: 12, color: '#999', fontFamily: font.semibold },
  tabTextActive: { color: colors.green, fontFamily: font.bold },
  tabUnderline: { height: 2.5, backgroundColor: colors.green, width: '60%', marginTop: 6, borderRadius: 2 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  empty: { flex: 1, alignItems: 'center', paddingTop: 60 },
  emptyText: { fontSize: 14, color: '#999', fontFamily: font.medium },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 10 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.black, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 12, fontFamily: font.extrabold },
  providerName: { fontSize: 13, fontFamily: font.bold, color: colors.textDark },
  time: { fontSize: 11, color: '#999', fontFamily: font.medium },
  cost: { fontSize: 16, fontFamily: font.extrabold, color: colors.green },
  routeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingLeft: 45 },
  locationText: { fontSize: 12, color: '#999', fontFamily: font.medium },
  badge: { backgroundColor: 'rgba(0,200,83,0.1)', borderRadius: 20, paddingHorizontal: 9, paddingVertical: 3 },
  badgeText: { fontSize: 10, color: colors.greenDark, fontFamily: font.bold },
});