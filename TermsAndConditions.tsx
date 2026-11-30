import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Heart, Bookmark, Share, Camera, Star, Search, Filter, Zap, Flame, Users, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useTheme } from './ThemeProvider';

interface PhotoFeedScreenProps {
  onNavigate: (screen: string) => void;
}

interface Photo {
  id: string;
  src: string;
  photographer: string;
  photographerId: string;
  avatar: string;
  likes: number;
  comments: number;
  shares: number;
  views: number;
  category: string;
  isLiked: boolean;
  isSaved: boolean;
  isFollowing: boolean;
  description: string;
  location: string;
  timeAgo: string;
  tags: string[];
  trending?: boolean;
  featured?: boolean;
}

export function PhotoFeedScreen({ onNavigate }: PhotoFeedScreenProps) {
  const { resolvedTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<'trending' | 'featured' | 'nearby' | 'following'>('trending');
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const allPhotos: Photo[] = [
    {
      id: '1',
      src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=800&fit=crop',
      photographer: 'Alex Chen',
      photographerId: 'alexchen',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      likes: 3421,
      comments: 187,
      shares: 56,
      views: 18700,
      category: 'Portrait',
      isLiked: false,
      isSaved: false,
      isFollowing: false,
      description: 'Professional headshot session with natural lighting techniques. Perfect for corporate and personal branding needs.',
      location: 'Downtown Studio',
      timeAgo: '3h',
      tags: ['professional', 'headshot', 'corporate', 'natural-light'],
      trending: true,
      featured: true
    },
    {
      id: '2',
      src: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=600&h=800&fit=crop',
      photographer: 'Maya Rodriguez',
      photographerId: 'mayarodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      likes: 5124,
      comments: 298,
      shares: 145,
      views: 25600,
      category: 'Fashion',
      isLiked: true,
      isSaved: true,
      isFollowing: true,
      description: 'High fashion editorial shoot with dramatic lighting and styling. Pushing the boundaries of contemporary fashion photography.',
      location: 'Fashion District',
      timeAgo: '5h',
      tags: ['fashion', 'editorial', 'high-fashion', 'dramatic'],
      trending: true
    },
    {
      id: '3',
      src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=800&fit=crop',
      photographer: 'Jordan Kim',
      photographerId: 'jordankim',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      likes: 1876,
      comments: 94,
      shares: 28,
      views: 9800,
      category: 'Street',
      isLiked: false,
      isSaved: true,
      isFollowing: false,
      description: 'Candid street photography capturing authentic human emotions in urban environments.',
      location: 'City Center',
      timeAgo: '8h',
      tags: ['street', 'candid', 'urban', 'documentary']
    },
    {
      id: '4',
      src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop',
      photographer: 'Sam Davis',
      photographerId: 'samdavis',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=face',
      likes: 2987,
      comments: 156,
      shares: 67,
      views: 15600,
      category: 'Editorial',
      isLiked: false,
      isSaved: false,
      isFollowing: true,
      description: 'Creative editorial portrait with bold artistic direction and experimental lighting techniques.',
      location: 'Art District',
      timeAgo: '12h',
      tags: ['editorial', 'artistic', 'creative', 'experimental'],
      featured: true
    },
    {
      id: '5',
      src: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&h=800&fit=crop',
      photographer: 'Riley Park',
      photographerId: 'rileypark',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face',
      likes: 4213,
      comments: 245,
      shares: 89,
      views: 22100,
      category: 'Lifestyle',
      isLiked: true,
      isSaved: false,
      isFollowing: false,
      description: 'Natural lifestyle portrait session with golden hour lighting and relaxed atmosphere.',
      location: 'Park District',
      timeAgo: '1d',
      tags: ['lifestyle', 'golden-hour', 'natural', 'outdoor'],
      trending: true
    },
    {
      id: '6',
      src: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600&h=800&fit=crop',
      photographer: 'Casey Wong',
      photographerId: 'caseywong',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face',
      likes: 3654,
      comments: 201,
      shares: 92,
      views: 18900,
      category: 'Creative',
      isLiked: false,
      isSaved: true,
      isFollowing: true,
      description: 'Experimental creative portrait pushing the boundaries of traditional photography.',
      location: 'Creative Studio',
      timeAgo: '1d',
      tags: ['creative', 'experimental', 'artistic', 'unique'],
      featured: true
    }
  ];

  useEffect(() => {
    setIsLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      let filteredPhotos = allPhotos;
      
      switch (activeTab) {
        case 'trending':
          filteredPhotos = allPhotos.filter(photo => photo.trending).sort((a, b) => b.likes - a.likes);
          break;
        case 'featured':
          filteredPhotos = allPhotos.filter(photo => photo.featured);
          break;
        case 'nearby':
          filteredPhotos = allPhotos.filter(photo => 
            photo.location.includes('Downtown') || photo.location.includes('City')
          );
          break;
        case 'following':
          filteredPhotos = allPhotos.filter(photo => photo.isFollowing);
          break;
      }

      if (searchQuery) {
        filteredPhotos = filteredPhotos.filter(photo => 
          photo.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
          photo.photographer.toLowerCase().includes(searchQuery.toLowerCase()) ||
          photo.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          photo.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      setPhotos(filteredPhotos);
      setIsLoading(false);
    }, 300);
  }, [activeTab, searchQuery]);

  const handleLike = (photoId: string) => {
    setPhotos(prev => prev.map(photo => 
      photo.id === photoId 
        ? { 
            ...photo, 
            isLiked: !photo.isLiked,
            likes: photo.isLiked ? photo.likes - 1 : photo.likes + 1
          }
        : photo
    ));
  };

  const handleSave = (photoId: string) => {
    setPhotos(prev => prev.map(photo => 
      photo.id === photoId 
        ? { ...photo, isSaved: !photo.isSaved }
        : photo
    ));
  };

  const handleFollow = (photographerId: string) => {
    setPhotos(prev => prev.map(photo => 
      photo.photographerId === photographerId 
        ? { ...photo, isFollowing: !photo.isFollowing }
        : photo
    ));
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const SocialPhotoCard = ({ photo }: { photo: Photo }) => (
    <Card className="overflow-hidden bg-card-themed border-none mb-6 camera-transition">
      {/* Header */}
      <div className="p-4 pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <ImageWithFallback
                src={photo.avatar}
                alt={photo.photographer}
                className="w-10 h-10 rounded-full border-2 border-olo/20"
              />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-olo rounded-full border-2 border-background flex items-center justify-center">
                <Camera className="text-jet-black" size={8} />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-medium text-themed-primary">{photo.photographer}</h3>
                {photo.featured && (
                  <Star className="text-aperture-gold fill-current" size={12} />
                )}
                {photo.trending && (
                  <TrendingUp className="text-olo" size={12} />
                )}
              </div>
              <div className="flex items-center space-x-1 text-xs text-themed-secondary">
                <span>{photo.location}</span>
                <span>•</span>
                <span>{photo.timeAgo}</span>
              </div>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleFollow(photo.photographerId)}
            className={`px-3 py-1 rounded-full text-xs camera-transition ${
              photo.isFollowing 
                ? 'bg-warm-medium/30 text-themed-primary border border-themed' 
                : 'bg-olo text-jet-black font-medium hover:bg-olo/90'
            }`}
          >
            {photo.isFollowing ? 'Following' : '+ Follow'}
          </Button>
        </div>
      </div>

      {/* Photo */}
      <div className="relative">
        <ImageWithFallback
          src={photo.src}
          alt={photo.description}
          className="w-full aspect-[4/5] object-cover cursor-pointer"
          onClick={() => {/* Handle photo tap */}}
        />
        
        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="bg-black/60 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-medium">
            {photo.category}
          </span>
        </div>

        {/* Double tap overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="opacity-0 scale-0 transition-all duration-300" id={`heart-${photo.id}`}>
            <Heart className="text-olo fill-current drop-shadow-lg" size={60} />
          </div>
        </div>
      </div>

      {/* Social Actions */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleLike(photo.id)}
              className="p-0 hover:bg-transparent camera-transition"
            >
              <Heart 
                className={`${photo.isLiked ? 'text-olo fill-current' : 'text-themed-secondary hover:text-themed-primary'}`} 
                size={24} 
              />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="p-0 hover:bg-transparent camera-transition"
            >
              <Share className="text-themed-secondary hover:text-themed-primary" size={24} />
            </Button>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleSave(photo.id)}
            className="p-0 hover:bg-transparent camera-transition"
          >
            <Bookmark 
              className={`${photo.isSaved ? 'text-aperture-gold fill-current' : 'text-themed-secondary hover:text-themed-primary'}`} 
              size={24} 
            />
          </Button>
        </div>

        {/* Stats */}
        <div className="flex items-center space-x-4 mb-3 text-sm">
          <span className="font-medium text-themed-primary">
            {formatNumber(photo.likes)} likes
          </span>
          <span className="text-themed-secondary">
            {formatNumber(photo.comments)} comments
          </span>
          <span className="text-themed-secondary">
            {formatNumber(photo.views)} views
          </span>
        </div>

        {/* Description */}
        <div className="mb-3">
          <p className="text-themed-primary text-sm leading-relaxed">
            <span className="font-medium">{photo.photographer}</span>{' '}
            {photo.description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {photo.tags.slice(0, 3).map((tag, index) => (
            <button
              key={index}
              className="text-olo text-xs hover:text-olo/80 camera-transition"
              onClick={() => setSearchQuery(tag)}
            >
              #{tag}
            </button>
          ))}
        </div>

        {/* View Comments */}
        <Button
          variant="ghost"
          size="sm"
          className="p-0 text-themed-secondary hover:text-themed-primary text-sm h-auto"
        >
          View all {photo.comments} comments
        </Button>
      </div>
    </Card>
  );

  const tabItems = [
    { key: 'trending', label: 'Trending', icon: Flame },
    { key: 'featured', label: 'Featured', icon: Star },
    { key: 'nearby', label: 'Nearby', icon: Camera },
    { key: 'following', label: 'Following', icon: Users }
  ];

  return (
    <div className="min-h-screen bg-app">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-nav-themed border-b border-themed">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate('discovery')}
              className="text-themed-primary hover:bg-secondary/50 camera-transition"
            >
              <ArrowLeft size={20} />
            </Button>
            <h1 className="font-headline text-themed-primary text-lg">Photo Feed</h1>
            <Button
              variant="ghost"
              size="sm"
              className="camera-button w-8 h-8 p-0"
            >
              <Filter size={16} />
            </Button>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-themed-secondary" size={16} />
            <Input
              placeholder="Search photos, photographers, styles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-input-background border-themed rounded-xl camera-transition focus:ring-2 focus:ring-olo/50"
            />
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 bg-warm-medium/20 rounded-xl p-1">
            {tabItems.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as any)}
                className={`flex-1 flex items-center justify-center space-x-1 py-2 px-3 rounded-lg camera-transition ${
                  activeTab === key 
                    ? 'bg-olo text-jet-black font-medium' 
                    : 'text-themed-secondary hover:text-themed-primary'
                }`}
              >
                <Icon size={14} />
                <span className="text-xs">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div ref={scrollRef} className="px-4 py-4">
        {isLoading ? (
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="bg-card-themed border-themed p-4 animate-pulse">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-warm-medium/30 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-warm-medium/30 rounded mb-1"></div>
                    <div className="h-3 bg-warm-medium/20 rounded w-2/3"></div>
                  </div>
                </div>
                <div className="aspect-[4/5] bg-warm-medium/30 rounded-lg mb-4"></div>
                <div className="space-y-2">
                  <div className="h-3 bg-warm-medium/20 rounded w-1/4"></div>
                  <div className="h-4 bg-warm-medium/30 rounded"></div>
                  <div className="h-4 bg-warm-medium/20 rounded w-3/4"></div>
                </div>
              </Card>
            ))}
          </div>
        ) : photos.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 camera-button mx-auto mb-4 flex items-center justify-center">
              <Camera className="text-warm-dark" size={24} />
            </div>
            <h3 className="font-headline text-themed-primary mb-2">No photos found</h3>
            <p className="text-themed-secondary text-sm mb-4">
              {searchQuery ? 'Try a different search term' : 'Check back later for new content'}
            </p>
            {searchQuery && (
              <Button
                onClick={() => setSearchQuery('')}
                variant="outline"
                size="sm"
                className="border-olo/30 text-olo hover:bg-olo/10"
              >
                Clear Search
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-0">
            {photos.map((photo) => (
              <SocialPhotoCard key={photo.id} photo={photo} />
            ))}
            
            {/* Load more */}
            <div className="text-center py-8">
              <Button
                variant="outline"
                className="border-olo/30 text-olo hover:bg-olo/10 camera-transition"
                onClick={() => {/* Load more photos */}}
              >
                <Zap className="mr-2" size={16} />
                Load More Photos
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}