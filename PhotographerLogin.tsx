import React, { useState, useRef, useEffect } from 'react';
import { 
  Camera, Home, Users, Images, MapPin, X, Settings, 
  User, Bell, Bookmark, Heart, Share, Moon, Sun,
  ChevronRight, Aperture, FileText, Briefcase, LogOut,
  Calendar, DollarSign
} from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useTheme } from './ThemeProvider';

interface SideNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (screen: string, data?: any) => void;
  activeScreen: string;
  userType?: 'client' | 'photographer';
}

export function SideNavigation({ isOpen, onClose, onNavigate, activeScreen, userType = 'client' }: SideNavigationProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [touchStart, setTouchStart] = useState({ x: 0, y: 0 });
  const navRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  // Navigation items based on user type
  const clientNavigationItems = [
    { 
      key: 'discovery', 
      label: 'Discover', 
      icon: Camera,
      description: 'Browse photography styles',
      badge: 'New'
    },
    { 
      key: 'home', 
      label: 'Studio', 
      icon: Home,
      description: 'Your personal photo studio'
    },
    { 
      key: 'photographers', 
      label: 'Artists', 
      icon: Users,
      description: 'Find talented photographers',
      badge: '12'
    },
    { 
      key: 'gallery', 
      label: 'Gallery', 
      icon: Images,
      description: 'Your photo collection'
    },
    { 
      key: 'map', 
      label: 'Locations', 
      icon: MapPin,
      description: 'Nearby photographers'
    }
  ];

  const photographerNavigationItems = [
    { 
      key: 'photographer-dashboard', 
      label: 'Dashboard', 
      icon: Briefcase,
      description: 'Your business overview',
      badge: '3'
    },
    { 
      key: 'discovery', 
      label: 'Explore', 
      icon: Camera,
      description: 'See what others are creating'
    },
    { 
      key: 'gallery', 
      label: 'Portfolio', 
      icon: Images,
      description: 'Manage your work'
    },
    { 
      key: 'photographers', 
      label: 'Community', 
      icon: Users,
      description: 'Connect with other artists'
    }
  ];

  const navigationItems = userType === 'photographer' ? photographerNavigationItems : clientNavigationItems;

  const profileItems = userType === 'photographer' 
    ? [
        {
          key: 'profile',
          label: 'Profile',
          icon: User,
          description: 'Manage your photographer profile'
        },
        {
          key: 'bookings',
          label: 'Bookings',
          icon: Calendar,
          description: 'Manage client sessions'
        },
        {
          key: 'earnings',
          label: 'Earnings',
          icon: DollarSign,
          description: 'Track your income'
        },
        {
          key: 'notifications',
          label: 'Notifications',
          icon: Bell,
          description: 'Stay updated',
          badge: '5'
        }
      ]
    : [
        {
          key: 'profile',
          label: 'Profile',
          icon: User,
          description: 'Manage your account'
        },
        {
          key: 'saved',
          label: 'Saved',
          icon: Bookmark,
          description: 'Your saved photos'
        },
        {
          key: 'liked',
          label: 'Liked',
          icon: Heart,
          description: 'Photos you liked'
        },
        {
          key: 'notifications',
          label: 'Notifications',
          icon: Bell,
          description: 'Stay updated',
          badge: '3'
        }
      ];

  const settingsItems = [
    {
      key: 'settings',
      label: 'Settings',
      icon: Settings,
      description: 'App preferences'
    },
    {
      key: 'terms',
      label: 'Terms & Privacy',
      icon: FileText,
      description: 'Legal information'
    },
    {
      key: 'share',
      label: 'Share App',
      icon: Share,
      description: 'Tell your friends'
    }
  ];

  // Handle navigation and close
  const handleNavigate = (screen: string) => {
    onNavigate(screen);
    onClose();
  };

  // Handle logout (demo feature)
  const handleLogout = () => {
    if (userType === 'photographer') {
      onNavigate('photographer-login');
    } else {
      onNavigate('discovery');
    }
    onClose();
  };

  // Touch/drag handling for smooth interaction
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart({
      x: e.touches[0].clientX,
      y: e.touches[0].clientY
    });
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    
    const deltaX = e.touches[0].clientX - touchStart.x;
    
    // Only allow dragging to the left (negative deltaX)
    if (deltaX < 0) {
      setDragX(Math.max(deltaX, -320)); // Max drag distance
    }
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    
    // Close if dragged more than 50% or dragged quickly
    if (dragX < -160 || (dragX < -50 && Math.abs(dragX) > 50)) {
      onClose();
    }
    
    setDragX(0);
    setIsDragging(false);
  };

  // Mouse drag handling
  const handleMouseDown = (e: React.MouseEvent) => {
    setTouchStart({
      x: e.clientX,
      y: e.clientY
    });
    setIsDragging(true);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - touchStart.x;
    
    if (deltaX < 0) {
      setDragX(Math.max(deltaX, -320));
    }
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    
    if (dragX < -160 || (dragX < -50 && Math.abs(dragX) > 50)) {
      onClose();
    }
    
    setDragX(0);
    setIsDragging(false);
  };

  // Mouse event listeners
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragX, touchStart]);

  // Theme toggle handler
  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  if (!isOpen && dragX === 0) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        ref={backdropRef}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-md transition-opacity duration-300 ease-out ${
          isOpen && dragX === 0 ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      {/* Navigation Panel */}
      <div
        ref={navRef}
        className={`fixed left-0 top-0 bottom-0 z-50 w-80 max-w-[85vw] bg-nav-themed border-r border-themed transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          transform: `translateX(${isOpen ? dragX : -320}px)`
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
      >
        {/* Header */}
        <div className="relative p-6 pb-4 border-b border-themed">
          {/* Camera-inspired header background */}
          <div className="absolute inset-0 bg-gradient-to-r from-olo/5 to-transparent"></div>
          
          <div className="relative flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 camera-button aperture-animation flex items-center justify-center">
                <Aperture className="text-warm-dark" size={18} />
              </div>
              <div>
                <h2 className="font-headline text-themed-primary">Razzi</h2>
                <p className="text-xs text-themed-secondary">
                  {userType === 'photographer' ? 'Photographer Portal' : 'On-demand photography'}
                </p>
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="w-8 h-8 rounded-full hover:bg-warm-medium/20 transition-all duration-300"
            >
              <X size={18} className="text-themed-secondary" />
            </Button>
          </div>

          {/* User Profile Section */}
          <Card className="mt-4 p-3 bg-card-themed border-themed">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <ImageWithFallback
                  src={userType === 'photographer' 
                    ? "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face"
                    : "https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=80&h=80&fit=crop&crop=face"
                  }
                  alt="User Avatar"
                  className="w-12 h-12 rounded-full border-2 border-olo/20"
                />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-olo rounded-full border-2 border-background flex items-center justify-center">
                  <Camera className="text-jet-black" size={8} />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-themed-primary">
                  {userType === 'photographer' ? 'Alex Chen' : 'Sarah Wilson'}
                </h3>
                <p className="text-sm text-themed-secondary">
                  @{userType === 'photographer' ? 'alexchen' : 'sarahw'}
                </p>
                <div className="flex items-center space-x-1 mt-1">
                  <Badge variant="outline" className="text-xs px-2 py-0 border-olo/30 text-olo">
                    {userType === 'photographer' ? 'Pro' : 'Member'}
                  </Badge>
                </div>
              </div>
              <ChevronRight size={16} className="text-themed-secondary" />
            </div>
          </Card>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {/* Main Navigation */}
          <div className="p-4">
            <div className="mb-2 flex items-center space-x-2">
              <div className="w-1 h-4 bg-olo rounded-full"></div>
              <h3 className="text-sm font-medium text-themed-secondary uppercase tracking-wider">Navigate</h3>
            </div>
            
            <div className="space-y-1">
              {navigationItems.map(({ key, label, icon: Icon, description, badge }) => (
                <button
                  key={key}
                  onClick={() => handleNavigate(key)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 ease-out group relative ${
                    activeScreen === key
                      ? 'bg-olo/10 text-olo border border-olo/20'
                      : 'text-themed-secondary hover:text-themed-primary hover:bg-warm-medium/10'
                  }`}
                >
                  {/* Camera-style icon container */}
                  <div className={`relative p-2 rounded-lg transition-all duration-300 ease-out ${
                    activeScreen === key
                      ? 'bg-olo/10'
                      : 'group-hover:bg-warm-medium/20'
                  }`}>
                    <Icon 
                      size={18} 
                      className={`transition-all duration-300 ease-out ${
                        activeScreen === key
                          ? 'text-olo'
                          : 'text-themed-secondary group-hover:text-themed-primary'
                      }`}
                    />
                    
                    {/* Camera-style focus corners for active state */}
                    {activeScreen === key && (
                      <>
                        <div className="absolute top-0 left-0 w-2 h-2 border-l border-t border-olo/60"></div>
                        <div className="absolute top-0 right-0 w-2 h-2 border-r border-t border-olo/60"></div>
                        <div className="absolute bottom-0 left-0 w-2 h-2 border-l border-b border-olo/60"></div>
                        <div className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-olo/60"></div>
                      </>
                    )}
                  </div>
                  
                  <div className="flex-1 text-left">
                    <div className="flex items-center space-x-2">
                      <span className={`font-medium transition-all duration-300 ease-out ${
                        activeScreen === key
                          ? 'text-olo'
                          : 'text-themed-primary group-hover:text-themed-primary'
                      }`}>
                        {label}
                      </span>
                      {badge && (
                        <Badge 
                          variant="secondary" 
                          className={`text-xs px-1.5 py-0 ${
                            activeScreen === key
                              ? 'bg-olo/20 text-olo border-olo/30'
                              : 'bg-warm-medium/20 text-themed-secondary'
                          }`}
                        >
                          {badge}
                        </Badge>
                      )}
                    </div>
                    <p className={`text-sm transition-all duration-300 ease-out ${
                      activeScreen === key
                        ? 'text-olo/80'
                        : 'text-themed-secondary'
                    }`}>
                      {description}
                    </p>
                  </div>
                  
                  <ChevronRight 
                    size={16} 
                    className={`transition-all duration-300 ease-out ${
                      activeScreen === key
                        ? 'text-olo transform translate-x-1'
                        : 'text-themed-secondary group-hover:text-themed-primary group-hover:transform group-hover:translate-x-1'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Profile Section */}
          <div className="p-4 pt-2">
            <div className="mb-2 flex items-center space-x-2">
              <div className="w-1 h-4 bg-aperture-gold rounded-full"></div>
              <h3 className="text-sm font-medium text-themed-secondary uppercase tracking-wider">
                {userType === 'photographer' ? 'Business' : 'Profile'}
              </h3>
            </div>
            
            <div className="space-y-1">
              {profileItems.map(({ key, label, icon: Icon, description, badge }) => (
                <button
                  key={key}
                  onClick={() => handleNavigate(key)}
                  className="w-full flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 ease-out group text-themed-secondary hover:text-themed-primary hover:bg-warm-medium/10"
                >
                  <div className="relative p-2 rounded-lg group-hover:bg-warm-medium/20 transition-all duration-300 ease-out">
                    <Icon size={18} className="text-themed-secondary group-hover:text-themed-primary transition-all duration-300 ease-out" />
                  </div>
                  
                  <div className="flex-1 text-left">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-themed-primary group-hover:text-themed-primary transition-all duration-300 ease-out">
                        {label}
                      </span>
                      {badge && (
                        <Badge variant="secondary" className="text-xs px-1.5 py-0 bg-olo/20 text-olo border-olo/30">
                          {badge}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-themed-secondary">{description}</p>
                  </div>
                  
                  <ChevronRight size={16} className="text-themed-secondary group-hover:text-themed-primary group-hover:transform group-hover:translate-x-1 transition-all duration-300 ease-out" />
                </button>
              ))}
            </div>
          </div>

          {/* Settings Section */}
          <div className="p-4 pt-2">
            <div className="mb-2 flex items-center space-x-2">
              <div className="w-1 h-4 bg-shutter-copper rounded-full"></div>
              <h3 className="text-sm font-medium text-themed-secondary uppercase tracking-wider">More</h3>
            </div>
            
            <div className="space-y-1">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="w-full flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 ease-out group text-themed-secondary hover:text-themed-primary hover:bg-warm-medium/10"
              >
                <div className="relative p-2 rounded-lg group-hover:bg-warm-medium/20 transition-all duration-300 ease-out">
                  {resolvedTheme === 'dark' ? 
                    <Sun size={18} className="text-themed-secondary group-hover:text-themed-primary transition-all duration-300 ease-out" /> :
                    <Moon size={18} className="text-themed-secondary group-hover:text-themed-primary transition-all duration-300 ease-out" />
                  }
                </div>
                
                <div className="flex-1 text-left">
                  <span className="font-medium text-themed-primary group-hover:text-themed-primary transition-all duration-300 ease-out">
                    {resolvedTheme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                  </span>
                  <p className="text-sm text-themed-secondary">Switch appearance</p>
                </div>
                
                <ChevronRight size={16} className="text-themed-secondary group-hover:text-themed-primary group-hover:transform group-hover:translate-x-1 transition-all duration-300 ease-out" />
              </button>

              {settingsItems.map(({ key, label, icon: Icon, description }) => (
                <button
                  key={key}
                  onClick={() => handleNavigate(key)}
                  className="w-full flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 ease-out group text-themed-secondary hover:text-themed-primary hover:bg-warm-medium/10"
                >
                  <div className="relative p-2 rounded-lg group-hover:bg-warm-medium/20 transition-all duration-300 ease-out">
                    <Icon size={18} className="text-themed-secondary group-hover:text-themed-primary transition-all duration-300 ease-out" />
                  </div>
                  
                  <div className="flex-1 text-left">
                    <span className="font-medium text-themed-primary group-hover:text-themed-primary transition-all duration-300 ease-out">
                      {label}
                    </span>
                    <p className="text-sm text-themed-secondary">{description}</p>
                  </div>
                  
                  <ChevronRight size={16} className="text-themed-secondary group-hover:text-themed-primary group-hover:transform group-hover:translate-x-1 transition-all duration-300 ease-out" />
                </button>
              ))}

              {/* Logout for photographers */}
              {userType === 'photographer' && (
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 ease-out group text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <div className="relative p-2 rounded-lg group-hover:bg-red-100 dark:group-hover:bg-red-900/30 transition-all duration-300 ease-out">
                    <LogOut size={18} className="text-red-500 group-hover:text-red-600 transition-all duration-300 ease-out" />
                  </div>
                  
                  <div className="flex-1 text-left">
                    <span className="font-medium group-hover:text-red-600 transition-all duration-300 ease-out">
                      Logout
                    </span>
                    <p className="text-sm text-red-400">Sign out of photographer portal</p>
                  </div>
                  
                  <ChevronRight size={16} className="text-red-500 group-hover:text-red-600 group-hover:transform group-hover:translate-x-1 transition-all duration-300 ease-out" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom drag indicator */}
        <div className="p-4 border-t border-themed">
          <div className="flex justify-center">
            <div className="w-12 h-1 bg-warm-medium/30 rounded-full"></div>
          </div>
          <p className="text-center text-xs text-themed-secondary mt-2">
            Swipe left to close
          </p>
        </div>

        {/* Drag indicator line */}
        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-16 bg-olo/20 rounded-r-full cursor-grab active:cursor-grabbing"></div>
      </div>
    </>
  );
}