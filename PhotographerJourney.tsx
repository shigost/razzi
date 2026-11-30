import React from 'react';
import { Play } from 'lucide-react';

interface DeviceMockupProps {
  type: 'phone' | 'desktop';
  onEnterApp: () => void;
  showLiveApp?: boolean;
  children?: React.ReactNode;
}

export function DeviceMockup({ type, onEnterApp, showLiveApp = false, children }: DeviceMockupProps) {
  if (type === 'phone') {
    return <PhoneMockup onEnterApp={onEnterApp} showLiveApp={showLiveApp}>{children}</PhoneMockup>;
  }
  return <DesktopMockup onEnterApp={onEnterApp} showLiveApp={showLiveApp}>{children}</DesktopMockup>;
}

function PhoneMockup({ onEnterApp, showLiveApp = false, children }: { onEnterApp: () => void; showLiveApp?: boolean; children?: React.ReactNode }) {
  return (
    <div className="relative mx-auto px-4 sm:px-0 w-full" style={{ maxWidth: '420px' }}>
      {/* Glow effect */}
      <div className="absolute inset-0 bg-olo/20 blur-3xl scale-110 rounded-full" />
      
      {/* iPhone Frame */}
      <div className="relative bg-gray-900 rounded-[2.5rem] sm:rounded-[3rem] p-2.5 sm:p-3 shadow-2xl">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 sm:w-36 h-6 sm:h-7 bg-gray-900 rounded-b-3xl z-10" />
        
        {/* Screen */}
        <div className="relative bg-white dark:bg-black rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden aspect-[9/19.5] border-4 border-gray-900">
          {showLiveApp ? (
            // Live App Content
            <div className="absolute inset-0 overflow-y-auto overflow-x-hidden scrollbar-hide">
              {children}
            </div>
          ) : (
          // Demo Screenshot
          <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white dark:from-black dark:via-gray-900 dark:to-black">
            {/* Status Bar */}
            <div className="absolute top-0 left-0 right-0 h-12 flex items-center justify-between px-8 pt-2 text-xs font-medium">
              <span className="dark:text-white">9:41</span>
              <div className="flex items-center gap-1">
                <div className="w-4 h-2.5 border border-current rounded-sm dark:text-white" />
                <div className="w-1 h-2.5 bg-current rounded-sm dark:bg-white" />
              </div>
            </div>

            {/* App Preview - Home Screen */}
            <div className="pt-16 px-6">
              {/* Header */}
              <div className="mb-6">
                <h1 className="text-2xl font-bold dark:text-white mb-1">Find Photographers</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Near you in San Francisco</p>
              </div>

              {/* Map Preview */}
              <div className="relative h-64 bg-gray-200 dark:bg-gray-800 rounded-3xl mb-6 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-200 dark:from-gray-700 dark:to-gray-800">
                  {/* Map markers */}
                  <div className="absolute top-12 left-12 w-8 h-8 bg-olo rounded-full flex items-center justify-center shadow-lg animate-pulse">
                    <div className="w-3 h-3 bg-black rounded-full" />
                  </div>
                  <div className="absolute top-32 right-16 w-8 h-8 bg-olo rounded-full flex items-center justify-center shadow-lg animate-pulse" style={{ animationDelay: '0.3s' }}>
                    <div className="w-3 h-3 bg-black rounded-full" />
                  </div>
                  <div className="absolute bottom-16 left-20 w-8 h-8 bg-olo rounded-full flex items-center justify-center shadow-lg animate-pulse" style={{ animationDelay: '0.6s' }}>
                    <div className="w-3 h-3 bg-black rounded-full" />
                  </div>
                </div>
              </div>

              {/* Session Types */}
              <div className="space-y-3 mb-20">
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 border border-gray-200 dark:border-gray-700 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-olo/10 rounded-xl flex items-center justify-center">
                        <span className="text-lg">📸</span>
                      </div>
                      <div>
                        <div className="font-semibold text-sm dark:text-white">Paparazzi</div>
                        <div className="text-xs text-gray-500">30 min • 50 photos</div>
                      </div>
                    </div>
                    <div className="font-bold dark:text-white">$300</div>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 border border-gray-200 dark:border-gray-700 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-olo/10 rounded-xl flex items-center justify-center">
                        <span className="text-lg">💼</span>
                      </div>
                      <div>
                        <div className="font-semibold text-sm dark:text-white">Business</div>
                        <div className="text-xs text-gray-500">1 hour • 100 photos</div>
                      </div>
                    </div>
                    <div className="font-bold dark:text-white">$500</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Tab Bar */}
            <div className="absolute bottom-0 left-0 right-0 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-t border-gray-200 dark:border-gray-800 pb-6">
              <div className="flex items-center justify-around px-6 py-2">
                <div className="flex flex-col items-center text-olo">
                  <div className="w-6 h-6 mb-1">📍</div>
                  <span className="text-[10px] font-medium">Home</span>
                </div>
                <div className="flex flex-col items-center text-gray-400">
                  <div className="w-6 h-6 mb-1">❤️</div>
                  <span className="text-[10px]">Feed</span>
                </div>
                <div className="flex flex-col items-center text-gray-400">
                  <div className="w-6 h-6 mb-1">🔍</div>
                  <span className="text-[10px]">Explore</span>
                </div>
                <div className="flex flex-col items-center text-gray-400">
                  <div className="w-6 h-6 mb-1">⏱️</div>
                  <span className="text-[10px]">Activity</span>
                </div>
                <div className="flex flex-col items-center text-gray-400">
                  <div className="w-6 h-6 mb-1">👤</div>
                  <span className="text-[10px]">Profile</span>
                </div>
              </div>
            </div>

            {/* Play Overlay */}
            <button
              onClick={onEnterApp}
              className="absolute inset-0 bg-black/20 flex items-center justify-center group hover:bg-black/30 transition-all z-20"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-olo rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
                <Play className="w-8 h-8 sm:w-10 sm:h-10 text-black fill-black ml-1" />
              </div>
            </button>
          </div>
          )}
        </div>
      </div>

      {/* Label */}
      <div className="text-center mt-4 sm:mt-6">
        <p className="text-xs sm:text-sm font-medium text-muted-foreground">iOS Mobile App</p>
      </div>
    </div>
  );
}

function DesktopMockup({ onEnterApp, showLiveApp = false, children }: { onEnterApp: () => void; showLiveApp?: boolean; children?: React.ReactNode }) {
  return (
    <div className="relative mx-auto px-4 sm:px-6 w-full" style={{ maxWidth: '1200px' }}>
      {/* Glow effect */}
      <div className="absolute inset-0 bg-olo/10 blur-3xl scale-110" />
      
      {/* MacBook Frame */}
      <div className="relative">
        {/* Screen */}
        <div className="relative bg-gray-900 rounded-t-xl sm:rounded-t-2xl p-2 sm:p-3 shadow-2xl">
          <div className={`relative bg-white dark:bg-black rounded-lg overflow-hidden border border-gray-800 sm:border-2 ${showLiveApp ? '' : 'aspect-[16/10]'}`} style={showLiveApp ? { minHeight: '600px', height: '70vh', maxHeight: '800px' } : {}}>
            {showLiveApp ? (
              // Live App Content
              <div className="h-full overflow-y-auto overflow-x-hidden scrollbar-hide">
                {children}
              </div>
            ) : (
              // Demo Screenshot
              <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white dark:from-black dark:via-gray-900 dark:to-black">
              {/* Top Bar */}
              <div className="absolute top-0 left-0 right-0 h-12 sm:h-14 lg:h-16 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 bg-olo rounded-lg sm:rounded-xl flex items-center justify-center">
                    <span className="text-sm sm:text-base lg:text-xl">📸</span>
                  </div>
                  <div>
                    <h1 className="text-xs sm:text-sm lg:text-base font-bold dark:text-white">Razzi</h1>
                    <p className="text-[10px] sm:text-xs text-gray-500 hidden sm:block">Dashboard</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <button className="px-2.5 py-1.5 sm:px-3 sm:py-2 lg:px-4 bg-olo text-black rounded-md sm:rounded-lg text-[10px] sm:text-xs lg:text-sm font-semibold">
                    Book Now
                  </button>
                </div>
              </div>

              {/* Main Content */}
              <div className="pt-16 sm:pt-20 px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8 grid grid-cols-3 gap-3 sm:gap-4 lg:gap-6 h-full">
                {/* Left Sidebar */}
                <div className="col-span-1 space-y-2 sm:space-y-3 lg:space-y-4">
                  <div className="bg-white dark:bg-gray-900 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 border border-gray-200 dark:border-gray-700 h-32 sm:h-40 lg:h-48">
                    <h3 className="text-xs sm:text-sm lg:text-base font-semibold mb-2 sm:mb-3 lg:mb-4 dark:text-white">Quick Stats</h3>
                    <div className="space-y-1.5 sm:space-y-2 lg:space-y-3">
                      <div className="flex justify-between text-[10px] sm:text-xs lg:text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Active Sessions</span>
                        <span className="font-semibold dark:text-white">12</span>
                      </div>
                      <div className="flex justify-between text-[10px] sm:text-xs lg:text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Total Bookings</span>
                        <span className="font-semibold dark:text-white">487</span>
                      </div>
                      <div className="flex justify-between text-[10px] sm:text-xs lg:text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Revenue</span>
                        <span className="font-semibold dark:text-white">$24.5K</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-900 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 border border-gray-200 dark:border-gray-700">
                    <h3 className="text-xs sm:text-sm lg:text-base font-semibold mb-2 sm:mb-3 dark:text-white">Packages</h3>
                    <div className="space-y-1.5 sm:space-y-2 text-[10px] sm:text-xs lg:text-sm">
                      <div className="p-2 sm:p-2.5 lg:p-3 bg-olo/10 rounded-lg">
                        <div className="flex justify-between">
                          <span className="font-medium dark:text-white">Paparazzi</span>
                          <span className="text-olo font-semibold">$300</span>
                        </div>
                      </div>
                      <div className="p-2 sm:p-2.5 lg:p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
                        <div className="flex justify-between">
                          <span className="font-medium dark:text-white">Business</span>
                          <span className="font-semibold dark:text-white">$500</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Main Map Area */}
                <div className="col-span-2">
                  <div className="relative h-full bg-gray-200 dark:bg-gray-800 rounded-2xl sm:rounded-3xl overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-200 dark:from-gray-700 dark:to-gray-800">
                      {/* Map markers */}
                      <div className="absolute top-1/4 left-1/4 w-6 h-6 sm:w-8 sm:h-8 lg:w-12 lg:h-12 bg-olo rounded-full flex items-center justify-center shadow-lg animate-pulse">
                        <div className="w-2 h-2 sm:w-3 sm:h-3 lg:w-4 lg:h-4 bg-black rounded-full" />
                      </div>
                      <div className="absolute top-1/2 right-1/3 w-6 h-6 sm:w-8 sm:h-8 lg:w-12 lg:h-12 bg-olo rounded-full flex items-center justify-center shadow-lg animate-pulse" style={{ animationDelay: '0.3s' }}>
                        <div className="w-2 h-2 sm:w-3 sm:h-3 lg:w-4 lg:h-4 bg-black rounded-full" />
                      </div>
                      <div className="absolute bottom-1/4 left-1/2 w-6 h-6 sm:w-8 sm:h-8 lg:w-12 lg:h-12 bg-olo rounded-full flex items-center justify-center shadow-lg animate-pulse" style={{ animationDelay: '0.6s' }}>
                        <div className="w-2 h-2 sm:w-3 sm:h-3 lg:w-4 lg:h-4 bg-black rounded-full" />
                      </div>
                      <div className="absolute top-2/3 right-1/4 w-6 h-6 sm:w-8 sm:h-8 lg:w-12 lg:h-12 bg-olo rounded-full flex items-center justify-center shadow-lg animate-pulse" style={{ animationDelay: '0.9s' }}>
                        <div className="w-2 h-2 sm:w-3 sm:h-3 lg:w-4 lg:h-4 bg-black rounded-full" />
                      </div>
                    </div>

                    {/* Map Info Card */}
                    <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 lg:bottom-6 lg:left-6 lg:right-6 bg-white dark:bg-gray-900 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 shadow-xl border border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-xs sm:text-sm lg:text-base font-semibold mb-0.5 sm:mb-1 dark:text-white">8 Photographers Nearby</h4>
                          <p className="text-[10px] sm:text-xs lg:text-sm text-gray-600 dark:text-gray-400">Average 2 min away</p>
                        </div>
                        <div className="flex items-center gap-1 sm:gap-2">
                          <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full animate-pulse" />
                          <span className="text-[10px] sm:text-xs lg:text-sm font-medium text-gray-600 dark:text-gray-400">Live</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Play Overlay */}
              <button
                onClick={onEnterApp}
                className="absolute inset-0 bg-black/20 flex items-center justify-center group hover:bg-black/30 transition-all z-20"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-olo rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
                  <Play className="w-10 h-10 sm:w-12 sm:h-12 text-black fill-black ml-1" />
                </div>
              </button>
            </div>
            )}
          </div>
        </div>

        {/* Base */}
        <div className="h-4 sm:h-6 bg-gradient-to-b from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-800 rounded-b-xl sm:rounded-b-2xl" />
        
        {/* Notch */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 sm:w-48 h-1.5 sm:h-2 bg-gray-400 dark:bg-gray-600 rounded-t-lg" />
      </div>

      {/* Label */}
      <div className="text-center mt-4 sm:mt-6">
        <p className="text-xs sm:text-sm font-medium text-muted-foreground">Desktop Dashboard</p>
      </div>
    </div>
  );
}
