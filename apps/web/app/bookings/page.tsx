import { ProtectedRoute } from '@/components/auth/protected-route';
import { BookingHistory } from '@/components/booking/booking-history';

export default function BookingsPage() {
  return (
    <ProtectedRoute>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            My Bookings
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            View and manage your flight and hotel reservations
          </p>
        </div>
        
        <BookingHistory />
      </div>
    </ProtectedRoute>
  );
}