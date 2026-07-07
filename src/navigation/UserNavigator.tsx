import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen          from '../screens/user/HomeScreen';
import RequestHelpScreen   from '../screens/user/RequestHelpScreen';
import MatchingScreen      from '../screens/user/MatchingScreen';
import TrackingScreen      from '../screens/user/TrackingScreen';
import ArrivedScreen       from '../screens/user/ArrivedScreen';
import PaymentScreen       from '../screens/user/PaymentScreen';
import RatingScreen        from '../screens/user/RatingScreen';
import JobDoneScreen       from '../screens/user/JobDoneScreen';
import JobHistoryScreen    from '../screens/user/JobHistoryScreen';
import WalletScreen        from '../screens/user/WalletScreen';
import AddMoneyScreen      from '../screens/user/AddMoneyScreen';
import ProfileScreen       from '../screens/user/ProfileScreen';
import EditProfileScreen   from '../screens/user/EditProfileScreen';
import NotificationsScreen from '../screens/user/NotificationsScreen';
import HelpSupportScreen   from '../screens/user/HelpSupportScreen';

const Tab   = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain"    component={HomeScreen}        />
      <Stack.Screen name="RequestHelp" component={RequestHelpScreen} />
      <Stack.Screen name="Matching"    component={MatchingScreen}    />
      <Stack.Screen name="Tracking"    component={TrackingScreen}    />
      <Stack.Screen name="Arrived"     component={ArrivedScreen}     />
      <Stack.Screen name="Payment"     component={PaymentScreen}     />
      <Stack.Screen name="Rating"      component={RatingScreen}      />
      <Stack.Screen name="JobDone"     component={JobDoneScreen}     />
    </Stack.Navigator>
  );
}

function HistoryStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="JobHistoryMain" component={JobHistoryScreen} />
    </Stack.Navigator>
  );
}

function WalletStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="WalletMain" component={WalletScreen}   />
      <Stack.Screen name="AddMoney"   component={AddMoneyScreen} />
    </Stack.Navigator>
  );
}

function ProfileStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileMain"   component={ProfileScreen}       />
      <Stack.Screen name="EditProfile"   component={EditProfileScreen}   />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="HelpSupport"   component={HelpSupportScreen}   />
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

export default function UserNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, tabBarStyle: s.bar, tabBarShowLabel: false }}>
      <Tab.Screen name="Home"    component={HomeStack}    options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" label="Home"    focused={focused} /> }} />
      <Tab.Screen name="History" component={HistoryStack} options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="📋" label="History" focused={focused} /> }} />
      <Tab.Screen name="Wallet"  component={WalletStack}  options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="💳" label="Wallet"  focused={focused} /> }} />
      <Tab.Screen name="Profile" component={ProfileStack} options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="👤" label="Profile" focused={focused} /> }} />
    </Tab.Navigator>
  );
}

const s = StyleSheet.create({
  bar:        { backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: 'rgba(0,0,0,0.06)', height: 72, paddingBottom: 10, paddingTop: 4 },
  item:       { alignItems: 'center', gap: 3 },
  iconWrap:   { width: 36, height: 36, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  iconActive: { backgroundColor: 'rgba(0,200,83,0.1)' },
  emoji:      { fontSize: 18 },
  label:      { fontSize: 9, fontWeight: '600', color: '#B0B0B0' },
  labelActive:{ color: '#00C853' },
});
