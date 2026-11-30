import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Camera, Heart, Bookmark, Share, MessageCircle, User, MoreHorizontal, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { CommentsModal } from './CommentsModal';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useTheme } from './ThemeProvider';
import razziLogoDark from 'figma:asset/b7028c47a70d73ce32cc95c05b876c0c0e957de2.png';
import razziLogoLight from 'figma:asset/d8dd3308e1ab7887cec22c1e309110894e5d8b48.png';

interface DiscoveryScreenProps {
  onNavigate: (screen: string, data?: any) => void;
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
  description: string;
  isLiked: boolean;
  isSaved: boolean;
  isFollowing: boolean;
  location: string;
  timeAgo: string;
  photographerData: {
    id: string;
    name: string;
    username: string;
    avatar: string;
    bio: string;
    location: string;
    rating: number;
    totalReviews: number;
    totalShots: number;
    followers: number;
    following: number;
    specialties: string[];
    startingPrice: number;
    isVerified: boolean;
    isAvailable: boolean;
  };
}

export function DiscoveryScreen({ onNavigate }: DiscoveryScreenProps) {
  const { resolvedTheme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const featuredPhotos: Photo[] = [
    {
      id: '1',
      src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&h=1200&fit=crop&crop=face',
      photographer: 'Alex Chen',
      photographerId: 'alexchen',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      likes: 1234,
      comments: 87,
      shares: 23,
      views: 8900,
      category: 'Portrait',
      description: 'Clean professional headshot with natural lighting. Perfect for corporate and personal branding. ✨',
      isLiked: false,
      isSaved: false,
      isFollowing: false,
      location: 'Downtown Studio',
      timeAgo: '2h',
      photographerData: {
        id: 'alex-chen',
        name: 'Alex Chen',
        username: 'alexchen',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
        bio: 'Professional photographer specializing in portraits and corporate work.',
        location: 'San Francisco, CA',
        rating: 4.9,
        totalReviews: 187,
        totalShots: 1234,
        followers: 5600,
        following: 890,
        specialties: ['Portrait', 'Corporate', 'Editorial'],
        startingPrice: 150,
        isVerified: true,
        isAvailable: true
      }
    },
    {
      id: '2',
      src: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=800&h=1200&fit=crop&crop=face',
      photographer: 'Maya Rodriguez',
      photographerId: 'mayarodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      likes: 2156,
      comments: 145,
      shares: 67,
      views: 12400,
      category: 'Fashion',
      description: 'Editorial fashion portrait with dramatic lighting. High fashion meets artistic vision 💫',
      isLiked: true,
      isSaved: true,
      isFollowing: true,
      location: 'Fashion District',
      timeAgo: '4h',
      photographerData: {
        id: 'maya-rodriguez',
        name: 'Maya Rodriguez',
        username: 'mayarodriguez',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
        bio: 'Fashion photographer with 12+ years experience.',
        location: 'Los Angeles, CA',
        rating: 4.8,
        totalReviews: 298,
        totalShots: 2156,
        followers: 12400,
        following: 567,
        specialties: ['Fashion', 'Editorial', 'Commercial'],
        startingPrice: 250,
        isVerified: true,
        isAvailable: true
      }
    },
    {
      id: '3',
      src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1200&fit=crop&crop=face',
      photographer: 'Jordan Kim',
      photographerId: 'jordankim',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      likes: 987,
      comments: 54,
      shares: 12,
      views: 5600,
      category: 'Street',
      description: 'Candid street portrait capturing authentic emotions. Real moments, real people 📸',
      isLiked: false,
      isSaved: false,
      isFollowing: false,
      location: 'City Center',
      timeAgo: '6h',
      photographerData: {
        id: 'jordan-kim',
        name: 'Jordan Kim',
        username: 'jordankim',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
        bio: 'Street photographer documenting urban life.',
        location: 'New York, NY',
        rating: 4.7,
        totalReviews: 142,
        totalShots: 987,
        followers: 3200,
        following: 1200,
        specialties: ['Street', 'Documentary', 'Urban'],
        startingPrice: 120,
        isVerified: false,
        isAvailable: true
      }
    },
    {
      id: '4',
      src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&h=1200&fit=crop&crop=face',
      photographer: 'Emma Thompson',
      photographerId: 'emmathompson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=100&h=100&fit=crop&crop=face',
      likes: 1876,
      comments: 92,
      shares: 34,
      views: 9200,
      category: 'Lifestyle',
      description: 'Natural beauty captured in golden hour light. Authentic lifestyle photography at its finest ✨',
      isLiked: true,
      isSaved: false,
      isFollowing: true,
      location: 'Beach Studio',
      timeAgo: '8h',
      photographerData: {
        id: 'emma-thompson',
        name: 'Emma Thompson',
        username: 'emmathompson',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=200&h=200&fit=crop&crop=face',
        bio: 'Lifestyle photographer capturing natural moments.',
        location: 'Miami, FL',
        rating: 4.9,
        totalReviews: 234,
        totalShots: 1876,
        followers: 8900,
        following: 456,
        specialties: ['Lifestyle', 'Natural Light', 'Beach'],
        startingPrice: 180,
        isVerified: true,
        isAvailable: true
      }
    },
    {
      id: '5',
      src: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=800&h=1200&fit=crop&crop=face',
      photographer: 'Carlos Mendez',
      photographerId: 'carlosmendez',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      likes: 654,
      comments: 28,
      shares: 8,
      views: 3400,
      category: 'Fitness',
      description: 'Athletic lifestyle shoot showcasing strength and determination. Fitness photography that inspires 💪',
      isLiked: false,
      isSaved: true,
      isFollowing: false,
      location: 'Gym Studio',
      timeAgo: '10h',
      photographerData: {
        id: 'carlos-mendez',
        name: 'Carlos Mendez',
        username: 'carlosmendez',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
        bio: 'Fitness and sports photographer.',
        location: 'Austin, TX',
        rating: 4.6,
        totalReviews: 89,
        totalShots: 654,
        followers: 2300,
        following: 890,
        specialties: ['Fitness', 'Sports', 'Action'],
        startingPrice: 160,
        isVerified: false,
        isAvailable: true
      }
    },
    {
      id: '6',
      src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&h=1200&fit=crop&crop=face',
      photographer: 'Sophia Lee',
      photographerId: 'sophialee',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      likes: 2890,
      comments: 178,
      shares: 89,
      views: 15600,
      category: 'Beauty',
      description: 'Stunning beauty portrait with professional makeup and lighting. Glamour photography at its peak ✨',
      isLiked: true,
      isSaved: true,
      isFollowing: true,
      location: 'Beauty Studio',
      timeAgo: '12h',
      photographerData: {
        id: 'sophia-lee',
        name: 'Sophia Lee',
        username: 'sophialee',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
        bio: 'Beauty and fashion photographer specializing in glamour.',
        location: 'Beverly Hills, CA',
        rating: 4.9,
        totalReviews: 456,
        totalShots: 2890,
        followers: 18900,
        following: 234,
        specialties: ['Beauty', 'Glamour', 'Fashion'],
        startingPrice: 300,
        isVerified: true,
        isAvailable: false
      }
    },
    {
      id: '7',
      src: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=800&h=1200&fit=crop&crop=face',
      photographer: 'David Park',
      photographerId: 'davidpark',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      likes: 1123,
      comments: 67,
      shares: 23,
      views: 6700,
      category: 'Business',
      description: 'Professional business headshot that commands respect. Corporate photography for modern leaders 💼',
      isLiked: false,
      isSaved: false,
      isFollowing: false,
      location: 'Corporate Studio',
      timeAgo: '14h',
      photographerData: {
        id: 'david-park',
        name: 'David Park',
        username: 'davidpark',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
        bio: 'Corporate and business photographer.',
        location: 'Seattle, WA',
        rating: 4.8,
        totalReviews: 167,
        totalShots: 1123,
        followers: 4500,
        following: 567,
        specialties: ['Business', 'Corporate', 'LinkedIn'],
        startingPrice: 200,
        isVerified: true,
        isAvailable: true
      }
    },
    {
      id: '8',
      src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=1200&fit=crop&crop=face',
      photographer: 'Isabella Garcia',
      photographerId: 'isabellagarcia',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=100&h=100&fit=crop&crop=face',
      likes: 3456,
      comments: 234,
      shares: 112,
      views: 21300,
      category: 'Portrait',
      description: 'Artistic portrait with creative lighting and composition. Where art meets photography 🎨',
      isLiked: true,
      isSaved: true,
      isFollowing: true,
      location: 'Art District',
      timeAgo: '1d',
      photographerData: {
        id: 'isabella-garcia',
        name: 'Isabella Garcia',
        username: 'isabellagarcia',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=200&h=200&fit=crop&crop=face',
        bio: 'Artistic portrait photographer.',
        location: 'Portland, OR',
        rating: 4.9,
        totalReviews: 345,
        totalShots: 3456,
        followers: 15600,
        following: 123,
        specialties: ['Artistic', 'Creative', 'Fine Art'],
        startingPrice: 220,
        isVerified: true,
        isAvailable: true
      }
    },
    {
      id: '9',
      src: 'https://images.unsplash.com/photo-1545167622-3a6ac756afa4?w=800&h=1200&fit=crop&crop=face',
      photographer: 'Michael Chen',
      photographerId: 'michaelchen',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      likes: 876,
      comments: 45,
      shares: 15,
      views: 4300,
      category: 'Creative',
      description: 'Innovative creative portrait pushing artistic boundaries. Photography as a form of expression 🎭',
      isLiked: false,
      isSaved: true,
      isFollowing: false,
      location: 'Creative Space',
      timeAgo: '1d',
      photographerData: {
        id: 'michael-chen',
        name: 'Michael Chen',
        username: 'michaelchen',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
        bio: 'Creative photographer exploring new perspectives.',
        location: 'Brooklyn, NY',
        rating: 4.7,
        totalReviews: 134,
        totalShots: 876,
        followers: 3400,
        following: 789,
        specialties: ['Creative', 'Experimental', 'Abstract'],
        startingPrice: 190,
        isVerified: false,
        isAvailable: true
      }
    },
    {
      id: '10',
      src: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=800&h=1200&fit=crop&crop=face',
      photographer: 'Rachel Kim',
      photographerId: 'rachelkim',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      likes: 1987,
      comments: 123,
      shares: 56,
      views: 11200,
      category: 'Natural',
      description: 'Pure natural beauty captured with soft, organic lighting. Celebrating authentic human connection 🌿',
      isLiked: true,
      isSaved: false,
      isFollowing: true,
      location: 'Garden Studio',
      timeAgo: '1d',
      photographerData: {
        id: 'rachel-kim',
        name: 'Rachel Kim',
        username: 'rachelkim',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
        bio: 'Natural light photographer specializing in organic portraits.',
        location: 'Denver, CO',
        rating: 4.8,
        totalReviews: 234,
        totalShots: 1987,
        followers: 7800,
        following: 345,
        specialties: ['Natural Light', 'Organic', 'Minimalist'],
        startingPrice: 170,
        isVerified: true,
        isAvailable: true
      }
    },
    // Continue with more photos...
    {
      id: '11',
      src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&h=1200&fit=crop&crop=face',
      photographer: 'James Wilson',
      photographerId: 'jameswilson',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      likes: 743,
      comments: 38,
      shares: 12,
      views: 3900,
      category: 'Professional',
      description: 'Classic professional headshot with timeless appeal. Traditional photography meets modern style 📷',
      isLiked: false,
      isSaved: false,
      isFollowing: false,
      location: 'Downtown Office',
      timeAgo: '2d',
      photographerData: {
        id: 'james-wilson',
        name: 'James Wilson',
        username: 'jameswilson',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
        bio: 'Traditional portrait photographer with 20+ years experience.',
        location: 'Chicago, IL',
        rating: 4.6,
        totalReviews: 89,
        totalShots: 743,
        followers: 2100,
        following: 234,
        specialties: ['Traditional', 'Classic', 'Timeless'],
        startingPrice: 140,
        isVerified: false,
        isAvailable: true
      }
    },
    {
      id: '12',
      src: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&h=1200&fit=crop&crop=face',
      photographer: 'Luna Martinez',
      photographerId: 'lunamartinez',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=100&h=100&fit=crop&crop=face',
      likes: 2134,
      comments: 156,
      shares: 78,
      views: 13400,
      category: 'Bohemian',
      description: 'Free-spirited bohemian portrait celebrating individual style. Where wanderlust meets photography 🌙',
      isLiked: true,
      isSaved: true,
      isFollowing: true,
      location: 'Desert Location',
      timeAgo: '2d',
      photographerData: {
        id: 'luna-martinez',
        name: 'Luna Martinez',
        username: 'lunamartinez',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=200&h=200&fit=crop&crop=face',
        bio: 'Bohemian lifestyle photographer capturing free spirits.',
        location: 'Santa Fe, NM',
        rating: 4.9,
        totalReviews: 178,
        totalShots: 2134,
        followers: 9800,
        following: 456,
        specialties: ['Bohemian', 'Free Spirit', 'Desert'],
        startingPrice: 210,
        isVerified: true,
        isAvailable: true
      }
    },
    // Add more photos for better scrolling experience...
    {
      id: '13',
      src: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&h=1200&fit=crop&crop=face',
      photographer: 'Tyler Brooks',
      photographerId: 'tylerbrooks',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      likes: 1654,
      comments: 89,
      shares: 34,
      views: 8900,
      category: 'Fashion',
      description: 'High-fashion editorial shoot with dramatic styling. Fashion photography that makes a statement 👗',
      isLiked: false,
      isSaved: true,
      isFollowing: false,
      location: 'Fashion Week',
      timeAgo: '3d',
      photographerData: {
        id: 'tyler-brooks',
        name: 'Tyler Brooks',
        username: 'tylerbrooks',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
        bio: 'Fashion photographer working with top brands.',
        location: 'New York, NY',
        rating: 4.8,
        totalReviews: 267,
        totalShots: 1654,
        followers: 12300,
        following: 123,
        specialties: ['Fashion', 'Editorial', 'High-End'],
        startingPrice: 350,
        isVerified: true,
        isAvailable: false
      }
    },
    {
      id: '14',
      src: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=800&h=1200&fit=crop&crop=face',
      photographer: 'Ava Johnson',
      photographerId: 'avajohnson',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      likes: 923,
      comments: 67,
      shares: 18,
      views: 5200,
      category: 'Minimalist',
      description: 'Clean minimalist portrait focusing on pure beauty. Less is more in this stunning composition ⚪',
      isLiked: true,
      isSaved: false,
      isFollowing: true,
      location: 'White Studio',
      timeAgo: '3d',
      photographerData: {
        id: 'ava-johnson',
        name: 'Ava Johnson',
        username: 'avajohnson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
        bio: 'Minimalist photographer specializing in clean compositions.',
        location: 'San Diego, CA',
        rating: 4.7,
        totalReviews: 145,
        totalShots: 923,
        followers: 4700,
        following: 567,
        specialties: ['Minimalist', 'Clean', 'Simple'],
        startingPrice: 165,
        isVerified: false,
        isAvailable: true
      }
    },
    {
      id: '15',
      src: 'https://images.unsplash.com/photo-1484863137639-abc4e58bb55c?w=800&h=1200&fit=crop&crop=face',
      photographer: 'Marcus Thompson',
      photographerId: 'marcusthompson',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      likes: 1789,
      comments: 134,
      shares: 67,
      views: 10500,
      category: 'Urban',
      description: 'Urban lifestyle portrait capturing city energy. Modern photography for the digital generation 🏙️',
      isLiked: false,
      isSaved: true,
      isFollowing: false,
      location: 'Rooftop NYC',
      timeAgo: '4d',
      photographerData: {
        id: 'marcus-thompson',
        name: 'Marcus Thompson',
        username: 'marcusthompson',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
        bio: 'Urban photographer capturing city life.',
        location: 'New York, NY',
        rating: 4.8,
        totalReviews: 198,
        totalShots: 1789,
        followers: 8900,
        following: 234,
        specialties: ['Urban', 'City Life', 'Rooftop'],
        startingPrice: 195,
        isVerified: true,
        isAvailable: true
      }
    },
    // Continue adding more photos to reach 20+ for excellent scrolling
    {
      id: '16',
      src: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=800&h=1200&fit=crop&crop=face',
      photographer: 'Zoe Anderson',
      photographerId: 'zoeanderson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=100&h=100&fit=crop&crop=face',
      likes: 2467,
      comments: 189,
      shares: 92,
      views: 14800,
      category: 'Vintage',
      description: 'Vintage-inspired portrait with nostalgic charm. Timeless photography with a modern twist 📸',
      isLiked: true,
      isSaved: true,
      isFollowing: true,
      location: 'Vintage Studio',
      timeAgo: '4d',
      photographerData: {
        id: 'zoe-anderson',
        name: 'Zoe Anderson',
        username: 'zoeanderson',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=200&h=200&fit=crop&crop=face',
        bio: 'Vintage-style photographer bringing retro vibes to modern portraits.',
        location: 'Nashville, TN',
        rating: 4.9,
        totalReviews: 234,
        totalShots: 2467,
        followers: 11200,
        following: 345,
        specialties: ['Vintage', 'Retro', 'Film Style'],
        startingPrice: 185,
        isVerified: true,
        isAvailable: true
      }
    },
    {
      id: '17',
      src: 'https://images.unsplash.com/photo-1506629905592-5665e15b6e76?w=800&h=1200&fit=crop&crop=face',
      photographer: 'Ryan Davis',
      photographerId: 'ryandavis',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      likes: 834,
      comments: 43,
      shares: 16,
      views: 4600,
      category: 'Outdoor',
      description: 'Natural outdoor portrait embracing the beauty of nature. Where adventure meets photography 🌲',
      isLiked: false,
      isSaved: false,
      isFollowing: false,
      location: 'Mountain Trail',
      timeAgo: '5d',
      photographerData: {
        id: 'ryan-davis',
        name: 'Ryan Davis',
        username: 'ryandavis',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
        bio: 'Outdoor adventure photographer.',
        location: 'Boulder, CO',
        rating: 4.6,
        totalReviews: 97,
        totalShots: 834,
        followers: 3200,
        following: 456,
        specialties: ['Outdoor', 'Adventure', 'Nature'],
        startingPrice: 155,
        isVerified: false,
        isAvailable: true
      }
    },
    {
      id: '18',
      src: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=800&h=1200&fit=crop&crop=face',
      photographer: 'Grace Liu',
      photographerId: 'graceliu',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      likes: 1345,
      comments: 98,
      shares: 45,
      views: 7800,
      category: 'Ethereal',
      description: 'Ethereal portrait with dreamy, otherworldly quality. Photography that captures the soul 👻',
      isLiked: true,
      isSaved: true,
      isFollowing: true,
      location: 'Dream Studio',
      timeAgo: '5d',
      photographerData: {
        id: 'grace-liu',
        name: 'Grace Liu',
        username: 'graceliu',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
        bio: 'Ethereal photographer creating dreamlike portraits.',
        location: 'Portland, OR',
        rating: 4.8,
        totalReviews: 167,
        totalShots: 1345,
        followers: 6900,
        following: 234,
        specialties: ['Ethereal', 'Dreamy', 'Artistic'],
        startingPrice: 205,
        isVerified: true,
        isAvailable: true
      }
    },
    {
      id: '19',
      src: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=800&h=1200&fit=crop&crop=face',
      photographer: 'Noah Williams',
      photographerId: 'noahwilliams',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      likes: 1098,
      comments: 76,
      shares: 28,
      views: 6200,
      category: 'Contemporary',
      description: 'Contemporary portrait with modern edge. Photography for the next generation of creatives 🚀',
      isLiked: false,
      isSaved: true,
      isFollowing: false,
      location: 'Modern Loft',
      timeAgo: '6d',
      photographerData: {
        id: 'noah-williams',
        name: 'Noah Williams',
        username: 'noahwilliams',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
        bio: 'Contemporary photographer pushing creative boundaries.',
        location: 'Austin, TX',
        rating: 4.7,
        totalReviews: 124,
        totalShots: 1098,
        followers: 4800,
        following: 567,
        specialties: ['Contemporary', 'Modern', 'Creative'],
        startingPrice: 175,
        isVerified: false,
        isAvailable: true
      }
    },
    {
      id: '20',
      src: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=800&h=1200&fit=crop&crop=face',
      photographer: 'Lily Chen',
      photographerId: 'lilychen',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=100&h=100&fit=crop&crop=face',
      likes: 3234,
      comments: 245,
      shares: 134,
      views: 18900,
      category: 'Glamour',
      description: 'Classic Hollywood glamour with modern sophistication. Where elegance meets contemporary style ✨',
      isLiked: true,
      isSaved: true,
      isFollowing: true,
      location: 'Glamour Studio',
      timeAgo: '1w',
      photographerData: {
        id: 'lily-chen',
        name: 'Lily Chen',
        username: 'lilychen',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=200&h=200&fit=crop&crop=face',
        bio: 'Glamour photographer specializing in timeless elegance.',
        location: 'Los Angeles, CA',
        rating: 4.9,
        totalReviews: 389,
        totalShots: 3234,
        followers: 16700,
        following: 123,
        specialties: ['Glamour', 'Elegance', 'Hollywood'],
        startingPrice: 280,
        isVerified: true,
        isAvailable: true
      }
    }
  ];

  useEffect(() => {
    setPhotos([...featuredPhotos, ...featuredPhotos.slice(0, 10)]); // Add extra photos for infinite scroll
  }, []);

  // Social interactions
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

  const handleCommentsClick = (photo: Photo) => {
    setSelectedPhoto(photo);
    setIsCommentsOpen(true);
  };

  const handleCloseComments = () => {
    setIsCommentsOpen(false);
    setSelectedPhoto(null);
  };

  const currentLogo = resolvedTheme === 'dark' ? razziLogoLight : razziLogoDark;

  return (
    <>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
          <div className="flex items-center justify-between px-4 py-3 pt-12">
            <div className="flex items-center space-x-3">
              <img 
                src={currentLogo} 
                alt="Razzi" 
                className="h-7 w-auto"
              />
              <span className="text-sm font-medium text-olo">Feed</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate('home')}
            >
              <ArrowLeft size={20} />
            </Button>
          </div>
        </div>

        {/* Photo Feed */}
        <div 
          ref={containerRef}
          className="pt-20 pb-20 overflow-y-auto h-screen snap-y snap-mandatory"
        >
          {photos.map((photo, index) => (
            <div key={`${photo.id}-${index}`} className="snap-start h-screen relative bg-black">
              {/* Photo */}
              <ImageWithFallback
                src={photo.src}
                alt={photo.description}
                className="w-full h-full object-cover"
              />
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
              
              {/* Photographer info - top */}
              <div className="absolute top-4 left-4 right-4 z-20">
                <div className="flex items-center justify-between">
                  <div 
                    className="flex items-center space-x-3 cursor-pointer"
                    onClick={() => onNavigate('photographer-profile', photo.photographerData)}
                  >
                    <ImageWithFallback
                      src={photo.avatar}
                      alt={photo.photographer}
                      className="w-10 h-10 rounded-full border-2 border-white/30"
                    />
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-white font-medium">{photo.photographer}</h3>
                        <span className="text-white/60 text-sm">•</span>
                        <span className="text-white/60 text-sm">{photo.timeAgo}</span>
                      </div>
                      <p className="text-white/80 text-sm">{photo.location} • {photo.category}</p>
                    </div>
                  </div>
                  
                  <Button variant="ghost" size="sm" className="text-white">
                    <MoreHorizontal size={20} />
                  </Button>
                </div>
              </div>

              {/* Side actions */}
              <div className="absolute right-4 bottom-32 z-20 flex flex-col space-y-4">
                <div className="flex flex-col items-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLike(photo.id)}
                    className={`w-12 h-12 rounded-full ${
                      photo.isLiked 
                        ? 'bg-olo/20 text-olo' 
                        : 'bg-black/30 text-white hover:bg-black/50'
                    }`}
                  >
                    <Heart 
                      className={photo.isLiked ? 'fill-current' : ''} 
                      size={22} 
                    />
                  </Button>
                  <span className="text-white text-xs mt-1 font-medium">
                    {photo.likes > 999 ? `${(photo.likes / 1000).toFixed(1)}k` : photo.likes}
                  </span>
                </div>

                <div className="flex flex-col items-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCommentsClick(photo)}
                    className="w-12 h-12 rounded-full bg-black/30 text-white hover:bg-black/50"
                  >
                    <MessageCircle size={22} />
                  </Button>
                  <span className="text-white text-xs mt-1 font-medium">{photo.comments}</span>
                </div>

                <div className="flex flex-col items-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSave(photo.id)}
                    className={`w-12 h-12 rounded-full ${
                      photo.isSaved 
                        ? 'bg-yellow-500/20 text-yellow-500' 
                        : 'bg-black/30 text-white hover:bg-black/50'
                    }`}
                  >
                    <Bookmark 
                      className={photo.isSaved ? 'fill-current' : ''} 
                      size={22} 
                    />
                  </Button>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  className="w-12 h-12 rounded-full bg-black/30 text-white hover:bg-black/50"
                >
                  <Share size={22} />
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onNavigate('photographer-profile', photo.photographerData)}
                  className="w-12 h-12 rounded-full bg-black/30 text-white hover:bg-olo/20"
                >
                  <User size={22} />
                </Button>
              </div>

              {/* Bottom info */}
              <div className="absolute bottom-0 left-0 right-0 z-20 p-4 pb-6">
                <div className="max-w-xs">
                  <p className="text-white text-sm leading-relaxed mb-4">
                    {photo.description}
                  </p>
                  
                  <Button
                    onClick={() => onNavigate('booking', photo.photographerData)}
                    className="w-full bg-olo hover:bg-olo/90 text-black font-semibold py-3 rounded-xl"
                  >
                    <Camera size={18} className="mr-2" />
                    Book {photo.photographer}
                  </Button>
                </div>
              </div>

              {/* Scroll indicator */}
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
                <div className="flex flex-col space-y-2">
                  {photos.slice(Math.max(0, index - 2), index + 3).map((_, idx) => (
                    <div
                      key={idx}
                      className={`w-1 h-6 rounded-full transition-all duration-300 ${
                        idx === 2 ? 'bg-olo shadow-lg shadow-olo/50' : 'bg-white/20'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Comments Modal */}
      {selectedPhoto && (
        <CommentsModal
          isOpen={isCommentsOpen}
          onClose={handleCloseComments}
          photo={selectedPhoto}
        />
      )}
    </>
  );
}