'use client';

import { useAuth } from '@/components/providers/auth-provider';
import { ChatInterface } from '@/components/chat/chat-interface';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MessageSquare, Clock, Shield, Globe } from 'lucide-react';

function LandingPage({ isAuthenticated }: { isAuthenticated: boolean }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Your AI-Powered Travel Assistant
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
            Get instant help with flight bookings, hotel reservations, and travel inquiries. 
            Our intelligent support system is available 24/7 to assist you.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/auth/register">
              <Button size="lg" className="px-8 py-3">
                Get Started
              </Button>
            </Link>
            {!isAuthenticated && (
              <Link href="/auth/login">
                <Button variant="outline" size="lg" className="px-8 py-3">
                  Sign In
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="p-6 text-center">
            <MessageSquare className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Instant Support</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Get immediate answers to your travel questions with our AI-powered chat system.
            </p>
          </Card>
          
          <Card className="p-6 text-center">
            <Clock className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">24/7 Available</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Our support system never sleeps. Get help whenever you need it, day or night.
            </p>
          </Card>
          
          <Card className="p-6 text-center">
            <Shield className="h-12 w-12 text-purple-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Secure & Private</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Your personal information and bookings are protected with enterprise-grade security.
            </p>
          </Card>
        </div>

        {/* Services Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            What Can We Help You With?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Flight Bookings',
              'Hotel Reservations', 
              'Booking Changes',
              'Travel Information',
              'Cancellations',
              'Special Requests',
              'Travel Insurance',
              'Customer Support'
            ].map((service) => (
              <div 
                key={service}
                className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700"
              >
                <Globe className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                <span className="text-sm font-medium">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const { isAuthenticated, isLoading } = useAuth();

//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="flex items-center space-x-2">
//           <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
//           <span className="text-lg">Loading...</span>
//         </div>
//       </div>
//     );
//   }

  return (
    <LandingPage isAuthenticated={isAuthenticated} />
  );
}