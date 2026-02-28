import { useState } from 'react';
import { LogIn, Mail, Lock, User, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

export default function Login() {
  const { colors } = useTheme();
  const [loginType, setLoginType] = useState<'email' | 'teacherId'>('email');
  const [email, setEmail] = useState('');
  const [teacherId, setTeacherId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const getGradientClass = () => {
    const themeName = colors.primary.split('-')[0];
    const gradientMap: Record<string, string> = {
      blue: 'from-blue-500 to-teal-500',
      orange: 'from-orange-500 to-amber-500',
      black: 'from-gray-800 to-gray-600',
      purple: 'from-purple-500 to-pink-500',
    };
    return gradientMap[themeName] || 'from-blue-500 to-teal-500';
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

  const getButtonClass = () => {
    const themeName = colors.primary.split('-')[0];
    const buttonMap: Record<string, string> = {
      blue: 'bg-blue-500 text-white',
      orange: 'bg-orange-500 text-white',
      black: 'bg-gray-800 text-white',
      purple: 'bg-purple-500 text-white',
    };
    return buttonMap[themeName] || 'bg-blue-500 text-white';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const credentials = loginType === 'email' 
        ? { email, password }
        : { teacherId, password };

      const success = await login(credentials);
      if (!success) {
        setError('Invalid credentials. Please check your email/teacher ID and password.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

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

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getBackgroundClass()} flex items-center justify-center p-4`}>
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex justify-center mb-6">
            <div className={`bg-gradient-to-br ${getGradientClass()} p-4 rounded-2xl`}>
              <LogIn className="w-8 h-8 text-white" />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
            JATIYA YUVA Teachers Panel
          </h1>
          <p className="text-center text-gray-500 mb-8">
            Sign in to continue to your dashboard
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex gap-2 mb-4">
              <button
                type="button"
                onClick={() => {
                  setLoginType('email');
                  setError('');
                }}
                className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${
                  loginType === 'email'
                    ? `${getButtonClass()}`
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Email
              </button>
              <button
                type="button"
                onClick={() => {
                  setLoginType('teacherId');
                  setError('');
                }}
                className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${
                  loginType === 'teacherId'
                    ? `${getButtonClass()}`
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Teacher ID
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {loginType === 'email' ? 'Email Address' : 'Teacher ID'}
              </label>
              <div className="relative">
                {loginType === 'email' ? (
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                ) : (
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                )}
                <input
                  type={loginType === 'email' ? 'email' : 'text'}
                  value={loginType === 'email' ? email : teacherId}
                  onChange={(e) => {
                    if (loginType === 'email') {
                      setEmail(e.target.value);
                    } else {
                      setTeacherId(e.target.value);
                    }
                  }}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder={loginType === 'email' ? 'teacher@example.com' : 'DHK001-TCH-001'}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="demo123"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-gradient-to-r ${getGradientClass()} ${getHoverGradientClass()} text-white py-3 rounded-xl font-medium transition transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2`}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Signing In...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
