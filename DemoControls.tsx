import React, { useState } from 'react';
import { Settings, Camera, Aperture, Clock, Zap, Sun, Moon, Volume2, VolumeX, Eye, EyeOff } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Slider } from './ui/slider';
import { useTheme } from './ThemeProvider';

interface CameraSettingsProps {
  isOpen: boolean;
  onClose: () => void;
  userPreferences: {
    communicationStyle: 'guided' | 'minimal' | 'silent';
    autoFocus: boolean;
    flashEnabled: boolean;
    soundEnabled: boolean;
    gridLines: boolean;
    qualityLevel: number;
  };
  onPreferencesChange: (preferences: any) => void;
}

export function CameraSettings({ 
  isOpen, 
  onClose, 
  userPreferences, 
  onPreferencesChange 
}: CameraSettingsProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<'photo' | 'communication' | 'display'>('photo');

  if (!isOpen) return null;

  const updatePreference = (key: string, value: any) => {
    onPreferencesChange({
      ...userPreferences,
      [key]: value
    });
  };

  const PhotoSettings = () => (
    <div className="space-y-6">
      {/* Quality Settings */}
      <div>
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 aperture-ring"></div>
          <h3 className="font-headline text-themed-primary">Photo Quality</h3>
        </div>
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-themed-secondary text-sm">Resolution</span>
              <span className="text-olo text-sm font-medium">
                {userPreferences.qualityLevel < 33 ? 'Standard' : 
                 userPreferences.qualityLevel < 66 ? 'High' : 'Ultra HD'}
              </span>
            </div>
            <Slider
              value={[userPreferences.qualityLevel]}
              onValueChange={(value) => updatePreference('qualityLevel', value[0])}
              max={100}
              step={1}
              className="camera-transition"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Zap className="text-aperture-gold" size={16} />
              <span className="text-themed-primary text-sm">Flash Auto</span>
            </div>
            <Switch
              checked={userPreferences.flashEnabled}
              onCheckedChange={(checked) => updatePreference('flashEnabled', checked)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Camera className="text-lens-silver" size={16} />
              <span className="text-themed-primary text-sm">Auto Focus</span>
            </div>
            <Switch
              checked={userPreferences.autoFocus}
              onCheckedChange={(checked) => updatePreference('autoFocus', checked)}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const CommunicationSettings = () => (
    <div className="space-y-6">
      {/* Communication Style */}
      <div>
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 camera-button flex items-center justify-center">
            <Volume2 className="text-warm-dark" size={16} />
          </div>
          <h3 className="font-headline text-themed-primary">Photographer Communication</h3>
        </div>
        
        <div className="space-y-3">
          {[
            {
              key: 'guided',
              title: 'Guided Direction',
              description: 'Photographer will guide poses and expressions',
              icon: Volume2
            },
            {
              key: 'minimal',
              title: 'Minimal Direction',
              description: 'Light guidance when needed',
              icon: Volume2
            },
            {
              key: 'silent',
              title: 'Silent Session',
              description: 'No verbal direction, natural shooting',
              icon: VolumeX
            }
          ].map(({ key, title, description, icon: Icon }) => (
            <Card 
              key={key}
              className={`p-4 cursor-pointer border-2 camera-transition ${
                userPreferences.communicationStyle === key
                  ? 'border-olo bg-olo/10'
                  : 'border-themed bg-card-themed hover:border-olo/50'
              }`}
              onClick={() => updatePreference('communicationStyle', key)}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  userPreferences.communicationStyle === key ? 'bg-olo' : 'bg-warm-medium/30'
                }`}>
                  <Icon className={userPreferences.communicationStyle === key ? 'text-jet-black' : 'text-warm-dark'} size={16} />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-themed-primary text-sm mb-1">{title}</h4>
                  <p className="text-themed-secondary text-xs">{description}</p>
                </div>
                {userPreferences.communicationStyle === key && (
                  <div className="w-2 h-2 bg-olo rounded-full pulse-olo"></div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );

  const DisplaySettings = () => (
    <div className="space-y-6">
      {/* Display Options */}
      <div>
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 lens-ring"></div>
          <h3 className="font-headline text-themed-primary">Display & Interface</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {resolvedTheme === 'dark' ? (
                <Moon className="text-olo" size={16} />
              ) : (
                <Sun className="text-aperture-gold" size={16} />
              )}
              <span className="text-themed-primary text-sm">Dark Mode</span>
            </div>
            <Switch
              checked={resolvedTheme === 'dark'}
              onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 viewfinder-grid bg-olo/30"></div>
              <span className="text-themed-primary text-sm">Viewfinder Grid</span>
            </div>
            <Switch
              checked={userPreferences.gridLines}
              onCheckedChange={(checked) => updatePreference('gridLines', checked)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {userPreferences.soundEnabled ? (
                <Volume2 className="text-shutter-copper" size={16} />
              ) : (
                <VolumeX className="text-warm-deep" size={16} />
              )}
              <span className="text-themed-primary text-sm">Shutter Sounds</span>
            </div>
            <Switch
              checked={userPreferences.soundEnabled}
              onCheckedChange={(checked) => updatePreference('soundEnabled', checked)}
            />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm">
      <Card className="w-full max-w-lg mx-4 mb-4 bg-card-themed border-themed camera-transition">
        {/* Camera-style header */}
        <div className="flex items-center justify-between p-6 border-b border-themed">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 camera-button aperture-animation flex items-center justify-center">
              <Settings className="text-warm-dark" size={20} />
            </div>
            <h2 className="font-headline text-themed-primary text-lg">Camera Settings</h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-themed-secondary hover:text-themed-primary camera-transition"
          >
            ✕
          </Button>
        </div>

        {/* Settings navigation tabs */}
        <div className="flex border-b border-themed">
          {[
            { key: 'photo', label: 'Photo', icon: Camera },
            { key: 'communication', label: 'Communication', icon: Volume2 },
            { key: 'display', label: 'Display', icon: Eye }
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveSection(key as any)}
              className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 camera-transition ${
                activeSection === key
                  ? 'text-olo border-b-2 border-olo bg-olo/5'
                  : 'text-themed-secondary hover:text-themed-primary'
              }`}
            >
              <Icon size={16} />
              <span className="text-sm font-medium">{label}</span>
            </button>
          ))}
        </div>

        {/* Settings content */}
        <div className="p-6 max-h-96 overflow-y-auto">
          {activeSection === 'photo' && <PhotoSettings />}
          {activeSection === 'communication' && <CommunicationSettings />}
          {activeSection === 'display' && <DisplaySettings />}
        </div>

        {/* Camera-style footer */}
        <div className="flex items-center justify-center p-4 border-t border-themed">
          <div className="flex items-center space-x-4 text-xs text-themed-secondary">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-olo rounded-full pulse-olo"></div>
              <span>Live Settings</span>
            </div>
            <span>•</span>
            <span>Auto-Save Enabled</span>
          </div>
        </div>
      </Card>
    </div>
  );
}