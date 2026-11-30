import React, { useState } from 'react';
import { Camera, MapPin, Users, Zap, Shield, Clock, ChevronRight, Play, Sparkles, TrendingUp, DollarSign, Target, Award, Quote, Check, X } from 'lucide-react';
import { DeviceMockup } from './DeviceMockup';

interface PitchWebsiteProps {
  onEnterApp: (deviceType: 'phone' | 'desktop') => void;
}

export function PitchWebsite({ onEnterApp }: PitchWebsiteProps) {
  const [activeDemo, setActiveDemo] = useState<'phone' | 'desktop'>('phone');

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white dark:from-black dark:via-gray-900 dark:to-black">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-olo/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-olo/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        {/* Header */}
        <header className="relative z-10 w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 max-w-7xl">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-olo rounded-xl sm:rounded-2xl flex items-center justify-center">
                <Camera className="w-5 h-5 sm:w-7 sm:h-7 text-black" />
              </div>
              <div>
                <h1 className="text-lg sm:text-2xl font-bold text-foreground">Razzi</h1>
                <p className="text-[10px] sm:text-xs text-muted-foreground hidden sm:block">On-Demand Photography</p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <button
                onClick={() => onEnterApp(activeDemo)}
                className="hidden lg:flex items-center gap-2 px-4 xl:px-6 py-2 xl:py-2.5 rounded-lg xl:rounded-xl bg-secondary text-secondary-foreground hover:bg-accent transition-colors text-sm"
              >
                <Play className="w-4 h-4" />
                Try Demo
              </button>
              <button
                onClick={() => onEnterApp(activeDemo)}
                className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 xl:px-6 py-2 sm:py-2.5 rounded-lg xl:rounded-xl bg-olo text-black font-semibold hover:bg-olo-dark transition-all active:scale-95 text-sm sm:text-base"
              >
                <span className="hidden sm:inline">Launch App</span>
                <span className="sm:hidden">Launch</span>
                <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </nav>
        </header>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 md:py-32">
          <div className="text-center max-w-5xl mx-auto mb-8 sm:mb-12 lg:mb-16">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-olo/10 border border-olo/20 mb-4 sm:mb-6 animate-fade-in">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-olo" />
              <span className="text-xs sm:text-sm font-medium text-foreground">The Uber for Photography</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent animate-slide-up">
              Book Professional
              <br />
              <span className="text-olo">Photographers</span> On-Demand
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground mb-6 sm:mb-8 animate-slide-up max-w-4xl mx-auto" style={{ animationDelay: '0.1s' }}>
              Connect with skilled photographers in seconds. From portraits to events,
              <br className="hidden md:block" />
              capture your moments with Razzi's instant booking platform.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <button
                onClick={() => onEnterApp(activeDemo)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl bg-olo text-black font-semibold text-base sm:text-lg hover:bg-olo-dark transition-all hover:scale-105 active:scale-95 shadow-lg shadow-olo/20"
              >
                <Play className="w-4 h-4 sm:w-5 sm:h-5" />
                Try Live Demo
              </button>
              <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl bg-secondary text-secondary-foreground font-semibold text-base sm:text-lg hover:bg-accent transition-colors">
                Watch Video
              </button>
            </div>
          </div>

          {/* Device Mockup Showcase */}
          <div className="relative w-full max-w-7xl mx-auto animate-slide-up" style={{ animationDelay: '0.3s' }}>
            {/* Toggle buttons */}
            <div className="flex justify-center gap-2 mb-6 sm:mb-8">
              <button
                onClick={() => setActiveDemo('phone')}
                className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg font-medium transition-all text-sm sm:text-base ${
                  activeDemo === 'phone'
                    ? 'bg-olo text-black'
                    : 'bg-secondary text-secondary-foreground hover:bg-accent'
                }`}
              >
                <span className="hidden sm:inline">Mobile App</span>
                <span className="sm:hidden">Mobile</span>
              </button>
              <button
                onClick={() => setActiveDemo('desktop')}
                className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg font-medium transition-all text-sm sm:text-base ${
                  activeDemo === 'desktop'
                    ? 'bg-olo text-black'
                    : 'bg-secondary text-secondary-foreground hover:bg-accent'
                }`}
              >
                <span className="hidden sm:inline">Desktop Experience</span>
                <span className="sm:hidden">Desktop</span>
              </button>
            </div>

            {/* Device Mockups */}
            <DeviceMockup 
              type={activeDemo} 
              onEnterApp={() => onEnterApp(activeDemo)}
            />
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="relative py-12 sm:py-16 lg:py-24 bg-muted/30">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
              Why Choose Razzi?
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
              Everything you need for seamless photography bookings
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            <FeatureCard
              icon={Zap}
              title="Instant Booking"
              description="Book a photographer in under 60 seconds. Real-time availability and instant confirmations."
            />
            <FeatureCard
              icon={MapPin}
              title="Location-Based"
              description="Find photographers near you with live map tracking. See availability in your area instantly."
            />
            <FeatureCard
              icon={Users}
              title="Verified Photographers"
              description="All photographers are vetted, rated, and reviewed. Only the best join our platform."
            />
            <FeatureCard
              icon={Clock}
              title="Real-Time Tracking"
              description="Track your photographer's arrival in real-time, just like Uber. Know exactly when they'll arrive."
            />
            <FeatureCard
              icon={Camera}
              title="Multiple Packages"
              description="From quick portraits to full events. Choose from Paparazzi ($300), Business ($500), and more."
            />
            <FeatureCard
              icon={Shield}
              title="Secure & Safe"
              description="End-to-end encrypted. Secure payments. Money-back guarantee. Your data is protected."
            />
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-12 sm:py-16 lg:py-24 bg-gradient-to-r from-olo/10 via-olo/5 to-olo/10">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
            <StatCard number="10K+" label="Active Photographers" />
            <StatCard number="250K+" label="Sessions Booked" />
            <StatCard number="4.9★" label="Average Rating" />
            <StatCard number="50+" label="Cities Worldwide" />
          </div>
        </div>
      </div>

      {/* Problem/Solution Section */}
      <div className="py-12 sm:py-16 lg:py-24">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Problem */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-red-500/10 border border-red-500/20 mb-4">
                <X className="w-4 h-4 text-red-500" />
                <span className="text-sm font-medium text-foreground">The Problem</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                Finding a photographer shouldn't take days
              </h2>
              <div className="space-y-4 text-base sm:text-lg text-muted-foreground">
                <p>• Traditional photography booking is slow and complicated</p>
                <p>• Hard to find available photographers on short notice</p>
                <p>• No transparency in pricing or photographer quality</p>
                <p>• Long email chains and phone calls just to book a session</p>
              </div>
            </div>

            {/* Solution */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-olo/10 border border-olo/20 mb-4">
                <Check className="w-4 h-4 text-olo" />
                <span className="text-sm font-medium text-foreground">Our Solution</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                Book a photographer in <span className="text-olo">60 seconds</span>
              </h2>
              <div className="space-y-4 text-base sm:text-lg text-muted-foreground">
                <p>✓ Real-time availability and instant booking</p>
                <p>✓ See nearby photographers on a live map</p>
                <p>✓ Transparent pricing and verified reviews</p>
                <p>✓ Track your photographer like Uber</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Market Opportunity Section */}
      <div className="py-12 sm:py-16 lg:py-24 bg-muted/30">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Massive Market Opportunity
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              The global photography market is projected to reach $50B by 2027, with on-demand services growing 30% annually
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <MarketCard
              icon={TrendingUp}
              stat="$50B"
              label="Market Size by 2027"
              description="Global photography services market growing rapidly"
            />
            <MarketCard
              icon={Users}
              stat="2M+"
              label="Professional Photographers"
              description="In the US alone seeking flexible work opportunities"
            />
            <MarketCard
              icon={Target}
              stat="30%"
              label="Annual Growth Rate"
              description="On-demand creative services growing faster than traditional"
            />
          </div>
        </div>
      </div>

      {/* Business Model Section */}
      <div className="py-12 sm:py-16 lg:py-24">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Clear Revenue Model
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
              We take 20% commission on each booking
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            <div className="p-6 lg:p-8 rounded-2xl bg-card border border-border">
              <div className="text-3xl font-bold text-olo mb-2">$300-500</div>
              <div className="text-foreground font-semibold mb-2">Average Session Price</div>
              <div className="text-sm text-muted-foreground">Portrait, event, and lifestyle photography sessions</div>
            </div>

            <div className="p-6 lg:p-8 rounded-2xl bg-card border border-border">
              <div className="text-3xl font-bold text-olo mb-2">20%</div>
              <div className="text-foreground font-semibold mb-2">Platform Fee</div>
              <div className="text-sm text-muted-foreground">Commission on each completed booking</div>
            </div>

            <div className="p-6 lg:p-8 rounded-2xl bg-card border border-border">
              <div className="text-3xl font-bold text-olo mb-2">$60-100</div>
              <div className="text-foreground font-semibold mb-2">Revenue Per Session</div>
              <div className="text-sm text-muted-foreground">Average commission earned per booking</div>
            </div>
          </div>

          <div className="mt-12 p-6 lg:p-8 rounded-2xl bg-gradient-to-r from-olo/10 to-olo/5 border border-olo/20">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-olo rounded-xl flex items-center justify-center flex-shrink-0">
                <DollarSign className="w-6 h-6 text-black" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Additional Revenue Streams</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Premium photographer listings and featured placement</li>
                  <li>• Subscription plans for frequent users</li>
                  <li>• Enterprise packages for businesses and events</li>
                  <li>• Photo editing and enhancement services</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-12 sm:py-16 lg:py-24 bg-muted/30">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Loved by Users & Photographers
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
              See what our community has to say
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            <TestimonialCard
              quote="I needed a photographer for my product launch in 2 hours. Razzi connected me with an amazing pro who showed up on time and delivered incredible shots. Game changer!"
              author="Sarah Chen"
              role="Startup Founder"
              rating={5}
            />
            <TestimonialCard
              quote="As a photographer, Razzi has transformed my business. I fill my schedule with high-paying clients without spending hours on marketing. The platform just works."
              author="Marcus Williams"
              role="Professional Photographer"
              rating={5}
            />
            <TestimonialCard
              quote="Used Razzi for my wedding rehearsal dinner. The photographer was professional, creative, and captured every moment perfectly. Worth every penny!"
              author="Jennifer Lopez"
              role="Event Planner"
              rating={5}
            />
          </div>
        </div>
      </div>

      {/* Competitive Advantage */}
      <div className="py-12 sm:py-16 lg:py-24">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Why We'll Win
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
              Our competitive advantages in the market
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <CompetitiveCard
              icon={Zap}
              title="Speed to Market"
              description="First mover in the on-demand photography space with proven Uber-like model that users already understand and trust."
            />
            <CompetitiveCard
              icon={Award}
              title="Quality Control"
              description="Rigorous photographer vetting process with ongoing quality monitoring. Only top 10% of applicants are approved."
            />
            <CompetitiveCard
              icon={MapPin}
              title="Real-Time Technology"
              description="Advanced GPS tracking and matching algorithm ensures fastest photographer arrival times in the industry."
            />
            <CompetitiveCard
              icon={Users}
              title="Network Effects"
              description="As we grow, photographers get more bookings and users get more choice - creating a powerful flywheel."
            />
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-12 sm:py-16 lg:py-24">
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
            Ready to Capture Your Moments?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8">
            Join thousands of users who trust Razzi for their photography needs
          </p>
          <button
            onClick={onEnterApp}
            className="px-6 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl bg-olo text-black font-semibold text-base sm:text-lg hover:bg-olo-dark transition-all hover:scale-105 active:scale-95 shadow-lg shadow-olo/20"
          >
            Launch Live Demo
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-olo rounded-xl flex items-center justify-center">
                <Camera className="w-6 h-6 text-black" />
              </div>
              <div>
                <h3 className="font-semibold">Razzi</h3>
                <p className="text-sm text-muted-foreground">© 2025 Razzi Inc.</p>
              </div>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }: { icon: any; title: string; description: string }) {
  return (
    <div className="p-4 sm:p-5 lg:p-6 rounded-xl lg:rounded-2xl bg-card border border-border hover:border-olo/30 transition-all hover:shadow-lg group">
      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-olo/10 rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-olo/20 transition-colors">
        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-olo" />
      </div>
      <h3 className="text-lg sm:text-xl font-semibold mb-1.5 sm:mb-2">{title}</h3>
      <p className="text-sm sm:text-base text-muted-foreground">{description}</p>
    </div>
  );
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-olo mb-1 sm:mb-2">{number}</div>
      <div className="text-xs sm:text-sm md:text-base text-muted-foreground">{label}</div>
    </div>
  );
}

function MarketCard({ icon: Icon, stat, label, description }: { icon: any; stat: string; label: string; description: string }) {
  return (
    <div className="p-4 sm:p-5 lg:p-6 rounded-xl lg:rounded-2xl bg-card border border-border hover:border-olo/30 transition-all hover:shadow-lg group">
      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-olo/10 rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-olo/20 transition-colors">
        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-olo" />
      </div>
      <div className="text-3xl font-bold text-olo mb-2">{stat}</div>
      <div className="text-sm font-medium text-foreground mb-2">{label}</div>
      <p className="text-sm sm:text-base text-muted-foreground">{description}</p>
    </div>
  );
}

function TestimonialCard({ quote, author, role, rating }: { quote: string; author: string; role: string; rating: number }) {
  return (
    <div className="p-4 sm:p-5 lg:p-6 rounded-xl lg:rounded-2xl bg-card border border-border hover:border-olo/30 transition-all hover:shadow-lg group">
      <div className="w-10 h-10 bg-olo/10 rounded-xl flex items-center justify-center mb-4">
        <Quote className="w-5 h-5 text-olo" />
      </div>
      
      <p className="text-sm sm:text-base text-foreground mb-4">&ldquo;{quote}&rdquo;</p>
      
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-foreground">{author}</p>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
        <div className="flex items-center gap-0.5">
          {[...Array(rating)].map((_, index) => (
            <Award key={index} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          ))}
        </div>
      </div>
    </div>
  );
}

function CompetitiveCard({ icon: Icon, title, description }: { icon: any; title: string; description: string }) {
  return (
    <div className="p-4 sm:p-5 lg:p-6 rounded-xl lg:rounded-2xl bg-card border border-border hover:border-olo/30 transition-all hover:shadow-lg group">
      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-olo/10 rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-olo/20 transition-colors">
        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-olo" />
      </div>
      <h3 className="text-lg sm:text-xl font-semibold mb-1.5 sm:mb-2">{title}</h3>
      <p className="text-sm sm:text-base text-muted-foreground">{description}</p>
    </div>
  );
}