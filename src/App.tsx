import React, { useState } from 'react';
import { Settings, LogOut, User } from 'lucide-react';
import UserManagement from './components/UserManagement';
import UrlShortener from './components/UrlShortener';
import LoginForm from './components/LoginForm';
import { AuthResponse } from './types';

function App() {
  const [activeTab, setActiveTab] = useState<'users' | 'urls'>('users');
  const [authData, setAuthData] = useState<AuthResponse | null>(null);

  const handleLogin = (data: AuthResponse) => {
    setAuthData(data);
  };

  const handleLogout = () => {
    setAuthData(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Settings className="w-8 h-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
            </div>
            
            {authData ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <User className="w-4 h-4" />
                  {authData.user.name}
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-600 hover:text-red-800 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="text-sm text-gray-500">Not logged in</div>
            )}
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('users')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'users'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              User Management
            </button>
            <button
              onClick={() => setActiveTab('urls')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'urls'
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              URL Shortener
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Login Sidebar */}
          <div className="lg:col-span-1">
            {!authData ? (
              <LoginForm onLogin={handleLogin} />
            ) : (
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <User className="w-6 h-6 text-green-600" />
                  <div>
                    <h3 className="font-semibold text-gray-900">{authData.user.name}</h3>
                    <p className="text-sm text-gray-600">{authData.user.email}</p>
                  </div>
                </div>
                <div className="text-xs text-gray-500">
                  Logged in as authenticated user
                </div>
              </div>
            )}
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {activeTab === 'users' ? (
              <UserManagement token={authData?.token} />
            ) : (
              <UrlShortener token={authData?.token} />
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-500">
            Retain Coding Challenge - User Management & URL Shortener
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;