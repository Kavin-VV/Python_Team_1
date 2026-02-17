import React from 'react';
import {
  LayoutDashboard,
  CalendarDays,
  Package,
  Users,
  CheckSquare,
  LogOut,
  BookOpen } from
'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}
export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const { currentUser, logout } = useAuth();
  const { stats } = useData();
  if (!currentUser) return null;
  const getNavItems = () => {
    const common = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard
    },
    {
      id: 'calendar',
      label: 'Calendar',
      icon: CalendarDays
    },
    {
      id: 'resources',
      label: 'Resources',
      icon: Package
    }];

    if (currentUser.role === 'ADMIN') {
      return [
      ...common,
      {
        id: 'bookings',
        label: 'All Bookings',
        icon: BookOpen
      },
      {
        id: 'approvals',
        label: 'Approvals',
        icon: CheckSquare,
        badge: stats.pendingCount > 0 ? stats.pendingCount : undefined
      },
      {
        id: 'users',
        label: 'Users',
        icon: Users
      }];

    }
    // Staff & Students
    return [
    ...common,
    {
      id: 'my-bookings',
      label: 'My Bookings',
      icon: BookOpen
    }];

  };
  const navItems = getNavItems();
  return (
    <motion.aside
      initial={{
        x: -20,
        opacity: 0
      }}
      animate={{
        x: 0,
        opacity: 1
      }}
      className="w-64 bg-white border-r border-cream-200 h-screen flex flex-col fixed left-0 top-0 z-10 hidden md:flex">

      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold text-xl shadow-md shadow-amber-200">
          CS
        </div>
        <div>
          <span className="font-bold text-xl text-gray-900 tracking-tight block leading-none">
            CampusSpace
          </span>
          <span className="text-xs text-gray-500 font-medium tracking-wide">
            RESOURCE SYSTEM
          </span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = currentPage === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group relative ${isActive ? 'bg-amber-50 text-amber-700 shadow-sm' : 'text-gray-600 hover:bg-cream-50 hover:text-gray-900'}`}>

              <div className="flex items-center gap-3">
                <Icon
                  size={20}
                  className={
                  isActive ?
                  'text-amber-600' :
                  'text-gray-400 group-hover:text-gray-600'
                  } />

                {item.label}
              </div>

              {item.badge &&
              <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              }

              {isActive &&
              <motion.div
                layoutId="activeIndicator"
                className="absolute left-0 w-1 h-8 bg-amber-500 rounded-r-full"
                initial={{
                  opacity: 0
                }}
                animate={{
                  opacity: 1
                }}
                exit={{
                  opacity: 0
                }} />

              }
            </button>);

        })}
      </nav>

      <div className="p-4 border-t border-cream-100">
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-cream-50/50 border border-cream-100">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-bold border-2 border-white shadow-sm">
              {currentUser.avatar || currentUser.name.charAt(0)}
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-gray-900 truncate">
              {currentUser.name}
            </p>
            <p className="text-xs text-amber-600 font-medium truncate uppercase tracking-wider">
              {currentUser.role}
            </p>
          </div>
          <button
            onClick={logout}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            title="Logout">

            <LogOut size={18} />
          </button>
        </div>
      </div>
    </motion.aside>);

}