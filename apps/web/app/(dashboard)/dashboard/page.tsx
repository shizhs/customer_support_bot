import { BookingHistory } from '@/components/booking/booking-history';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <div className='container mx-auto py-6'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold tracking-tight'>Dashboard</h1>
        <p className='text-muted-foreground'>
          View and manage your travel bookings
        </p>
      </div>

      <div className='grid gap-6'>
        <Card>
          <CardHeader>
            <CardTitle>Recent Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <BookingHistory limit={5} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='grid grid-cols-2 gap-4 md:grid-cols-4'>
              <button className='flex flex-col items-center rounded-lg border p-4 text-center transition-colors hover:bg-muted'>
                <span className='text-2xl'>✈️</span>
                <span className='mt-2 text-sm font-medium'>Book Flight</span>
              </button>
              <button className='flex flex-col items-center rounded-lg border p-4 text-center transition-colors hover:bg-muted'>
                <span className='text-2xl'>🏨</span>
                <span className='mt-2 text-sm font-medium'>Book Hotel</span>
              </button>
              <button className='flex flex-col items-center rounded-lg border p-4 text-center transition-colors hover:bg-muted'>
                <span className='text-2xl'>🚗</span>
                <span className='mt-2 text-sm font-medium'>Rent Car</span>
              </button>
              <button className='flex flex-col items-center rounded-lg border p-4 text-center transition-colors hover:bg-muted'>
                <span className='text-2xl'>🎯</span>
                <span className='mt-2 text-sm font-medium'>Excursions</span>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}