import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NOTIFICATIONS } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

const BG_MAP: Record<string, string> = {
  green: 'rgba(0,200,83,0.1)',
  amber: 'rgba(255,149,0,0.1)',
};

export default function NotificationsScreen() {
  const navigation = useNavigation<any>();

  return (
    <View style={{ flex: 1, backgroundColor: colors.bgLight }}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.topTitle}>Notifications</Text>
        <Text style={styles.markAll}>Mark all read</Text>
      </View>

      <FlatList
        data={NOTIFICATIONS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.row, item.unread && styles.rowUnread]}>
            <View style={[styles.icon, { backgroundColor: BG_MAP[item.bg] ?? 'rgba(0,200,83,0.08)' }]}>
              <Text style={{ fontSize: 17 }}>{item.icon}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.title, item.unread && { fontFamily: font.bold }]}>{item.title}</Text>
              <Text style={styles.body}>{item.body}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
            {item.unread && <View style={styles.dot} />}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#fff', paddingTop: 54, paddingBottom: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  backBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.bgLight, alignItems: 'center', justifyContent: 'center' },
  backArrow: { fontSize: 20, fontFamily: font.bold, color: colors.textDark, marginTop: -2 },
  topTitle: { flex: 1, fontSize: 16, fontFamily: font.extrabold, color: colors.textDark },
  markAll: { fontSize: 12, color: colors.green, fontFamily: font.bold },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 14, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)', backgroundColor: '#fff' },
  rowUnread: { backgroundColor: 'rgba(0,200,83,0.03)' },
  icon: { width: 42, height: 42, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 13, fontFamily: font.semibold, color: colors.textDark },
  body: { fontSize: 11, color: '#999', marginTop: 2, lineHeight: 16, fontFamily: font.medium },
  time: { fontSize: 10, color: '#bbb', marginTop: 3, fontFamily: font.medium },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.green, marginTop: 5 },
});
