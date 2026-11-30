import React from 'react';
import { 
  User, Settings, CreditCard, Bell, HelpCircle, Shield, 
  Star, Camera, ChevronRight, Edit, LogOut 
} from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Avatar } from './ui/avatar';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProfileScreenProps {
  onNavigate: (screen: string) => void;
}

export function ProfileScreen({ onNavigate }: ProfileScreenProps) {
  const userProfile = {
    name: 'Sarah Wilson',
    email: 'sarah.wilson@email.com',
    phone: '+1 (555) 123-4567',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=200&h=200&fit=crop&crop=face',
    memberSince: 'Member since Oct 2023',
    sessionsCompleted: 12,
    rating: 4.8
  };

  const menuSections = [
    {
      title: 'Account',
      items: [
        { icon: Edit, label: 'Edit Profile', action: () => {} },
        { icon: CreditCard, label: 'Payment Methods', action: () => {} },
        { icon: Camera, label: 'My Sessions', subtitle: `${userProfile.sessionsCompleted} completed`, action: () => {} },
      ]
    },
    {
      title: 'Photographer',
      items: [
        { icon: Camera, label: 'Photographer Journey Demo', subtitle: 'See the photographer experience', action: () => onNavigate('photographer-journey') },
      ]
    },
    {
      title: 'Preferences',
      items: [
        { icon: Bell, label: 'Notifications', action: () => {} },
        { icon: Shield, label: 'Privacy & Safety', action: () => {} },
        { icon: Settings, label: 'App Settings', action: () => {} },
      ]
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help Center', action: () => {} },
        { icon: Star, label: 'Rate Razzi', action: () => {} },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="px-4 pt-12 pb-6 bg-background">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-foreground">Profile</h1>
          <Button variant="ghost" size="sm">
            <Settings size={24} />
          </Button>
        </div>

        {/* User Info Card */}
        <Card className="p-6 mb-6">
          <div className="flex items-center mb-4">
            <ImageWithFallback
              src={userProfile.avatar}
              alt={userProfile.name}
              className="w-20 h-20 rounded-full mr-4"
            />
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-foreground">{userProfile.name}</h2>
              <p className="text-muted-foreground">{userProfile.email}</p>
              <p className="text-sm text-muted-foreground mt-1">{userProfile.memberSince}</p>
            </div>
            <Button variant="ghost" size="sm">
              <Edit size={18} />
            </Button>
          </div>
          
          {/* Stats */}
          <div className="flex items-center justify-around pt-4 border-t border-border">
            <div className="text-center">
              <p className="text-2xl font-bold text-olo">{userProfile.sessionsCompleted}</p>
              <p className="text-sm text-muted-foreground">Sessions</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center">
                <Star size={20} className="text-yellow-500 mr-1" />
                <p className="text-2xl font-bold text-foreground">{userProfile.rating}</p>
              </div>
              <p className="text-sm text-muted-foreground">Rating</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-olo">3</p>
              <p className="text-sm text-muted-foreground">Favorites</p>
            </div>
          </div>
        </Card>

        {/* Menu Sections */}
        <div className="space-y-6">
          {menuSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-lg font-semibold text-foreground mb-3">{section.title}</h3>
              <Card className="overflow-hidden">
                {section.items.map((item, index) => (
                  <React.Fragment key={item.label}>
                    <button
                      onClick={item.action}
                      className="w-full flex items-center justify-between p-4 hover:bg-accent/50 transition-colors"
                    >
                      <div className="flex items-center">
                        <item.icon size={20} className="text-muted-foreground mr-3" />
                        <div className="text-left">
                          <p className="font-medium text-foreground">{item.label}</p>
                          {item.subtitle && (
                            <p className="text-sm text-muted-foreground">{item.subtitle}</p>
                          )}
                        </div>
                      </div>
                      <ChevronRight size={18} className="text-muted-foreground" />
                    </button>
                    {index < section.items.length - 1 && (
                      <div className="border-b border-border ml-12" />
                    )}
                  </React.Fragment>
                ))}
              </Card>
            </div>
          ))}
        </div>

        {/* Sign Out */}
        <Card className="mt-6 overflow-hidden">
          <button className="w-full flex items-center justify-center p-4 text-red-600 hover:bg-red-50 transition-colors">
            <LogOut size={20} className="mr-3" />
            <span className="font-medium">Sign Out</span>
          </button>
        </Card>

        {/* App Version */}
        <div className="text-center mt-6 pb-20">
          <p className="text-sm text-muted-foreground">Razzi v1.0.0</p>
        </div>
      </div>
    </div>
  );
}