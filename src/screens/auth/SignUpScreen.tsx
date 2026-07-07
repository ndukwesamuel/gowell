// import React, { useState } from 'react';
// import {
//   View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { colors, font, radius } from '../../utils/theme';

// export default function SignUpScreen() {
//   const navigation = useNavigation<any>();
//   const [name, setName]   = useState('Esther Babatunde');
//   const [phone, setPhone] = useState('+234 801 234 5678');
//   const [email, setEmail] = useState('esther@email.com');
//   const [password, setPassword] = useState('');
//   const [focused, setFocused] = useState<string | null>(null);

//   const Field = ({ id, icon, value, onChangeText, placeholder, secure }: any) => (
//     <View style={[styles.inputWrap, focused === id && styles.inputFocused]}>
//       <Text style={styles.inputIcon}>{icon}</Text>
//       <TextInput
//         value={value}
//         onChangeText={onChangeText}
//         placeholder={placeholder}
//         placeholderTextColor={colors.textHint}
//         secureTextEntry={secure}
//         style={styles.input}
//         autoCapitalize={secure ? 'none' : 'words'}
//         onFocus={() => setFocused(id)}
//         onBlur={() => setFocused(null)}
//       />
//     </View>
//   );

//   return (
//     <View style={{ flex: 1, backgroundColor: colors.black }}>
//       <View style={styles.hero}>
//         <Text style={styles.heroTitle}>Create account</Text>
//         <Text style={styles.heroSubtitle}>Join GoWell, help is always nearby</Text>
//       </View>

//       <ScrollView style={styles.surface} contentContainerStyle={{ padding: 18, paddingTop: 26 }}>
//         <Field id="name"  icon="👤" value={name}     onChangeText={setName}     placeholder="Full Name" />
//         <Field id="phone" icon="📱" value={phone}    onChangeText={setPhone}    placeholder="Phone Number" />
//         <Field id="email" icon="📧" value={email}    onChangeText={setEmail}    placeholder="Email Address" />
//         <Field id="pw"    icon="🔒" value={password} onChangeText={setPassword} placeholder="Password" secure />

//         <TouchableOpacity onPress={() => navigation.navigate('OTP', { phone })} activeOpacity={0.85} style={styles.btnPrimary}>
//           <Text style={styles.btnPrimaryText}>Create Account</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.btnGhost} activeOpacity={0.8}>
//           <Text style={styles.btnGhostText}>G   Continue with Google</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={() => navigation.navigate('Login')} style={{ marginTop: 16, alignItems: 'center' }}>
//           <Text style={styles.bottomText}>
//             Already have an account? <Text style={styles.bottomLink}>Log In</Text>
//           </Text>
//         </TouchableOpacity>

//         <Text style={styles.terms}>
//           By signing up you agree to our{'\n'}
//           <Text style={styles.bottomLink}>Terms of Service</Text> & <Text style={styles.bottomLink}>Privacy Policy</Text>
//         </Text>
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   hero: { paddingTop: 64, paddingBottom: 44, paddingHorizontal: 22 },
//   heroTitle: { fontSize: 26, fontFamily: font.extrabold, color: colors.white, letterSpacing: -0.5 },
//   heroSubtitle: { fontSize: 13, fontFamily: font.medium, color: colors.textMuted, marginTop: 6 },
//   surface: { flex: 1, backgroundColor: colors.bgLight, marginTop: -20, borderTopLeftRadius: 28, borderTopRightRadius: 28 },
//   inputWrap: {
//     backgroundColor: '#fff', borderRadius: radius.md, paddingHorizontal: 14, paddingVertical: 12,
//     flexDirection: 'row', alignItems: 'center', gap: 9, borderWidth: 1.5, borderColor: 'rgba(0,0,0,0.06)', marginBottom: 10,
//   },
//   inputFocused: { borderColor: colors.green },
//   inputIcon: { fontSize: 15 },
//   input: { flex: 1, fontSize: 13, fontFamily: font.medium, color: colors.textDark },
//   btnPrimary: {
//     backgroundColor: colors.green, borderRadius: radius.lg, paddingVertical: 15, alignItems: 'center', marginTop: 8,
//     shadowColor: colors.green, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 16, elevation: 6,
//   },
//   btnPrimaryText: { color: colors.black, fontSize: 14, fontFamily: font.extrabold },
//   btnGhost: {
//     borderWidth: 1.5, borderColor: 'rgba(0,0,0,0.1)', borderRadius: radius.lg, paddingVertical: 13,
//     alignItems: 'center', backgroundColor: '#fff', marginTop: 10,
//   },
//   btnGhostText: { color: colors.textDark, fontFamily: font.bold, fontSize: 13 },
//   bottomText: { fontSize: 12, color: '#777', fontFamily: font.medium },
//   bottomLink: { color: colors.green, fontFamily: font.bold },
//   terms: { fontSize: 10, color: '#999', textAlign: 'center', marginTop: 12, lineHeight: 16, fontFamily: font.medium },
// });


import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  ScrollView, Alert, ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { colors, font, radius } from '../../utils/theme';

export default function SignUpScreen() {
  const navigation = useNavigation<any>();
  const { register, isLoading } = useAuthStore();

  const [firstName, setFirstName] = useState('');
  const [lastName,  setLastName]  = useState('');
  const [phone,     setPhone]     = useState('');
  const [email,     setEmail]     = useState('');
  const [password,  setPassword]  = useState('');
  const [focused,   setFocused]   = useState<string | null>(null);

  const handleRegister = async () => {
    if (!firstName || !lastName || !phone || !email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      await register({ firstName, lastName, email, phoneNumber: phone, password });
      navigation.navigate('OTP', { email });
    } catch (error: any) {
      Alert.alert('Registration Failed', error.message);
    }
  };

  const Field = ({ id, icon, value, onChangeText, placeholder, secure, keyboard }: any) => (
    <View style={[styles.inputWrap, focused === id && styles.inputFocused]}>
      <Text style={styles.inputIcon}>{icon}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textHint}
        secureTextEntry={secure}
        keyboardType={keyboard ?? 'default'}
        style={styles.input}
        autoCapitalize={secure || keyboard === 'email-address' ? 'none' : 'words'}
        onFocus={() => setFocused(id)}
        onBlur={() => setFocused(null)}
      />
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.black }}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Create account</Text>
        <Text style={styles.heroSubtitle}>Join GoWell, help is always nearby</Text>
      </View>

      <ScrollView style={styles.surface} contentContainerStyle={{ padding: 18, paddingTop: 26 }}>
        <Field id="fn"    icon="👤" value={firstName} onChangeText={setFirstName} placeholder="First Name" />
        <Field id="ln"    icon="👤" value={lastName}  onChangeText={setLastName}  placeholder="Last Name" />
        <Field id="phone" icon="📱" value={phone}     onChangeText={setPhone}     placeholder="Phone e.g. +2348012345678" keyboard="phone-pad" />
        <Field id="email" icon="📧" value={email}     onChangeText={setEmail}     placeholder="Email Address" keyboard="email-address" />
        <Field id="pw"    icon="🔒" value={password}  onChangeText={setPassword}  placeholder="Password" secure />

        <TouchableOpacity
          onPress={handleRegister}
          activeOpacity={0.85}
          style={[styles.btnPrimary, isLoading && { opacity: 0.7 }]}
          disabled={isLoading}
        >
          {isLoading
            ? <ActivityIndicator color={colors.black} />
            : <Text style={styles.btnPrimaryText}>Create Account</Text>
          }
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')} style={{ marginTop: 16, alignItems: 'center' }}>
          <Text style={styles.bottomText}>
            Already have an account? <Text style={styles.bottomLink}>Log In</Text>
          </Text>
        </TouchableOpacity>

        <Text style={styles.terms}>
          By signing up you agree to our{'\n'}
          <Text style={styles.bottomLink}>Terms of Service</Text> & <Text style={styles.bottomLink}>Privacy Policy</Text>
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { paddingTop: 64, paddingBottom: 44, paddingHorizontal: 22 },
  heroTitle: { fontSize: 26, fontFamily: font.extrabold, color: colors.white, letterSpacing: -0.5 },
  heroSubtitle: { fontSize: 13, fontFamily: font.medium, color: colors.textMuted, marginTop: 6 },
  surface: { flex: 1, backgroundColor: colors.bgLight, marginTop: -20, borderTopLeftRadius: 28, borderTopRightRadius: 28 },
  inputWrap: {
    backgroundColor: '#fff', borderRadius: radius.md, paddingHorizontal: 14, paddingVertical: 12,
    flexDirection: 'row', alignItems: 'center', gap: 9, borderWidth: 1.5, borderColor: 'rgba(0,0,0,0.06)', marginBottom: 10,
  },
  inputFocused: { borderColor: colors.green },
  inputIcon: { fontSize: 15 },
  input: { flex: 1, fontSize: 13, fontFamily: font.medium, color: colors.textDark },
  btnPrimary: {
    backgroundColor: colors.green, borderRadius: radius.lg, paddingVertical: 15, alignItems: 'center', marginTop: 8,
    shadowColor: colors.green, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 16, elevation: 6,
  },
  btnPrimaryText: { color: colors.black, fontSize: 14, fontFamily: font.extrabold },
  bottomText: { fontSize: 12, color: '#777', fontFamily: font.medium },
  bottomLink: { color: colors.green, fontFamily: font.bold },
  terms: { fontSize: 10, color: '#999', textAlign: 'center', marginTop: 12, lineHeight: 16, fontFamily: font.medium },
});