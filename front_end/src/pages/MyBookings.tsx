import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { BookingCard } from '../components/BookingCard';
import { EmptyState } from '../components/EmptyState';
export function MyBookings() {
  const { getUserBookings, cancelBooking } = useData();
  const { currentUser } = useAuth();
  const [filter, setFilter] = useState<'UPCOMING' | 'PAST' | 'ALL'>('UPCOMING');
  if (!currentUser) return null;
  const myBookings = getUserBookings(currentUser.id);
  const today = new Date().toISOString().split('T')[0];
  const filteredBookings = myBookings.
  filter((b) => {
    if (filter === 'UPCOMING')
    return (
      b.bookingDate >= today &&
      b.status !== 'REJECTED' &&
      b.status !== 'REJECTED');
    // Show pending too
    if (filter === 'PAST') return b.bookingDate < today;
    return true;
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

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            My Bookings
          </h1>
          <p className="text-gray-500 mt-1">
            Track your resource reservations.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-cream-200 pb-1">
        {['UPCOMING', 'PAST', 'ALL'].map((tab) =>
        <button
          key={tab}
          onClick={() => setFilter(tab as any)}
          className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors relative ${filter === tab ? 'text-amber-700' : 'text-gray-500 hover:text-gray-700'}`}>

            {tab.charAt(0) + tab.slice(1).toLowerCase()}
            {filter === tab &&
          <motion.div
            layoutId="activeTab"
            className="absolute bottom-0 left-0 w-full h-0.5 bg-amber-500" />

          }
          </button>
        )}
      </div>

      {filteredBookings.length === 0 ?
      <EmptyState
        title="No bookings found"
        description={
        filter === 'UPCOMING' ?
        "You don't have any upcoming bookings." :
        'No booking history found.'
        } /> :


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBookings.map((booking) =>
        <BookingCard
          key={booking.id}
          booking={booking}
          showActions={true}
          onAction={(id, action) => {
            if (action === 'cancel') cancelBooking(id);
          }} />

        )}
        </div>
      }
    </motion.div>);

}