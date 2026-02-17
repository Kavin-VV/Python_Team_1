import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { Bookings } from './pages/Bookings';
import { Resources } from './pages/Resources';
import { Users } from './pages/Users';
import { LoginPage } from './pages/LoginPage';
import { CalendarView } from './pages/CalendarView';
import { MyBookings } from './pages/MyBookings';
import { AdminApprovals } from './pages/AdminApprovals';
import { Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
function AppContent() {
  const { isAuthenticated, currentUser } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  if (!isAuthenticated) {
    return <LoginPage />;
  }
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />;
      case 'calendar':
        return <CalendarView />;
      case 'resources':
        return <Resources />;
      case 'bookings':
        return currentUser?.role === 'ADMIN' ? <Bookings /> : <MyBookings />;
      case 'my-bookings':
        return <MyBookings />;
      case 'approvals':
        return currentUser?.role === 'ADMIN' ?
        <AdminApprovals /> :

        <Dashboard onNavigate={setCurrentPage} />;

      case 'users':
        return currentUser?.role === 'ADMIN' ?
        <Users /> :

        <Dashboard onNavigate={setCurrentPage} />;

      default:
        return <Dashboard onNavigate={setCurrentPage} />;
    }
  };
  return (
    <div className="min-h-screen bg-cream-50 font-sans text-gray-900">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />

      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-cream-200 sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold text-lg shadow-sm">
            CS
          </div>
          <span className="font-bold text-xl text-gray-900">CampusSpace</span>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-gray-600">

          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen &&
        <motion.div
          initial={{
            opacity: 0,
            y: -20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            y: -20
          }}
          className="md:hidden fixed inset-0 z-10 bg-white pt-20 px-4 pb-4">

            <nav className="space-y-2">
              {['dashboard', 'calendar', 'resources', 'my-bookings'].map(
              (item) =>
              <button
                key={item}
                onClick={() => {
                  setCurrentPage(item);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl font-medium capitalize ${currentPage === item ? 'bg-amber-50 text-amber-700' : 'text-gray-600'}`}>

                    {item.replace('-', ' ')}
                  </button>

            )}
            </nav>
          </motion.div>
        }
      </AnimatePresence>

      <main className="md:pl-64 min-h-screen transition-all duration-300">
        <div className="max-w-7xl mx-auto p-4 md:p-8 lg:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{
                opacity: 0,
                y: 10
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                y: -10
              }}
              transition={{
                duration: 0.2
              }}>

              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>);

}
export function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <AppContent />
      </DataProvider>
    </AuthProvider>);

}