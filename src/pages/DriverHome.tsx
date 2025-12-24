import React, { useState } from 'react';
import { Power, MapPin, Star, AlertCircle } from 'lucide-react';
import { Button, Card, Tabs } from '../components';
import { useAuth } from '../contexts/AuthContext';

interface DriverOrder {
  id: string;
  passenger_name: string;
  pickup_address: string;
  dropoff_address: string;
  distance: number;
  estimated_fare: number;
  passenger_rating: number;
}

export function DriverHome() {
  const { user } = useAuth();
  const [isOnline, setIsOnline] = useState(false);
  const [activeTab, setActiveTab] = useState('available');
  const [selectedOrder, setSelectedOrder] = useState<DriverOrder | null>(null);

  const mockOrders: DriverOrder[] = [
    {
      id: '1',
      passenger_name: 'Sarah Wilson',
      pickup_address: '123 Main St, Downtown',
      dropoff_address: '456 Oak Ave, Midtown',
      distance: 4.2,
      estimated_fare: 12.5,
      passenger_rating: 4.9,
    },
    {
      id: '2',
      passenger_name: 'Michael Brown',
      pickup_address: '789 Pine Rd, Uptown',
      dropoff_address: '321 Elm St, Downtown',
      distance: 6.1,
      estimated_fare: 16.8,
      passenger_rating: 4.7,
    },
  ];

  const handleAcceptOrder = (order: DriverOrder) => {
    setSelectedOrder(order);
    alert(`Order ${order.id} accepted! Heading to pickup location...`);
  };

  const handleRejectOrder = (order: DriverOrder) => {
    alert(`Order ${order.id} rejected`);
  };

  const tabs = [
    { id: 'available', label: 'Available Orders', icon: null },
    { id: 'active', label: 'Active Ride', icon: null },
    { id: 'earnings', label: 'Earnings', icon: null },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="bg-white shadow-sm p-4 border-b sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Driver Dashboard</h1>
            <p className="text-sm text-gray-600">{user?.full_name}</p>
          </div>
          <button
            onClick={() => setIsOnline(!isOnline)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              isOnline
                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <Power size={20} />
            {isOnline ? 'Online' : 'Offline'}
          </button>
        </div>

        {isOnline && (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <div className="bg-blue-50 p-2 rounded">
              <p className="text-xs text-gray-600">Today's Rides</p>
              <p className="text-lg font-semibold text-blue-600">12</p>
            </div>
            <div className="bg-green-50 p-2 rounded">
              <p className="text-xs text-gray-600">Earnings</p>
              <p className="text-lg font-semibold text-green-600">$284.50</p>
            </div>
            <div className="bg-purple-50 p-2 rounded">
              <p className="text-xs text-gray-600">Rating</p>
              <p className="text-lg font-semibold text-purple-600">4.8</p>
            </div>
            <div className="bg-orange-50 p-2 rounded">
              <p className="text-xs text-gray-600">Completed</p>
              <p className="text-lg font-semibold text-orange-600">4</p>
            </div>
          </div>
        )}
      </div>

      {isOnline ? (
        <div className="flex-1 overflow-y-auto">
          <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

          <div className="p-4 space-y-4">
            {activeTab === 'available' && (
              <div className="space-y-3">
                <h2 className="font-semibold text-gray-900">Nearby Requests</h2>
                {mockOrders.length > 0 ? (
                  mockOrders.map((order) => (
                    <Card key={order.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900">{order.passenger_name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Star size={16} className="text-yellow-400" fill="currentColor" />
                            <span className="text-sm text-gray-600">{order.passenger_rating}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-green-600">${order.estimated_fare.toFixed(2)}</p>
                          <p className="text-sm text-gray-600">{order.distance} km</p>
                        </div>
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex gap-2 items-start">
                          <MapPin size={16} className="text-blue-600 mt-1 flex-shrink-0" />
                          <div className="text-sm">
                            <p className="text-gray-900 font-medium">Pickup</p>
                            <p className="text-gray-600">{order.pickup_address}</p>
                          </div>
                        </div>
                        <div className="flex gap-2 items-start">
                          <MapPin size={16} className="text-green-600 mt-1 flex-shrink-0" />
                          <div className="text-sm">
                            <p className="text-gray-900 font-medium">Dropoff</p>
                            <p className="text-gray-600">{order.dropoff_address}</p>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => handleRejectOrder(order)}
                          className="w-full"
                        >
                          Decline
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleAcceptOrder(order)}
                          className="w-full"
                        >
                          Accept
                        </Button>
                      </div>
                    </Card>
                  ))
                ) : (
                  <Card className="text-center py-8">
                    <AlertCircle size={40} className="mx-auto text-gray-300 mb-2" />
                    <p className="text-gray-600">No nearby requests</p>
                  </Card>
                )}
              </div>
            )}

            {activeTab === 'active' && (
              <div className="space-y-3">
                <h2 className="font-semibold text-gray-900">Current Ride</h2>
                {selectedOrder ? (
                  <Card>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-900">{selectedOrder.passenger_name}</h3>
                        <p className="text-sm text-gray-600">Passenger</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-green-600">${selectedOrder.estimated_fare.toFixed(2)}</p>
                        <p className="text-sm text-gray-600">Est. fare</p>
                      </div>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex gap-2">
                        <MapPin size={16} className="text-blue-600 mt-1 flex-shrink-0" />
                        <div className="text-sm">
                          <p className="text-gray-900 font-medium">Going to pickup</p>
                          <p className="text-gray-600">{selectedOrder.pickup_address}</p>
                          <p className="text-xs text-gray-500 mt-1">5 min away</p>
                        </div>
                      </div>
                    </div>

                    <Button className="w-full" variant="secondary">
                      Navigate
                    </Button>
                  </Card>
                ) : (
                  <Card className="text-center py-8">
                    <AlertCircle size={40} className="mx-auto text-gray-300 mb-2" />
                    <p className="text-gray-600">No active rides</p>
                  </Card>
                )}
              </div>
            )}

            {activeTab === 'earnings' && (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-3">
                  <Card className="text-center bg-gradient-to-br from-green-50 to-green-100">
                    <p className="text-xs text-gray-600">Today</p>
                    <p className="text-2xl font-bold text-green-700">$284.50</p>
                  </Card>
                  <Card className="text-center bg-gradient-to-br from-blue-50 to-blue-100">
                    <p className="text-xs text-gray-600">This Week</p>
                    <p className="text-2xl font-bold text-blue-700">$1,842</p>
                  </Card>
                  <Card className="text-center bg-gradient-to-br from-purple-50 to-purple-100">
                    <p className="text-xs text-gray-600">This Month</p>
                    <p className="text-2xl font-bold text-purple-700">$7,285</p>
                  </Card>
                </div>

                <Card>
                  <h3 className="font-semibold text-gray-900 mb-3">Latest Ride</h3>
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-sm text-gray-900">Robert Johnson</p>
                    <p className="font-semibold text-green-600">$8.50</p>
                  </div>
                  <p className="text-xs text-gray-500">2.5 km</p>
                </Card>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <Card className="text-center py-12 max-w-sm">
            <Power size={48} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-lg font-semibold text-gray-900 mb-2">You're Offline</h2>
            <p className="text-gray-600 mb-6">Turn on your status to start accepting rides</p>
            <Button onClick={() => setIsOnline(true)} className="w-full">
              Go Online
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
}
