// import React, { useState, useRef } from 'react';
// import {
//   View, Text, StyleSheet, TextInput, TouchableOpacity,
// } from 'react-native';
// import { useNavigation, useRoute } from '@react-navigation/native';
// import { useAuthStore } from '../../store/authStore';
// import { DEMO_OTP } from '../../utils/dummyData';
// import { colors, font } from '../../utils/theme';

// export default function OTPScreen() {
//   const route = useRoute<any>();
//   const phone = route.params?.phone ?? '+234 801 234 5678';
//   const loginAsUser = useAuthStore((s) => s.loginAsUser);

//   const [digits, setDigits] = useState<string[]>(DEMO_OTP.split(''));
//   const inputs = useRef<Array<TextInput | null>>([]);

//   const handleChange = (val: string, idx: number) => {
//     const next = [...digits];
//     next[idx] = val.slice(-1);
//     setDigits(next);
//     if (val && idx < 5) inputs.current[idx + 1]?.focus();
//   };

//   const verify = () => {
//     loginAsUser();
//   };

//   return (
//     <View style={{ flex: 1, backgroundColor: colors.black }}>
//       <View style={styles.hero}>
//         <Text style={styles.heroTitle}>Verify Number</Text>
//         <Text style={styles.heroSubtitle}>Code sent to {phone}</Text>
//       </View>

//       <View style={styles.surface}>
//         <Text style={styles.instruction}>Enter the 6-digit code we sent{'\n'}to your phone number</Text>

//         <View style={styles.otpRow}>
//           {digits.map((d, i) => (
//             <TextInput
//               key={i}
//               ref={(r) => { inputs.current[i] = r; }}
//               value={d}
//               onChangeText={(val) => handleChange(val, i)}
//               keyboardType="number-pad"
//               maxLength={1}
//               style={[styles.otpBox, d && styles.otpBoxFilled]}
//             />
//           ))}
//         </View>

//         <TouchableOpacity onPress={verify} activeOpacity={0.85} style={styles.btnPrimary}>
//           <Text style={styles.btnPrimaryText}>Verify & Continue</Text>
//         </TouchableOpacity>

//         <Text style={styles.resendText}>Didn't get a code? <Text style={styles.link}>Resend (30s)</Text></Text>

//         <View style={styles.demoNote}>
//           <Text style={styles.demoText}>Demo OTP: <Text style={styles.demoCode}>{DEMO_OTP}</Text></Text>
//         </View>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   hero: { paddingTop: 64, paddingBottom: 44, paddingHorizontal: 22 },
//   heroTitle: { fontSize: 26, fontFamily: font.extrabold, color: colors.white, letterSpacing: -0.5 },
//   heroSubtitle: { fontSize: 13, fontFamily: font.medium, color: colors.textMuted, marginTop: 6 },
//   surface: {
//     flex: 1, backgroundColor: colors.bgLight, marginTop: -20, borderTopLeftRadius: 28, borderTopRightRadius: 28,
//     alignItems: 'center', paddingTop: 28, paddingHorizontal: 22,
//   },
//   instruction: { fontSize: 13, color: '#777', textAlign: 'center', lineHeight: 21, marginBottom: 24, fontFamily: font.medium },
//   otpRow: { flexDirection: 'row', gap: 8, marginBottom: 28 },
//   otpBox: {
//     width: 42, height: 50, borderRadius: 13, borderWidth: 2, borderColor: 'rgba(0,0,0,0.1)',
//     backgroundColor: '#fff', textAlign: 'center', fontSize: 19, fontFamily: font.extrabold, color: colors.textDark,
//   },
//   otpBoxFilled: { borderColor: colors.green },
//   btnPrimary: {
//     backgroundColor: colors.green, borderRadius: 16, paddingVertical: 15, alignItems: 'center', marginBottom: 12, width: '100%',
//     shadowColor: colors.green, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 16, elevation: 6,
//   },
//   btnPrimaryText: { color: colors.black, fontSize: 14, fontFamily: font.extrabold },
//   resendText: { fontSize: 12, color: '#777', fontFamily: font.medium },
//   link: { color: colors.green, fontFamily: font.bold },
//   demoNote: { backgroundColor: 'rgba(0,200,83,0.08)', borderRadius: 12, paddingHorizontal: 18, paddingVertical: 9, marginTop: 16 },
//   demoText: { fontSize: 12, color: '#777', fontFamily: font.medium },
//   demoCode: { color: colors.green, fontFamily: font.bold },
// });



import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { colors, font } from '../../utils/theme';

export default function OTPScreen() {
  const route      = useRoute<any>();
  const navigation = useNavigation<any>();
  const email      = route.params?.email ?? '';

  const { verifyOTP, sendOTP, isLoading } = useAuthStore();

  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const inputs = useRef<Array<TextInput | null>>([]);

  const handleChange = (val: string, idx: number) => {
    const next = [...digits];
    next[idx] = val.slice(-1);
    setDigits(next);
    if (val && idx < 5) inputs.current[idx + 1]?.focus();
  };

  const handleVerify = async () => {
    const otp = digits.join('');
    if (otp.length < 6) {
      Alert.alert('Error', 'Please enter all 6 digits');
      return;
    }

    try {
      await verifyOTP(email, otp);
      Alert.alert('Success', 'Email verified! Please log in.', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
    } catch (error: any) {
      Alert.alert('Verification Failed', error.message);
    }
  };

  const handleResend = async () => {
    try {
      await sendOTP(email);
      Alert.alert('Sent', `A new OTP has been sent to ${email}`);
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.black }}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Verify Email</Text>
        <Text style={styles.heroSubtitle}>Code sent to {email}</Text>
      </View>

      <View style={styles.surface}>
        <Text style={styles.instruction}>
          Enter the 6-digit code we sent{'\n'}to your email address
        </Text>

        <View style={styles.otpRow}>
          {digits.map((d, i) => (
            <TextInput
              key={i}
              ref={(r) => { inputs.current[i] = r; }}
              value={d}
              onChangeText={(val) => handleChange(val, i)}
              keyboardType="number-pad"
              maxLength={1}
              style={[styles.otpBox, d && styles.otpBoxFilled]}
            />
          ))}
        </View>

        <TouchableOpacity
          onPress={handleVerify}
          activeOpacity={0.85}
          style={[styles.btnPrimary, isLoading && { opacity: 0.7 }]}
          disabled={isLoading}
        >
          {isLoading
            ? <ActivityIndicator color={colors.black} />
            : <Text style={styles.btnPrimaryText}>Verify & Continue</Text>
          }
        </TouchableOpacity>

        <TouchableOpacity onPress={handleResend} style={{ marginTop: 14, alignItems: 'center' }}>
          <Text style={styles.resendText}>
            Didn't get a code? <Text style={styles.link}>Resend</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { paddingTop: 64, paddingBottom: 44, paddingHorizontal: 22 },
  heroTitle: { fontSize: 26, fontFamily: font.extrabold, color: colors.white, letterSpacing: -0.5 },
  heroSubtitle: { fontSize: 13, fontFamily: font.medium, color: colors.textMuted, marginTop: 6 },
  surface: {
    flex: 1, backgroundColor: colors.bgLight, marginTop: -20, borderTopLeftRadius: 28, borderTopRightRadius: 28,
    alignItems: 'center', paddingTop: 28, paddingHorizontal: 22,
  },
  instruction: { fontSize: 13, color: '#777', textAlign: 'center', lineHeight: 21, marginBottom: 24, fontFamily: font.medium },
  otpRow: { flexDirection: 'row', gap: 8, marginBottom: 28 },
  otpBox: {
    width: 42, height: 50, borderRadius: 13, borderWidth: 2, borderColor: 'rgba(0,0,0,0.1)',
    backgroundColor: '#fff', textAlign: 'center', fontSize: 19, fontFamily: font.extrabold, color: colors.textDark,
  },
  otpBoxFilled: { borderColor: colors.green },
  btnPrimary: {
    backgroundColor: colors.green, borderRadius: 16, paddingVertical: 15, alignItems: 'center', marginBottom: 12, width: '100%',
    shadowColor: colors.green, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 16, elevation: 6,
  },
  btnPrimaryText: { color: colors.black, fontSize: 14, fontFamily: font.extrabold },
  resendText: { fontSize: 12, color: '#777', fontFamily: font.medium },
  link: { color: colors.green, fontFamily: font.bold },
});