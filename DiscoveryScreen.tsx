import React, { useState } from 'react';
import { Download, Share2, Heart, MoreHorizontal, Camera, Sparkles, Filter, Grid3X3, List, Search } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import razziLogo from 'figma:asset/d8dd3308e1ab7887cec22c1e309110894e5d8b48.png';
import razziCircularLogo from 'figma:asset/41a6dfbc1d933ff073bf64222784c71b57614124.png';
import razziAppIcon from 'figma:asset/5d4d529e1ebd25261e17b8da091d401b844dcc8c.png';

interface GalleryScreenProps {
  onNavigate: (screen: string) => void;
}

export function GalleryScreen({ onNavigate }: GalleryScreenProps) {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const photoSessions = [
    {
      id: 1,
      date: 'Today',
      photographer: 'Alex Chen',
      style: 'Street',
      location: 'Downtown LA',
      photos: [
        { id: 1, url: 'https://images.unsplash.com/photo-1494790108755-2616c0763e76?w=400&h=600&fit=crop', liked: true },
        { id: 2, url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop', liked: false },
        { id: 3, url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=600&fit=crop', liked: true },
        { id: 4, url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=600&fit=crop', liked: false },
      ]
    },
    {
      id: 2,
      date: 'Yesterday',
      photographer: 'Maya Rodriguez',
      style: 'Portrait',
      location: 'Beverly Hills',
      photos: [
        { id: 5, url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=600&fit=crop', liked: true },
        { id: 6, url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=600&fit=crop', liked: true },
        { id: 7, url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=600&fit=crop', liked: false },
        { id: 8, url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=600&fit=crop', liked: true },
      ]
    },
    {
      id: 3,
      date: 'Last Week',
      photographer: 'Jordan Kim',
      style: 'Lifestyle',
      location: 'Santa Monica',
      photos: [
        { id: 9, url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=600&fit=crop', liked: false },
        { id: 10, url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop', liked: true },
        { id: 11, url: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=600&fit=crop', liked: false },
        { id: 12, url: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=600&fit=crop', liked: true },
      ]
    }
  ];

  const filters = [
    { id: 'all', label: 'All Photos', count: 12 },
    { id: 'favorites', label: 'Favorites', count: 7 },
    { id: 'street', label: 'Street', count: 4 },
    { id: 'portrait', label: 'Portrait', count: 4 },
    { id: 'lifestyle', label: 'Lifestyle', count: 4 },
  ];

  const getAllPhotos = () => {
    return photoSessions.flatMap(session => 
      session.photos.map(photo => ({
        ...photo,
        session: session
      }))
    );
  };

  const getFilteredPhotos = () => {
    const allPhotos = getAllPhotos();
    if (selectedFilter === 'all') return allPhotos;
    if (selectedFilter === 'favorites') return allPhotos.filter(photo => photo.liked);
    return allPhotos.filter(photo => photo.session.style.toLowerCase() === selectedFilter);
  };

  const renderGridView = () => (
    <div className="grid grid-cols-2 gap-2">
      {getFilteredPhotos().map((photo) => (
        <div key={photo.id} className="relative group">
          <ImageWithFallback
            src={photo.url}
            alt="Photo"
            className="w-full aspect-[3/4] object-cover rounded-lg"
          />
          <div className="absolute inset-0 bg-jet-black/0 group-hover:bg-jet-black/50 transition-all duration-200 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="flex space-x-2">
              <Button size="sm" variant="outline" className="bg-jet-black/70 border-olo text-off-white hover:bg-jet-black/90">
                <Download size={16} />
              </Button>
              <Button size="sm" variant="outline" className="bg-jet-black/70 border-olo text-off-white hover:bg-jet-black/90">
                <Share2 size={16} />
              </Button>
            </div>
          </div>
          <div className="absolute top-2 right-2">
            <button className={`p-1 rounded-full ${photo.liked ? 'text-olo' : 'text-off-white/70'}`}>
              <Heart size={16} fill={photo.liked ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderListView = () => (
    <div className="space-y-6">
      {photoSessions.map((session) => (
        <div key={session.id} className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img 
                src={razziCircularLogo} 
                alt="Session"
                className="w-8 h-8 rounded-full border border-olo/30"
              />
              <div>
                <h3 className="font-headline text-off-white">{session.date}</h3>
                <p className="text-sand-light text-sm">
                  {session.style} with {session.photographer} • {session.location}
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="border-sand-deep text-sand-light hover:border-olo">
              <MoreHorizontal size={16} />
            </Button>
          </div>
          
          <div className="grid grid-cols-4 gap-2">
            {session.photos.map((photo) => (
              <div key={photo.id} className="relative group">
                <ImageWithFallback
                  src={photo.url}
                  alt="Photo"
                  className="w-full aspect-square object-cover rounded-lg"
                />
                <div className="absolute top-1 right-1">
                  <button className={`p-1 rounded-full ${photo.liked ? 'text-olo' : 'text-off-white/70'}`}>
                    <Heart size={12} fill={photo.liked ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-jet-black via-charcoal-gray to-jet-black pb-20">
      <div className="pt-12 px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <img 
              src={razziLogo} 
              alt="Razzi" 
              className="h-6 w-auto"
            />
            <Sparkles className="text-olo sparkle-animation" size={16} />
          </div>
          <Button 
            onClick={() => onNavigate('booking')}
            className="bg-olo hover:bg-olo/90 text-jet-black rounded-lg px-4 py-2 font-semibold"
          >
            <img 
              src={razziAppIcon} 
              alt="Camera" 
              className="w-4 h-4 mr-2"
            />
            New Session
          </Button>
        </div>

        <div className="mb-6">
          <h2 className="font-headline text-off-white text-lg">My Gallery</h2>
          <p className="text-sand-light text-sm">Your captured memories</p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sand-light" size={20} />
          <Input 
            placeholder="Search your photos..."
            className="pl-10 bg-charcoal-gray/50 border-sand-deep/30 text-off-white placeholder-sand-light rounded-xl focus:border-olo"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-2 mb-6 overflow-x-auto">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedFilter === filter.id
                  ? 'bg-olo text-jet-black'
                  : 'bg-charcoal-gray/50 text-sand-light hover:text-off-white hover:bg-charcoal-gray/70'
              }`}
            >
              {filter.label} ({filter.count})
            </button>
          ))}
        </div>

        {/* View Controls */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setViewMode('grid')}
              className={`border-sand-deep ${viewMode === 'grid' ? 'bg-charcoal-gray text-off-white border-olo' : 'text-sand-light hover:border-olo'}`}
            >
              <Grid3X3 size={16} />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setViewMode('list')}
              className={`border-sand-deep ${viewMode === 'list' ? 'bg-charcoal-gray text-off-white border-olo' : 'text-sand-light hover:border-olo'}`}
            >
              <List size={16} />
            </Button>
          </div>
          <Button variant="outline" size="sm" className="border-sand-deep text-sand-light hover:border-olo">
            <Filter size={16} className="mr-2" />
            Filter
          </Button>
        </div>

        {/* Photo Grid/List */}
        {viewMode === 'grid' ? renderGridView() : renderListView()}

        {/* Stats Card */}
        <Card className="bg-gradient-to-r from-olo/10 to-sand-medium/10 border-sand-deep/30 p-6 mt-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <img 
                src={razziAppIcon} 
                alt="Photography Journey"
                className="w-12 h-12"
              />
            </div>
            <h3 className="font-headline text-off-white text-lg mb-2">
              Your Photography Journey
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-2xl font-bold text-olo">12</div>
                <div className="text-sand-light text-sm">Photos</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-sand-medium">3</div>
                <div className="text-sand-light text-sm">Sessions</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-sand-deep">7</div>
                <div className="text-sand-light text-sm">Favorites</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}