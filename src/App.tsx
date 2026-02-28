import { useState } from 'react';
import { useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Flows from './components/Flows';
import Profile from './components/Profile';
import Layout from './components/Layout';
import { Skeleton, SkeletonHeader, SkeletonStatCard } from './components/Skeleton';

function App() {
  const { isAuthenticated, loading } = useAuth();
  const [currentView, setCurrentView] = useState<'dashboard' | 'flows' | 'profile'>('dashboard');

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
        <div className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-3">
                <Skeleton variant="circular" width={40} height={40} />
                <Skeleton variant="text" width={120} height={24} />
              </div>
              <div className="flex items-center gap-2">
                <Skeleton variant="text" width={100} height={36} className="rounded-xl" />
                <Skeleton variant="text" width={100} height={36} className="rounded-xl" />
              </div>
            </div>
          </div>
        </div>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-6">
            <SkeletonHeader />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <SkeletonStatCard key={i} />
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Skeleton variant="rectangular" height={300} className="rounded-2xl" />
              <Skeleton variant="rectangular" height={300} className="rounded-2xl" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <Layout currentView={currentView} onNavigate={setCurrentView}>
      {currentView === 'dashboard' ? (
        <Dashboard />
      ) : currentView === 'flows' ? (
        <Flows />
      ) : (
        <Profile />
      )}
    </Layout>
  );
}

export default App;
