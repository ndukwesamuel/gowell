import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuthStore } from '../store/authStore';
import AuthNavigator     from './AuthNavigator';
import UserNavigator     from './UserNavigator';
import ProviderNavigator from './ProviderNavigator';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { isLoggedIn, userMode } = useAuthStore();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
        {!isLoggedIn ? (
          <Stack.Screen name="Auth"     component={AuthNavigator}     />
        ) : userMode === 'provider' ? (
          <Stack.Screen name="Provider" component={ProviderNavigator} />
        ) : (
          <Stack.Screen name="User"     component={UserNavigator}     />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
