import React, { useState } from 'react';
import { 
  Camera, Calendar, DollarSign, Users, Star, TrendingUp, 
  MessageCircle, Settings, Bell, Upload, Edit, Eye,
  Clock, MapPin, Filter, MoreVertical, Phone, Mail
} from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useDevice } from './DeviceContext';

interface PhotographerDashboardProps {
  onNavigate: (screen: string) => void;
}

export function PhotographerDashboard({ onNavigate }: PhotographerDashboardProps) {
  const { deviceType } = useDevice();
  const isDesktop = deviceType === 'desktop';
  const [activeTab, setActiveTab] = useState('overview');

  // Mock photographer data
  const photographerData = {
    name: 'Alex Chen',
    username: '@alexchen',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    rating: 4.9,
    totalBookings: 347,
    totalEarnings: 52340,
    thisMonthEarnings: 4280,
    responseTime: '< 1 hour',
    completionRate: 98,
    isVerified: true,
    profileViews: 1240,
    newMessages: 5,
    pendingBookings: 3
  };

  const upcomingBookings = [
    {
      id: '1',
      client: 'Sarah Wilson',
      clientAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=100&h=100&fit=crop&crop=face',
      date: 'Today, 2:00 PM',
      location: 'Golden Gate Park',
      package: 'Professional Portrait',
      price: 250,
      status: 'confirmed'
    },
    {
      id: '2',
      client: 'Mike Rodriguez',
      clientAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      date: 'Tomorrow, 10:00 AM',
      location: 'Downtown Studio',
      package: 'Business Headshots',
      price: 350,
      status: 'confirmed'
    },
    {
      id: '3',
      client: 'Emma Thompson',
      clientAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      date: 'Dec 18, 4:00 PM',
      location: 'Union Square',
      package: 'Lifestyle Session',
      price: 200,
      status: 'pending'
    }
  ];

  const recentMessages = [
    {
      id: '1',
      client: 'Sarah Wilson',
      clientAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=100&h=100&fit=crop&crop=face',
      message: 'Hi! Just confirming our session time for today. Looking forward to it!',
      time: '10 min ago',
      unread: true
    },
    {
      id: '2',
      client: 'David Park',
      clientAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      message: 'The photos look amazing! Thank you so much for the great session.',
      time: '2 hours ago',
      unread: false
    },
    {
      id: '3',
      client: 'Lisa Chen',
      clientAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=100&h=100&fit=crop&crop=face',
      message: 'Could we reschedule our Friday session to Saturday?',
      time: '5 hours ago',
      unread: true
    }
  ];

  const portfolioStats = [
    { label: 'Portfolio Views', value: 1240, change: '+12%', trend: 'up' },
    { label: 'Profile Likes', value: 456, change: '+8%', trend: 'up' },
    { label: 'Followers', value: 892, change: '+15%', trend: 'up' },
    { label: 'Bookings This Month', value: 23, change: '+5%', trend: 'up' }
  ];

  return (
    <div className={isDesktop ? "bg-app" : "min-h-screen bg-app"}>
      {/* Header */}
      <div className="bg-nav-themed border-b border-themed sticky top-0 z-20">
        <div className={isDesktop ? "px-12 py-6" : "p-4"}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <ImageWithFallback
                  src={photographerData.avatar}
                  alt={photographerData.name}
                  className={isDesktop ? "w-14 h-14 rounded-full border-2 border-olo/20" : "w-12 h-12 rounded-full border-2 border-olo/20"}
                />
                {photographerData.isVerified && (
                  <div className={`absolute -bottom-1 -right-1 bg-olo rounded-full border-2 border-background flex items-center justify-center ${isDesktop ? 'w-6 h-6' : 'w-5 h-5'}`}>
                    <Camera className="text-jet-black" size={12} />
                  </div>
                )}
              </div>
              
              <div>
                <h1 className={`font-headline text-themed-primary ${isDesktop ? 'text-xl' : ''}`}>{photographerData.name}</h1>
                <div className="flex items-center space-x-2">
                  <span className={`text-themed-secondary ${isDesktop ? 'text-base' : 'text-sm'}`}>{photographerData.username}</span>
                  <div className="flex items-center space-x-1">
                    <Star className="text-aperture-gold fill-current" size={14} />
                    <span className={`text-themed-secondary ${isDesktop ? 'text-base' : 'text-sm'}`}>{photographerData.rating}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className={`flex items-center ${isDesktop ? 'space-x-3' : 'space-x-2'}`}>
              <Button
                variant="ghost"
                size="sm"
                className={`relative rounded-full hover:bg-warm-medium/20 ${isDesktop ? 'w-12 h-12' : 'w-10 h-10'}`}
              >
                <Bell size={20} className="text-themed-secondary" />
                {photographerData.newMessages > 0 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-olo rounded-full flex items-center justify-center">
                    <span className="text-jet-black text-xs font-medium">{photographerData.newMessages}</span>
                  </div>
                )}
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                className={`rounded-full hover:bg-warm-medium/20 ${isDesktop ? 'w-12 h-12' : 'w-10 h-10'}`}
              >
                <Settings size={20} className="text-themed-secondary" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={`space-y-6 ${isDesktop ? 'px-12 py-8 pb-16 w-full' : 'p-4'}`}>
        {/* Quick Stats */}
        <div className={`grid ${isDesktop ? 'grid-cols-4 gap-8' : 'grid-cols-2 gap-4'}`}>
          <Card className={`bg-card-themed border-themed ${isDesktop ? 'p-6' : 'p-4'}`}>
            <div className="flex items-center space-x-3">
              <div className={`bg-olo/10 rounded-lg flex items-center justify-center ${isDesktop ? 'w-12 h-12' : 'w-10 h-10'}`}>
                <DollarSign className="text-olo" size={20} />
              </div>
              <div>
                <p className={`text-themed-secondary ${isDesktop ? 'text-base' : 'text-sm'}`}>This Month</p>
                <p className={`font-headline text-themed-primary ${isDesktop ? 'text-xl' : ''}`}>${photographerData.thisMonthEarnings.toLocaleString()}</p>
              </div>
            </div>
          </Card>
          
          <Card className={`bg-card-themed border-themed ${isDesktop ? 'p-6' : 'p-4'}`}>
            <div className="flex items-center space-x-3">
              <div className={`bg-aperture-gold/10 rounded-lg flex items-center justify-center ${isDesktop ? 'w-12 h-12' : 'w-10 h-10'}`}>
                <Calendar className="text-aperture-gold" size={20} />
              </div>
              <div>
                <p className={`text-themed-secondary ${isDesktop ? 'text-base' : 'text-sm'}`}>Bookings</p>
                <p className={`font-headline text-themed-primary ${isDesktop ? 'text-xl' : ''}`}>{photographerData.totalBookings}</p>
              </div>
            </div>
          </Card>
          
          <Card className={`bg-card-themed border-themed ${isDesktop ? 'p-6' : 'p-4'}`}>
            <div className="flex items-center space-x-3">
              <div className={`bg-shutter-copper/10 rounded-lg flex items-center justify-center ${isDesktop ? 'w-12 h-12' : 'w-10 h-10'}`}>
                <Star className="text-shutter-copper" size={20} />
              </div>
              <div>
                <p className={`text-themed-secondary ${isDesktop ? 'text-base' : 'text-sm'}`}>Rating</p>
                <p className={`font-headline text-themed-primary ${isDesktop ? 'text-xl' : ''}`}>{photographerData.rating}</p>
              </div>
            </div>
          </Card>
          
          <Card className={`bg-card-themed border-themed ${isDesktop ? 'p-6' : 'p-4'}`}>
            <div className="flex items-center space-x-3">
              <div className={`bg-olo/10 rounded-lg flex items-center justify-center ${isDesktop ? 'w-12 h-12' : 'w-10 h-10'}`}>
                <Clock className="text-olo" size={20} />
              </div>
              <div>
                <p className={`text-themed-secondary ${isDesktop ? 'text-base' : 'text-sm'}`}>Response</p>
                <p className={`font-headline text-themed-primary ${isDesktop ? 'text-xl' : ''}`}>{photographerData.responseTime}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className={isDesktop ? "flex gap-10" : ""}>
          <TabsList className={`bg-card-themed ${isDesktop ? "flex flex-col w-72 h-fit space-y-1 self-start p-2" : "grid w-full grid-cols-4"}`}>
            <TabsTrigger value="overview" className={isDesktop ? "w-full justify-start px-4 py-3" : ""}>Overview</TabsTrigger>
            <TabsTrigger value="bookings" className={isDesktop ? "w-full justify-start px-4 py-3" : ""}>Bookings</TabsTrigger>
            <TabsTrigger value="messages" className={isDesktop ? "w-full justify-start px-4 py-3" : ""}>Messages</TabsTrigger>
            <TabsTrigger value="analytics" className={isDesktop ? "w-full justify-start px-4 py-3" : ""}>Analytics</TabsTrigger>
          </TabsList>
          
          <div className={isDesktop ? "flex-1 min-w-0" : ""}>

            {/* Overview Tab */}
            <TabsContent value="overview" className={`space-y-6 ${isDesktop ? 'mt-0' : ''}`}>
              {/* Pending Actions */}
              <Card className={`bg-card-themed border-themed ${isDesktop ? 'p-8' : 'p-6'}`}>
                <h3 className={`font-headline text-themed-primary ${isDesktop ? 'mb-6 text-xl' : 'mb-4'}`}>Pending Actions</h3>
                
                <div className="space-y-4">
                  <div className={`flex items-center justify-between bg-warm-medium/10 rounded-lg border border-warm-medium/20 ${isDesktop ? 'p-6' : 'p-4'}`}>
                    <div className="flex items-center space-x-3">
                      <Calendar className="text-olo" size={24} />
                      <div>
                        <p className={`font-medium text-themed-primary ${isDesktop ? 'text-lg' : ''}`}>Review Booking Requests</p>
                        <p className={`text-themed-secondary ${isDesktop ? 'text-base' : 'text-sm'}`}>{photographerData.pendingBookings} requests waiting for approval</p>
                      </div>
                    </div>
                    <Button size="sm" className={`bg-olo hover:bg-olo/90 text-jet-black ${isDesktop ? 'px-6' : ''}`}>
                      Review
                    </Button>
                  </div>
                  
                  <div className={`flex items-center justify-between bg-warm-medium/10 rounded-lg border border-warm-medium/20 ${isDesktop ? 'p-6' : 'p-4'}`}>
                    <div className="flex items-center space-x-3">
                      <Upload className="text-aperture-gold" size={24} />
                      <div>
                        <p className={`font-medium text-themed-primary ${isDesktop ? 'text-lg' : ''}`}>Upload Portfolio Photos</p>
                        <p className={`text-themed-secondary ${isDesktop ? 'text-base' : 'text-sm'}`}>Keep your portfolio fresh with new work</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className={`border-themed text-themed-primary ${isDesktop ? 'px-6' : ''}`}>
                      Upload
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Quick Portfolio Stats */}
              <Card className={`bg-card-themed border-themed ${isDesktop ? 'p-8' : 'p-6'}`}>
                <h3 className={`font-headline text-themed-primary ${isDesktop ? 'mb-6 text-xl' : 'mb-4'}`}>Portfolio Performance</h3>
                
                <div className={`grid ${isDesktop ? 'grid-cols-4 gap-8' : 'grid-cols-2 gap-4'}`}>
                  {portfolioStats.map((stat, index) => (
                    <div key={index} className={`bg-warm-medium/5 rounded-lg ${isDesktop ? 'p-6' : 'p-4'}`}>
                      <div className="flex items-center justify-between mb-2">
                        <p className={`text-themed-secondary ${isDesktop ? 'text-base' : 'text-sm'}`}>{stat.label}</p>
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${
                            stat.trend === 'up' 
                              ? 'border-green-500/30 text-green-600' 
                              : 'border-red-500/30 text-red-600'
                          }`}
                        >
                          {stat.change}
                        </Badge>
                      </div>
                      <p className={`font-headline text-themed-primary ${isDesktop ? 'text-2xl' : 'text-lg'}`}>{stat.value.toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            {/* Bookings Tab */}
            <TabsContent value="bookings" className={`space-y-6 ${isDesktop ? 'mt-0' : ''}`}>
              <Card className={`bg-card-themed border-themed ${isDesktop ? 'p-8' : 'p-6'}`}>
                <div className={`flex items-center justify-between ${isDesktop ? 'mb-6' : 'mb-4'}`}>
                  <h3 className={`font-headline text-themed-primary ${isDesktop ? 'text-xl' : ''}`}>Upcoming Sessions</h3>
                  <Button size="sm" variant="outline" className={`border-themed text-themed-primary ${isDesktop ? 'px-6' : ''}`}>
                    <Filter size={14} className="mr-2" />
                    Filter
                  </Button>
                </div>
                
                <div className="space-y-4">
                  {upcomingBookings.map((booking) => (
                    <div key={booking.id} className={`border border-themed rounded-lg hover:border-olo/30 transition-colors ${isDesktop ? 'p-6' : 'p-4'}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <ImageWithFallback
                            src={booking.clientAvatar}
                            alt={booking.client}
                            className={isDesktop ? "w-16 h-16 rounded-full" : "w-12 h-12 rounded-full"}
                          />
                          
                          <div>
                            <h4 className={`font-medium text-themed-primary ${isDesktop ? 'text-lg' : ''}`}>{booking.client}</h4>
                            <p className={`text-themed-secondary ${isDesktop ? 'text-base' : 'text-sm'}`}>{booking.package}</p>
                            <div className="flex items-center space-x-4 mt-1">
                              <div className="flex items-center space-x-1">
                                <Clock className="text-themed-secondary" size={14} />
                                <span className={`text-themed-secondary ${isDesktop ? 'text-sm' : 'text-xs'}`}>{booking.date}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <MapPin className="text-themed-secondary" size={14} />
                                <span className={`text-themed-secondary ${isDesktop ? 'text-sm' : 'text-xs'}`}>{booking.location}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <p className={`font-headline text-themed-primary ${isDesktop ? 'text-xl' : ''}`}>${booking.price}</p>
                          <Badge 
                            variant={booking.status === 'confirmed' ? 'default' : 'outline'}
                            className={`${isDesktop ? 'text-sm' : 'text-xs'} ${
                              booking.status === 'confirmed' 
                                ? 'bg-olo/10 text-olo border-olo/30' 
                                : 'border-aperture-gold/30 text-aperture-gold'
                            }`}
                          >
                            {booking.status}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-end space-x-2 mt-4">
                        <Button size="sm" variant="ghost" className={`text-themed-secondary hover:text-themed-primary ${isDesktop ? 'px-4' : ''}`}>
                          <Phone size={14} className="mr-2" />
                          Call
                        </Button>
                        <Button size="sm" variant="ghost" className={`text-themed-secondary hover:text-themed-primary ${isDesktop ? 'px-4' : ''}`}>
                          <MessageCircle size={14} className="mr-2" />
                          Message
                        </Button>
                        <Button size="sm" variant="ghost" className="text-themed-secondary hover:text-themed-primary">
                          <MoreVertical size={14} />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            {/* Messages Tab */}
            <TabsContent value="messages" className={`space-y-6 ${isDesktop ? 'mt-0' : ''}`}>
              <Card className={`bg-card-themed border-themed ${isDesktop ? 'p-8' : 'p-6'}`}>
                <div className={`flex items-center justify-between ${isDesktop ? 'mb-6' : 'mb-4'}`}>
                  <h3 className={`font-headline text-themed-primary ${isDesktop ? 'text-xl' : ''}`}>Recent Messages</h3>
                  <Button size="sm" className={`bg-olo hover:bg-olo/90 text-jet-black ${isDesktop ? 'px-6' : ''}`}>
                    <MessageCircle size={14} className="mr-2" />
                    New Message
                  </Button>
                </div>
                
                <div className="space-y-4">
                  {recentMessages.map((message) => (
                    <div key={message.id} className={`border rounded-lg cursor-pointer transition-colors ${isDesktop ? 'p-6' : 'p-4'} ${
                      message.unread 
                        ? 'border-olo/30 bg-olo/5' 
                        : 'border-themed hover:bg-warm-medium/5'
                    }`}>
                      <div className="flex items-start justify-between">
                        <div className={`flex items-start ${isDesktop ? 'space-x-4' : 'space-x-3'}`}>
                          <div className="relative">
                            <ImageWithFallback
                              src={message.clientAvatar}
                              alt={message.client}
                              className={isDesktop ? "w-12 h-12 rounded-full" : "w-10 h-10 rounded-full"}
                            />
                            {message.unread && (
                              <div className="absolute -top-1 -right-1 w-3 h-3 bg-olo rounded-full"></div>
                            )}
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <h4 className={`font-medium ${isDesktop ? 'text-lg' : ''} ${
                                message.unread ? 'text-themed-primary' : 'text-themed-secondary'
                              }`}>
                                {message.client}
                              </h4>
                              <span className={`text-themed-secondary ${isDesktop ? 'text-sm' : 'text-xs'}`}>{message.time}</span>
                            </div>
                            <p className={`${isDesktop ? 'text-base' : 'text-sm'} leading-relaxed ${
                              message.unread ? 'text-themed-primary' : 'text-themed-secondary'
                            }`}>
                              {message.message}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className={`space-y-6 ${isDesktop ? 'mt-0' : ''}`}>
              <Card className={`bg-card-themed border-themed ${isDesktop ? 'p-8' : 'p-6'}`}>
                <h3 className={`font-headline text-themed-primary ${isDesktop ? 'mb-6 text-xl' : 'mb-4'}`}>Performance Overview</h3>
                
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-themed-secondary ${isDesktop ? 'text-base' : 'text-sm'}`}>Profile Completion</span>
                      <span className={`text-themed-primary font-medium ${isDesktop ? 'text-lg' : ''}`}>85%</span>
                    </div>
                    <Progress value={85} className={isDesktop ? "h-3" : "h-2"} />
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-themed-secondary ${isDesktop ? 'text-base' : 'text-sm'}`}>Response Rate</span>
                      <span className={`text-themed-primary font-medium ${isDesktop ? 'text-lg' : ''}`}>98%</span>
                    </div>
                    <Progress value={98} className={isDesktop ? "h-3" : "h-2"} />
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-themed-secondary ${isDesktop ? 'text-base' : 'text-sm'}`}>Booking Success Rate</span>
                      <span className={`text-themed-primary font-medium ${isDesktop ? 'text-lg' : ''}`}>72%</span>
                    </div>
                    <Progress value={72} className={isDesktop ? "h-3" : "h-2"} />
                  </div>
                </div>
              </Card>

              <div className={`grid ${isDesktop ? 'grid-cols-2' : 'grid-cols-1'} gap-6`}>
                <Card className={`bg-card-themed border-themed ${isDesktop ? 'p-8' : 'p-6'}`}>
                  <h4 className={`font-medium text-themed-primary ${isDesktop ? 'mb-6 text-lg' : 'mb-4'}`}>Monthly Earnings</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`text-themed-secondary ${isDesktop ? 'text-base' : 'text-sm'}`}>November</span>
                      <span className={`text-themed-primary font-medium ${isDesktop ? 'text-lg' : ''}`}>$3,890</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={`text-themed-secondary ${isDesktop ? 'text-base' : 'text-sm'}`}>December</span>
                      <span className={`text-themed-primary font-medium ${isDesktop ? 'text-lg' : ''}`}>$4,280</span>
                    </div>
                    <div className="flex items-center justify-between text-olo">
                      <span className={isDesktop ? 'text-base' : 'text-sm'}>Growth</span>
                      <span className={`font-medium ${isDesktop ? 'text-lg' : ''}`}>+10%</span>
                    </div>
                  </div>
                </Card>

                <Card className={`bg-card-themed border-themed ${isDesktop ? 'p-8' : 'p-6'}`}>
                  <h4 className={`font-medium text-themed-primary ${isDesktop ? 'mb-6 text-lg' : 'mb-4'}`}>Popular Services</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`text-themed-secondary ${isDesktop ? 'text-base' : 'text-sm'}`}>Portrait Sessions</span>
                      <span className={`text-themed-primary font-medium ${isDesktop ? 'text-lg' : ''}`}>45%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={`text-themed-secondary ${isDesktop ? 'text-base' : 'text-sm'}`}>Business Headshots</span>
                      <span className={`text-themed-primary font-medium ${isDesktop ? 'text-lg' : ''}`}>30%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={`text-themed-secondary ${isDesktop ? 'text-base' : 'text-sm'}`}>Event Photography</span>
                      <span className={`text-themed-primary font-medium ${isDesktop ? 'text-lg' : ''}`}>25%</span>
                    </div>
                  </div>
                </Card>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}