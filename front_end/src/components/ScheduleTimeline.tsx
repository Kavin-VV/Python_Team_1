import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { CampusBooking } from '../types';
interface ScheduleTimelineProps {
  bookings: CampusBooking[];
}
export function ScheduleTimeline({ bookings }: ScheduleTimelineProps) {
  const container = {
    hidden: {
      opacity: 0
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const item = {
    hidden: {
      opacity: 0,
      x: -20
    },
    show: {
      opacity: 1,
      x: 0
    }
  };
  // Sort by time
  const sortedBookings = [...bookings].sort((a, b) =>
  a.startTime.localeCompare(b.startTime)
  );
  if (sortedBookings.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-soft border border-cream-100 text-center">
        <h3 className="text-lg font-bold text-gray-900 mb-2">
          Today's Schedule
        </h3>
        <p className="text-gray-500">No bookings scheduled for today.</p>
      </div>);

  }
  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-cream-100">
      <h3 className="text-lg font-bold text-gray-900 mb-6">Today's Schedule</h3>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative space-y-6">

        {/* Vertical Line */}
        <div className="absolute left-[4.5rem] top-2 bottom-2 w-px bg-cream-200" />

        {sortedBookings.map((booking) =>
        <motion.div
          key={booking.id}
          variants={item}
          className="relative flex gap-6 group">

            <div className="w-12 pt-2 text-right text-sm font-medium text-gray-400 group-hover:text-amber-600 transition-colors">
              {booking.startTime}
            </div>

            <div
            className={`relative z-10 mt-2.5 w-3 h-3 rounded-full border-2 shadow-sm group-hover:scale-125 transition-transform duration-300 ${booking.status === 'APPROVED' ? 'bg-white border-green-500' : 'bg-white border-amber-400'}`} />


            <div className="flex-1 pb-2">
              <div className="bg-cream-50 p-4 rounded-xl hover:bg-amber-50 transition-colors border border-transparent hover:border-amber-100 cursor-pointer group/card">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900 group-hover/card:text-amber-900">
                    {booking.resourceName}
                  </h4>
                  <span
                  className={`text-xs px-2 py-0.5 rounded-full ${booking.status === 'APPROVED' ? 'bg-green-100 text-green-700' : booking.status === 'PENDING' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>

                    {booking.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>{booking.userName}</span>
                  <span>•</span>
                  <span>{booking.priorityLevel} Priority</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>);

}