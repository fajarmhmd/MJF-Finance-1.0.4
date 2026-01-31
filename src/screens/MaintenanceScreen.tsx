import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  message?: string;
};

const MaintenanceScreen: React.FC<Props> = ({ message }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚧 Maintenance</Text>
      <Text style={styles.text}>
        {message || 'Izin.. Izinn.. Aplikasi sedang maintenance.\nSilakan coba lagi nanti.'}
      </Text>
    </View>
  );
};

export default MaintenanceScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 12,
  },
  text: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
  },
});
