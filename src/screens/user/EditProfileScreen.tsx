import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { colors, font } from '../../utils/theme';

export default function EditProfileScreen() {
  const navigation = useNavigation<any>();
  const user = useAuthStore((s) => s.user);
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [phone] = useState(user?.phone ?? '');

  return (
    <View style={{ flex: 1, backgroundColor: colors.bgLight }}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.topTitle}>Edit Profile</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 22 }}>
        <View style={styles.avatarWrap}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{user?.initials ?? 'E'}</Text></View>
          <View style={styles.cameraBadge}><Text style={{ fontSize: 11 }}>📷</Text></View>
        </View>
        <Text style={styles.changePhoto}>Change Photo</Text>

        <Text style={styles.label}>FULL NAME</Text>
        <View style={styles.inputWrap}>
          <Text style={styles.inputIcon}>👤</Text>
          <TextInput value={name} onChangeText={setName} style={styles.input} />
        </View>

        <Text style={styles.label}>EMAIL ADDRESS</Text>
        <View style={styles.inputWrap}>
          <Text style={styles.inputIcon}>📧</Text>
          <TextInput value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" />
        </View>

        <Text style={styles.label}>PHONE NUMBER</Text>
        <View style={[styles.inputWrap, { opacity: 0.6 }]}>
          <Text style={styles.inputIcon}>📱</Text>
          <TextInput value={phone} editable={false} style={styles.input} />
        </View>

        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.saveBtn} activeOpacity={0.85}>
          <Text style={styles.saveText}>Save Changes</Text>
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
  avatarWrap: { alignSelf: 'center', position: 'relative' },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.black, fontSize: 24, fontFamily: font.extrabold },
  cameraBadge: { position: 'absolute', bottom: 0, right: 0, width: 22, height: 22, borderRadius: 11, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#fff' },
  changePhoto: { textAlign: 'center', fontSize: 12, color: colors.green, fontFamily: font.semibold, marginTop: 8, marginBottom: 20 },
  label: { fontSize: 11, fontFamily: font.bold, color: '#999', letterSpacing: 0.5, marginBottom: 6 },
  inputWrap: { backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 14, borderWidth: 1.5, borderColor: 'rgba(0,0,0,0.06)' },
  inputIcon: { fontSize: 15 },
  input: { flex: 1, fontSize: 13, fontFamily: font.medium, color: colors.textDark },
  saveBtn: { backgroundColor: colors.green, borderRadius: 16, paddingVertical: 15, alignItems: 'center', marginTop: 8 },
  saveText: { color: colors.black, fontSize: 14, fontFamily: font.extrabold },
});
