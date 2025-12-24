import React, { useState } from 'react';
import { Car, Users } from 'lucide-react';
import { Button, Input } from '../components';
import { useAuth } from '../contexts/AuthContext';

interface RoleSelectionProps {
  onRoleSelect: (role: 'passenger' | 'driver') => void;
}

export function RoleSelection({ onRoleSelect }: RoleSelectionProps) {
  const { signUp, signIn } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    phone: '',
  });

  const handleSubmit = async (e: React.FormEvent, role: 'passenger' | 'driver') => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        await signIn(formData.email, formData.password);
      } else {
        await signUp(
          formData.email,
          formData.password,
          formData.fullName,
          formData.phone,
          role
        );
      }
      onRoleSelect(role);
    } catch (error) {
      console.error('Auth error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-2 text-gray-900">RideShare</h1>
        <p className="text-center text-gray-600 mb-8">
          {isLogin ? 'Sign in to your account' : 'Create your account'}
        </p>

        <form className="space-y-4">
          <Input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />

          {!isLogin && (
            <>
              <Input
                type="text"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                required
              />
              <Input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </>
          )}

          <Input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />

          <div className="space-y-3 pt-4">
            <Button
              onClick={(e) => handleSubmit(e, 'passenger')}
              loading={loading}
              className="w-full"
            >
              <Users size={20} />
              {isLogin ? 'Sign in as Passenger' : 'Sign up as Passenger'}
            </Button>

            <Button
              onClick={(e) => handleSubmit(e, 'driver')}
              variant="secondary"
              loading={loading}
              className="w-full"
            >
              <Car size={20} />
              {isLogin ? 'Sign in as Driver' : 'Sign up as Driver'}
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="w-full text-blue-600 hover:text-blue-700 font-medium text-sm mt-4"
          >
            {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
          </button>
        </form>
      </div>
    </div>
  );
}
