import React, { useState } from 'react';
import { Camera, Eye, EyeOff, ArrowRight, Shield, Smartphone, Mail, Lock } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Checkbox } from './ui/checkbox';

interface PhotographerLoginProps {
  onNavigate: (screen: string) => void;
  onLogin: () => void;
}

export function PhotographerLogin({ onNavigate, onLogin }: PhotographerLoginProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  const handleDemoLogin = () => {
    setEmail('demo@photographer.com');
    setPassword('demopassword');
    setTimeout(() => {
      onLogin();
    }, 500);
  };

  return (
    <div className="min-h-screen bg-app flex items-center justify-center p-4">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-olo/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-aperture-gold/5 rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-warm-medium/5 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 camera-button aperture-animation mx-auto mb-4 flex items-center justify-center">
            <Camera className="text-warm-dark" size={24} />
          </div>
          <h1 className="font-headline text-2xl text-themed-primary mb-2">
            {isLogin ? 'Photographer Portal' : 'Join Razzi'}
          </h1>
          <p className="text-themed-secondary">
            {isLogin 
              ? 'Access your photography dashboard' 
              : 'Start your photography journey with us'
            }
          </p>
        </div>

        {/* Main Login Card */}
        <Card className="p-6 bg-card-themed border-themed">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Demo Login Button */}
            <Button
              type="button"
              onClick={handleDemoLogin}
              className="w-full bg-olo hover:bg-olo/90 text-jet-black font-medium py-3 rounded-xl flex items-center justify-center space-x-2"
            >
              <Camera size={18} />
              <span>Demo Login</span>
            </Button>

            <div className="relative">
              <Separator className="bg-themed" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="bg-card px-3 text-themed-secondary text-sm">or continue with email</span>
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-themed-primary">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-themed-secondary" size={18} />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="photographer@example.com"
                  className="pl-10 bg-input-background border-themed text-themed-primary placeholder-themed-secondary"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-themed-primary">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-themed-secondary" size={18} />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="pl-10 pr-10 bg-input-background border-themed text-themed-primary placeholder-themed-secondary"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-themed-secondary hover:text-themed-primary transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            {isLogin && (
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember"
                    checked={rememberMe}
                    onCheckedChange={setRememberMe}
                    className="border-themed"
                  />
                  <Label htmlFor="remember" className="text-themed-secondary text-sm">
                    Remember me
                  </Label>
                </div>
                <button
                  type="button"
                  className="text-olo text-sm hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-olo hover:bg-olo/90 text-jet-black font-medium py-3 rounded-xl transition-all duration-300"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-jet-black border-t-transparent rounded-full animate-spin"></div>
                  <span>Signing In...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                  <ArrowRight size={18} />
                </div>
              )}
            </Button>
          </form>

          {/* Switch Mode */}
          <div className="mt-6 text-center">
            <span className="text-themed-secondary text-sm">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
            </span>
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-olo text-sm font-medium ml-2 hover:underline"
            >
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </div>
        </Card>

        {/* Features */}
        <Card className="mt-6 p-6 bg-card-themed border-themed">
          <h3 className="font-medium text-themed-primary mb-4 text-center">Why Join Razzi?</h3>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-olo/10 rounded-lg flex items-center justify-center mt-0.5">
                <Camera className="text-olo" size={14} />
              </div>
              <div>
                <h4 className="font-medium text-themed-primary text-sm">Professional Platform</h4>
                <p className="text-themed-secondary text-xs">Showcase your work to thousands of potential clients</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-aperture-gold/10 rounded-lg flex items-center justify-center mt-0.5">
                <Shield className="text-aperture-gold" size={14} />
              </div>
              <div>
                <h4 className="font-medium text-themed-primary text-sm">Secure Payments</h4>
                <p className="text-themed-secondary text-xs">Get paid safely with our protected payment system</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-shutter-copper/10 rounded-lg flex items-center justify-center mt-0.5">
                <Smartphone className="text-shutter-copper" size={14} />
              </div>
              <div>
                <h4 className="font-medium text-themed-primary text-sm">Mobile-First</h4>
                <p className="text-themed-secondary text-xs">Manage bookings and communicate on the go</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Back to Client View */}
        <div className="mt-6 text-center">
          <button
            onClick={() => onNavigate('discovery')}
            className="text-themed-secondary text-sm hover:text-themed-primary transition-colors"
          >
            ← Back to Client Experience
          </button>
        </div>
      </div>
    </div>
  );
}