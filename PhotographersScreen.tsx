import React, { useState } from 'react';
import { MapPin, Camera, Star, Navigation, Phone, MessageCircle, ArrowLeft, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PhotographerMapProps {
  onNavigate: (screen: string, data?: any) => void;
  userLocation?: { lat: number; lng: number } | null;
}

export function PhotographerMap({ onNavigate, userLocation }: PhotographerMapProps) {
  const [selectedPhotographer, setSelectedPhotographer] = useState(null);

  const photographers = [
    { 
      id: 'alex',
      name: 'Alex Chen', 
      rating: 4.9, 
      reviews: 124,
      specialties: ['Portrait', 'Corporate'],
      price: 150,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      distance: '0.2 mi',
      status: 'available',
      eta: '5 min',
      location: { x: '45%', y: '30%' }
    },
    { 
      id: 'maya',
      name: 'Maya Rodriguez', 
      rating: 4.8, 
      reviews: 89,
      specialties: ['Fashion', 'Editorial'],
      price: 200,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      distance: '0.4 mi',
      status: 'available',
      eta: '8 min',
      location: { x: '60%', y: '60%' }
    },
    { 
      id: 'jordan',
      name: 'Jordan Kim', 
      rating: 5.0, 
      reviews: 67,
      specialties: ['Street', 'Documentary'],
      price: 125,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      distance: '0.6 mi',
      status: 'busy',
      eta: '15 min',
      location: { x: '25%', y: '70%' }
    },
    { 
      id: 'sam',
      name: 'Sam Taylor', 
      rating: 4.7, 
      reviews: 43,
      specialties: ['Event', 'Wedding'],
      price: 180,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=100&h=100&fit=crop&crop=face',
      distance: '0.8 mi',
      status: 'available',
      eta: '12 min',
      location: { x: '75%', y: '40%' }
    },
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
          <h1 className="text-lg font-semibold">Find Photographer</h1>
          <div className="w-10" /> {/* Spacer */}
        </div>
      </div>

      <div className="px-4 py-6">
        {/* Map Container */}
        <div className="relative bg-muted rounded-xl overflow-hidden mb-6" style={{ height: '400px' }}>
          {/* Mock Map Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-muted to-accent">
            {/* Street grid pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full grid grid-cols-8 grid-rows-8">
                {Array.from({ length: 64 }).map((_, i) => (
                  <div key={i} className="border border-border" />
                ))}
              </div>
            </div>
          </div>

          {/* Your Location */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="relative">
              <div className="w-4 h-4 bg-olo rounded-full border-2 border-background shadow-lg"></div>
              <div className="absolute -inset-2 bg-olo/30 rounded-full animate-pulse"></div>
              <span className="absolute -bottom-6 -left-4 text-foreground text-xs font-medium bg-background px-2 py-1 rounded-md shadow-sm">
                You
              </span>
            </div>
          </div>

          {/* Photographer Markers */}
          {photographers.map((photographer) => (
            <div 
              key={photographer.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              style={{ 
                left: photographer.location.x, 
                top: photographer.location.y 
              }}
              onClick={() => setSelectedPhotographer(photographer)}
            >
              <div className="relative">
                <ImageWithFallback
                  src={photographer.avatar}
                  alt={photographer.name}
                  className="w-10 h-10 rounded-full border-2 border-background shadow-lg"
                />
                {photographer.status === 'available' && (
                  <div className="absolute -inset-1 bg-olo/30 rounded-full animate-pulse"></div>
                )}
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-olo rounded-full flex items-center justify-center border border-background">
                  <Camera className="text-black" size={10} />
                </div>
                {selectedPhotographer?.id === photographer.id && (
                  <div className="absolute -top-10 -left-8 bg-background border border-border text-foreground text-xs px-3 py-2 rounded-lg shadow-lg whitespace-nowrap">
                    {photographer.name}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Map Controls */}
          <div className="absolute top-4 right-4 space-y-2">
            <Button variant="outline" size="sm" className="bg-background/80 backdrop-blur-sm">
              <Navigation size={16} />
            </Button>
            <Button variant="outline" size="sm" className="bg-background/80 backdrop-blur-sm">
              <MapPin size={16} />
            </Button>
          </div>
        </div>

        {/* Selected Photographer Details */}
        {selectedPhotographer && (
          <Card className="p-6 mb-6 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <ImageWithFallback
                    src={selectedPhotographer.avatar}
                    alt={selectedPhotographer.name}
                    className="w-16 h-16 rounded-full border-2 border-olo"
                  />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-olo rounded-full flex items-center justify-center">
                    <Camera className="text-black" size={12} />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{selectedPhotographer.name}</h3>
                  <div className="flex items-center space-x-2 text-sm">
                    <div className="flex items-center text-yellow-500">
                      <Star className="fill-current" size={14} />
                      <span className="ml-1 text-foreground">{selectedPhotographer.rating}</span>
                    </div>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-muted-foreground">{selectedPhotographer.reviews} reviews</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-olo font-semibold text-lg">${selectedPhotographer.price}/hr</div>
                <div className="text-muted-foreground text-sm">{selectedPhotographer.distance}</div>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <div className="flex space-x-2">
                {selectedPhotographer.specialties.map((specialty, index) => (
                  <span key={index} className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-full">
                    {specialty}
                  </span>
                ))}
              </div>
              <div className="flex items-center space-x-2">
                {selectedPhotographer.status === 'available' ? (
                  <div className="flex items-center text-green-600 text-sm">
                    <div className="w-2 h-2 bg-green-600 rounded-full mr-2"></div>
                    Available now
                  </div>
                ) : (
                  <div className="flex items-center text-yellow-600 text-sm">
                    <Clock size={14} className="mr-1" />
                    Busy
                  </div>
                )}
              </div>
            </div>

            <div className="flex space-x-3">
              <Button 
                onClick={() => onNavigate('booking', selectedPhotographer)}
                className="flex-1 bg-olo hover:bg-olo/90 text-black font-semibold"
                disabled={selectedPhotographer.status !== 'available'}
              >
                <Camera size={16} className="mr-2" />
                Book Now
              </Button>
              <Button variant="outline" size="sm">
                <Phone size={16} />
              </Button>
              <Button variant="outline" size="sm">
                <MessageCircle size={16} />
              </Button>
            </div>
          </Card>
        )}

        {/* Available Photographers List */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Available Now</h3>
          {photographers.filter(p => p.status === 'available').map((photographer) => (
            <Card 
              key={photographer.id}
              className="p-4 cursor-pointer hover:bg-accent/50 transition-colors"
              onClick={() => setSelectedPhotographer(photographer)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <ImageWithFallback
                      src={photographer.avatar}
                      alt={photographer.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-olo rounded-full flex items-center justify-center">
                      <Camera className="text-black" size={10} />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">{photographer.name}</h4>
                    <div className="flex items-center space-x-2 text-sm">
                      <div className="flex items-center text-yellow-500">
                        <Star className="fill-current" size={12} />
                        <span className="ml-1 text-foreground">{photographer.rating}</span>
                      </div>
                      <span className="text-muted-foreground">•</span>
                      <span className="text-muted-foreground">{photographer.distance}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-olo font-semibold">${photographer.price}/hr</div>
                  <div className="flex items-center text-muted-foreground text-sm">
                    <Clock size={12} className="mr-1" />
                    {photographer.eta}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}