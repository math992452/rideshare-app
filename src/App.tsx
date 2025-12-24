import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LocationProvider } from './contexts/LocationContext';
import { RoleSelection } from './pages/RoleSelection';
import { PassengerHome } from './pages/PassengerHome';
import { DriverHome } from './pages/DriverHome';

function AppContent() {
  const { user, loading } = useAuth();
  const [selectedRole, setSelectedRole] = useState<'passenger' | 'driver' | null>(null);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  if (!user) {
    return <RoleSelection onRoleSelect={setSelectedRole} />;
  }

  const role = selectedRole || user.user_type;

  return (
    <LocationProvider>
      {role === 'passenger' ? <PassengerHome /> : <DriverHome />}
    </LocationProvider>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
