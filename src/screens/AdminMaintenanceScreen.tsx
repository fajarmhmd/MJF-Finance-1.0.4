// src/screens/AdminMaintenanceScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  Button,
  StyleSheet,
  Alert,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { 
  setMaintenanceMode, 
  getMaintenanceStatus, 
  MaintenanceStatus 
} from '../utils/adminMaintenance';

const AdminMaintenanceScreen = () => {
  const [isActive, setIsActive] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentStatus, setCurrentStatus] = useState<MaintenanceStatus | null>(null);

  const loadCurrentStatus = async () => {
    const result = await getMaintenanceStatus();
    if (result.success && result.data) {
      setCurrentStatus(result.data);
      setIsActive(result.data.is_active);
      setMessage(result.data.message || '');
    } else {
      // Default jika belum ada data
      setCurrentStatus({
        id: 'default',
        is_active: false,
        message: 'Aplikasi sedang dalam pemeliharaan',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
    }
  };

  useEffect(() => {
    loadCurrentStatus();
  }, []);

  const handleToggleMaintenance = async () => {
    setLoading(true);
    try {
      const result = await setMaintenanceMode({
        is_active: !isActive,
        message: message || 'Aplikasi sedang dalam pemeliharaan',
      });

      if (result.success) {
        await loadCurrentStatus();
        Alert.alert(
          'Berhasil',
          `Maintenance mode ${!isActive ? 'diaktifkan' : 'dimatikan'}`,
          [{ text: 'OK' }]
        );
      } else {
        Alert.alert('Error', result.error || 'Gagal mengubah status');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>🛠️ Admin Maintenance Control</Text>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Status Saat Ini</Text>
          {currentStatus ? (
            <>
              <View style={styles.statusRow}>
                <Text>Status:</Text>
                <Text style={[
                  styles.statusText, 
                  { color: currentStatus.is_active ? '#FF5722' : '#4CAF50' }
                ]}>
                  {currentStatus.is_active ? '🟡 MAINTENANCE AKTIF' : '🟢 NORMAL'}
                </Text>
              </View>
              <Text style={styles.statusMessage}>
                Pesan: {currentStatus.message || '(tidak ada pesan)'}
              </Text>
              <Text style={styles.statusTime}>
                Update: {new Date(currentStatus.updated_at).toLocaleString('id-ID')}
              </Text>
            </>
          ) : (
            <ActivityIndicator size="small" color="#666" />
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Kontrol Maintenance</Text>
          
          <View style={styles.switchContainer}>
            <Text style={styles.switchLabel}>
              Mode Maintenance: {isActive ? 'AKTIF' : 'NON-AKTIF'}
            </Text>
            <Switch
              value={isActive}
              onValueChange={() => {
                Alert.alert(
                  'Konfirmasi',
                  `Anda yakin ingin ${isActive ? 'menonaktifkan' : 'mengaktifkan'} maintenance mode?`,
                  [
                    { text: 'Batal', style: 'cancel' },
                    { text: 'Ya', onPress: handleToggleMaintenance },
                  ]
                );
              }}
              disabled={loading}
              trackColor={{ false: '#ddd', true: '#FF9800' }}
              thumbColor={isActive ? '#FF5722' : '#f4f3f4'}
            />
          </View>

          <Text style={styles.inputLabel}>Pesan untuk Pengguna:</Text>
          <TextInput
            style={styles.input}
            placeholder="Contoh: Aplikasi sedang update, coba lagi 5 menit..."
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={3}
            editable={!loading}
          />

          <View style={styles.buttonContainer}>
            <Button
              title={loading ? "Memproses..." : (isActive ? "Matikan Maintenance" : "Aktifkan Maintenance")}
              onPress={handleToggleMaintenance}
              disabled={loading}
              color={isActive ? "#4CAF50" : "#FF5722"}
            />
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>ℹ️ Cara Penggunaan:</Text>
          <Text style={styles.infoText}>
            1. <Text style={styles.bold}>Aktifkan maintenance</Text> saat mau update app atau perbaikan server
          </Text>
          <Text style={styles.infoText}>
            2. <Text style={styles.bold}>Isi pesan yang jelas</Text> agar user tahu kapan app akan kembali
          </Text>
          <Text style={styles.infoText}>
            3. <Text style={styles.bold}>Matikan maintenance</Text> setelah update selesai
          </Text>
          <Text style={styles.infoText}>
            4. Status berubah <Text style={styles.bold}>real-time</Text> ke semua user
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  statusText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  statusMessage: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
    fontStyle: 'italic',
  },
  statusTime: {
    fontSize: 12,
    color: '#999',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  switchLabel: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  inputLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    minHeight: 80,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    marginTop: 10,
  },
  infoCard: {
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1976D2',
  },
  infoText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
    lineHeight: 20,
  },
  bold: {
    fontWeight: 'bold',
  },
});

export default AdminMaintenanceScreen;