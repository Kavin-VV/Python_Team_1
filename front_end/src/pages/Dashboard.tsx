import React from 'react';
import { motion } from 'framer-motion';
import { StatCard } from '../components/StatCard';
import { ScheduleTimeline } from '../components/ScheduleTimeline';
import { UsageChart } from '../components/UsageChart';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import {
  Calendar,
  Package,
  Users,
  Plus,
  ArrowRight,
  CheckSquare,
  TrendingUp } from
'lucide-react';
import { Stat } from '../types';
interface DashboardProps {
  onNavigate?: (page: string) => void;
}
export function Dashboard({ onNavigate }: DashboardProps) {
  const { currentUser } = useAuth();
  const { stats, bookings, pendingBookings, resources } = useData();
  if (!currentUser) return null;
  const isAdmin = currentUser.role === 'ADMIN';
  const today = new Date().toISOString().split('T')[0];
  // Filter today's bookings
  const todayBookings = bookings.filter(
    (b) => b.bookingDate === today && b.status !== 'REJECTED'
  );
  // My bookings (for non-admins)
  const myBookings = bookings.filter(
    (b) => b.userId === currentUser.id && b.status !== 'REJECTED'
  );
  const myUpcoming = myBookings.filter((b) => b.bookingDate >= today).length;
  const adminStats: Stat[] = [
  {
    label: 'Total Users',
    value: stats.totalUsers,
    trend: 'Active',
    trendDirection: 'neutral',
    icon: <Users />
  },
  {
    label: 'Total Bookings',
    value: stats.totalBookings,
    trend: '+12%',
    trendDirection: 'up',
    icon: <Calendar />
  },
  {
    label: 'Pending Approvals',
    value: stats.pendingCount,
    trend: 'Action needed',
    trendDirection: stats.pendingCount > 0 ? 'down' : 'neutral',
    icon: <CheckSquare />
  },
  {
    label: 'Active Resources',
    value: stats.activeResources,
    trend: `${resources.length - stats.activeResources} maintenance`,
    trendDirection: 'neutral',
    icon: <Package />
  }];

  const userStats: Stat[] = [
  {
    label: 'My Upcoming',
    value: myUpcoming,
    trend: 'Bookings',
    trendDirection: 'neutral',
    icon: <Calendar />
  },
  {
    label: 'Resources',
    value: stats.activeResources,
    trend: 'Available',
    trendDirection: 'up',
    icon: <Package />
  },
  {
    label: 'Campus Status',
    value: 'Open',
    trend: 'Normal Ops',
    trendDirection: 'neutral',
    icon: <TrendingUp />
  }];

  const displayStats = isAdmin ? adminStats : userStats;
  return (
    <motion.div
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
      className="max-w-7xl mx-auto space-y-8">

      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
          Welcome back, {currentUser.name.split(' ')[0]}! 👋
        </h1>
        <p className="text-gray-500 mt-2">
          {isAdmin ?
          "Here's the campus overview for today." :
          'Manage your academic resources and schedules.'}
        </p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {displayStats.map((stat, i) =>
        <StatCard key={i} stat={stat} index={i} />
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          {isAdmin &&
          <div className="bg-white p-6 rounded-2xl shadow-soft border border-cream-100">
              <h3 className="text-lg font-bold text-gray-900 mb-6">
                Resource Usage
              </h3>
              <UsageChart />
            </div>
          }

          <ScheduleTimeline bookings={todayBookings} />
        </div>

        {/* Sidebar Area */}
        <div className="space-y-6">
          <section>
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Quick Actions
            </h3>
            <div className="space-y-4">
              <motion.button
                whileHover={{
                  scale: 1.02
                }}
                whileTap={{
                  scale: 0.98
                }}
                onClick={() => onNavigate?.('calendar')}
                className="w-full p-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-200 flex items-center justify-between group">

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                    <Calendar size={20} />
                  </div>
                  <div className="text-left">
                    <div className="font-bold">New Booking</div>
                    <div className="text-xs text-amber-100">
                      Schedule a resource
                    </div>
                  </div>
                </div>
                <ArrowRight
                  size={20}
                  className="opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0" />

              </motion.button>

              {isAdmin &&
              <motion.button
                whileHover={{
                  scale: 1.02
                }}
                whileTap={{
                  scale: 0.98
                }}
                onClick={() => onNavigate?.('resources')}
                className="w-full p-4 rounded-2xl bg-white border border-cream-200 shadow-sm hover:shadow-md flex items-center justify-between group transition-all">

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
                      <Package size={20} />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-gray-900">
                        Manage Resources
                      </div>
                      <div className="text-xs text-gray-500">
                        Add or edit equipment
                      </div>
                    </div>
                  </div>
                  <Plus
                  size={20}
                  className="text-gray-400 group-hover:text-amber-500 transition-colors" />

                </motion.button>
              }
            </div>
          </section>

          {isAdmin && pendingBookings.length > 0 &&
          <section className="bg-white rounded-2xl p-6 border border-cream-100 shadow-soft">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold text-gray-900">Pending Approvals</h4>
                <span className="text-xs font-bold bg-red-100 text-red-600 px-2 py-1 rounded-full">
                  {pendingBookings.length}
                </span>
              </div>
              <div className="space-y-3">
                {pendingBookings.slice(0, 3).map((b) =>
              <div
                key={b.id}
                className="p-3 bg-cream-50 rounded-xl border border-cream-100">

                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-bold text-gray-900">
                        {b.userName}
                      </span>
                      <span className="text-gray-500">{b.bookingDate}</span>
                    </div>
                    <div className="text-xs text-gray-600 truncate">
                      {b.resourceName}
                    </div>
                  </div>
              )}
                <button
                onClick={() => onNavigate?.('approvals')}
                className="w-full mt-2 text-xs font-bold text-amber-700 hover:text-amber-900 uppercase tracking-wide text-center">

                  View All Approvals →
                </button>
              </div>
            </section>
          }

          <section className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
            <h4 className="font-bold text-amber-900 mb-2">Campus Tip 🎓</h4>
            <p className="text-sm text-amber-800/80 leading-relaxed">
              High priority bookings (Staff/Faculty) can override normal
              bookings if conflicts occur.
            </p>
          </section>
        </div>
      </div>
    </motion.div>);

}