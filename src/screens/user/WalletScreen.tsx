import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useWalletStore } from '../../store/walletStore';
import { colors, font } from '../../utils/theme';

export default function WalletScreen() {
  const navigation = useNavigation<any>();
  const balance = useWalletStore((s) => s.balance);
  const transactions = useWalletStore((s) => s.transactions);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bgLight }}>
      <View style={styles.hero}>
        <Text style={styles.balanceLabel}>GoWell Wallet</Text>
        <Text style={styles.balanceValue}>₦{balance.toLocaleString()}</Text>
      </View>

      <View style={styles.surface}>
        <View style={styles.actionsRow}>
          <TouchableOpacity onPress={() => navigation.navigate('AddMoney')} style={styles.addBtn} activeOpacity={0.85}>
            <Text style={styles.addBtnText}>+ Add Money</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.withdrawBtn} activeOpacity={0.8}>
            <Text style={styles.withdrawBtnText}>Withdraw</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionLabel}>RECENT TRANSACTIONS</Text>

        <FlatList
          data={transactions}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={styles.txRow}>
              <View style={[styles.txIcon, { backgroundColor: item.type === 'credit' ? 'rgba(0,200,83,0.08)' : 'rgba(255,59,48,0.08)' }]}>
                <Text style={{ fontSize: 16 }}>{item.icon}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.txLabel}>{item.label}</Text>
                <Text style={styles.txDate}>{item.date}</Text>
              </View>
              <Text style={[styles.txAmount, { color: item.type === 'credit' ? colors.green : colors.error }]}>
                {item.type === 'credit' ? '+' : '-'} ₦{item.amount.toLocaleString()}
              </Text>
            </View>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.black, paddingTop: 54, paddingBottom: 38, paddingHorizontal: 18 },
  balanceLabel: { fontSize: 12, color: '#999', fontFamily: font.semibold, marginBottom: 4 },
  balanceValue: { fontSize: 36, fontFamily: font.extrabold, color: '#fff', letterSpacing: -1 },
  surface: { flex: 1, backgroundColor: '#fff', marginTop: -20, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 18 },
  actionsRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  addBtn: { flex: 1, backgroundColor: colors.green, borderRadius: 14, paddingVertical: 13, alignItems: 'center' },
  addBtnText: { color: colors.black, fontSize: 13, fontFamily: font.extrabold },
  withdrawBtn: { flex: 1, borderWidth: 1.5, borderColor: colors.green, borderRadius: 14, paddingVertical: 13, alignItems: 'center', backgroundColor: 'rgba(0,200,83,0.05)' },
  withdrawBtnText: { color: colors.green, fontSize: 13, fontFamily: font.bold },
  sectionLabel: { fontSize: 12, fontFamily: font.bold, color: '#999', letterSpacing: 0.5, marginBottom: 10 },
  txRow: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  txIcon: { width: 38, height: 38, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  txLabel: { fontSize: 13, fontFamily: font.semibold, color: colors.textDark },
  txDate: { fontSize: 11, color: '#999', marginTop: 1, fontFamily: font.medium },
  txAmount: { fontSize: 13, fontFamily: font.extrabold },
});
