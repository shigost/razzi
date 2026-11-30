import React from 'react';
import { ArrowLeft, Camera, Users, MapPin, Star, Zap, Shield, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { useTheme } from './ThemeProvider';
import razziLogoDark from 'figma:asset/b7028c47a70d73ce32cc95c05b876c0c0e957de2.png';
import razziLogoLight from 'figma:asset/d8dd3308e1ab7887cec22c1e309110894e5d8b48.png';
import razziCircularLogo from 'figma:asset/41a6dfbc1d933ff073bf64222784c71b57614124.png';

interface AboutScreenProps {
  onNavigate: (screen: string, data?: any) => void;
}

export function AboutScreen({ onNavigate }: AboutScreenProps) {
  const { resolvedTheme } = useTheme();
  const currentLogo = resolvedTheme === 'dark' ? razziLogoLight : razziLogoDark;

  const stats = [
    { icon: Users, label: 'Active Photographers', value: '2,500+' },
    { icon: Camera, label: 'Photos Captured', value: '150K+' },
    { icon: MapPin, label: 'Cities Served', value: '50+' },
    { icon: Star, label: 'Average Rating', value: '4.9' }
  ];

  const features = [
    {
      icon: Zap,
      title: 'Instant Booking',
      description: 'Book professional photographers in minutes, not days'
    },
    {
      icon: MapPin,
      title: 'Anywhere, Anytime',
      description: 'Photography services available wherever you are'
    },
    {
      icon: Shield,
      title: 'Verified Professionals',
      description: 'All photographers are background-checked and verified'
    },
    {
      icon: Heart,
      title: 'Satisfaction Guaranteed',
      description: 'Love your photos or your money back'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="px-4 pt-12 pb-4 bg-background border-b border-border">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate('home')}
            className="rounded-full"
          >
            <ArrowLeft size={24} />
          </Button>
          <h1 className="text-lg font-semibold">About Razzi</h1>
          <div className="w-10" /> {/* Spacer */}
        </div>
      </div>

      <div className="px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="mb-6">
            <img 
              src={currentLogo} 
              alt="Razzi" 
              className="h-16 w-auto mx-auto mb-4"
            />
            <div className="w-3 h-3 bg-olo rounded-full mx-auto animate-pulse"></div>
          </div>
          
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Photography at the Speed of Life
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Razzi connects you with professional photographers instantly. 
            Whether it's a spontaneous moment or a planned event, 
            we bring the camera to you.
          </p>

          {/* Large Camera CTA */}
          <div className="relative mb-8">
            <button
              onClick={() => onNavigate('photographers')}
              className="group relative"
            >
              <div className="w-32 h-32 bg-gradient-to-br from-olo to-olo-light rounded-full flex items-center justify-center mx-auto shadow-2xl transition-all duration-300 group-hover:scale-105 group-active:scale-95">
                <Camera className="text-black" size={64} />
              </div>
              <div className="absolute inset-0 bg-olo/20 rounded-full animate-pulse group-hover:animate-none"></div>
              <div className="absolute -inset-4 bg-olo/10 rounded-full animate-ping group-hover:animate-none"></div>
            </button>
            <p className="text-sm text-muted-foreground mt-4">
              Tap to explore photographers
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-12">
          {stats.map((stat, index) => (
            <Card key={index} className="p-4 text-center">
              <stat.icon className="text-olo mx-auto mb-2" size={24} />
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Features */}
        <div className="space-y-6 mb-12">
          <h3 className="text-xl font-semibold text-foreground text-center">
            Why Choose Razzi?
          </h3>
          <div className="space-y-4">
            {features.map((feature, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-olo/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <feature.icon className="text-olo" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold text-foreground text-center mb-6">
            How It Works
          </h3>
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-olo rounded-full flex items-center justify-center text-black font-bold">
                1
              </div>
              <div>
                <h4 className="font-medium text-foreground">Choose Your Style</h4>
                <p className="text-sm text-muted-foreground">Select from portrait, event, lifestyle, or family photography</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-olo rounded-full flex items-center justify-center text-black font-bold">
                2
              </div>
              <div>
                <h4 className="font-medium text-foreground">Book Instantly</h4>
                <p className="text-sm text-muted-foreground">Find nearby photographers and book in just a few taps</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-olo rounded-full flex items-center justify-center text-black font-bold">
                3
              </div>
              <div>
                <h4 className="font-medium text-foreground">Capture Moments</h4>
                <p className="text-sm text-muted-foreground">Professional photographer arrives and captures your perfect moments</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-olo rounded-full flex items-center justify-center text-black font-bold">
                4
              </div>
              <div>
                <h4 className="font-medium text-foreground">Receive Photos</h4>
                <p className="text-sm text-muted-foreground">Get professionally edited photos delivered within 24 hours</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="p-8 bg-gradient-to-br from-olo/5 to-olo/10 border-olo/20">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-muted-foreground mb-6">
              Join thousands of satisfied customers who trust Razzi for their photography needs.
            </p>
            <div className="space-y-3">
              <Button
                onClick={() => onNavigate('home')}
                className="w-full bg-olo hover:bg-olo/90 text-black font-semibold py-3"
              >
                <Camera size={20} className="mr-2" />
                Start Booking
              </Button>
              <Button
                variant="outline"
                onClick={() => onNavigate('feed')}
                className="w-full"
              >
                <Heart size={20} className="mr-2" />
                Explore Photo Feed
              </Button>
            </div>
          </Card>
        </div>

        {/* Brand Footer */}
        <div className="text-center mt-12 pt-8 border-t border-border">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <img 
              src={razziCircularLogo} 
              alt="Razzi" 
              className="w-8 h-8 rounded-full"
            />
            <span className="text-sm text-muted-foreground font-medium tracking-wider">
              RAZZI
            </span>
          </div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            Instant Photography • Anywhere
          </p>
        </div>
      </div>
    </div>
  );
}