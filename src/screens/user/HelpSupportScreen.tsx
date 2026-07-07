import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FAQS } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

export default function HelpSupportScreen() {
  const navigation = useNavigation<any>();
  const [openId, setOpenId] = useState<string | null>('f1');

  return (
    <View style={{ flex: 1, backgroundColor: colors.bgLight }}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.topTitle}>Help & Support</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.sectionLabel}>FREQUENTLY ASKED QUESTIONS</Text>

        {FAQS.map((faq) => {
          const open = openId === faq.id;
          return (
            <TouchableOpacity
              key={faq.id}
              style={styles.faqCard}
              onPress={() => setOpenId(open ? null : faq.id)}
              activeOpacity={0.8}
            >
              <View style={styles.faqHeader}>
                <Text style={styles.faqQ}>{faq.question}</Text>
                <Text style={styles.faqArrow}>{open ? '▲' : '▼'}</Text>
              </View>
              {open && <Text style={styles.faqA}>{faq.answer}</Text>}
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity style={styles.chatBtn} activeOpacity={0.85}>
          <Text style={styles.chatText}>💬  Chat with Support</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.callBtn} activeOpacity={0.8}>
          <Text style={styles.callText}>📞  Call Support</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#fff', paddingTop: 54, paddingBottom: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  backBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.bgLight, alignItems: 'center', justifyContent: 'center' },
  backArrow: { fontSize: 20, fontFamily: font.bold, color: colors.textDark, marginTop: -2 },
  topTitle: { fontSize: 16, fontFamily: font.extrabold, color: colors.textDark },
  sectionLabel: { fontSize: 12, fontFamily: font.bold, color: '#999', letterSpacing: 0.5, marginBottom: 10 },
  faqCard: { backgroundColor: '#fff', borderRadius: 16, borderWidth: 1, borderColor: 'rgba(0,0,0,0.06)', padding: 14, marginBottom: 8 },
  faqHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  faqQ: { flex: 1, fontSize: 13, fontFamily: font.semibold, color: colors.textDark },
  faqArrow: { fontSize: 12, color: '#ccc' },
  faqA: { fontSize: 12, color: '#999', marginTop: 10, lineHeight: 18, fontFamily: font.medium },
  chatBtn: { backgroundColor: colors.green, borderRadius: 14, paddingVertical: 13, alignItems: 'center', marginTop: 18 },
  chatText: { color: colors.black, fontSize: 13, fontFamily: font.extrabold },
  callBtn: { borderWidth: 1.5, borderColor: colors.green, borderRadius: 14, paddingVertical: 13, alignItems: 'center', marginTop: 10, backgroundColor: 'rgba(0,200,83,0.05)' },
  callText: { color: colors.green, fontSize: 13, fontFamily: font.bold },
});
