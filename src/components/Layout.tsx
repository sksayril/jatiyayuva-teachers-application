import { ReactNode, useState } from 'react';
import { LayoutDashboard, Calendar, LogOut, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

interface LayoutProps {
  children: ReactNode;
  currentView: 'dashboard' | 'flows' | 'profile';
  onNavigate: (view: 'dashboard' | 'flows' | 'profile') => void;
}

export default function Layout({ children, currentView, onNavigate }: LayoutProps) {
  const { user, logout } = useAuth();
  const { colors } = useTheme();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setLoggingOut(false);
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'flows', label: 'My Attendance', icon: Calendar },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const getBackgroundClass = () => {
    const themeName = colors.primary.split('-')[0];
    const bgMap: Record<string, string> = {
      blue: 'from-blue-50 via-white to-teal-50',
      orange: 'from-orange-50 via-white to-amber-50',
      black: 'from-gray-50 via-white to-gray-100',
      purple: 'from-purple-50 via-white to-pink-50',
    };
    return bgMap[themeName] || 'from-blue-50 via-white to-teal-50';
  };

  const getGradientClass = () => {
    const themeName = colors.primary.split('-')[0];
    const gradientMap: Record<string, string> = {
      blue: 'bg-gradient-to-r from-blue-500 to-teal-500',
      orange: 'bg-gradient-to-r from-orange-500 to-amber-500',
      black: 'bg-gradient-to-r from-gray-800 to-gray-600',
      purple: 'bg-gradient-to-r from-purple-500 to-pink-500',
    };
    return gradientMap[themeName] || 'bg-gradient-to-r from-blue-500 to-teal-500';
  };

  const getHoverGradientClass = () => {
    const themeName = colors.primary.split('-')[0];
    const hoverMap: Record<string, string> = {
      blue: 'hover:from-blue-600 hover:to-teal-600',
      orange: 'hover:from-orange-600 hover:to-amber-600',
      black: 'hover:from-gray-900 hover:to-gray-700',
      purple: 'hover:from-purple-600 hover:to-pink-600',
    };
    return hoverMap[themeName] || 'hover:from-blue-600 hover:to-teal-600';
  };

  const getTextColorClass = () => {
    const themeName = colors.primary.split('-')[0];
    const textMap: Record<string, string> = {
      blue: 'text-blue-600',
      orange: 'text-orange-600',
      black: 'text-gray-800',
      purple: 'text-purple-600',
    };
    return textMap[themeName] || 'text-blue-600';
  };

  const getHoverBgClass = () => {
    const themeName = colors.primary.split('-')[0];
    const hoverBgMap: Record<string, string> = {
      blue: 'hover:bg-blue-100',
      orange: 'hover:bg-orange-100',
      black: 'hover:bg-gray-100',
      purple: 'hover:bg-purple-100',
    };
    return hoverBgMap[themeName] || 'hover:bg-blue-100';
  };

  const getIconGradientClass = () => {
    const themeName = colors.primary.split('-')[0];
    const iconMap: Record<string, string> = {
      blue: 'bg-gradient-to-br from-blue-500 to-teal-500',
      orange: 'bg-gradient-to-br from-orange-500 to-amber-500',
      black: 'bg-gradient-to-br from-gray-800 to-gray-600',
      purple: 'bg-gradient-to-br from-purple-500 to-pink-500',
    };
    return iconMap[themeName] || 'bg-gradient-to-br from-blue-500 to-teal-500';
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getBackgroundClass()} pb-20 md:pb-8`}>
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className={`${getIconGradientClass()} p-2 rounded-xl`}>
                <LayoutDashboard className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-800">JATIYA YUVA Teachers</span>
            </div>

            <div className="hidden md:flex items-center gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id as 'dashboard' | 'flows' | 'profile')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition ${
                      currentView === item.id
                        ? `${getGradientClass()} ${getHoverGradientClass()} text-white`
                        : `text-gray-600 ${getHoverBgClass()}`
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="hidden md:flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-xl">
                <User className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">{user?.name}</span>
              </div>
              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl font-medium hover:bg-red-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <LogOut className="w-4 h-4" />
                <span>{loggingOut ? 'Logging out...' : 'Logout'}</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-20 px-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as 'dashboard' | 'flows' | 'profile')}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition flex-1 ${
                  currentView === item.id
                    ? getTextColorClass()
                    : 'text-gray-600'
                }`}
              >
                <Icon className={`w-6 h-6 ${currentView === item.id ? getTextColorClass() : 'text-gray-400'}`} />
                <span className={`text-xs font-medium ${currentView === item.id ? getTextColorClass() : 'text-gray-600'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
          <div className="border-l border-gray-200 pl-4">
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex flex-col items-center gap-1 px-4 py-2 text-red-600 rounded-xl hover:bg-red-50 transition flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <LogOut className="w-6 h-6" />
              <span className="text-xs font-medium">{loggingOut ? 'Logging out...' : 'Logout'}</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
