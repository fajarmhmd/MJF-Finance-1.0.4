import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import * as FileSystem from 'expo-file-system/legacy';
import { BackHandler } from 'react-native';



const BuktiGambarListScreen = () => {
const navigation = useNavigation<any>();
  const [images, setImages] = useState<any[]>([]);
  

// File: BuktiGambarListScreen.tsx
// Di dalam fungsi loadData():

const loadData = async () => {
  try {
    // 🟡 **MASALAH**: Hanya ambil dari 1 sumber
    // const storedTransactions = await AsyncStorage.getItem('@MyApp:Transactions');
    
    // ✅ **PERBAIKAN**: Ambil dari DUA sumber
    const [projectTransactions, saldoKasTransactions] = await Promise.all([
      AsyncStorage.getItem('@MyApp:Transactions'),
      AsyncStorage.getItem('transactions-master-saldo') // TAMBAHKAN INI
    ]);
    
    // Gabungkan kedua data
    const proyek = projectTransactions ? JSON.parse(projectTransactions) : [];
    const saldoKas = saldoKasTransactions ? JSON.parse(saldoKasTransactions) : [];
    
    // Gabungkan semua transaksi
    const allTransactions = [...proyek, ...saldoKas];
    
    // Lanjutkan dengan filter transaksi yang punya imageUri
    const validImages = [];
    
    for (const trx of allTransactions) {
      if (!trx.imageUri) continue;
      const info = await (FileSystem as any).getInfoAsync(trx.imageUri);
      if (info.exists) {
        validImages.push(trx);
      }
    }
    
    setImages(validImages);
  } catch (error) {
    console.error('❌ Failed to load bukti gambar:', error);
  }
};
  
  

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

    useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        navigation.goBack();   // ⬅️ kembali, bukan keluar app
        return true;           // ⛔ cegah exit aplikasi
      };

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress
      );

      return () => {
        subscription.remove();
      };
    }, [navigation])
  );

  const formatDateSimple = (dateString: string) => {
  if (!dateString) return 'Tidak ada tanggal';
  
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      const timestamp = parseInt(dateString);
      if (!isNaN(timestamp)) {
        const dateFromTs = new Date(timestamp);
        return `${dateFromTs.getDate()}/${dateFromTs.getMonth() + 1}/${dateFromTs.getFullYear()}`;
      }
      return 'Tanggal tidak valid';
    }
    
    // Format: DD/M/YYYY (tanpa leading zero)
    return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
  } catch (error) {
    console.error('Error formatting date:', error);
    return 'Error tanggal';
  }
};


  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate(
          'BuktiGambarScreen' as never,
          {
            imageUri: item.imageUri,
            name: item.name,
            nominal: item.nominal,
            projectName: item.projectName,
            date: item.date,
          } as never
        )
      }
    >
      <Image source={{ uri: item.imageUri }} style={styles.image} />
      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.subtitle}>{item.projectName}</Text>
      <Text style={styles.subtitle}>{formatDateSimple(item.date)}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {images.length === 0 ? (
        <Text style={styles.empty}>Belum ada bukti gambar</Text>
      ) : (
        <FlatList
          data={images}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
        />
      )}
    </View>
  );
};

export default BuktiGambarListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    marginBottom: 16,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 200,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    padding: 8,
  },
  subtitle: {
    fontSize: 13,
    color: '#666',
    paddingHorizontal: 8,
    paddingBottom: 4,
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    color: '#888',
  },
});
