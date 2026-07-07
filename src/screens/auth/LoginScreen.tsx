// import React, { useState } from 'react';
// import {
//   View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { useAuthStore } from '../../store/authStore';
// import { colors, font, radius } from '../../utils/theme';

// export default function LoginScreen() {
//   const navigation = useNavigation<any>();
//   const loginAsUser     = useAuthStore((s) => s.loginAsUser);
//   const loginAsProvider = useAuthStore((s) => s.loginAsProvider);

//   const [identifier, setIdentifier] = useState('esther@email.com');
//   const [password, setPassword]     = useState('');
//   const [focused, setFocused]       = useState<'id' | 'pw' | null>(null);

//   return (
//     <View style={{ flex: 1, backgroundColor: colors.black }}>
//       <View style={styles.hero}>
//         <Text style={styles.heroTitle}>Welcome back 👋</Text>
//         <Text style={styles.heroSubtitle}>Log in to your GoWell account</Text>
//       </View>

//       <ScrollView style={styles.surface} contentContainerStyle={{ padding: 18, paddingTop: 26 }}>
//         <View style={[styles.inputWrap, focused === 'id' && styles.inputFocused]}>
//           <Text style={styles.inputIcon}>📱</Text>
//           <TextInput
//             value={identifier}
//             onChangeText={setIdentifier}
//             placeholder="Phone or Email"
//             placeholderTextColor={colors.textHint}
//             style={styles.input}
//             autoCapitalize="none"
//             onFocus={() => setFocused('id')}
//             onBlur={() => setFocused(null)}
//           />
//         </View>

//         <View style={[styles.inputWrap, focused === 'pw' && styles.inputFocused]}>
//           <Text style={styles.inputIcon}>🔒</Text>
//           <TextInput
//             value={password}
//             onChangeText={setPassword}
//             placeholder="Password"
//             placeholderTextColor={colors.textHint}
//             secureTextEntry
//             style={styles.input}
//             onFocus={() => setFocused('pw')}
//             onBlur={() => setFocused(null)}
//           />
//         </View>

//         <TouchableOpacity style={{ alignSelf: 'flex-end', marginBottom: 16 }}>
//           <Text style={styles.forgotText}>Forgot Password?</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={loginAsUser} style={styles.btnPrimary} activeOpacity={0.85}>
//           <Text style={styles.btnPrimaryText}>Continue as User</Text>
//         </TouchableOpacity>

//         <View style={styles.dividerRow}>
//           <View style={styles.dividerLine} />
//           <Text style={styles.dividerText}>OR</Text>
//           <View style={styles.dividerLine} />
//         </View>

//         <TouchableOpacity onPress={loginAsProvider} style={styles.btnGhost} activeOpacity={0.8}>
//           <Text style={styles.btnGhostText}>🔧  Continue as Provider</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={() => navigation.navigate('SignUp')} style={{ marginTop: 18, alignItems: 'center' }}>
//           <Text style={styles.bottomText}>
//             New here? <Text style={styles.bottomLink}>Create Account</Text>
//           </Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={() => navigation.navigate('ProviderSignUp')} style={{ marginTop: 8, alignItems: 'center' }}>
//           <Text style={styles.bottomText}>
//             Want to earn? <Text style={[styles.bottomLink, { color: colors.amber }]}>Become a Provider</Text>
//           </Text>
//         </TouchableOpacity>
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   hero: {
//     paddingTop:        64,
//     paddingBottom:     44,
//     paddingHorizontal: 22,
//   },
//   heroTitle: {
//     fontSize: 28, fontFamily: font.extrabold, color: colors.white, letterSpacing: -0.5,
//   },
//   heroSubtitle: {
//     fontSize: 13, fontFamily: font.medium, color: colors.textMuted, marginTop: 6,
//   },
//   surface: {
//     flex: 1,
//     backgroundColor: colors.bgLight,
//     marginTop: -20,
//     borderTopLeftRadius: 28,
//     borderTopRightRadius: 28,
//   },
//   inputWrap: {
//     backgroundColor:   '#fff',
//     borderRadius:      radius.md,
//     paddingHorizontal: 14,
//     paddingVertical:   12,
//     flexDirection:     'row',
//     alignItems:        'center',
//     gap:               9,
//     borderWidth:       1.5,
//     borderColor:       'rgba(0,0,0,0.06)',
//     marginBottom:      10,
//   },
//   inputFocused: {
//     borderColor:     colors.green,
//   },
//   inputIcon: { fontSize: 15 },
//   input: {
//     flex: 1, fontSize: 13, fontFamily: font.medium, color: colors.textDark,
//   },
//   forgotText: { color: colors.green, fontFamily: font.bold, fontSize: 12 },
//   btnPrimary: {
//     backgroundColor: colors.green, borderRadius: radius.lg, paddingVertical: 15, alignItems: 'center',
//     shadowColor: colors.green, shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.3, shadowRadius: 16, elevation: 6,
//   },
//   btnPrimaryText: { color: colors.black, fontSize: 14, fontFamily: font.extrabold },
//   dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 14 },
//   dividerLine: { flex: 1, height: 1, backgroundColor: 'rgba(0,0,0,0.08)' },
//   dividerText: { fontSize: 11, color: '#999', fontFamily: font.semibold },
//   btnGhost: {
//     borderWidth: 1.5, borderColor: colors.amber, borderRadius: radius.lg,
//     paddingVertical: 13, alignItems: 'center', backgroundColor: 'rgba(255,149,0,0.06)',
//   },
//   btnGhostText: { color: colors.amber, fontFamily: font.bold, fontSize: 13 },
//   bottomText: { fontSize: 12, color: '#777', fontFamily: font.medium },
//   bottomLink: { color: colors.green, fontFamily: font.bold },
// });


import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  ScrollView, Alert, ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { colors, font, radius } from '../../utils/theme';

export default function LoginScreen() {
  const navigation  = useNavigation<any>();
  const { login, isLoading } = useAuthStore();

  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [focused,  setFocused]  = useState<'id' | 'pw' | null>(null);

  const handleLogin = async (mode: 'user' | 'provider') => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter your email and password');
      return;
    }

    try {
      await login(email, password, mode);
    } catch (error: any) {
      Alert.alert('Login Failed', error.message);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.black }}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Welcome back 👋</Text>
        <Text style={styles.heroSubtitle}>Log in to your GoWell account</Text>
      </View>

      <ScrollView style={styles.surface} contentContainerStyle={{ padding: 18, paddingTop: 26 }}>
        <View style={[styles.inputWrap, focused === 'id' && styles.inputFocused]}>
          <Text style={styles.inputIcon}>📧</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email Address"
            placeholderTextColor={colors.textHint}
            style={styles.input}
            autoCapitalize="none"
            keyboardType="email-address"
            onFocus={() => setFocused('id')}
            onBlur={() => setFocused(null)}
          />
        </View>

        <View style={[styles.inputWrap, focused === 'pw' && styles.inputFocused]}>
          <Text style={styles.inputIcon}>🔒</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            placeholderTextColor={colors.textHint}
            secureTextEntry
            style={styles.input}
            onFocus={() => setFocused('pw')}
            onBlur={() => setFocused(null)}
          />
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate('ForgotPassword')}
          style={{ alignSelf: 'flex-end', marginBottom: 16 }}
        >
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => handleLogin('user')}
          style={[styles.btnPrimary, isLoading && { opacity: 0.7 }]}
          activeOpacity={0.85}
          disabled={isLoading}
        >
          {isLoading
            ? <ActivityIndicator color={colors.black} />
            : <Text style={styles.btnPrimaryText}>Continue as User</Text>
          }
        </TouchableOpacity>

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.dividerLine} />
        </View>

        <TouchableOpacity
          onPress={() => handleLogin('provider')}
          style={[styles.btnGhost, isLoading && { opacity: 0.7 }]}
          activeOpacity={0.8}
          disabled={isLoading}
        >
          <Text style={styles.btnGhostText}>🔧  Continue as Provider</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('SignUp')}
          style={{ marginTop: 18, alignItems: 'center' }}
        >
          <Text style={styles.bottomText}>
            New here? <Text style={styles.bottomLink}>Create Account</Text>
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('ProviderSignUp')}
          style={{ marginTop: 8, alignItems: 'center' }}
        >
          <Text style={styles.bottomText}>
            Want to earn? <Text style={[styles.bottomLink, { color: colors.amber }]}>Become a Provider</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { paddingTop: 64, paddingBottom: 44, paddingHorizontal: 22 },
  heroTitle: { fontSize: 28, fontFamily: font.extrabold, color: colors.white, letterSpacing: -0.5 },
  heroSubtitle: { fontSize: 13, fontFamily: font.medium, color: colors.textMuted, marginTop: 6 },
  surface: { flex: 1, backgroundColor: colors.bgLight, marginTop: -20, borderTopLeftRadius: 28, borderTopRightRadius: 28 },
  inputWrap: {
    backgroundColor: '#fff', borderRadius: radius.md, paddingHorizontal: 14, paddingVertical: 12,
    flexDirection: 'row', alignItems: 'center', gap: 9, borderWidth: 1.5, borderColor: 'rgba(0,0,0,0.06)', marginBottom: 10,
  },
  inputFocused: { borderColor: colors.green },
  inputIcon: { fontSize: 15 },
  input: { flex: 1, fontSize: 13, fontFamily: font.medium, color: colors.textDark },
  forgotText: { color: colors.green, fontFamily: font.bold, fontSize: 12 },
  btnPrimary: {
    backgroundColor: colors.green, borderRadius: radius.lg, paddingVertical: 15, alignItems: 'center',
    shadowColor: colors.green, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 16, elevation: 6,
  },
  btnPrimaryText: { color: colors.black, fontSize: 14, fontFamily: font.extrabold },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 14 },
  dividerLine: { flex: 1, height: 1, backgroundColor: 'rgba(0,0,0,0.08)' },
  dividerText: { fontSize: 11, color: '#999', fontFamily: font.semibold },
  btnGhost: {
    borderWidth: 1.5, borderColor: colors.amber, borderRadius: radius.lg,
    paddingVertical: 13, alignItems: 'center', backgroundColor: 'rgba(255,149,0,0.06)',
  },
  btnGhostText: { color: colors.amber, fontFamily: font.bold, fontSize: 13 },
  bottomText: { fontSize: 12, color: '#777', fontFamily: font.medium },
  bottomLink: { color: colors.green, fontFamily: font.bold },
});