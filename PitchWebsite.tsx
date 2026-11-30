import React, { useState, useEffect } from 'react';
import { ArrowLeft, MessageCircle, Phone, MapPin, Camera, Clock, User } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface OrderTrackingProps {
  booking?: any;
  onNavigate: (screen: string) => void;
}

export function OrderTracking({ booking, onNavigate }: OrderTrackingProps) {
  const [orderStatus, setOrderStatus] = useState('finding'); // finding, confirmed, on-way, arrived, in-session, complete
  const [estimatedTime, setEstimatedTime] = useState(8);
  const [sessionDuration, setSessionDuration] = useState(0);

  // Default photographer data
  const defaultPhotographer = {
    name: 'Alex Chen',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    rating: 4.9,
    phone: '+1 (555) 123-4567'
  };

  // Safe string conversion function to handle any object that might be passed
  const safeString = (value: any): string => {
    if (value === null || value === undefined) return '';
    if (typeof value === 'string') return value;
    if (typeof value === 'number') return value.toString();
    if (typeof value === 'object') {
      // If it's an object with lat/lng or x/y, convert to string
      if (value.lat && value.lng) return `${value.lat}, ${value.lng}`;
      if (value.x && value.y) return `${value.x}, ${value.y}`;
      // For other objects, return empty string to prevent rendering errors
      return '';
    }
    return String(value);
  };

  // Mock booking data with proper fallbacks and safe string conversion
  const mockBooking = {
    id: safeString(booking?.id) || 'session-123',
    photographer: {
      name: safeString(booking?.photographer?.name) || defaultPhotographer.name,
      avatar: safeString(booking?.photographer?.avatar) || defaultPhotographer.avatar,
      rating: typeof booking?.photographer?.rating === 'number' ? booking.photographer.rating : defaultPhotographer.rating,
      phone: safeString(booking?.photographer?.phone) || defaultPhotographer.phone
    },
    service: safeString(booking?.service) || 'Portrait Session',
    location: safeString(booking?.location) || '123 Main St, San Francisco',
    startTime: safeString(booking?.startTime) || '2:00 PM',
    duration: safeString(booking?.duration) || '1 hour',
    price: safeString(booking?.price) || '$150'
  };

  const statusMessages = {
    finding: 'Finding your photographer...',
    confirmed: 'Photographer confirmed!',
    'on-way': 'Your photographer is on the way',
    arrived: 'Photographer has arrived',
    'in-session': 'Session in progress',
    complete: 'Session complete!'
  };

  const statusProgress = {
    finding: 20,
    confirmed: 40,
    'on-way': 60,
    arrived: 80,
    'in-session': 90,
    complete: 100
  };

  // Simulate status updates
  useEffect(() => {
    const statusFlow = ['finding', 'confirmed', 'on-way', 'arrived', 'in-session', 'complete'];
    let currentIndex = statusFlow.indexOf(orderStatus);
    
    if (currentIndex < statusFlow.length - 1) {
      const timer = setTimeout(() => {
        setOrderStatus(statusFlow[currentIndex + 1]);
        if (statusFlow[currentIndex + 1] === 'on-way') {
          setEstimatedTime(8);
        }
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [orderStatus]);

  // Countdown timer for estimated arrival
  useEffect(() => {
    if (orderStatus === 'on-way' && estimatedTime > 0) {
      const timer = setTimeout(() => {
        setEstimatedTime(prev => prev - 1);
      }, 60000); // Update every minute
      
      return () => clearTimeout(timer);
    }
  }, [orderStatus, estimatedTime]);

  // Session duration timer
  useEffect(() => {
    if (orderStatus === 'in-session') {
      const timer = setInterval(() => {
        setSessionDuration(prev => prev + 1);
      }, 60000); // Update every minute
      
      return () => clearInterval(timer);
    }
  }, [orderStatus]);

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
          <h1 className="text-lg font-semibold">Your Session</h1>
          <div className="w-10" /> {/* Spacer */}
        </div>
      </div>

      <div className="px-4 py-6">
        {/* Status Progress */}
        <Card className="p-6 mb-6">
          <div className="text-center mb-4">
            <h2 className="text-xl font-semibold text-foreground mb-2">
              {statusMessages[orderStatus] || 'Loading...'}
            </h2>
            {orderStatus === 'on-way' && (
              <p className="text-muted-foreground">
                Arriving in {estimatedTime} minutes
              </p>
            )}
            {orderStatus === 'in-session' && (
              <p className="text-muted-foreground">
                Session time: {sessionDuration} minutes
              </p>
            )}
          </div>
          
          <Progress value={statusProgress[orderStatus] || 0} className="mb-4" />
          
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Confirmed</span>
            <span>On way</span>
            <span>Arrived</span>
            <span>Complete</span>
          </div>
        </Card>

        {/* Photographer Info */}
        <Card className="p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <ImageWithFallback
                src={mockBooking.photographer.avatar}
                alt={mockBooking.photographer.name}
                className="w-16 h-16 rounded-full mr-4"
              />
              <div>
                <h3 className="font-semibold text-foreground">
                  {mockBooking.photographer.name}
                </h3>
                <p className="text-sm text-muted-foreground">Portrait Photographer</p>
                <div className="flex items-center mt-1">
                  <span className="text-yellow-500 text-sm">★</span>
                  <span className="text-sm text-muted-foreground ml-1">
                    {mockBooking.photographer.rating}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" className="rounded-full">
                <MessageCircle size={18} />
              </Button>
              <Button variant="outline" size="sm" className="rounded-full">
                <Phone size={18} />
              </Button>
            </div>
          </div>
        </Card>

        {/* Session Details */}
        <Card className="p-4 mb-6">
          <h3 className="font-semibold text-foreground mb-3">Session Details</h3>
          
          <div className="space-y-3">
            <div className="flex items-center">
              <Camera size={18} className="text-olo mr-3" />
              <div>
                <p className="font-medium text-foreground">{mockBooking.service}</p>
                <p className="text-sm text-muted-foreground">{mockBooking.duration}</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <Clock size={18} className="text-olo mr-3" />
              <div>
                <p className="font-medium text-foreground">{mockBooking.startTime}</p>
                <p className="text-sm text-muted-foreground">Today</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <MapPin size={18} className="text-olo mr-3" />
              <div>
                <p className="font-medium text-foreground">Meeting Location</p>
                <p className="text-sm text-muted-foreground">{mockBooking.location}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Live Location Sharing (when photographer is on the way) */}
        {(orderStatus === 'on-way' || orderStatus === 'arrived') && (
          <Card className="p-4 mb-6 bg-olo/5 border-olo/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-olo rounded-full mr-3 animate-pulse" />
                <div>
                  <p className="font-medium text-foreground">Live location</p>
                  <p className="text-sm text-muted-foreground">
                    {orderStatus === 'arrived' ? 'Photographer has arrived' : 'Tracking photographer location'}
                  </p>
                </div>
              </div>
              <Button variant="outline" size="sm">
                View Map
              </Button>
            </div>
          </Card>
        )}

        {/* Action Buttons */}
        {orderStatus === 'complete' ? (
          <div className="space-y-3">
            <Button className="w-full bg-olo hover:bg-olo/90 text-black font-semibold py-3">
              View Photos
            </Button>
            <Button variant="outline" className="w-full">
              Rate Experience
            </Button>
          </div>
        ) : orderStatus === 'in-session' ? (
          <Card className="p-4 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
            <div className="text-center">
              <Camera size={32} className="text-green-600 mx-auto mb-2" />
              <p className="font-medium text-green-800 dark:text-green-400">Session in progress</p>
              <p className="text-sm text-green-600 dark:text-green-500">Enjoy your photo session!</p>
            </div>
          </Card>
        ) : (
          <Button
            variant="outline"
            className="w-full border-red-200 text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20"
          >
            Cancel Session
          </Button>
        )}
      </div>
    </div>
  );
}