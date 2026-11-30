import React, { useState } from 'react';
import { Smartphone, Monitor, X } from 'lucide-react';
import { DeviceMockup } from './DeviceMockup';
import { DeviceProvider } from './DeviceContext';

interface DeviceFrameWrapperProps {
  children: React.ReactNode;
  onExitDemo: () => void;
  initialDeviceType?: 'phone' | 'desktop';
}

export function DeviceFrameWrapper({ children, onExitDemo, initialDeviceType = 'phone' }: DeviceFrameWrapperProps) {
  const [deviceType, setDeviceType] = useState<'phone' | 'desktop'>(initialDeviceType);

  return (
    <DeviceProvider deviceType={deviceType}>
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-black dark:to-gray-900 py-4 sm:py-8 lg:py-12">
      {/* Controls */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setDeviceType('phone')}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg font-medium transition-all text-sm sm:text-base ${
                deviceType === 'phone'
                  ? 'bg-olo text-black shadow-lg'
                  : 'bg-secondary text-secondary-foreground hover:bg-accent'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span className="hidden sm:inline">Mobile</span>
            </button>
            <button
              onClick={() => setDeviceType('desktop')}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg font-medium transition-all text-sm sm:text-base ${
                deviceType === 'desktop'
                  ? 'bg-olo text-black shadow-lg'
                  : 'bg-secondary text-secondary-foreground hover:bg-accent'
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span className="hidden sm:inline">Desktop</span>
            </button>
          </div>
          
          <button
            onClick={onExitDemo}
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg bg-secondary text-secondary-foreground hover:bg-accent transition-colors text-sm sm:text-base font-medium"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Exit Demo</span>
            <span className="sm:hidden">Exit</span>
          </button>
        </div>
      </div>

      {/* Device Frame with Live App */}
      <div className="w-full max-w-7xl mx-auto">
        <DeviceMockup 
          type={deviceType} 
          onEnterApp={() => {}} 
          showLiveApp={true}
        >
          {children}
        </DeviceMockup>
      </div>

      {/* Info banner */}
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 sm:mt-8">
        <div className="bg-olo/10 border border-olo/20 rounded-lg sm:rounded-xl p-3 sm:p-4 text-center">
          <p className="text-xs sm:text-sm text-foreground">
            <span className="font-semibold">Live Demo:</span> This is a fully functional prototype. Switch between mobile and desktop views using the buttons above.
          </p>
        </div>
      </div>
    </div>
    </DeviceProvider>
  );
}
