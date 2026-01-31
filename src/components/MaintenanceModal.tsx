// src/components/MaintenanceModal.tsx
import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useMaintenance } from '../contexts/MaintenanceContext';

const MaintenanceModal = () => {
  const { isMaintenance, maintenanceMessage, isLoading, checkMaintenanceStatus } = useMaintenance();

  if (isLoading) {
    return (
      <Modal transparent visible={true} animationType="fade">
        <SafeAreaView style={styles.container}>
          <View style={styles.centeredView}>
            <ActivityIndicator size="large" color="#2196F3" />
            <Text style={styles.loadingText}>Memeriksa status sistem...</Text>
          </View>
        </SafeAreaView>
      </Modal>
    );
  }

  if (!isMaintenance) return null;

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isMaintenance}
      statusBarTranslucent
      hardwareAccelerated
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.title}>⚠️ Maintenance</Text>
            <Text style={styles.message}>{maintenanceMessage}</Text>
            <Text style={styles.subText}>
              Aplikasi MJF Finance sedang dalam pemeliharaan untuk pengalaman yang lebih baik.
            </Text>
            
            <TouchableOpacity
              style={styles.button}
              onPress={checkMaintenanceStatus}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Cek Kembali Status</Text>
            </TouchableOpacity>
            
            <Text style={styles.note}>
              Versi App: 1.0.4
            </Text>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalView: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#FF9800',
    textAlign: 'center',
  },
  message: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 15,
    color: '#333',
    lineHeight: 24,
  },
  subText: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
    marginBottom: 30,
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#2196F3',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 40,
    elevation: 3,
    marginBottom: 20,
    width: '100%',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: '#333',
  },
  note: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginTop: 10,
  },
});

export default MaintenanceModal;