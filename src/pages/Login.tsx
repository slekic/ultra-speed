import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, AlertCircle, UserPlus, LogIn } from 'lucide-react';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleModeToggle = () => {
    setIsRegisterMode(!isRegisterMode);
    setFormData({ email: '', password: '', confirmPassword: '' });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Add basic validation
      if (!formData.email || !formData.password) {
        setError('Please fill in all fields');
        return;
      }

      // Additional validation for register mode
      if (isRegisterMode) {
        if (!formData.confirmPassword) {
          setError('Please confirm your password');
          return;
        }
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          return;
        }
        if (formData.password.length < 6) {
          setError('Password must be at least 6 characters long');
          return;
        }
      }

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // For demo purposes, accept any credentials
      // In real implementation, this would validate against backend
      navigate('/dashboard');
    } catch (err) {
      setError(`${isRegisterMode ? 'Registration' : 'Login'} failed. Please try again.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Logo/Header */}
        <div className="text-center">
          <div className="flex justify-center">
            <div className="p-3 rounded-lg bg-blue-600">
              <Package className="h-8 w-8 text-white" />
            </div>
          </div>
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            Sistem za upravljanje zalihama
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            {isRegisterMode ? 'Napravite svoj nalog' : 'Prijavite se na svoj nalog'}
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="flex justify-center">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              type="button"
              onClick={() => !isRegisterMode || handleModeToggle()}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                !isRegisterMode
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <LogIn className="h-4 w-4" />
              <span>Login</span>
            </button>
            <button
              type="button"
              onClick={() => isRegisterMode || handleModeToggle()}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                isRegisterMode
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <UserPlus className="h-4 w-4" />
              <span>Registruj se</span>
            </button>
          </div>
        </div>

        {/* Form */}
        <div className="card">
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="form-label">
                  Email adresa
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Unesite vaš email"
                  className="form-input"
                  disabled={isLoading}
                />
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="form-label">
                  Lozinka
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete={isRegisterMode ? 'new-password' : 'current-password'}
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Unesite vašu lozinku"
                  className="form-input"
                  disabled={isLoading}
                />
              </div>

              {/* Confirm Password Field (Register only) */}
              {isRegisterMode && (
                <div>
                  <label htmlFor="confirmPassword" className="form-label">
                    Potvrdite lozinku
                  </label>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="Potvrdite vašu lozinku"
                    className="form-input"
                    disabled={isLoading}
                  />
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <AlertCircle className="h-4 w-4 text-red-600 flex-shrink-0" />
                  <span className="text-sm text-red-700">{error}</span>
                </div>
              )}

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full btn-primary ${
                    isLoading ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>{isRegisterMode ? 'Kreiranje naloga...' : 'Prijavljivanje...'}</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-2">
                      {isRegisterMode ? (
                        <>
                          <UserPlus className="h-4 w-4" />
                          <span>Napravi nalog</span>
                        </>
                      ) : (
                        <>
                          <LogIn className="h-4 w-4" />
                          <span>Prijavi se</span>
                        </>
                      )}
                    </div>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Demo Credentials Info */}
        <div className="text-center">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800 font-medium mb-2">Demo pristup</p>
            <p className="text-xs text-blue-600">
              Koristite bilo koji email i lozinku za pristup sistemu
            </p>
          </div>
        </div>

        {/* Alternative Toggle Link */}
        <div className="text-center">
          <button
            type="button"
            onClick={handleModeToggle}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            {isRegisterMode 
              ? 'Već imate nalog? Prijavite se' 
              : "Nemate nalog? Napravite ga"
            }
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;