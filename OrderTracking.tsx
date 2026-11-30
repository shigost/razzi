import React, { useState } from 'react';
import { ArrowLeft, FileText, Scale, Shield, Camera, Eye, Clock, Globe } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';

interface TermsAndConditionsProps {
  onNavigate: (screen: string) => void;
}

export function TermsAndConditions({ onNavigate }: TermsAndConditionsProps) {
  const [activeSection, setActiveSection] = useState<string>('overview');

  const sections = [
    { id: 'overview', title: 'Overview', icon: Eye },
    { id: 'acceptance', title: 'Acceptance of Terms', icon: Scale },
    { id: 'services', title: 'Platform Services', icon: Camera },
    { id: 'user-accounts', title: 'User Accounts', icon: Shield },
    { id: 'bookings', title: 'Photography Bookings', icon: Clock },
    { id: 'payment', title: 'Payments & Fees', icon: FileText },
    { id: 'content', title: 'Content & Intellectual Property', icon: Eye },
    { id: 'privacy', title: 'Privacy & Data Protection', icon: Shield },
    { id: 'liability', title: 'Limitation of Liability', icon: Scale },
    { id: 'termination', title: 'Termination', icon: Globe },
    { id: 'governing-law', title: 'Governing Law', icon: Scale },
    { id: 'contact', title: 'Contact Information', icon: Globe }
  ];

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="font-headline text-xl text-themed-primary mb-4">Welcome to Razzi</h2>
              <p className="text-themed-secondary leading-relaxed mb-4">
                Razzi is an on-demand photography platform that connects clients with professional photographers for high-quality photo sessions. Our platform enables users to discover talented photographers, book sessions, and receive professional photography services.
              </p>
              <p className="text-themed-secondary leading-relaxed">
                These Terms and Conditions ("Terms") govern your use of the Razzi platform, including our mobile application, website, and related services (collectively, the "Platform"). By accessing or using our Platform, you agree to be bound by these Terms.
              </p>
            </div>
            
            <div className="bg-olo/10 border border-olo/20 rounded-xl p-4">
              <h3 className="font-medium text-olo mb-2">Important Notice</h3>
              <p className="text-themed-secondary text-sm leading-relaxed">
                Please read these Terms carefully before using our Platform. If you do not agree to these Terms, you should not access or use our services.
              </p>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Last Updated</h3>
              <p className="text-themed-secondary text-sm">December 15, 2024</p>
            </div>
          </div>
        );

      case 'acceptance':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="font-headline text-xl text-themed-primary mb-4">Acceptance of Terms</h2>
              <p className="text-themed-secondary leading-relaxed mb-4">
                By creating an account, accessing, or using the Razzi Platform, you acknowledge that you have read, understood, and agree to be bound by these Terms and our Privacy Policy.
              </p>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Eligibility</h3>
              <ul className="space-y-2 text-themed-secondary">
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-olo rounded-full mt-2"></div>
                  <span>You must be at least 18 years old to use our Platform</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-olo rounded-full mt-2"></div>
                  <span>You must have the legal capacity to enter into binding agreements</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-olo rounded-full mt-2"></div>
                  <span>Your use of the Platform must comply with all applicable laws</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Modifications to Terms</h3>
              <p className="text-themed-secondary leading-relaxed">
                We reserve the right to modify these Terms at any time. We will notify users of material changes via email or through the Platform. Continued use of the Platform after such modifications constitutes acceptance of the updated Terms.
              </p>
            </div>
          </div>
        );

      case 'services':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="font-headline text-xl text-themed-primary mb-4">Platform Services</h2>
              <p className="text-themed-secondary leading-relaxed mb-4">
                Razzi provides a digital marketplace that connects clients seeking photography services with professional photographers. Our Platform facilitates the discovery, booking, and completion of photography sessions.
              </p>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Service Features</h3>
              <div className="grid gap-4">
                <div className="flex items-start space-x-3">
                  <Camera className="text-olo mt-1" size={16} />
                  <div>
                    <h4 className="font-medium text-themed-primary text-sm mb-1">Photography Discovery</h4>
                    <p className="text-themed-secondary text-sm">Browse photographer portfolios and photography styles</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="text-aperture-gold mt-1" size={16} />
                  <div>
                    <h4 className="font-medium text-themed-primary text-sm mb-1">Session Booking</h4>
                    <p className="text-themed-secondary text-sm">Schedule and manage photography appointments</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Shield className="text-shutter-copper mt-1" size={16} />
                  <div>
                    <h4 className="font-medium text-themed-primary text-sm mb-1">Secure Payments</h4>
                    <p className="text-themed-secondary text-sm">Protected payment processing and escrow services</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Service Availability</h3>
              <p className="text-themed-secondary leading-relaxed">
                While we strive to maintain continuous service availability, we do not guarantee uninterrupted access to the Platform. We may temporarily suspend or restrict access for maintenance, updates, or other operational reasons.
              </p>
            </div>
          </div>
        );

      case 'user-accounts':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="font-headline text-xl text-themed-primary mb-4">User Accounts</h2>
              <p className="text-themed-secondary leading-relaxed mb-4">
                To access certain features of our Platform, you must create a user account. You are responsible for maintaining the confidentiality and security of your account credentials.
              </p>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Account Types</h3>
              <div className="space-y-4">
                <div className="border border-themed rounded-lg p-4">
                  <h4 className="font-medium text-themed-primary mb-2">Client Accounts</h4>
                  <p className="text-themed-secondary text-sm">For users seeking photography services</p>
                </div>
                <div className="border border-themed rounded-lg p-4">
                  <h4 className="font-medium text-themed-primary mb-2">Photographer Accounts</h4>
                  <p className="text-themed-secondary text-sm">For professional photographers offering services</p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Account Responsibilities</h3>
              <ul className="space-y-2 text-themed-secondary">
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-olo rounded-full mt-2"></div>
                  <span>Provide accurate and complete registration information</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-olo rounded-full mt-2"></div>
                  <span>Maintain the security of your login credentials</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-olo rounded-full mt-2"></div>
                  <span>Notify us immediately of any unauthorized account access</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-olo rounded-full mt-2"></div>
                  <span>Comply with all applicable laws and Platform policies</span>
                </li>
              </ul>
            </div>
          </div>
        );

      case 'bookings':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="font-headline text-xl text-themed-primary mb-4">Photography Bookings</h2>
              <p className="text-themed-secondary leading-relaxed mb-4">
                The Razzi Platform facilitates bookings between clients and photographers. All booking terms, including session details, pricing, and deliverables, are agreements between the client and photographer.
              </p>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Booking Process</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-olo/20 rounded-full flex items-center justify-center">
                    <span className="text-olo text-xs font-medium">1</span>
                  </div>
                  <span className="text-themed-secondary">Browse and select a photographer</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-olo/20 rounded-full flex items-center justify-center">
                    <span className="text-olo text-xs font-medium">2</span>
                  </div>
                  <span className="text-themed-secondary">Choose session package and schedule</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-olo/20 rounded-full flex items-center justify-center">
                    <span className="text-olo text-xs font-medium">3</span>
                  </div>
                  <span className="text-themed-secondary">Complete payment and confirm booking</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-olo/20 rounded-full flex items-center justify-center">
                    <span className="text-olo text-xs font-medium">4</span>
                  </div>
                  <span className="text-themed-secondary">Attend session and receive photos</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Cancellation Policy</h3>
              <p className="text-themed-secondary leading-relaxed">
                Cancellation policies vary by photographer and are clearly displayed during the booking process. General platform policies include full refunds for cancellations made 48+ hours in advance and partial refunds for cancellations made 24-48 hours in advance.
              </p>
            </div>
          </div>
        );

      case 'payment':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="font-headline text-xl text-themed-primary mb-4">Payments & Fees</h2>
              <p className="text-themed-secondary leading-relaxed mb-4">
                Razzi processes payments securely through encrypted payment systems. We charge service fees to both clients and photographers for platform usage.
              </p>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Fee Structure</h3>
              <div className="space-y-4">
                <div className="border border-themed rounded-lg p-4">
                  <h4 className="font-medium text-themed-primary mb-2">Client Service Fee</h4>
                  <p className="text-themed-secondary text-sm">5-15% of session cost (varies by booking value)</p>
                </div>
                <div className="border border-themed rounded-lg p-4">
                  <h4 className="font-medium text-themed-primary mb-2">Photographer Service Fee</h4>
                  <p className="text-themed-secondary text-sm">3% of session payment</p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Payment Security</h3>
              <ul className="space-y-2 text-themed-secondary">
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-olo rounded-full mt-2"></div>
                  <span>PCI DSS compliant payment processing</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-olo rounded-full mt-2"></div>
                  <span>Encrypted transmission of payment data</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-olo rounded-full mt-2"></div>
                  <span>Secure escrow system for session payments</span>
                </li>
              </ul>
            </div>
          </div>
        );

      case 'content':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="font-headline text-xl text-themed-primary mb-4">Content & Intellectual Property</h2>
              <p className="text-themed-secondary leading-relaxed mb-4">
                Users retain ownership of content they upload to the Platform. By using Razzi, you grant us certain rights to use, display, and distribute your content for platform operations.
              </p>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Photography Rights</h3>
              <p className="text-themed-secondary leading-relaxed mb-4">
                Photographers retain copyright to all images created during sessions. Clients receive usage rights as specified in their service agreement with the photographer.
              </p>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Platform Content License</h3>
              <p className="text-themed-secondary leading-relaxed">
                You grant Razzi a non-exclusive, worldwide, royalty-free license to use, display, and distribute content you post on the Platform for the purpose of operating and marketing our services.
              </p>
            </div>
          </div>
        );

      case 'privacy':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="font-headline text-xl text-themed-primary mb-4">Privacy & Data Protection</h2>
              <p className="text-themed-secondary leading-relaxed mb-4">
                We are committed to protecting your privacy and personal data. Our Privacy Policy, which is incorporated by reference into these Terms, details how we collect, use, and protect your information.
              </p>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Data Collection</h3>
              <ul className="space-y-2 text-themed-secondary">
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-olo rounded-full mt-2"></div>
                  <span>Account information and profile data</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-olo rounded-full mt-2"></div>
                  <span>Booking and transaction history</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-olo rounded-full mt-2"></div>
                  <span>Communication and support interactions</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-olo rounded-full mt-2"></div>
                  <span>Device and usage analytics</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Your Rights</h3>
              <p className="text-themed-secondary leading-relaxed">
                You have the right to access, correct, delete, or port your personal data. Contact us at privacy@razzi.com to exercise these rights or for any privacy-related questions.
              </p>
            </div>
          </div>
        );

      case 'liability':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="font-headline text-xl text-themed-primary mb-4">Limitation of Liability</h2>
              <p className="text-themed-secondary leading-relaxed mb-4">
                To the maximum extent permitted by law, Razzi's liability for any claims arising from your use of the Platform is limited as described below.
              </p>
            </div>
            
            <div className="bg-warm-medium/10 border border-warm-medium/20 rounded-xl p-4">
              <h3 className="font-medium text-themed-primary mb-2">Important Legal Notice</h3>
              <p className="text-themed-secondary text-sm leading-relaxed">
                The Platform is provided "as is" without warranties of any kind. We do not guarantee the quality, safety, or legality of services provided by photographers, nor do we warrant that the Platform will be error-free or uninterrupted.
              </p>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Limitation of Damages</h3>
              <p className="text-themed-secondary leading-relaxed">
                In no event shall Razzi be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or business opportunities, arising from your use of the Platform.
              </p>
            </div>
          </div>
        );

      case 'termination':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="font-headline text-xl text-themed-primary mb-4">Termination</h2>
              <p className="text-themed-secondary leading-relaxed mb-4">
                Either party may terminate their use of the Platform at any time. We reserve the right to suspend or terminate accounts that violate these Terms or engage in prohibited activities.
              </p>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Account Termination</h3>
              <ul className="space-y-2 text-themed-secondary">
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-olo rounded-full mt-2"></div>
                  <span>You may delete your account at any time through your profile settings</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-olo rounded-full mt-2"></div>
                  <span>We may suspend accounts for Terms violations or fraudulent activity</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-olo rounded-full mt-2"></div>
                  <span>Outstanding bookings and payments will be handled according to our policies</span>
                </li>
              </ul>
            </div>
          </div>
        );

      case 'governing-law':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="font-headline text-xl text-themed-primary mb-4">Governing Law</h2>
              <p className="text-themed-secondary leading-relaxed mb-4">
                These Terms are governed by and construed in accordance with the laws of the State of California, United States, without regard to conflict of law principles.
              </p>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Dispute Resolution</h3>
              <p className="text-themed-secondary leading-relaxed mb-4">
                Any disputes arising from these Terms or your use of the Platform will be resolved through binding arbitration in accordance with the Commercial Arbitration Rules of the American Arbitration Association.
              </p>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Jurisdiction</h3>
              <p className="text-themed-secondary leading-relaxed">
                You agree to submit to the personal jurisdiction of the courts located in San Francisco County, California for any actions not subject to arbitration.
              </p>
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="font-headline text-xl text-themed-primary mb-4">Contact Information</h2>
              <p className="text-themed-secondary leading-relaxed mb-4">
                If you have questions about these Terms or need to contact us regarding your use of the Platform, please reach out through the following channels:
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="border border-themed rounded-lg p-4">
                <h3 className="font-medium text-themed-primary mb-2">General Support</h3>
                <p className="text-themed-secondary text-sm mb-1">Email: support@razzi.com</p>
                <p className="text-themed-secondary text-sm">Response time: Within 24 hours</p>
              </div>
              
              <div className="border border-themed rounded-lg p-4">
                <h3 className="font-medium text-themed-primary mb-2">Legal Inquiries</h3>
                <p className="text-themed-secondary text-sm mb-1">Email: legal@razzi.com</p>
                <p className="text-themed-secondary text-sm">For terms, privacy, and compliance questions</p>
              </div>
              
              <div className="border border-themed rounded-lg p-4">
                <h3 className="font-medium text-themed-primary mb-2">Business Development</h3>
                <p className="text-themed-secondary text-sm mb-1">Email: partnerships@razzi.com</p>
                <p className="text-themed-secondary text-sm">For photographer partnerships and business inquiries</p>
              </div>
            </div>
            
            <div>
              <h3 className="font-medium text-themed-primary mb-3">Mailing Address</h3>
              <div className="text-themed-secondary text-sm space-y-1">
                <p>Razzi, Inc.</p>
                <p>123 Photography Lane</p>
                <p>San Francisco, CA 94105</p>
                <p>United States</p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-app">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-nav-themed border-b border-themed">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate('home')}
              className="w-10 h-10 rounded-full hover:bg-warm-medium/20"
            >
              <ArrowLeft size={20} className="text-themed-secondary" />
            </Button>
            
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 camera-button aperture-animation flex items-center justify-center">
                <FileText className="text-warm-dark" size={14} />
              </div>
              <div>
                <h1 className="font-headline text-themed-primary">Terms & Conditions</h1>
                <p className="text-xs text-themed-secondary">Legal Agreement</p>
              </div>
            </div>
          </div>
          
          {/* Camera-style focus corners */}
          <div className="relative w-8 h-8">
            <div className="absolute top-0 left-0 w-2 h-2 border-l-2 border-t-2 border-olo/60"></div>
            <div className="absolute top-0 right-0 w-2 h-2 border-r-2 border-t-2 border-olo/60"></div>
            <div className="absolute bottom-0 left-0 w-2 h-2 border-l-2 border-b-2 border-olo/60"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 border-r-2 border-b-2 border-olo/60"></div>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Sidebar Navigation */}
        <div className="w-80 bg-card-themed border-r border-themed">
          <ScrollArea className="h-full">
            <div className="p-4">
              <h2 className="font-medium text-themed-primary mb-4">Table of Contents</h2>
              
              <nav className="space-y-1">
                {sections.map(({ id, title, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setActiveSection(id)}
                    className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 text-left ${
                      activeSection === id
                        ? 'bg-olo/10 text-olo border border-olo/20'
                        : 'text-themed-secondary hover:text-themed-primary hover:bg-warm-medium/10'
                    }`}
                  >
                    <Icon 
                      size={16} 
                      className={activeSection === id ? 'text-olo' : 'text-themed-secondary'} 
                    />
                    <span className="text-sm font-medium">{title}</span>
                  </button>
                ))}
              </nav>
            </div>
          </ScrollArea>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <ScrollArea className="h-full">
            <div className="p-8 max-w-4xl">
              {renderSectionContent()}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}