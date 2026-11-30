import React, { createContext, useContext } from 'react';

interface DeviceContextType {
  deviceType: 'phone' | 'desktop';
}

const DeviceContext = createContext<DeviceContextType>({ deviceType: 'phone' });

export function DeviceProvider({ children, deviceType }: { children: React.ReactNode; deviceType: 'phone' | 'desktop' }) {
  return (
    <DeviceContext.Provider value={{ deviceType }}>
      {children}
    </DeviceContext.Provider>
  );
}

export function useDevice() {
  return useContext(DeviceContext);
}
