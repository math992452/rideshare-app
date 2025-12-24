import React, { createContext, useContext, useState, useEffect } from 'react';
import { LocationCoordinates, PlaceDetails } from '../types';

interface LocationContextType {
  currentLocation: LocationCoordinates | null;
  currentAddress: PlaceDetails | null;
  loading: boolean;
  error: string | null;
  getCurrentLocation: () => Promise<void>;
  setCurrentAddress: (address: PlaceDetails) => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [currentLocation, setCurrentLocation] = useState<LocationCoordinates | null>(null);
  const [currentAddress, setCurrentAddress] = useState<PlaceDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getCurrentLocation = async () => {
    setLoading(true);
    setError(null);
    try {
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            setCurrentLocation({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            });
            setLoading(false);
          },
          (error) => {
            setError(error.message);
            setLoading(false);
            console.error('Geolocation error:', error);
          }
        );
      } else {
        setError('Geolocation is not supported');
        setLoading(false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get location');
      setLoading(false);
    }
  };

  useEffect(() => {
    getCurrentLocation();
  }, []);

  return (
    <LocationContext.Provider value={{ currentLocation, currentAddress, loading, error, getCurrentLocation, setCurrentAddress }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within LocationProvider');
  }
  return context;
}
