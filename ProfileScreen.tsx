import React, { useState } from 'react';
import { 
  Monitor, User, Camera, Eye, EyeOff, Settings, 
  Smartphone, Tablet, RotateCcw, Palette, Globe 
} from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

interface DemoControlsProps {
  userType: 'client' | 'photographer';
  onUserTypeChange: (type: 'client' | 'photographer') => void;
  onToggleControls: () => void;
  activeScreen: string;
  onNavigate: (screen: string) => void;
}

export function DemoControls({ 
  userType, 
  onUserTypeChange, 
  onToggleControls, 
  activeScreen,
  onNavigate 
}: DemoControlsProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState<'mobile' | 'tablet' | 'desktop'>('mobile');

  const demoScreens = [
    { key: 'discovery', label: 'Discovery Feed', userType: 'both' },
    { key: 'home', label: 'User Studio', userType: 'client' },
    { key: 'photographers', label: 'Find Artists', userType: 'client' },
    { key: 'gallery', label: 'Photo Gallery', userType: 'client' },
    { key: 'map', label: 'Location Map', userType: 'client' },
    { key: 'terms', label: 'Terms & Conditions', userType: 'both' },
    { key: 'photographer-dashboard', label: 'Photographer Dashboard', userType: 'photographer' },
    { key: 'photographer-login', label: 'Photographer Login', userType: 'photographer' },
  ];

  const filteredScreens = demoScreens.filter(screen => 
    screen.userType === 'both' || screen.userType === userType
  );

  return (
    <>
      {/* Demo Controls Toggle Button */}
      <div className="fixed top-4 left-4 z-50">
        <Button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-12 h-12 rounded-full bg-black/70 hover:bg-black/80 text-white border border-white/20 backdrop-blur-sm transition-all duration-300"
        >
          {isExpanded ? <EyeOff size={18} /> : <Eye size={18} />}
        </Button>
      </div>

      {/* Demo Controls Panel */}
      {isExpanded && (
        <div className="fixed top-4 left-20 z-50 w-80">
          <Card className="bg-black/80 backdrop-blur-md border border-white/20 text-white">
            <div className="p-4">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Monitor className="text-olo" size={16} />
                  <h3 className="font-medium">Demo Controls</h3>
                </div>
                <Badge variant="outline" className="text-xs border-olo/30 text-olo">
                  Live Demo
                </Badge>
              </div>

              <Separator className="bg-white/20 mb-4" />

              {/* User Type Switch */}
              <div className="mb-6">
                <h4 className="text-sm font-medium mb-3 text-white/90">User Experience</h4>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    onClick={() => onUserTypeChange('client')}
                    variant={userType === 'client' ? 'default' : 'outline'}
                    size="sm"
                    className={`${
                      userType === 'client'
                        ? 'bg-olo text-jet-black hover:bg-olo/90'
                        : 'border-white/30 text-white hover:bg-white/10'
                    }`}
                  >
                    <User size={14} className="mr-2" />
                    Client
                  </Button>
                  <Button
                    onClick={() => onUserTypeChange('photographer')}
                    variant={userType === 'photographer' ? 'default' : 'outline'}
                    size="sm"
                    className={`${
                      userType === 'photographer'
                        ? 'bg-olo text-jet-black hover:bg-olo/90'
                        : 'border-white/30 text-white hover:bg-white/10'
                    }`}
                  >
                    <Camera size={14} className="mr-2" />
                    Photographer
                  </Button>
                </div>
              </div>

              {/* Quick Navigation */}
              <div className="mb-6">
                <h4 className="text-sm font-medium mb-3 text-white/90">Quick Navigation</h4>
                <div className="space-y-1 max-h-48 overflow-y-auto scrollbar-hide">
                  {filteredScreens.map((screen) => (
                    <Button
                      key={screen.key}
                      onClick={() => onNavigate(screen.key)}
                      variant="ghost"
                      size="sm"
                      className={`w-full justify-start text-left ${
                        activeScreen === screen.key
                          ? 'bg-olo/20 text-olo'
                          : 'text-white/80 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {screen.label}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Device Preview */}
              <div className="mb-6">
                <h4 className="text-sm font-medium mb-3 text-white/90">Device Preview</h4>
                <div className="grid grid-cols-3 gap-2">
                  <Button
                    onClick={() => setSelectedDevice('mobile')}
                    variant={selectedDevice === 'mobile' ? 'default' : 'outline'}
                    size="sm"
                    className={`${
                      selectedDevice === 'mobile'
                        ? 'bg-olo text-jet-black'
                        : 'border-white/30 text-white hover:bg-white/10'
                    }`}
                  >
                    <Smartphone size={14} />
                  </Button>
                  <Button
                    onClick={() => setSelectedDevice('tablet')}
                    variant={selectedDevice === 'tablet' ? 'default' : 'outline'}
                    size="sm"
                    className={`${
                      selectedDevice === 'tablet'
                        ? 'bg-olo text-jet-black'
                        : 'border-white/30 text-white hover:bg-white/10'
                    }`}
                  >
                    <Tablet size={14} />
                  </Button>
                  <Button
                    onClick={() => setSelectedDevice('desktop')}
                    variant={selectedDevice === 'desktop' ? 'default' : 'outline'}
                    size="sm"
                    className={`${
                      selectedDevice === 'desktop'
                        ? 'bg-olo text-jet-black'
                        : 'border-white/30 text-white hover:bg-white/10'
                    }`}
                  >
                    <Monitor size={14} />
                  </Button>
                </div>
              </div>

              {/* Demo Actions */}
              <div className="space-y-2">
                <Button
                  onClick={() => onNavigate('discovery')}
                  variant="outline"
                  size="sm"
                  className="w-full border-white/30 text-white hover:bg-white/10"
                >
                  <RotateCcw size={14} className="mr-2" />
                  Reset to Discovery
                </Button>
                
                <Button
                  onClick={onToggleControls}
                  variant="outline"
                  size="sm"
                  className="w-full border-white/30 text-white hover:bg-white/10"
                >
                  <EyeOff size={14} className="mr-2" />
                  Hide Controls
                </Button>
              </div>

              {/* Demo Info */}
              <div className="mt-4 p-3 bg-white/10 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Globe className="text-olo" size={14} />
                  <span className="text-xs font-medium text-white">Demo Information</span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed">
                  This is a live demo of the Razzi photography platform. Switch between client and photographer views to explore different user experiences.
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </>
  );
}