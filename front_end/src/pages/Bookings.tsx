import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookingCard } from '../components/BookingCard';
import { useData } from '../context/DataContext';
import { LayoutGrid, List, Search, Filter } from 'lucide-react';
import { BookingStatus } from '../types';
export function Bookings() {
  const { bookings } = useData();
  const [view, setView] = useState<'card' | 'list'>('card');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<BookingStatus | 'ALL'>('ALL');
  const filteredBookings = bookings.
  filter((b) => {
    const matchesSearch =
    b.resourceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.userName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  }).
  sort((a, b) => b.bookingDate.localeCompare(a.bookingDate));
  return (
    <motion.div
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
      className="max-w-7xl mx-auto space-y-8">

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            All Bookings
          </h1>
          <p className="text-gray-500 mt-1">
            Manage and track all resource reservations.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18} />

            <input
              type="text"
              placeholder="Search bookings..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 rounded-xl border border-cream-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 w-64 transition-all" />

          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-4 py-2.5 rounded-xl border border-cream-200 bg-white text-sm font-medium text-gray-700 focus:outline-none focus:border-amber-500">

            <option value="ALL">All Status</option>
            <option value="PENDING">Pending</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-cream-200 pb-4">
        <p className="text-sm text-gray-500">
          Showing{' '}
          <span className="font-bold text-gray-900">
            {filteredBookings.length}
          </span>{' '}
          bookings
        </p>

        <div className="flex bg-white rounded-lg p-1 border border-cream-200 shadow-sm">
          <button
            onClick={() => setView('card')}
            className={`p-2 rounded-md transition-all ${view === 'card' ? 'bg-amber-50 text-amber-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>

            <LayoutGrid size={18} />
          </button>
          <button
            onClick={() => setView('list')}
            className={`p-2 rounded-md transition-all ${view === 'list' ? 'bg-amber-50 text-amber-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>

            <List size={18} />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === 'card' ?
        <motion.div
          key="card-grid"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredBookings.map((booking) =>
          <BookingCard key={booking.id} booking={booking} view="card" />
          )}
          </motion.div> :

        <motion.div
          key="list-view"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          className="bg-white rounded-2xl shadow-soft border border-cream-100 overflow-hidden">

            <div className="grid grid-cols-[100px_1fr_auto_auto] gap-4 px-6 py-3 bg-cream-50 border-b border-cream-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <div>Time</div>
              <div>Booking Details</div>
              <div className="pr-8">User</div>
              <div className="pr-4">Status</div>
            </div>
            <div className="divide-y divide-cream-100">
              {filteredBookings.map((booking) =>
            <BookingCard key={booking.id} booking={booking} view="list" />
            )}
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </motion.div>);

}