import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ONBOARDING_SLIDES } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
  const navigation = useNavigation<any>();
  const [index, setIndex] = useState(0);
  const listRef = useRef<FlatList>(null);

  const goNext = () => {
    if (index < ONBOARDING_SLIDES.length - 1) {
      listRef.current?.scrollToIndex({ index: index + 1 });
      setIndex(index + 1);
    } else {
      navigation.replace('Login');
    }
  };

  const skip = () => navigation.replace('Login');

  return (
    <View style={{ flex: 1, backgroundColor: colors.black }}>
      <FlatList
        ref={listRef}
        data={ONBOARDING_SLIDES}
        keyExtractor={(item) => String(item.id)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        renderItem={({ item, index: i }) => (
          <View style={[styles.slide, { width }]}>
            <View style={styles.emojiWrap}>
              <Text style={styles.emoji}>{item.emoji}</Text>
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.subtitle}</Text>

            <View style={styles.dots}>
              {ONBOARDING_SLIDES.map((_, di) => (
                <View key={di} style={di === index ? styles.dotActive : styles.dot} />
              ))}
            </View>

            <View style={styles.btnRow}>
              {i < ONBOARDING_SLIDES.length - 1 ? (
                <>
                  <TouchableOpacity onPress={skip} style={styles.skipBtn}>
                    <Text style={styles.skipText}>Skip</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={goNext} style={styles.nextBtn}>
                    <Text style={styles.nextText}>Next →</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <TouchableOpacity onPress={goNext} style={styles.getStartedBtn}>
                  <Text style={styles.getStartedText}>Get Started</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  slide: {
    flex:              1,
    alignItems:        'center',
    justifyContent:    'center',
    paddingHorizontal: 32,
  },
  emojiWrap: { marginBottom: 24 },
  emoji: { fontSize: 64 },
  title: {
    fontSize:      24,
    fontFamily:    font.extrabold,
    color:         colors.white,
    textAlign:     'center',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize:   13,
    fontFamily: font.medium,
    color:      colors.textMuted,
    textAlign:  'center',
    marginTop:  10,
    lineHeight: 21,
  },
  dots: {
    flexDirection: 'row',
    gap:           6,
    marginTop:     32,
  },
  dotActive: { width: 22, height: 4, borderRadius: 2, backgroundColor: colors.green },
  dot:       { width: 8,  height: 4, borderRadius: 2, backgroundColor: '#333' },
  btnRow: {
    width:         '100%',
    marginTop:     28,
    flexDirection: 'row',
    gap:           10,
  },
  skipBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius:    14,
    backgroundColor: '#1A1A1A',
    alignItems:      'center',
  },
  skipText: { color: colors.textMuted, fontFamily: font.semibold, fontSize: 13 },
  nextBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius:    14,
    backgroundColor: colors.green,
    alignItems:      'center',
  },
  nextText: { color: colors.black, fontFamily: font.bold, fontSize: 13 },
  getStartedBtn: {
    width:           '100%',
    paddingVertical: 16,
    borderRadius:    14,
    backgroundColor: colors.green,
    alignItems:      'center',
  },
  getStartedText: { color: colors.black, fontFamily: font.extrabold, fontSize: 14 },
});
