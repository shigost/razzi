import React, { useState, useEffect } from 'react';
import { MapPin, Search, Star, Clock, Camera, Menu, Instagram, Building2, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ThemeToggle } from './ThemeToggle';
import { useTheme } from './ThemeProvider';
import { PhotographerCardSkeleton } from './SkeletonLoader';
import { motion, AnimatePresence } from 'motion/react';
import razziLogoDark from 'figma:asset/b7028c47a70d73ce32cc95c05b876c0c0e957de2.png';
import razziLogoLight from 'figma:asset/d8dd3308e1ab7887cec22c1e309110894e5d8b48.png';
import razziCircularLogo from 'figma:asset/41a6dfbc1d933ff073bf64222784c71b57614124.png';

interface HomeScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  userLocation?: { lat: number; lng: number } | null;
}

export function HomeScreen({ onNavigate, userLocation }: HomeScreenProps) {
  const { resolvedTheme } = useTheme();
  const [selectedService, setSelectedService] = useState('portrait');
  const [nearbyPhotographers, setNearbyPhotographers] = useState([]);
  const [estimatedTime, setEstimatedTime] = useState('5-10 min');
  const [isLoading, setIsLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);

  const photoServices = [
    {
      id: 'portrait',
      name: 'Portrait',
      description: 'Professional headshots',
      price: 'From $150',
      icon: '👤',
      estimatedTime: '5-10 min'
    },
    {
      id: 'paparazzi',
      name: 'Paparazzi',
      description: 'Instagram-worthy candids',
      price: 'From $300',
      icon: '📸',
      estimatedTime: '10-15 min',
      premium: true
    },
    {
      id: 'event',
      name: 'Event',
      description: 'Parties & celebrations',
      price: 'From $200',
      icon: '🎉',
      estimatedTime: '10-15 min'
    },
    {
      id: 'business',
      name: 'Business',
      description: 'Premium commercial',
      price: 'From $500',
      icon: '🏢',
      estimatedTime: '15-20 min',
      premium: true
    },
    {
      id: 'lifestyle',
      name: 'Lifestyle',
      description: 'Natural & candid',
      price: 'From $175',
      icon: '✨',
      estimatedTime: '7-12 min'
    },
    {
      id: 'family',
      name: 'Family',
      description: 'Family portraits',
      price: 'From $225',
      icon: '👨‍👩‍👧‍👦',
      estimatedTime: '8-15 min'
    }
  ];

  const mockNearbyPhotographers = [
    {
      id: '1',
      name: 'Alex Chen',
      rating: 4.9,
      reviews: 124,
      distance: '0.3 mi',
      estimatedTime: '5 min',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      specialties: ['Portrait', 'Corporate'],
      price: '$150/hr'
    },
    {
      id: '2',
      name: 'Maya Rodriguez',
      rating: 4.8,
      reviews: 89,
      distance: '0.7 mi',
      estimatedTime: '8 min',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      specialties: ['Fashion', 'Editorial'],
      price: '$200/hr'
    }
  ];

  useEffect(() => {
    setNearbyPhotographers(mockNearbyPhotographers);
    const service = photoServices.find(s => s.id === selectedService);
    if (service) {
      setEstimatedTime(service.estimatedTime);
    }
    setIsLoading(false);
  }, [selectedService]);

  const handleBookNow = () => {
    const service = photoServices.find(s => s.id === selectedService);
    onNavigate('map', { service, userLocation });
  };

  const currentLogo = resolvedTheme === 'dark' ? razziLogoLight : razziLogoDark;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="px-4 pt-12 pb-4 bg-background">
        {/* Top Row with Logo and Controls */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => onNavigate('about')}
              className="transition-transform hover:scale-105 active:scale-95"
            >
              <img 
                src={currentLogo} 
                alt="Razzi" 
                className="h-16 w-auto cursor-pointer"
              />
            </button>
            <div className="w-2 h-2 bg-olo rounded-full animate-pulse"></div>
          </div>
          <div className="flex items-center space-x-3">
            <ThemeToggle />
            <button
              onClick={() => onNavigate('profile')}
              className="relative transition-transform hover:scale-105 active:scale-95"
            >
              <img 
                src={razziCircularLogo} 
                alt="Profile" 
                className="w-12 h-12 rounded-full border-2 border-olo/20"
              />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-olo rounded-full border-2 border-background flex items-center justify-center">
                <span className="text-black text-xs font-bold">+</span>
              </div>
            </button>
          </div>
        </div>

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Good morning</h1>
          <div className="flex items-center text-muted-foreground mt-1">
            <MapPin size={16} className="mr-1" />
            <span className="text-sm">Current location</span>
          </div>
        </div>

        {/* Service Selection - 3x2 Grid */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-3">Choose your session</h2>
          <div className="grid grid-cols-3 gap-3">
            {photoServices.map((service) => (
              <Card
                key={service.id}
                className={`p-3 cursor-pointer transition-all border relative ${
                  selectedService === service.id
                    ? 'border-olo bg-olo/5'
                    : 'border-border hover:border-olo/50'
                }`}
                onClick={() => setSelectedService(service.id)}
              >
                {service.premium && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-olo rounded-full border border-background"></div>
                )}
                <div className="text-center">
                  <span className="text-2xl mb-2 block">{service.icon}</span>
                  <h3 className="font-medium text-foreground text-sm">{service.name}</h3>
                  <p className="text-xs text-muted-foreground mb-1">{service.description}</p>
                  <div className="text-xs font-medium text-olo">{service.price}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Selected Service Details */}
        {selectedService && (
          <div className="mb-6">
            <Card className="p-4 bg-gradient-to-r from-olo/5 to-olo/10 border-olo/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">
                      {photoServices.find(s => s.id === selectedService)?.icon}
                    </span>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {photoServices.find(s => s.id === selectedService)?.name} Session
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {selectedService === 'paparazzi' && 'Artsy candid shots perfect for Instagram stories, feed & reels'}
                        {selectedService === 'business' && 'Premium commercial photography for restaurants, Airbnbs & businesses'}
                        {selectedService === 'portrait' && 'Professional headshots for LinkedIn and corporate use'}
                        {selectedService === 'event' && 'Capture your special moments and celebrations'}
                        {selectedService === 'lifestyle' && 'Natural, relaxed photography in comfortable settings'}
                        {selectedService === 'family' && 'Beautiful family portraits for lasting memories'}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-olo font-bold text-lg">
                    {photoServices.find(s => s.id === selectedService)?.price}
                  </div>
                  <div className="text-xs text-muted-foreground">{estimatedTime}</div>
                  {photoServices.find(s => s.id === selectedService)?.premium && (
                    <span className="inline-block px-2 py-1 bg-olo text-black text-xs rounded-full font-medium mt-1">
                      Premium
                    </span>
                  )}
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Social Features for Paparazzi */}
        {selectedService === 'paparazzi' && (
          <div className="mb-6">
            <Card className="p-4 bg-gradient-to-r from-pink-500/10 to-purple-500/10 border-pink-200">
              <div className="flex items-center space-x-3">
                <Instagram className="text-pink-500" size={24} />
                <div>
                  <h4 className="font-medium text-foreground">Instagram Integration</h4>
                  <p className="text-sm text-muted-foreground">
                    Photos automatically formatted for stories, feed & reels
                  </p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Business Features */}
        {selectedService === 'business' && (
          <div className="mb-6">
            <Card className="p-4 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border-blue-200">
              <div className="flex items-center space-x-3">
                <Building2 className="text-blue-500" size={24} />
                <div>
                  <h4 className="font-medium text-foreground">Commercial Quality</h4>
                  <p className="text-sm text-muted-foreground">
                    High-res photos for websites, marketing & social media
                  </p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Estimated Time */}
        <div className="mb-6">
          <Card className="p-4 bg-card">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Clock size={20} className="text-olo mr-3" />
                <div>
                  <p className="font-medium text-foreground">Estimated pickup</p>
                  <p className="text-sm text-muted-foreground">{estimatedTime} away</p>
                </div>
              </div>
              <span className="text-2xl">📸</span>
            </div>
          </Card>
        </div>

        {/* Book Now Button */}
        <Button
          onClick={handleBookNow}
          className="w-full bg-olo hover:bg-olo/90 text-black font-semibold py-4 rounded-xl mb-6"
        >
          <Camera size={20} className="mr-2" />
          Book photographer now
        </Button>

        {/* Photo Feed Teaser */}
        <Card className="p-4 mb-6 bg-gradient-to-r from-olo/10 to-olo/5 border-olo/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-olo rounded-full flex items-center justify-center mr-3">
                <Camera className="text-black" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Discover Amazing Photos</h3>
                <p className="text-sm text-muted-foreground">See what photographers are creating</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate('feed')}
              className="text-olo"
            >
              View Feed
            </Button>
          </div>
        </Card>

        {/* Nearby Photographers */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-foreground">Nearby photographers</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate('photographers')}
              className="text-olo"
            >
              View all
            </Button>
          </div>
          
          <div className="space-y-3">
            {isLoading ? (
              <AnimatePresence>
                {Array.from({ length: 3 }).map((_, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <PhotographerCardSkeleton />
                  </motion.div>
                ))}
              </AnimatePresence>
            ) : (
              nearbyPhotographers.map((photographer) => (
                <Card
                  key={photographer.id}
                  className="p-4 cursor-pointer hover:bg-accent/50 transition-colors"
                  onClick={() => onNavigate('photographer-profile', photographer)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <ImageWithFallback
                        src={photographer.avatar}
                        alt={photographer.name}
                        className="w-12 h-12 rounded-full mr-3"
                      />
                      <div>
                        <h4 className="font-medium text-foreground">{photographer.name}</h4>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Star size={14} className="text-yellow-500 mr-1" />
                          <span>{photographer.rating}</span>
                          <span className="mx-1">•</span>
                          <span>{photographer.reviews} reviews</span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {photographer.specialties.join(', ')} • {photographer.price}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-foreground">{photographer.distance}</p>
                      <p className="text-xs text-muted-foreground">{photographer.estimatedTime}</p>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>

        {/* Copyright Notice */}
        <div className="text-center pt-8 pb-6 border-t border-border mt-8">
          <p className="text-xs text-muted-foreground">
            © RECKLYSS Studios 2025
          </p>
        </div>
      </div>
    </div>
  );
}