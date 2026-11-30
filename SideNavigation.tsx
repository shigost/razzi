import React, { useState, useEffect } from 'react';
import { ArrowLeft, Camera, Star, MapPin, Zap, ChevronLeft, ChevronRight, Circle } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useTheme } from './ThemeProvider';
import razziCircularLogo from 'figma:asset/41a6dfbc1d933ff073bf64222784c71b57614124.png';

interface PhotographersScreenProps {
  onNavigate: (screen: string) => void;
}

interface Photographer {
  id: string;
  name: string;
  rating: number;
  shoots: number;
  distance: string;
  distanceNum: number;
  specialties: string[];
  isAvailable: boolean;
  price: string;
  photos: string[];
  style: string;
  experience: string;
}

export function PhotographersScreen({ onNavigate }: PhotographersScreenProps) {
  const { resolvedTheme } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const photographers: Photographer[] = [
    {
      id: '1',
      name: 'Alex Chen',
      rating: 4.9,
      shoots: 1200,
      distance: '0.2 mi',
      distanceNum: 0.2,
      specialties: ['Street', 'Portrait', 'Urban'],
      isAvailable: true,
      price: '$150/hr',
      photos: [
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop'
      ],
      style: 'Documentary Street Photography',
      experience: '8 years'
    },
    {
      id: '2',
      name: 'Maya Rodriguez',
      rating: 4.8,
      shoots: 950,
      distance: '0.4 mi',
      distanceNum: 0.4,
      specialties: ['Fashion', 'Portrait', 'Lifestyle'],
      isAvailable: true,
      price: '$200/hr',
      photos: [
        'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=300&h=300&fit=crop'
      ],
      style: 'Editorial Fashion Photography',
      experience: '12 years'
    },
    {
      id: '3',
      name: 'Jordan Kim',
      rating: 5.0,
      shoots: 800,
      distance: '0.6 mi',
      distanceNum: 0.6,
      specialties: ['Events', 'Candid', 'Lifestyle'],
      isAvailable: false,
      price: '$175/hr',
      photos: [
        'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&h=300&fit=crop'
      ],
      style: 'Natural Event Photography',
      experience: '6 years'
    },
    {
      id: '4',
      name: 'Sam Davis',
      rating: 4.7,
      shoots: 1100,
      distance: '0.8 mi',
      distanceNum: 0.8,
      specialties: ['Corporate', 'Portrait', 'Commercial'],
      isAvailable: true,
      price: '$250/hr',
      photos: [
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop'
      ],
      style: 'Professional Corporate Photography',
      experience: '15 years'
    },
    {
      id: '5',
      name: 'Riley Park',
      rating: 4.9,
      shoots: 650,
      distance: '1.0 mi',
      distanceNum: 1.0,
      specialties: ['Creative', 'Art', 'Conceptual'],
      isAvailable: true,
      price: '$180/hr',
      photos: [
        'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=300&h=300&fit=crop'
      ],
      style: 'Creative Conceptual Photography',
      experience: '4 years'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % photographers.length);
        setIsTransitioning(false);
      }, 300);
    }, 4000);

    return () => clearInterval(timer);
  }, [photographers.length]);

  const currentPhotographer = photographers[currentIndex];

  const nextPhotographer = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % photographers.length);
      setIsTransitioning(false);
    }, 300);
  };

  const prevPhotographer = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + photographers.length) % photographers.length);
      setIsTransitioning(false);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-app pb-20 theme-transition">
      {/* Header */}
      <div className="relative pt-8 px-6">
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate('home')}
            className="text-themed-primary hover:bg-secondary/50 theme-transition"
          >
            <ArrowLeft size={20} />
          </Button>
          <h1 className="font-headline text-themed-primary text-xl theme-transition">
            Nearby Photographers
          </h1>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate('map')}
            className="text-olo hover:bg-olo/10 theme-transition"
          >
            <MapPin size={20} />
          </Button>
        </div>

        {/* Auto-rotating Photographer Carousel */}
        <div className="mb-8">
          <div className={`relative overflow-hidden rounded-3xl theme-transition ${
            isTransitioning ? 'carousel-slide-out' : 'carousel-slide-in'
          }`}>
            
            {/* Sample Photos Grid */}
            <div className="relative h-64 mb-6">
              <div className="grid grid-cols-3 gap-2 h-full photo-gallery-fade">
                {currentPhotographer.photos.map((photo, index) => (
                  <div 
                    key={index}
                    className="relative overflow-hidden rounded-xl"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <ImageWithFallback
                      src={photo}
                      alt={`${currentPhotographer.name} work ${index + 1}`}
                      className="w-full h-full object-cover photo-hover-effect"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  </div>
                ))}
              </div>
              
              {/* Floating Camera Icon */}
              <div className="absolute top-4 right-4 floating-photographer">
                <div className="w-10 h-10 bg-olo rounded-full flex items-center justify-center">
                  <Camera className="text-jet-black" size={20} />
                </div>
              </div>
            </div>

            {/* Photographer Info Card */}
            <Card className={`p-6 transition-colors border theme-transition photographer-info-slide ${
              resolvedTheme === 'dark'
                ? 'bg-charcoal-gray/80 border-sand-deep/30'
                : 'bg-card-themed border-sand-medium/30'
            }`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <img 
                      src={razziCircularLogo} 
                      alt={currentPhotographer.name}
                      className="w-16 h-16 rounded-full border-2 border-olo/50 theme-transition"
                    />
                    {currentPhotographer.isAvailable && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-olo rounded-full flex items-center justify-center availability-pulse">
                        <Zap className="text-jet-black" size={12} />
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-headline text-themed-primary text-lg theme-transition">
                      {currentPhotographer.name}
                    </h3>
                    <p className="text-themed-secondary text-sm theme-transition">
                      {currentPhotographer.style}
                    </p>
                    <div className="flex items-center space-x-3 mt-2">
                      <div className="flex items-center text-sand-medium">
                        <Star className="fill-current" size={14} />
                        <span className="ml-1 text-sm">{currentPhotographer.rating}</span>
                      </div>
                      <span className="text-themed-secondary text-xs">•</span>
                      <span className="text-themed-secondary text-sm theme-transition">
                        {currentPhotographer.shoots} shoots
                      </span>
                      <span className="text-themed-secondary text-xs">•</span>
                      <span className="text-themed-secondary text-sm theme-transition">
                        {currentPhotographer.experience}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-olo font-medium photographer-distance-glow">
                    {currentPhotographer.distance}
                  </div>
                  <div className="text-themed-secondary text-sm theme-transition">
                    {currentPhotographer.price}
                  </div>
                </div>
              </div>

              {/* Specialties */}
              <div className="flex flex-wrap gap-2 mb-4">
                {currentPhotographer.specialties.map((specialty, index) => (
                  <span 
                    key={index}
                    className={`px-3 py-1 rounded-full text-xs font-medium theme-transition ${
                      resolvedTheme === 'dark'
                        ? 'bg-sand-deep/30 text-sand-light'
                        : 'bg-sand-light/50 text-sand-deep'
                    }`}
                  >
                    {specialty}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <Button 
                  onClick={() => onNavigate('booking')}
                  className="flex-1 bg-olo hover:bg-olo/90 text-jet-black rounded-xl py-3 flash-effect font-semibold theme-transition"
                  disabled={!currentPhotographer.isAvailable}
                >
                  {currentPhotographer.isAvailable ? 'Book Now' : 'Not Available'}
                </Button>
                <Button 
                  variant="outline"
                  className={`px-6 py-3 rounded-xl transition-colors theme-transition ${
                    resolvedTheme === 'dark'
                      ? 'border-sand-deep text-themed-secondary hover:bg-charcoal-gray hover:border-olo'
                      : 'border-sand-medium text-themed-secondary hover:bg-secondary hover:border-olo'
                  }`}
                >
                  Portfolio
                </Button>
              </div>
            </Card>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center justify-between mt-6">
            <Button
              variant="ghost"
              size="sm"
              onClick={prevPhotographer}
              className="text-themed-secondary hover:bg-secondary/50 hover:text-olo theme-transition"
            >
              <ChevronLeft size={20} />
              Previous
            </Button>

            {/* Carousel Indicators */}
            <div className="flex items-center space-x-2">
              {photographers.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-olo w-8 carousel-indicator' 
                      : 'bg-sand-medium/50'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={nextPhotographer}
              className="text-themed-secondary hover:bg-secondary/50 hover:text-olo theme-transition"
            >
              Next
              <ChevronRight size={20} />
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <Card className={`p-4 mb-6 transition-colors border theme-transition ${
          resolvedTheme === 'dark'
            ? 'bg-charcoal-gray/50 border-sand-deep/30'
            : 'bg-card-themed border-sand-medium/30'
        }`}>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-olo text-lg font-bold">
                {photographers.filter(p => p.isAvailable).length}
              </div>
              <div className="text-themed-secondary text-xs theme-transition">Available Now</div>
            </div>
            <div>
              <div className="text-olo text-lg font-bold">
                {Math.min(...photographers.map(p => p.distanceNum)).toFixed(1)} mi
              </div>
              <div className="text-themed-secondary text-xs theme-transition">Closest</div>
            </div>
            <div>
              <div className="text-olo text-lg font-bold">
                {Math.max(...photographers.map(p => p.rating)).toFixed(1)}★
              </div>
              <div className="text-themed-secondary text-xs theme-transition">Top Rated</div>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Button 
            variant="outline" 
            className={`rounded-xl py-6 transition-colors theme-transition ${
              resolvedTheme === 'dark'
                ? 'border-sand-deep text-themed-secondary hover:bg-charcoal-gray hover:border-olo'
                : 'border-sand-medium text-themed-secondary hover:bg-secondary hover:border-olo'
            }`}
            onClick={() => onNavigate('map')}
          >
            <MapPin className="mr-2" size={20} />
            View on Map
          </Button>
          <Button 
            variant="outline" 
            className={`rounded-xl py-6 transition-colors theme-transition ${
              resolvedTheme === 'dark'
                ? 'border-sand-deep text-themed-secondary hover:bg-charcoal-gray hover:border-olo'
                : 'border-sand-medium text-themed-secondary hover:bg-secondary hover:border-olo'
            }`}
            onClick={() => onNavigate('booking')}
          >
            <Camera className="mr-2" size={20} />
            Book Any Style
          </Button>
        </div>
      </div>
    </div>
  );
}