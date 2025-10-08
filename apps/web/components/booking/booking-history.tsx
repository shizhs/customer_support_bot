'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatDateTime, formatCurrency } from '@/lib/utils';

interface Booking {
  id: string;
  type: 'flight' | 'hotel' | 'car_rental' | 'excursion';
  reference: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  created_at: string;
  details: {
    title: string;
    description: string;
    amount?: number;
    date?: string;
  };
}

interface BookingHistoryProps {
  limit?: number;
}

// Mock data for demonstration
const mockBookings: Booking[] = [
  {
    id: '1',
    type: 'flight',
    reference: 'FL001',
    status: 'confirmed',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    details: {
      title: 'Paris to Basel',
      description: 'LX0112 • Economy',
      amount: 375,
      date: '2024-05-08',
    },
  },
  {
    id: '2',
    type: 'hotel',
    reference: 'HT001',
    status: 'confirmed',
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    details: {
      title: 'Holiday Inn Basel',
      description: '7 nights • Standard Room',
      amount: 840,
      date: '2024-05-08',
    },
  },
  {
    id: '3',
    type: 'car_rental',
    reference: 'CR001',
    status: 'confirmed',
    created_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    details: {
      title: 'Europcar Economy',
      description: '7 days • Basel',
      amount: 375,
      date: '2024-05-08',
    },
  },
];

const typeIcons = {
  flight: '✈️',
  hotel: '🏨',
  car_rental: '🚗',
  excursion: '🎯',
};

const statusStyles = {
  confirmed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
  cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
};

export function BookingHistory({ limit }: BookingHistoryProps) {
  const bookings = limit ? mockBookings.slice(0, limit) : mockBookings;

  if (bookings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <div className="text-4xl mb-4">📋</div>
        <h3 className="text-lg font-medium">No bookings yet</h3>
        <p className="text-muted-foreground">
          Start chatting with our assistant to make your first booking.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {bookings.map((booking) => (
        <Card key={booking.id} className="transition-shadow hover:shadow-md">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">
                  {typeIcons[booking.type]}
                </span>
                <div>
                  <CardTitle className="text-base">
                    {booking.details.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {booking.details.description}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span
                  className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                    statusStyles[booking.status]
                  }`}
                >
                  {booking.status}
                </span>
                <p className="mt-1 text-xs text-muted-foreground">
                  {booking.reference}
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                <p>Booked: {formatDateTime(booking.created_at)}</p>
                {booking.details.date && (
                  <p>Date: {formatDateTime(booking.details.date)}</p>
                )}
              </div>
              <div className="flex items-center space-x-2">
                {booking.details.amount && (
                  <span className="font-medium">
                    {formatCurrency(booking.details.amount)}
                  </span>
                )}
                <Button variant="outline" size="sm">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
      
      {limit && mockBookings.length > limit && (
        <div className="text-center">
          <Button variant="outline">
            View All Bookings ({mockBookings.length - limit} more)
          </Button>
        </div>
      )}
    </div>
  );
}