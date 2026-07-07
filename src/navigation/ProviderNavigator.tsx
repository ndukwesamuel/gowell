import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ProviderHomeScreen     from '../screens/provider/ProviderHomeScreen';
import IncomingRequestScreen  from '../screens/provider/IncomingRequestScreen';
import NavigateToCustomerScreen from '../screens/provider/NavigateToCustomerScreen';
import OnSiteScreen           from '../screens/provider/OnSiteScreen';
import JobCompleteScreen      from '../screens/provider/JobCompleteScreen';
import ProviderRatingScreen   from '../screens/provider/ProviderRatingScreen';
import ProviderJobsScreen     from '../screens/provider/ProviderJobsScreen';
import EarningsScreen         from '../screens/provider/EarningsScreen';
import ProviderProfileScreen  from '../screens/provider/ProviderProfileScreen';
import ProviderDocsScreen     from '../screens/provider/ProviderDocsScreen';

const Tab   = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function ProviderHomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProviderHomeMain"   component={ProviderHomeScreen}       />
      <Stack.Screen name="IncomingRequest"    component={IncomingRequestScreen}    />
      <Stack.Screen name="NavigateToCustomer" component={NavigateToCustomerScreen} />
      <Stack.Screen name="OnSite"             component={OnSiteScreen}             />
      <Stack.Screen name="JobComplete"        component={JobCompleteScreen}        />
      <Stack.Screen name="ProviderRating"     component={ProviderRatingScreen}     />
    </Stack.Navigator>
  );
}

function ProviderJobsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProviderJobsMain" component={ProviderJobsScreen} />
    </Stack.Navigator>
  );
}

function EarningsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="EarningsMain" component={EarningsScreen} />
    </Stack.Navigator>
  );
}

function ProviderProfileStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProviderProfileMain" component={ProviderProfileScreen} />
      <Stack.Screen name="ProviderDocs"        component={ProviderDocsScreen}    />
    </Stack.Navigator>
  );
}

function TabIcon({ emoji, label, focused }: { emoji: string; label: string; focused: boolean }) {
  return (
    <View style={s.item}>
      <View style={[s.iconWrap, focused && s.iconActive]}>
        <Text style={s.emoji}>{emoji}</Text>
      </View>
      <Text style={[s.label, focused && s.labelActive]}>{label}</Text>
    </View>
  );
}

export default function ProviderNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, tabBarStyle: s.bar, tabBarShowLabel: false }}>
      <Tab.Screen name="ProviderHome"    component={ProviderHomeStack}    options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" label="Home"     focused={focused} /> }} />
      <Tab.Screen name="ProviderJobs"    component={ProviderJobsStack}    options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="📋" label="Jobs"     focused={focused} /> }} />
      <Tab.Screen name="Earnings"        component={EarningsStack}        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="💰" label="Earnings" focused={focused} /> }} />
      <Tab.Screen name="ProviderProfile" component={ProviderProfileStack} options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="👤" label="Profile"  focused={focused} /> }} />
    </Tab.Navigator>
  );
}

const s = StyleSheet.create({
  bar:        { backgroundColor: '#0D0D0D', borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.06)', height: 72, paddingBottom: 10, paddingTop: 4 },
  item:       { alignItems: 'center', gap: 3 },
  iconWrap:   { width: 36, height: 36, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  iconActive: { backgroundColor: 'rgba(255,149,0,0.12)' },
  emoji:      { fontSize: 18 },
  label:      { fontSize: 9, fontWeight: '600', color: '#666' },
  labelActive:{ color: '#FF9500' },
});
