import React from 'react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';
import { BookingCard } from '../components/BookingCard';
import { EmptyState } from '../components/EmptyState';
import { CheckSquare } from 'lucide-react';
export function AdminApprovals() {
  const { pendingBookings, approveBooking, rejectBooking } = useData();
  const handleAction = (
  id: string,
  action: 'approve' | 'reject' | 'cancel') =>
  {
    if (action === 'approve') approveBooking(id);
    if (action === 'reject') rejectBooking(id);
  };
  return (
    <motion.div
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
      className="max-w-7xl mx-auto space-y-8">

      <div>
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
          Approvals
        </h1>
        <p className="text-gray-500 mt-1">Review pending booking requests.</p>
      </div>

      {pendingBookings.length === 0 ?
      <EmptyState
        title="All caught up!"
        description="There are no pending booking requests at the moment." /> :


      <div className="bg-white rounded-2xl shadow-soft border border-cream-100 overflow-hidden">
          <div className="p-4 bg-amber-50 border-b border-amber-100 flex items-center gap-2 text-amber-800">
            <CheckSquare size={20} />
            <span className="font-bold">
              {pendingBookings.length} Requests Pending
            </span>
          </div>
          <div className="divide-y divide-cream-100">
            {pendingBookings.map((booking) =>
          <BookingCard
            key={booking.id}
            booking={booking}
            view="list"
            showActions={true}
            onAction={handleAction} />

          )}
          </div>
        </div>
      }
    </motion.div>);

}