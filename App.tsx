// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { MaintenanceProvider } from './src/contexts/MaintenanceContext';
import MaintenanceModal from './src/components/MaintenanceModal';
import { View, StyleSheet } from 'react-native';

export default function App() {
  return (
    <MaintenanceProvider>
      <View style={styles.container}>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
        <MaintenanceModal />
      </View>
    </MaintenanceProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});