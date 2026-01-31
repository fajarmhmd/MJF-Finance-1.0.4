// src/contexts/MaintenanceContext.tsx - VERSI ALTERNATIF
import React, { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '../lib/supabase';
import { RealtimePostgresChangesPayload } from '@supabase/supabase-js';

// Type untuk maintenance status
interface MaintenanceStatus {
  id: string;
  is_active: boolean;
  message: string;
  start_time?: string;
  end_time?: string;
  created_at: string;
  updated_at: string;
}

interface MaintenanceContextType {
  isMaintenance: boolean;
  maintenanceMessage: string;
  isLoading: boolean;
  checkMaintenanceStatus: () => Promise<void>;
}

const MaintenanceContext = createContext<MaintenanceContextType>({
  isMaintenance: false,
  maintenanceMessage: '',
  isLoading: true,
  checkMaintenanceStatus: async () => {},
});

export const MaintenanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMaintenance, setIsMaintenance] = useState(false);
  const [maintenanceMessage, setMaintenanceMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const checkMaintenanceStatus = async () => {
    try {
      const { data, error } = await supabase
        .from('maintenance_status')
        .select('*')
        .limit(1)
        .single();

              console.log('📊 Supabase response:', { data, error }); // <-- TAMBAHKAN INI


      if (error) {
        console.warn('⚠️ Maintenance check error:', error.message);
        setIsMaintenance(false);
        return;
      }

      if (data) {
                console.log('✅ Maintenance data found:', data); // <-- TAMBAHKAN INI

        const status = data as MaintenanceStatus;
        setIsMaintenance(status.is_active);
        setMaintenanceMessage(status.message || 'Aplikasi sedang dalam pemeliharaan');
      }
    } catch (error) {
      console.error('❌ Maintenance check failed:', error);
      setIsMaintenance(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Cek status awal
        console.log('🏁 MaintenanceProvider MOUNTED'); // <-- TAMBAHKAN INI

    checkMaintenanceStatus();

    // Setup real-time subscription
    const setupRealtimeSubscription = async () => {
      const channel = supabase
        .channel('maintenance-debug')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'maintenance_status',
          },
          (payload: RealtimePostgresChangesPayload<MaintenanceStatus>) => {
            console.log('📡 Realtime update:', payload);
             console.log('📡 REAL-TIME UPDATE RECEIVED:', payload); // <-- TAMBAHKAN INI
          console.log('📡 Event type:', payload.eventType); // <-- TAMBAHKAN INI
          console.log('📡 New data:', payload.new); // <-- TAMBAHKAN INI
            if (payload.new && 'is_active' in payload.new) {
                
            const newStatus = payload.new as MaintenanceStatus;
            setIsMaintenance(newStatus.is_active);
            setMaintenanceMessage(newStatus.message || 'Aplikasi sedang dalam pemeliharaan');
}
          }
        )
        .subscribe();
                console.log('🔌 Channel subscription status:', status); // <-- TAMBAHKAN INI


      return channel;
    };

    let subscription: any;
    setupRealtimeSubscription().then(channel => {
      subscription = channel;
    });

    return () => {
              console.log('🔌 Unsubscribing from channel'); // <-- TAMBAHKAN INI

      if (subscription) {
        supabase.removeChannel(subscription);
      }
    };
  }, []);

  return (
    <MaintenanceContext.Provider
      value={{
        isMaintenance,
        maintenanceMessage,
        isLoading,
        checkMaintenanceStatus,
      }}
    >
      {children}
    </MaintenanceContext.Provider>
  );
};

export const useMaintenance = () => useContext(MaintenanceContext);