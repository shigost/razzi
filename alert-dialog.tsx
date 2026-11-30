import React, { useState, useEffect } from 'react';
import { MapPin, Camera, User, Clock, Search, Heart } from 'lucide-react';
import { HomeScreen } from './components/HomeScreen';
import { PhotographerMap } from './components/PhotographerMap';
import { BookingFlow } from './components/BookingFlow';
import { PhotographerProfile } from './components/PhotographerProfile';
import { OrderTracking } from './components/OrderTracking';
import { ProfileScreen } from './components/ProfileScreen';
import { PhotographersScreen } from './components/PhotographersScreen';
import { DiscoveryScreen } from './components/DiscoveryScreen';
import { AboutScreen } from './components/AboutScreen';
import { LoadingScreen } from './components/LoadingScreen';
import { NotFoundScreen } from './components/NotFoundScreen';
import { ThemeProvider, useTheme } from './components/ThemeProvider';
import { PWAInstallPrompt } from './components/PWAInstallPrompt';
import { PitchWebsite } from './components/PitchWebsite';
import { DeviceFrameWrapper } from './components/DeviceFrameWrapper';
import { PhotographerDashboard } from './components/PhotographerDashboard';
import { PhotographerJourney } from './components/PhotographerJourney';

function AppContent() {
  const [mode, setMode] = useState<'pitch' | 'app' | 'demo'>('pitch'); // Start in pitch mode
  const [deviceType, setDeviceType] = useState<'phone' | 'desktop'>('phone');
  const [activeScreen, setActiveScreen] = useState('home');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPhotographer, setSelectedPhotographer] = useState(null);
  const [currentBooking, setCurrentBooking] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  // List of implemented screens
  const implementedScreens = [
    'home',
    'about',
    'feed',
    'map',
    'booking',
    'photographer-profile',
    'photographers',
    'tracking',
    'profile',
    'photographer-journey'
  ];

  // Handle navigation
  const handleNavigate = (screen: string, data?: any) => {
    // Check if screen is implemented
    if (!implementedScreens.includes(screen)) {
      setActiveScreen('404');
      return;
    }

    if (screen === 'photographer-profile' && data) {
      setSelectedPhotographer(data);
    }
    if (screen === 'booking' && data) {
      setCurrentBooking(data);
    }
    setActiveScreen(screen);
  };

  // Get user location on app start
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.log('Location access denied, using default location');
          setUserLocation({ lat: 37.7749, lng: -122.4194 }); // San Francisco default
        }
      );
    }
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  const handleEnterApp = (selectedDeviceType: 'phone' | 'desktop') => {
    setMode('demo');
    setDeviceType(selectedDeviceType);
    setIsLoading(true);
    // Reset to home screen
    setActiveScreen('home');
  };

  const handleExitToHome = () => {
    setMode('pitch');
  };

  const handleExitDemo = () => {
    setMode('pitch');
    setIsLoading(false);
  };

  // Show pitch website first
  if (mode === 'pitch') {
    return <PitchWebsite onEnterApp={handleEnterApp} />;
  }

  const renderCurrentScreen = () => {
    switch (activeScreen) {
      case 'home':
        return <HomeScreen onNavigate={handleNavigate} userLocation={userLocation} />;
      case 'about':
        return <AboutScreen onNavigate={handleNavigate} />;
      case 'feed':
        return <DiscoveryScreen onNavigate={handleNavigate} />;
      case 'map':
        return <PhotographerMap onNavigate={handleNavigate} userLocation={userLocation} />;
      case 'booking':
        return <BookingFlow photographer={selectedPhotographer} onNavigate={handleNavigate} />;
      case 'photographer-profile':
        return <PhotographerProfile photographer={selectedPhotographer} onNavigate={handleNavigate} />;
      case 'photographers':
        return <PhotographersScreen onNavigate={handleNavigate} />;
      case 'tracking':
        return <OrderTracking booking={currentBooking} onNavigate={handleNavigate} />;
      case 'profile':
        return <ProfileScreen onNavigate={handleNavigate} />;
      case 'photographer-journey':
        return <PhotographerJourney onNavigate={handleNavigate} />;
      case '404':
        return <NotFoundScreen onNavigate={handleNavigate} />;
      default:
        return <NotFoundScreen onNavigate={handleNavigate} />;
    }
  };

  const shouldShowTabBar = !['booking', 'photographer-profile', 'tracking', 'photographer-journey', 'about', '404'].includes(activeScreen);

  // Desktop demo mode - full width layout without mobile constraints
  if (mode === 'demo' && deviceType === 'desktop') {
    return (
      <DeviceFrameWrapper onExitDemo={handleExitDemo} initialDeviceType={deviceType}>
        {isLoading ? (
          <LoadingScreen onLoadingComplete={handleLoadingComplete} />
        ) : (
          <div className="relative min-h-screen bg-background flex flex-col">
            {/* Top Navigation Bar */}
            {shouldShowTabBar && (
              <div className="sticky top-0 left-0 right-0 bg-background border-b border-border z-10">
                <div className="flex items-center justify-around px-6 py-3">
                  <TabBarItem
                    icon={MapPin}
                    label="Home"
                    isActive={activeScreen === 'home'}
                    onPress={() => handleNavigate('home')}
                  />
                  <TabBarItem
                    icon={Heart}
                    label="Feed"
                    isActive={activeScreen === 'feed'}
                    onPress={() => handleNavigate('feed')}
                  />
                  <TabBarItem
                    icon={Search}
                    label="Explore"
                    isActive={activeScreen === 'photographers'}
                    onPress={() => handleNavigate('photographers')}
                  />
                  <TabBarItem
                    icon={Clock}
                    label="Activity"
                    isActive={activeScreen === 'tracking'}
                    onPress={() => handleNavigate('tracking')}
                  />
                  <TabBarItem
                    icon={User}
                    label="Profile"
                    isActive={activeScreen === 'profile'}
                    onPress={() => handleNavigate('profile')}
                  />
                </div>
              </div>
            )}

            {/* Main Content */}
            <main className="flex-1 relative bg-background overflow-y-auto">
              {renderCurrentScreen()}
            </main>
            
            {/* PWA Install Prompt */}
            <PWAInstallPrompt />
          </div>
        )}
      </DeviceFrameWrapper>
    );
  }

  // Mobile demo mode - simple mobile layout inside phone mockup
  if (mode === 'demo' && deviceType === 'phone') {
    return (
      <DeviceFrameWrapper onExitDemo={handleExitDemo} initialDeviceType={deviceType}>
        {isLoading ? (
          <LoadingScreen onLoadingComplete={handleLoadingComplete} />
        ) : (
          <div className="relative min-h-screen bg-background flex flex-col">
            {/* Main Content */}
            <main className="flex-1 relative bg-background overflow-y-auto pb-16">
              {renderCurrentScreen()}
            </main>

            {/* Bottom Tab Bar */}
            {shouldShowTabBar && (
              <div className="absolute bottom-0 left-0 right-0 bg-background border-t border-border">
                <div className="flex items-center justify-around px-4 py-2">
                  <TabBarItem
                    icon={MapPin}
                    label="Home"
                    isActive={activeScreen === 'home'}
                    onPress={() => handleNavigate('home')}
                  />
                  <TabBarItem
                    icon={Heart}
                    label="Feed"
                    isActive={activeScreen === 'feed'}
                    onPress={() => handleNavigate('feed')}
                  />
                  <TabBarItem
                    icon={Search}
                    label="Explore"
                    isActive={activeScreen === 'photographers'}
                    onPress={() => handleNavigate('photographers')}
                  />
                  <TabBarItem
                    icon={Clock}
                    label="Activity"
                    isActive={activeScreen === 'tracking'}
                    onPress={() => handleNavigate('tracking')}
                  />
                  <TabBarItem
                    icon={User}
                    label="Profile"
                    isActive={activeScreen === 'profile'}
                    onPress={() => handleNavigate('profile')}
                  />
                </div>
              </div>
            )}
            
            {/* PWA Install Prompt */}
            <PWAInstallPrompt />
          </div>
        )}
      </DeviceFrameWrapper>
    );
  }

  // App mode (not in demo) - mobile app with desktop constraints
  const appContent = (
    <div className="min-h-screen bg-background">
      {/* Desktop Background */}
      <div className="hidden md:block fixed inset-0 bg-gradient-to-b from-gray-100 to-white dark:from-gray-900 dark:to-black -z-10" />
      
      {/* Exit Demo Button - Only show in app mode, not demo mode */}
      {mode === 'app' && (
        <div className="fixed top-4 right-4 z-50 md:flex md:justify-center md:left-0 md:right-0">
          <div className="md:max-w-md md:w-full md:flex md:justify-end md:px-4">
            <button
              onClick={handleExitToHome}
              className="px-3 sm:px-4 py-1.5 sm:py-2 bg-secondary/80 backdrop-blur-sm text-secondary-foreground rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium hover:bg-accent transition-colors shadow-lg border border-border"
            >
              Exit Demo
            </button>
          </div>
        </div>
      )}

      {/* Mobile App Container with Desktop Constraints */}
      <div className="md:flex md:items-start md:justify-center md:min-h-screen md:pt-8 md:pb-24">
        <div className="w-full md:max-w-md md:mx-auto md:shadow-2xl md:rounded-3xl md:overflow-hidden md:border md:border-border/50 md:my-8">
          {/* Main Content */}
          <main className="relative bg-background md:min-h-[800px]">
            {renderCurrentScreen()}
          </main>

          {/* Bottom Tab Bar */}
          {shouldShowTabBar && (
            <div className="fixed md:absolute bottom-0 left-0 right-0 bg-background border-t border-border safe-area-pb md:static">
              <div className="flex items-center justify-around px-4 py-2">
                <TabBarItem
                  icon={MapPin}
                  label="Home"
                  isActive={activeScreen === 'home'}
                  onPress={() => handleNavigate('home')}
                />
                <TabBarItem
                  icon={Heart}
                  label="Feed"
                  isActive={activeScreen === 'feed'}
                  onPress={() => handleNavigate('feed')}
                />
                <TabBarItem
                  icon={Search}
                  label="Explore"
                  isActive={activeScreen === 'photographers'}
                  onPress={() => handleNavigate('photographers')}
                />
                <TabBarItem
                  icon={Clock}
                  label="Activity"
                  isActive={activeScreen === 'tracking'}
                  onPress={() => handleNavigate('tracking')}
                />
                <TabBarItem
                  icon={User}
                  label="Profile"
                  isActive={activeScreen === 'profile'}
                  onPress={() => handleNavigate('profile')}
                />
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* PWA Install Prompt */}
      <PWAInstallPrompt />
    </div>
  );

  return appContent;
}

interface TabBarItemProps {
  icon: React.ElementType;
  label: string;
  isActive: boolean;
  onPress: () => void;
}

function TabBarItem({ icon: Icon, label, isActive, onPress }: TabBarItemProps) {
  return (
    <button
      onClick={onPress}
      className={`flex flex-col items-center py-2 px-3 min-w-[60px] transition-colors ${
        isActive ? 'text-olo' : 'text-muted-foreground'
      }`}
    >
      <Icon size={24} className="mb-1" />
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}