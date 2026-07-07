import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, font } from '../../utils/theme';

export default function SplashScreen() {
  const navigation = useNavigation<any>();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.logoRing}>
        <Text style={styles.logoEmoji}>🔧</Text>
      </View>

      <Text style={styles.title}>GoWell</Text>
      <Text style={styles.subtitle}>Help is always{'\n'}nearby</Text>

      <View style={styles.loaderTrack}>
        <View style={styles.loaderFill} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:              1,
    backgroundColor:   colors.black,
    alignItems:        'center',
    justifyContent:    'center',
    paddingHorizontal: 40,
  },
  logoRing: {
    width:           90,
    height:          90,
    borderRadius:    45,
    backgroundColor: colors.green,
    alignItems:      'center',
    justifyContent:  'center',
    marginBottom:    24,
    shadowColor:      colors.green,
    shadowOpacity:    0.4,
    shadowRadius:     40,
    shadowOffset:     { width: 0, height: 0 },
  },
  logoEmoji: { fontSize: 40 },
  title: {
    fontSize:      32,
    fontFamily:    font.extrabold,
    color:         colors.white,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize:   14,
    fontFamily: font.medium,
    color:      colors.textMuted,
    textAlign:  'center',
    marginTop:  8,
    lineHeight: 20,
  },
  loaderTrack: {
    marginTop:       60,
    width:           40,
    height:          4,
    backgroundColor: '#222',
    borderRadius:    2,
    overflow:        'hidden',
  },
  loaderFill: {
    width:           '60%',
    height:          '100%',
    backgroundColor: colors.green,
    borderRadius:    2,
  },
});
