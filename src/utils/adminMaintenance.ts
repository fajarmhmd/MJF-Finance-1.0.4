// src/utils/adminMaintenance.ts
import { supabase } from '../lib/supabase';

export interface MaintenanceConfig {
  is_active: boolean;
  message?: string;
  start_time?: Date;
  end_time?: Date;
}

export interface MaintenanceStatus {
  id: string;
  is_active: boolean;
  message: string;
  start_time?: string;
  end_time?: string;
  created_at: string;
  updated_at: string;
}

export const setMaintenanceMode = async (config: MaintenanceConfig) => {
  try {
    // Cek dulu apakah ada data
    const { data: existingData } = await supabase
      .from('maintenance_status')
      .select('id')
      .limit(1)
      .single();

    let error;

    if (existingData) {
      // Update jika sudah ada
      const { error: updateError } = await supabase
        .from('maintenance_status')
        .update({
          is_active: config.is_active,
          message: config.message || 'Aplikasi sedang dalam pemeliharaan',
          start_time: config.start_time?.toISOString(),
          end_time: config.end_time?.toISOString(),
        })
        .eq('id', existingData.id);
      
      error = updateError;
    } else {
      // Insert jika belum ada
      const { error: insertError } = await supabase
        .from('maintenance_status')
        .insert({
          is_active: config.is_active,
          message: config.message || 'Aplikasi sedang dalam pemeliharaan',
          start_time: config.start_time?.toISOString(),
          end_time: config.end_time?.toISOString(),
        });
      
      error = insertError;
    }

    if (error) throw error;

    console.log(`✅ Maintenance ${config.is_active ? 'diaktifkan' : 'dinonaktifkan'}`);
    return { success: true };
  } catch (error: any) {
    console.error('❌ Gagal set maintenance:', error.message);
    return { success: false, error: error.message };
  }
};

export const getMaintenanceStatus = async () => {
  try {
    const { data, error } = await supabase
      .from('maintenance_status')
      .select('*')
      .limit(1)
      .single();

    if (error) throw error;

    return { 
      success: true, 
      data: data as MaintenanceStatus 
    };
  } catch (error: any) {
    console.error('❌ Gagal get maintenance status:', error.message);
    return { success: false, error: error.message };
  }
};

// Helper untuk toggle maintenance
export const toggleMaintenanceMode = async (message?: string) => {
  const currentStatus = await getMaintenanceStatus();
  
  if (!currentStatus.success || !currentStatus.data) {
    // Jika error atau data tidak ada, aktifkan maintenance dengan default message
    return await setMaintenanceMode({
      is_active: true,
      message: message || 'Aplikasi sedang dalam pemeliharaan',
    });
  }

  const newStatus = !currentStatus.data.is_active;
  const defaultMessage = 'Aplikasi sedang dalam pemeliharaan';
  
  return await setMaintenanceMode({
    is_active: newStatus,
    message: message || currentStatus.data.message || defaultMessage,
  });
};