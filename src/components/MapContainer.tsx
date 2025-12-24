import React, { useEffect, useRef } from 'react';
import { LocationCoordinates } from '../types';
import { MapPin, Navigation } from 'lucide-react';

interface MapMarker {
  id: string;
  type: 'pickup' | 'dropoff' | 'driver';
  coordinates: LocationCoordinates;
  title: string;
  subtitle?: string;
}

interface MapContainerProps {
  markers: MapMarker[];
  center?: LocationCoordinates;
  onMapClick?: (lat: number, lng: number) => void;
  height?: string;
}

export function MapContainer({
  markers,
  center = { latitude: 40.7128, longitude: -74.006 },
  height = 'h-96',
}: MapContainerProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  useEffect(() => {
    if (!mapRef.current || !window.google?.maps) return;

    const map = new window.google.maps.Map(mapRef.current, {
      center: { lat: center.latitude, lng: center.longitude },
      zoom: 14,
      styles: [
        {
          featureType: 'poi',
          elementType: 'labels',
          stylers: [{ visibility: 'off' }],
        },
      ],
    });

    markers.forEach((marker) => {
      const icon = {
        path: window.google.maps.SymbolPath.CIRCLE,
        scale: 8,
        fillColor:
          marker.type === 'pickup'
            ? '#3B82F6'
            : marker.type === 'dropoff'
              ? '#10B981'
              : '#EF4444',
        fillOpacity: 1,
        strokeColor: '#fff',
        strokeWeight: 2,
      };

      new window.google.maps.Marker({
        map,
        position: {
          lat: marker.coordinates.latitude,
          lng: marker.coordinates.longitude,
        },
        title: marker.title,
        icon,
      });
    });
  }, [markers, center]);

  return (
    <div ref={mapRef} className={`w-full ${height} bg-gray-200 rounded-lg relative overflow-hidden`}>
      {!apiKey || apiKey === 'YOUR_GOOGLE_MAPS_API_KEY_HERE' ? (
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
          <div className="text-center p-4">
            <MapPin className="mx-auto mb-4 text-gray-400" size={48} />
            <p className="text-gray-600 font-medium">Map Preview</p>
            <p className="text-sm text-gray-500 mt-2">Configure Google Maps API key in .env file</p>
            <p className="text-xs text-gray-400 mt-1">VITE_GOOGLE_MAPS_API_KEY</p>
          </div>
        </div>
      ) : null}
      <button className="absolute bottom-4 right-4 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow">
        <Navigation size={20} className="text-blue-600" />
      </button>
    </div>
  );
}

declare global {
  interface Window {
    google?: {
      maps: {
        Map: any;
        Marker: any;
        SymbolPath: any;
      };
    };
  }
}
