import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { useProviderStore } from '../../store/providerStore';
import { SERVICE_META } from '../../utils/dummyData';
import { colors, font, radius } from '../../utils/theme';

type ServiceType = 'mechanic' | 'vulcanizer' | 'tow';

export default function ProviderSignUpScreen() {
  const navigation      = useNavigation<any>();
  const { register, isLoading: authLoading } = useAuthStore();
  const { registerProvider, isLoading: provLoading } = useProviderStore();

  const [firstName,    setFirstName]    = useState('');
  const [lastName,     setLastName]     = useState('');
  const [phone,        setPhone]        = useState('');
  const [email,        setEmail]        = useState('');
  const [password,     setPassword]     = useState('');
  const [businessName, setBusinessName] = useState('');
  const [serviceType,  setServiceType]  = useState<ServiceType>('mechanic');

  const isLoading = authLoading || provLoading;

  const handleSubmit = async () => {
    if (!firstName || !lastName || !phone || !email || !password || !businessName) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    try {
      // Step 1: Register user account
      await register({ firstName, lastName, email, phoneNumber: phone, password });
      // Step 2: Navigate to OTP — provider profile created after verification + login
      Alert.alert(
        'Account Created!',
        'Please verify your email. After logging in, your provider profile will be set up.',
        [{ text: 'OK', onPress: () => navigation.navigate('OTP', { email, businessName, serviceType, isProvider: true }) }]
      );
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const Field = ({ icon, value, onChangeText, placeholder, secure, keyboard }: any) => (
    <View style={styles.inputWrap}>
      <Text style={styles.inputIcon}>{icon}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textHint}
        secureTextEntry={secure}
        keyboardType={keyboard ?? 'default'}
        autoCapitalize={secure || keyboard === 'email-address' ? 'none' : 'words'}
        style={styles.input}
      />
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.black }}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Become a Provider</Text>
        <Text style={styles.heroSubtitle}>Join verified providers across Lagos</Text>
      </View>

      <ScrollView style={styles.surface} contentContainerStyle={{ padding: 18, paddingTop: 24 }}>
        <Text style={styles.sectionLabel}>SERVICE TYPE</Text>
        <View style={styles.serviceRow}>
          {(Object.keys(SERVICE_META) as ServiceType[]).map((type) => {
            const sel = serviceType === type;
            return (
              <TouchableOpacity
                key={type}
                onPress={() => setServiceType(type)}
                style={[styles.serviceBox, sel && styles.serviceBoxSel]}
                activeOpacity={0.8}
              >
                <Text style={{ fontSize: 22 }}>{SERVICE_META[type].icon}</Text>
                <Text style={[styles.serviceLabel, sel && styles.serviceLabelSel]}>{SERVICE_META[type].label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.sectionLabel}>BUSINESS INFO</Text>
        <Field icon="🔧" value={businessName} onChangeText={setBusinessName} placeholder="Business Name" />

        <Text style={styles.sectionLabel}>PERSONAL INFO</Text>
        <Field icon="👤" value={firstName}    onChangeText={setFirstName}    placeholder="First Name" />
        <Field icon="👤" value={lastName}     onChangeText={setLastName}     placeholder="Last Name" />
        <Field icon="📱" value={phone}        onChangeText={setPhone}        placeholder="Phone e.g. +2348012345678" keyboard="phone-pad" />
        <Field icon="📧" value={email}        onChangeText={setEmail}        placeholder="Email Address" keyboard="email-address" />
        <Field icon="🔒" value={password}     onChangeText={setPassword}     placeholder="Password" secure />

        <TouchableOpacity
          onPress={handleSubmit}
          activeOpacity={0.85}
          style={[styles.submitBtn, isLoading && { opacity: 0.7 }]}
          disabled={isLoading}
        >
          {isLoading
            ? <ActivityIndicator color={colors.black} />
            : <Text style={styles.submitText}>Create Provider Account</Text>
          }
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')} style={{ marginTop: 14, alignItems: 'center' }}>
          <Text style={{ fontSize: 12, color: '#777', fontFamily: font.medium }}>
            Already have an account? <Text style={{ color: colors.amber, fontFamily: font.bold }}>Log In</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { paddingTop: 64, paddingBottom: 44, paddingHorizontal: 20 },
  heroTitle: { fontSize: 24, fontFamily: font.extrabold, color: colors.white, letterSpacing: -0.5 },
  heroSubtitle: { fontSize: 13, fontFamily: font.medium, color: colors.textMuted, marginTop: 5 },
  surface: { flex: 1, backgroundColor: colors.bgLight, marginTop: -20, borderTopLeftRadius: 28, borderTopRightRadius: 28 },
  sectionLabel: { fontSize: 10, fontFamily: font.bold, color: '#999', letterSpacing: 1, marginBottom: 8, marginTop: 6 },
  serviceRow: { flexDirection: 'row', gap: 8, marginBottom: 18 },
  serviceBox: { flex: 1, backgroundColor: '#fff', borderRadius: 14, paddingVertical: 14, alignItems: 'center', gap: 6, borderWidth: 1.5, borderColor: 'rgba(0,0,0,0.06)' },
  serviceBoxSel: { borderColor: colors.amber, backgroundColor: 'rgba(255,149,0,0.06)' },
  serviceLabel: { fontSize: 11, fontFamily: font.semibold, color: '#777' },
  serviceLabelSel: { color: colors.amber, fontFamily: font.bold },
  inputWrap: { backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 10, borderWidth: 1.5, borderColor: 'rgba(0,0,0,0.06)' },
  inputIcon: { fontSize: 15 },
  input: { flex: 1, fontSize: 13, fontFamily: font.medium, color: colors.textDark },
  submitBtn: { backgroundColor: colors.amber, borderRadius: 16, paddingVertical: 15, alignItems: 'center', shadowColor: colors.amber, shadowOpacity: 0.3, shadowRadius: 16, shadowOffset: { width: 0, height: 6 } },
  submitText: { color: colors.black, fontSize: 14, fontFamily: font.extrabold },
});


