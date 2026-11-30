import React, { useState } from 'react';
import { Camera, Clock, ArrowLeft, Star, CheckCircle, CreditCard, Lock, Loader } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion, AnimatePresence } from 'motion/react';

interface BookingFlowProps {
  photographer?: any;
  onNavigate: (screen: string, data?: any) => void;
}

export function BookingFlow({ photographer, onNavigate }: BookingFlowProps) {
  const [step, setStep] = useState(1);
  const [selectedStyle, setSelectedStyle] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedPhotographer, setSelectedPhotographer] = useState(photographer || null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('');

  const photoStyles = [
    { 
      id: 'portrait', 
      name: 'Portrait Session', 
      description: 'Professional headshots and personal branding',
      price: 150,
      duration: '1 hour',
      photos: '40-60 photos',
      features: ['Professional lighting', 'Multiple outfits', 'Retouching included'],
      icon: '👤'
    },
    { 
      id: 'event', 
      name: 'Event Photography', 
      description: 'Parties, celebrations, and special occasions',
      price: 200,
      duration: '2 hours',
      photos: '100+ photos',
      features: ['Event coverage', 'Candid moments', 'Group photos'],
      icon: '🎉'
    },
    { 
      id: 'lifestyle', 
      name: 'Lifestyle Session', 
      description: 'Natural, relaxed photography in comfortable settings',
      price: 175,
      duration: '1.5 hours',
      photos: '50-80 photos',
      features: ['Natural poses', 'Multiple locations', 'Relaxed atmosphere'],
      icon: '✨'
    },
  ];

  const timeSlots = [
    { id: 'now', label: 'Now', time: 'Available in 15 min', premium: true },
    { id: '30min', label: 'In 30 minutes', time: new Date(Date.now() + 30 * 60 * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) },
    { id: '1hour', label: 'In 1 hour', time: new Date(Date.now() + 60 * 60 * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) },
    { id: '2hour', label: 'In 2 hours', time: new Date(Date.now() + 120 * 60 * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) },
  ];

  const mockPhotographers = [
    { 
      id: 'alex',
      name: 'Alex Chen', 
      rating: 4.9, 
      reviews: 124,
      specialties: ['Portrait', 'Corporate'],
      price: 150,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      distance: '0.2 mi'
    },
    { 
      id: 'maya',
      name: 'Maya Rodriguez', 
      rating: 4.8, 
      reviews: 89,
      specialties: ['Fashion', 'Editorial'],
      price: 200,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      distance: '0.4 mi'
    },
    { 
      id: 'jordan',
      name: 'Jordan Kim', 
      rating: 5.0, 
      reviews: 67,
      specialties: ['Street', 'Documentary'],
      price: 125,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      distance: '0.6 mi'
    },
  ];

  // Use provided photographer or default to mock data
  const photographers = selectedPhotographer ? [selectedPhotographer, ...mockPhotographers.filter(p => p.id !== selectedPhotographer.id)] : mockPhotographers;

  const paymentMethods = [
    { id: 'card', name: 'Credit Card', icon: CreditCard, last4: '4242' },
    { id: 'apple', name: 'Apple Pay', icon: '🍎', last4: null },
    { id: 'google', name: 'Google Pay', icon: '💳', last4: null },
  ];

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center space-x-2 mb-8">
      {[1, 2, 3, 4, 5].map((number) => (
        <div key={number} className="flex items-center">
          <motion.div 
            initial={false}
            animate={{
              backgroundColor: step >= number ? 'rgb(50, 211, 186)' : 'rgb(228, 228, 231)',
              color: step >= number ? 'rgb(0, 0, 0)' : 'rgb(161, 161, 170)'
            }}
            transition={{ duration: 0.3 }}
            className="w-8 h-8 rounded-full flex items-center justify-center"
          >
            {step > number ? <CheckCircle size={16} /> : number}
          </motion.div>
          {number < 5 && (
            <motion.div 
              initial={false}
              animate={{
                backgroundColor: step > number ? 'rgb(50, 211, 186)' : 'rgb(228, 228, 231)'
              }}
              transition={{ duration: 0.3 }}
              className="w-8 h-0.5"
            />
          )}
        </div>
      ))}
    </div>
  );

  const renderStyleSelection = () => (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-center mb-6">Choose Your Session</h2>
      
      {photoStyles.map((style) => (
        <Card 
          key={style.id}
          className={`p-6 cursor-pointer transition-all border-2 ${
            selectedStyle === style.id 
              ? 'border-olo bg-olo/5' 
              : 'border-border hover:border-olo/50'
          }`}
          onClick={() => setSelectedStyle(style.id)}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-4">
              <span className="text-3xl">{style.icon}</span>
              <div>
                <h3 className="font-semibold text-foreground">{style.name}</h3>
                <p className="text-sm text-muted-foreground">{style.duration} • {style.photos}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-olo font-bold text-lg">${style.price}</div>
            </div>
          </div>
          
          <p className="text-muted-foreground text-sm mb-3">{style.description}</p>
          
          <div className="flex flex-wrap gap-2">
            {style.features.map((feature, index) => (
              <span key={index} className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full">
                {feature}
              </span>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );

  const renderTimeSelection = () => (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-center mb-6">When would you like to shoot?</h2>
      
      {timeSlots.map((slot) => (
        <Card 
          key={slot.id}
          className={`p-4 cursor-pointer transition-all border-2 ${
            selectedTime === slot.id 
              ? 'border-olo bg-olo/5'
              : 'border-border hover:border-olo/50'
          }`}
          onClick={() => setSelectedTime(slot.id)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Clock className="text-olo" size={20} />
              <div>
                <h3 className="font-medium text-foreground">{slot.label}</h3>
                <p className="text-sm text-muted-foreground">{slot.time}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {slot.premium && (
                <span className="px-2 py-1 bg-olo text-black text-xs rounded-full font-medium">
                  Priority
                </span>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  const renderPhotographerSelection = () => (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-center mb-6">Choose Your Photographer</h2>
      
      {photographers.map((photographer) => (
        <Card 
          key={photographer.id}
          className={`p-4 cursor-pointer transition-all border-2 ${
            selectedPhotographer?.id === photographer.id 
              ? 'border-olo bg-olo/5'
              : 'border-border hover:border-olo/50'
          }`}
          onClick={() => setSelectedPhotographer(photographer)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <ImageWithFallback
                  src={photographer.avatar}
                  alt={photographer.name}
                  className="w-16 h-16 rounded-full"
                />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-olo rounded-full flex items-center justify-center">
                  <Camera className="text-black" size={12} />
                </div>
              </div>
              <div>
                <h3 className="font-medium text-foreground">{photographer.name}</h3>
                <div className="flex items-center space-x-2 text-sm">
                  <div className="flex items-center text-yellow-500">
                    <Star className="fill-current" size={12} />
                    <span className="ml-1 text-foreground">{photographer.rating}</span>
                  </div>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">{photographer.reviews} reviews</span>
                </div>
                <div className="flex space-x-1 mt-1">
                  {photographer.specialties?.map((specialty, index) => (
                    <span key={index} className="px-2 py-0.5 bg-secondary text-secondary-foreground text-xs rounded">
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-olo font-semibold">${photographer.price}/hr</div>
              <div className="text-muted-foreground text-sm">{photographer.distance}</div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  const renderPaymentSelection = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-4"
    >
      <h2 className="text-2xl font-bold text-center mb-6">Payment Method</h2>
      
      <div className="space-y-3">
        {paymentMethods.map((method) => (
          <Card 
            key={method.id}
            className={`p-4 cursor-pointer transition-all border-2 ${
              paymentMethod === method.id 
                ? 'border-olo bg-olo/5' 
                : 'border-border hover:border-olo/50'
            }`}
            onClick={() => setPaymentMethod(method.id)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {typeof method.icon === 'string' ? (
                  <span className="text-2xl">{method.icon}</span>
                ) : (
                  <method.icon className="text-olo" size={24} />
                )}
                <div>
                  <h3 className="font-medium text-foreground">{method.name}</h3>
                  {method.last4 && (
                    <p className="text-sm text-muted-foreground">•••• {method.last4}</p>
                  )}
                </div>
              </div>
              <Lock className="text-muted-foreground" size={16} />
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 p-4 rounded-lg bg-muted/30 border border-border">
        <div className="flex items-start gap-3">
          <Lock className="text-olo mt-0.5" size={18} />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">Secure Payment</p>
            <p className="text-xs text-muted-foreground">Your payment information is encrypted and secure. You won't be charged until the session is complete.</p>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-border">
        <div className="flex justify-between mb-2">
          <span className="text-muted-foreground">Session Price</span>
          <span className="text-foreground">${photoStyles.find(s => s.id === selectedStyle)?.price}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span className="text-muted-foreground">Service Fee</span>
          <span className="text-foreground">$0</span>
        </div>
        <div className="flex justify-between pt-2 border-t border-border">
          <span className="font-semibold text-foreground">Total</span>
          <span className="font-bold text-olo text-lg">${photoStyles.find(s => s.id === selectedStyle)?.price}</span>
        </div>
      </div>
    </motion.div>
  );

  const renderConfirmation = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="space-y-6"
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="w-20 h-20 bg-olo rounded-full flex items-center justify-center mx-auto mb-4"
        >
          <CheckCircle className="text-black" size={40} />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-foreground mb-2">Booking Confirmed!</h2>
          <p className="text-muted-foreground">Your photographer is on the way</p>
        </motion.div>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Style:</span>
              <span className="text-foreground font-medium">
                {photoStyles.find(s => s.id === selectedStyle)?.name}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Time:</span>
              <span className="text-foreground font-medium">
                {timeSlots.find(t => t.id === selectedTime)?.label}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Photographer:</span>
              <span className="text-foreground font-medium">
                {selectedPhotographer?.name}
              </span>
            </div>
            <div className="border-t pt-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total:</span>
                <span className="text-olo font-bold text-lg">
                  ${selectedPhotographer?.price || photoStyles.find(s => s.id === selectedStyle)?.price}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <Button 
          onClick={() => onNavigate('tracking', { photographer: selectedPhotographer, style: selectedStyle })}
          className="w-full bg-olo hover:bg-olo/90 text-black font-semibold py-3"
        >
          <Camera size={20} className="mr-2" />
          Track Photographer
        </Button>
      </motion.div>
    </motion.div>
  );

  const handleContinue = () => {
    if (step === 4) {
      // Simulate payment processing
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        setStep(step + 1);
      }, 2000);
    } else {
      setStep(step + 1);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="px-4 pt-12 pb-4 bg-background border-b border-border">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => step > 1 ? setStep(step - 1) : onNavigate('home')}
            className="rounded-full"
            disabled={isProcessing}
          >
            <ArrowLeft size={24} />
          </Button>
          <h1 className="text-lg font-semibold">Book Session</h1>
          <div className="w-10" /> {/* Spacer */}
        </div>
      </div>

      <div className="px-4 py-6">
        {renderStepIndicator()}

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderStyleSelection()}
            </motion.div>
          )}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderTimeSelection()}
            </motion.div>
          )}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderPhotographerSelection()}
            </motion.div>
          )}
          {step === 4 && renderPaymentSelection()}
          {step === 5 && renderConfirmation()}
        </AnimatePresence>

        {step < 5 && (
          <motion.div 
            className="mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Button 
              onClick={handleContinue}
              disabled={
                (step === 1 && !selectedStyle) ||
                (step === 2 && !selectedTime) ||
                (step === 3 && !selectedPhotographer) ||
                (step === 4 && !paymentMethod) ||
                isProcessing
              }
              className="w-full py-3 font-semibold"
            >
              {isProcessing ? (
                <>
                  <Loader className="mr-2 animate-spin" size={20} />
                  Processing Payment...
                </>
              ) : (
                step === 4 ? 'Confirm & Pay' : 'Continue'
              )}
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}