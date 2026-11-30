import React, { useState, useEffect } from 'react';
import { ArrowLeft, Camera, Star, MapPin, Clock, Phone, MessageCircle, Share, Heart, Bookmark, Award, Users, Zap, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useTheme } from './ThemeProvider';

interface PhotographerProfileProps {
  photographer: any;
  onNavigate: (screen: string, data?: any) => void;
}

export function PhotographerProfile({ photographer, onNavigate }: PhotographerProfileProps) {
  const { resolvedTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<'portfolio' | 'reviews' | 'packages'>('portfolio');
  const [isFollowing, setIsFollowing] = useState(photographer?.isFollowing || false);

  // Mock data for when photographer is not provided
  const defaultPhotographer = {
    id: 'alex-chen',
    name: 'Alex Chen',
    username: 'alexchen',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1554048612-b6a482b224e8?w=800&h=400&fit=crop',
    bio: 'Professional photographer specializing in portraits, corporate headshots, and creative storytelling. Capturing authentic moments with artistic vision.',
    location: 'Downtown Studio, San Francisco',
    rating: 4.9,
    totalReviews: 187,
    totalShots: 1234,
    followers: 5600,
    following: 890,
    yearsExperience: 8,
    responseTime: '< 1 hour',
    specialties: ['Portrait', 'Corporate', 'Editorial', 'Lifestyle'],
    equipment: ['Canon EOS R5', 'Sony A7R IV', 'Profoto Lighting'],
    startingPrice: 150,
    isVerified: true,
    isAvailable: true,
    portfolio: [
      {
        id: '1',
        src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop',
        category: 'Portrait',
        likes: 234
      },
      {
        id: '2', 
        src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
        category: 'Editorial',
        likes: 456
      },
      {
        id: '3',
        src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop',
        category: 'Street',
        likes: 189
      },
      {
        id: '4',
        src: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=500&fit=crop',
        category: 'Corporate',
        likes: 312
      },
      {
        id: '5',
        src: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=500&fit=crop',
        category: 'Lifestyle',
        likes: 278
      },
      {
        id: '6',
        src: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=500&fit=crop',
        category: 'Creative',
        likes: 423
      }
    ],
    packages: [
      {
        id: '1',
        name: 'Essential Session',
        duration: '1 hour',
        photos: '20 edited photos',
        price: 150,
        features: ['1 hour session', '20 edited photos', '48h delivery', 'Basic retouching']
      },
      {
        id: '2',
        name: 'Professional Package',
        duration: '2 hours',
        photos: '50 edited photos',
        price: 300,
        features: ['2 hour session', '50 edited photos', '24h delivery', 'Advanced retouching', '1 outfit change']
      },
      {
        id: '3',
        name: 'Premium Experience',
        duration: '3 hours',
        photos: '100 edited photos',
        price: 500,
        features: ['3 hour session', '100 edited photos', 'Same day delivery', 'Professional retouching', '3 outfit changes', 'Location scouting']
      }
    ],
    reviews: [
      {
        id: '1',
        user: 'Sarah M.',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=100&h=100&fit=crop&crop=face',
        rating: 5,
        text: 'Alex was absolutely amazing! The photos turned out better than I could have imagined. Professional, creative, and made me feel so comfortable.',
        date: '2 days ago'
      },
      {
        id: '2',
        user: 'Michael R.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        rating: 5,
        text: 'Perfect corporate headshots! Quick turnaround and excellent quality. Will definitely book again.',
        date: '1 week ago'
      }
    ]
  };

  const currentPhotographer = photographer || defaultPhotographer;

  const handleBooking = () => {
    onNavigate('booking', currentPhotographer);
  };

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  const PortfolioTab = () => (
    <div className="grid grid-cols-2 gap-3 p-4">
      {currentPhotographer.portfolio.map((photo, index) => (
        <div key={photo.id} className="relative group">
          <div className="aspect-[3/4] overflow-hidden rounded-xl bg-warm-medium/20">
            <ImageWithFallback
              src={photo.src}
              alt={`${currentPhotographer.name} - ${photo.category}`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Category badge */}
            <div className="absolute top-2 left-2">
              <Badge variant="secondary" className="bg-black/60 text-white text-xs">
                {photo.category}
              </Badge>
            </div>
            
            {/* Likes */}
            <div className="absolute bottom-2 right-2 flex items-center space-x-1 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Heart className="text-white" size={12} />
              <span className="text-white text-xs">{photo.likes}</span>
            </div>
            
            {/* Camera-style focus corners */}
            <div className="absolute top-1 left-1 w-3 h-3 border-l-2 border-t-2 border-olo opacity-0 group-hover:opacity-60 transition-opacity duration-300"></div>
            <div className="absolute top-1 right-1 w-3 h-3 border-r-2 border-t-2 border-olo opacity-0 group-hover:opacity-60 transition-opacity duration-300"></div>
            <div className="absolute bottom-1 left-1 w-3 h-3 border-l-2 border-b-2 border-olo opacity-0 group-hover:opacity-60 transition-opacity duration-300"></div>
            <div className="absolute bottom-1 right-1 w-3 h-3 border-r-2 border-b-2 border-olo opacity-0 group-hover:opacity-60 transition-opacity duration-300"></div>
          </div>
        </div>
      ))}
    </div>
  );

  const ReviewsTab = () => (
    <div className="p-4 space-y-4">
      {currentPhotographer.reviews.map((review) => (
        <Card key={review.id} className="p-4 bg-card-themed border-themed">
          <div className="flex items-start space-x-3">
            <ImageWithFallback
              src={review.avatar}
              alt={review.user}
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-themed-primary">{review.user}</h4>
                <div className="flex items-center space-x-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="text-aperture-gold fill-current" size={12} />
                  ))}
                </div>
              </div>
              <p className="text-themed-secondary text-sm mb-2">{review.text}</p>
              <span className="text-themed-secondary text-xs">{review.date}</span>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  const PackagesTab = () => (
    <div className="p-4 space-y-4">
      {currentPhotographer.packages.map((pkg) => (
        <Card key={pkg.id} className="p-4 bg-card-themed border-themed">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="font-headline text-themed-primary mb-1">{pkg.name}</h3>
              <div className="flex items-center space-x-3 text-sm text-themed-secondary">
                <div className="flex items-center space-x-1">
                  <Clock size={14} />
                  <span>{pkg.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Camera size={14} />
                  <span>{pkg.photos}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <span className="text-2xl font-headline text-themed-primary">${pkg.price}</span>
            </div>
          </div>
          
          <div className="space-y-2 mb-4">
            {pkg.features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-2 text-sm text-themed-secondary">
                <div className="w-1.5 h-1.5 bg-olo rounded-full"></div>
                <span>{feature}</span>
              </div>
            ))}
          </div>
          
          <Button 
            onClick={handleBooking}
            className="w-full bg-olo hover:bg-olo/90 text-jet-black font-medium"
          >
            Select Package
          </Button>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header with cover image */}
      <div className="relative h-64 overflow-hidden">
        <ImageWithFallback
          src={currentPhotographer.coverImage}
          alt={`${currentPhotographer.name} cover`}
          className="w-full h-full object-cover"
        />
        
        {/* Header overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        {/* Header controls */}
        <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-4 pt-12">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate('discovery')}
            className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-black/60"
          >
            <ArrowLeft size={20} />
          </Button>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-black/60"
            >
              <Share size={20} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-black/60"
            >
              <Bookmark size={20} />
            </Button>
          </div>
        </div>

        {/* Profile info overlay */}
        <div className="absolute bottom-4 left-4 right-4 z-10">
          <div className="flex items-end space-x-4">
            <div className="relative">
              <ImageWithFallback
                src={currentPhotographer.avatar}
                alt={currentPhotographer.name}
                className="w-20 h-20 rounded-full border-4 border-white"
              />
              {currentPhotographer.isVerified && (
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-olo rounded-full border-2 border-white flex items-center justify-center">
                  <Camera className="text-jet-black" size={12} />
                </div>
              )}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <h1 className="text-white font-headline text-xl">{currentPhotographer.name}</h1>
                {currentPhotographer.isVerified && (
                  <Award className="text-aperture-gold" size={16} />
                )}
              </div>
              <p className="text-white/80 text-sm">@{currentPhotographer.username}</p>
              <div className="flex items-center space-x-1 mt-1">
                <Star className="text-aperture-gold fill-current" size={14} />
                <span className="text-white text-sm">{currentPhotographer.rating}</span>
                <span className="text-white/60 text-sm">({currentPhotographer.totalReviews} reviews)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile content */}
      <div className="relative -mt-6 bg-background rounded-t-3xl min-h-screen">
        {/* Stats and actions */}
        <div className="px-6 pt-6 pb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex space-x-6">
              <div className="text-center">
                <div className="font-bold text-foreground">{(currentPhotographer.totalShots || 0).toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">Photos</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-foreground">{(currentPhotographer.followers || 0).toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">Followers</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-foreground">{(currentPhotographer.following || 0).toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">Following</div>
              </div>
            </div>
            
            <Button
              onClick={handleFollow}
              variant={isFollowing ? "outline" : "default"}
              size="sm"
              className={isFollowing ? "border-olo text-olo hover:bg-olo/10" : "bg-olo hover:bg-olo/90 text-black"}
            >
              {isFollowing ? 'Following' : '+ Follow'}
            </Button>
          </div>

          {/* Bio */}
          <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
            {currentPhotographer.bio}
          </p>

          {/* Quick info */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="flex items-center space-x-2">
              <MapPin className="text-olo" size={16} />
              <span className="text-muted-foreground text-sm">{currentPhotographer.location}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="text-yellow-500" size={16} />
              <span className="text-muted-foreground text-sm">Responds in {currentPhotographer.responseTime}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="text-orange-500" size={16} />
              <span className="text-muted-foreground text-sm">{currentPhotographer.yearsExperience} years experience</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className={currentPhotographer.isAvailable ? "text-green-500" : "text-red-500"} size={16} />
              <span className="text-muted-foreground text-sm">
                {currentPhotographer.isAvailable ? 'Available now' : 'Busy'}
              </span>
            </div>
          </div>

          {/* Specialties */}
          <div className="mb-6">
            <h3 className="font-semibold text-foreground mb-2">Specialties</h3>
            <div className="flex flex-wrap gap-2">
              {currentPhotographer.specialties.map((specialty) => (
                <Badge key={specialty} variant="secondary" className="bg-olo/10 text-olo border-olo/20">
                  {specialty}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Camera Shutter CTA Button */}
        <div className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border px-6 py-4">
          <Button
            onClick={handleBooking}
            className="w-full bg-olo hover:bg-olo/90 text-black font-semibold py-4 rounded-xl flex items-center justify-center space-x-3"
          >
            <div className="w-8 h-8 flex items-center justify-center">
              <Camera className="text-black" size={16} />
            </div>
            <span className="text-lg">Book Photo Session</span>
            <span className="text-sm opacity-80">from ${currentPhotographer.startingPrice}</span>
          </Button>
        </div>

        {/* Tabs */}
        <div className="border-b border-themed">
          <div className="flex">
            {[
              { key: 'portfolio', label: 'Portfolio', count: currentPhotographer.portfolio.length },
              { key: 'reviews', label: 'Reviews', count: currentPhotographer.totalReviews },
              { key: 'packages', label: 'Packages', count: currentPhotographer.packages.length }
            ].map(({ key, label, count }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as any)}
                className={`flex-1 py-4 px-6 text-center transition-all duration-300 ease-out ${
                  activeTab === key
                    ? 'text-olo border-b-2 border-olo bg-olo/5'
                    : 'text-themed-secondary hover:text-themed-primary'
                }`}
              >
                <div className="font-medium">{label}</div>
                <div className="text-xs mt-1 opacity-70">{count}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <div className="pb-20">
          {activeTab === 'portfolio' && <PortfolioTab />}
          {activeTab === 'reviews' && <ReviewsTab />}
          {activeTab === 'packages' && <PackagesTab />}
        </div>
      </div>
    </div>
  );
}