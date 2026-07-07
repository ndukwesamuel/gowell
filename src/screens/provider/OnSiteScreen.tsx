import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { useProviderStore } from '../../store/providerStore';
import { SERVICE_META } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

const STEPS = [
  { id: 1, label: 'Arrived at location' },
  { id: 2, label: 'Customer code verified' },
  { id: 3, label: 'Diagnose & fix the issue' },
  { id: 4, label: 'Confirm fix with customer' },
  { id: 5, label: 'Collect payment' },
];

export default function OnSiteScreen() {
  const navigation  = useNavigation<any>();
  const token       = useAuthStore((s) => s.token);
  const { activeJob, completeJob, isLoading } = useProviderStore();

  const serviceType = activeJob?.serviceType ?? 'mechanic';
  const meta        = SERVICE_META[serviceType as keyof typeof SERVICE_META] ?? SERVICE_META.mechanic;
  const customer    = activeJob?.userId;

  const [activeStep, setActiveStep] = useState(3);
  const [charge,     setCharge]     = useState('3200');

  const fee    = Math.round((parseInt(charge || '0', 10)) * 0.1);
  const payout = (parseInt(charge || '0', 10)) - fee;

  const handleComplete = async () => {
    if (!token || !activeJob?._id) return;
    const finalCost = parseInt(charge || '0', 10);
    if (finalCost <= 0) {
      Alert.alert('Error', 'Please enter a valid charge amount');
      return;
    }
    try {
      await completeJob(token, activeJob._id, finalCost);
      navigation.replace('JobComplete');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#0d0d0d' }}>
      <View style={styles.header}>
        <Text style={styles.serviceIcon}>{meta.icon}</Text>
        <Text style={styles.title}>Service in progress</Text>
        <Text style={styles.sub}>
          {customer?.firstName} {customer?.lastName?.charAt(0)}. · {activeJob?.location?.address ?? 'Lagos'}
        </Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.sectionLabel}>Job checklist</Text>
        <View style={styles.jobSteps}>
          {STEPS.map((step) => {
            const done   = step.id < activeStep;
            const active = step.id === activeStep;
            return (
              <TouchableOpacity
                key={step.id}
                style={styles.jobStep}
                onPress={() => setActiveStep(step.id)}
                activeOpacity={0.7}
              >
                <View style={[styles.stepNum, done && styles.stepNumDone, active && styles.stepNumActive]}>
                  <Text style={[styles.stepNumText, (done || active) && { color: colors.black }]}>
                    {done ? '✓' : step.id}
                  </Text>
                </View>
                <Text style={[styles.stepText, active && styles.stepTextActive, done && styles.stepTextDone]}>
                  {step.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.feeCard}>
          <Text style={styles.feeLabel}>CHARGE CUSTOMER</Text>
          <View style={styles.feeRow}>
            <Text style={styles.feeCurrency}>₦</Text>
            <TextInput
              value={charge}
              onChangeText={setCharge}
              keyboardType="number-pad"
              style={styles.feeInput}
            />
          </View>
          <Text style={styles.feeNote}>
            GoWell collects 10% (₦{fee.toLocaleString()}) — your payout: ₦{payout.toLocaleString()}
          </Text>
        </View>

        <TouchableOpacity
          onPress={handleComplete}
          style={[styles.completeBtn, isLoading && { opacity: 0.7 }]}
          activeOpacity={0.85}
          disabled={isLoading}
        >
          {isLoading
            ? <ActivityIndicator color={colors.black} />
            : <Text style={styles.completeBtnText}>Mark Job Complete ✓</Text>
          }
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: colors.black, paddingTop: 52, paddingBottom: 20, alignItems: 'center', borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  serviceIcon: { fontSize: 50, marginBottom: 12 },
  title: { fontSize: 22, fontFamily: font.extrabold, color: '#fff', letterSpacing: -0.5 },
  sub: { fontSize: 13, color: '#999', marginTop: 4, textAlign: 'center', paddingHorizontal: 20 },
  body: { flex: 1, padding: 16, gap: 14 },
  sectionLabel: { fontSize: 13, fontFamily: font.bold, color: '#999', marginBottom: 4 },
  jobSteps: { backgroundColor: '#1a1a1a', borderRadius: 14, padding: 16, gap: 12 },
  jobStep: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stepNum: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#333', alignItems: 'center', justifyContent: 'center' },
  stepNumDone: { backgroundColor: colors.green },
  stepNumActive: { backgroundColor: colors.amber },
  stepNumText: { fontSize: 12, fontFamily: font.bold, color: '#999' },
  stepText: { fontSize: 13, color: '#999' },
  stepTextActive: { color: '#fff', fontFamily: font.semibold },
  stepTextDone: { color: colors.green, textDecorationLine: 'line-through', opacity: 0.6 },
  feeCard: { backgroundColor: '#1a1a1a', borderRadius: 14, padding: 16 },
  feeLabel: { fontSize: 12, color: '#999', fontFamily: font.semibold, marginBottom: 8 },
  feeRow: { flexDirection: 'row', alignItems: 'center' },
  feeCurrency: { fontSize: 32, fontFamily: font.extrabold, color: '#fff' },
  feeInput: { fontSize: 36, fontFamily: font.extrabold, color: '#fff', letterSpacing: -1, padding: 0, flex: 1 },
  feeNote: { fontSize: 11, color: '#666', marginTop: 6 },
  completeBtn: { backgroundColor: colors.green, borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginTop: 'auto' },
  completeBtnText: { color: colors.black, fontSize: 16, fontFamily: font.extrabold },
});