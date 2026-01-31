import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'SALDO_KAS_TRANSACTIONS';

export const saveSaldoKas = async (data: any[]) => {
  await AsyncStorage.setItem(KEY, JSON.stringify(data));
};

export const loadSaldoKas = async (): Promise<any[]> => {
  const json = await AsyncStorage.getItem(KEY);
  return json ? JSON.parse(json) : [];
};
