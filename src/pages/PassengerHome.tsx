import React, { useState, useEffect } from 'react';
import { MapPin, Clock, DollarSign, Search, Heart } from 'lucide-react';
import { MapContainer } from '../components/MapContainer';
import { Drawer, Button, Card, Input } from '../components';
import { useLocation } from '../contexts/LocationContext';
import { useAuth } from '../contexts/AuthContext';
import { calculateFare, estimateDuration } from '../utils/distance';
import { RouteSummary } from '../types';

interface BookingForm {
  pickupAddress: string;
  dropoffAddress: string;
  scheduledTime?: string;
}

export function PassengerHome() {
  const { currentLocation } = useLocation();
  const { user } = useAuth();
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingForm, setBookingForm] = useState<BookingForm>({
    pickupAddress: 'My Location',
    dropoffAddress: '',
  });
  const [routeSummary, setRouteSummary] = useState<RouteSummary | null>(null);
  const [activeTab, setActiveTab] = useState<'search' | 'favorites' | 'history'>('search');

  const mockDrivers = [
    {
      id: '1',
      vehicle_plate: 'ABC-1234',
      vehicle_model: 'Toyota Prius',
      vehicle_color: 'White',
      rating: 4.8,
      distance: 2.3,
      user: { full_name: 'John Doe' },
    },
    {
      id: '2',
      vehicle_plate: 'XYZ-5678',
      vehicle_model: 'Honda Civic',
      vehicle_color: 'Black',
      rating: 4.9,
      distance: 3.1,
      user: { full_name: 'Jane Smith' },
    },
    {
      id: '3',
      vehicle_plate: 'DEF-9012',
      vehicle_model: 'Nissan Altima',
      vehicle_color: 'Silver',
      rating: 4.7,
      distance: 4.2,
      user: { full_name: 'Mike Johnson' },
    },
  ];

  useEffect(() => {
    if (bookingForm.pickupAddress && bookingForm.dropoffAddress && currentLocation) {
      const mockDistance = Math.random() * 10 + 2;
      const mockFare = calculateFare(mockDistance);
      const mockDuration = estimateDuration(mockDistance);

      setRouteSummary({
        distance_km: parseFloat(mockDistance.toFixed(1)),
        estimated_duration_minutes: mockDuration,
        base_fare: mockFare,
      });
    }
  }, [bookingForm.dropoffAddress, currentLocation]);

  const handleRequestRide = () => {
    alert('Ride requested! Matching with nearby drivers...');
    setShowBookingForm(false);
  };

  const markers = currentLocation
    ? [
        {
          id: 'current',
          type: 'pickup' as const,
          coordinates: currentLocation,
          title: 'Your Location',
        },
      ]
    : [];

  return (
    <div className="w-full h-screen bg-gray-100 flex flex-col">
      <div className="bg-white shadow-sm p-4 border-b">
        <h1 className="text-2xl font-bold text-gray-900">RideShare</h1>
        <p className="text-sm text-gray-600">Hi, {user?.full_name}</p>
      </div>

      <div className="flex-1 relative">
        <MapContainer
          markers={markers}
          center={currentLocation || { latitude: 40.7128, longitude: -74.006 }}
          height="h-full"
        />

        <button
          onClick={() => setShowBookingForm(true)}
          className="absolute bottom-24 right-4 bg-blue-600 text-white rounded-full p-4 shadow-lg hover:bg-blue-700 transition-colors z-20"
        >
          <Search size={24} />
        </button>
      </div>

      <Drawer
        isOpen={showBookingForm}
        onClose={() => setShowBookingForm(false)}
        title="Book a Ride"
        height="h-auto"
      >
        <div className="p-4 space-y-4">
          <div className="flex gap-4 border-b">
            {['search', 'favorites', 'history'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`py-2 px-4 font-medium border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {activeTab === 'search' && (
            <div className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                  <MapPin size={20} className="text-blue-600" />
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">Pickup</p>
                    <p className="text-sm font-medium">{bookingForm.pickupAddress}</p>
                  </div>
                </div>

                <Input
                  type="text"
                  placeholder="Where to? (Dropoff location)"
                  value={bookingForm.dropoffAddress}
                  onChange={(e) =>
                    setBookingForm({ ...bookingForm, dropoffAddress: e.target.value })
                  }
                />

                <Input
                  type="datetime-local"
                  label="Schedule for later (optional)"
                  onChange={(e) =>
                    setBookingForm({ ...bookingForm, scheduledTime: e.target.value })
                  }
                />
              </div>

              {routeSummary && (
                <Card className="bg-blue-50 border-l-4 border-blue-600">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-gray-600">Distance</p>
                      <p className="font-semibold text-gray-900">{routeSummary.distance_km} km</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Time</p>
                      <p className="font-semibold text-gray-900">{routeSummary.estimated_duration_minutes} min</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Est. Fare</p>
                      <p className="font-semibold text-blue-600">${routeSummary.base_fare.toFixed(2)}</p>
                    </div>
                  </div>
                </Card>
              )}

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Available Drivers</h3>
                <div className="space-y-2">
                  {mockDrivers.map((driver) => (
                    <Card key={driver.id} className="flex items-center gap-4 cursor-pointer hover:shadow-lg transition-shadow">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-gray-900">{driver.user.full_name}</p>
                          <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                            {driver.rating}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{driver.vehicle_model} • {driver.vehicle_plate}</p>
                        <p className="text-xs text-gray-500">{driver.distance} km away</p>
                      </div>
                      <Heart size={20} className="text-gray-300 hover:text-red-500 transition-colors" />
                    </Card>
                  ))}
                </div>
              </div>

              <Button
                onClick={handleRequestRide}
                className="w-full"
                disabled={!bookingForm.dropoffAddress}
              >
                <DollarSign size={20} />
                Request Ride - ${routeSummary?.base_fare.toFixed(2) || '0.00'}
              </Button>
            </div>
          )}

          {activeTab === 'favorites' && (
            <div className="text-center py-8">
              <Heart size={40} className="mx-auto text-gray-300 mb-2" />
              <p className="text-gray-600">No favorite drivers yet</p>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="text-center py-8">
              <Clock size={40} className="mx-auto text-gray-300 mb-2" />
              <p className="text-gray-600">No ride history yet</p>
            </div>
          )}
        </div>
      </Drawer>
    </div>
  );
}
