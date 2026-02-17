import React from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  MapPin,
  User,
  AlertCircle,
  CheckCircle,
  XCircle } from
'lucide-react';
import { CampusBooking } from '../types';
interface BookingCardProps {
  booking: CampusBooking;
  view?: 'card' | 'list';
  onAction?: (id: string, action: 'approve' | 'reject' | 'cancel') => void;
  showActions?: boolean;
}
export function BookingCard({
  booking,
  view = 'card',
  onAction,
  showActions = false
}: BookingCardProps) {
  const statusConfig = {
    APPROVED: {
      color: 'bg-green-100 text-green-700',
      icon: CheckCircle
    },
    PENDING: {
      color: 'bg-amber-100 text-amber-700',
      icon: AlertCircle
    },
    REJECTED: {
      color: 'bg-red-100 text-red-700',
      icon: XCircle
    }
  };
  const StatusIcon = statusConfig[booking.status].icon;
  if (view === 'list') {
    return (
      <motion.div
        layout
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        exit={{
          opacity: 0
        }}
        className="flex items-center p-4 hover:bg-cream-50 transition-colors border-b border-cream-100 last:border-0">

        <div className="w-24 font-medium text-gray-900">
          {booking.startTime}
        </div>
        <div className="flex-1 min-w-0 pr-4">
          <h4 className="font-semibold text-gray-900 truncate">
            {booking.resourceName}
          </h4>
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <User size={14} />
            <span className="truncate">{booking.userName}</span>
            {booking.priorityLevel === 'HIGH' &&
            <span className="text-[10px] font-bold bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full">
                HIGH
              </span>
            }
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${statusConfig[booking.status].color}`}>

            <StatusIcon size={12} />
            {booking.status}
          </span>

          {showActions && onAction && booking.status === 'PENDING' &&
          <div className="flex gap-2">
              <button
              onClick={() => onAction(booking.id, 'approve')}
              className="p-1.5 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-colors"
              title="Approve">

                <CheckCircle size={18} />
              </button>
              <button
              onClick={() => onAction(booking.id, 'reject')}
              className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
              title="Reject">

                <XCircle size={18} />
              </button>
            </div>
          }

          {showActions &&
          onAction &&
          booking.status !== 'REJECTED' &&
          booking.status !== 'APPROVED' &&
          <button
            onClick={() => onAction(booking.id, 'cancel')}
            className="text-sm text-gray-400 hover:text-red-500 underline decoration-dotted">

                Cancel
              </button>
          }
        </div>
      </motion.div>);

  }
  return (
    <motion.div
      layout
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      exit={{
        opacity: 0,
        scale: 0.95
      }}
      whileHover={{
        y: -2
      }}
      className="bg-white p-5 rounded-2xl shadow-soft border border-cream-100 hover:shadow-card transition-all group relative overflow-hidden">

      {/* Priority Stripe */}
      {booking.priorityLevel === 'HIGH' &&
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-orange-500" />
      }

      <div className="flex justify-between items-start mb-4">
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${statusConfig[booking.status].color}`}>

          <StatusIcon size={12} />
          {booking.status}
        </span>
        {booking.priorityLevel === 'HIGH' &&
        <span className="text-[10px] font-bold bg-red-50 text-red-600 px-2 py-1 rounded-lg border border-red-100">
            HIGH PRIORITY
          </span>
        }
      </div>

      <h4 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">
        {booking.resourceName}
      </h4>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock size={16} className="text-gray-400" />
          <span>
            {booking.bookingDate} • {booking.startTime} - {booking.endTime}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <User size={16} className="text-gray-400" />
          <span>{booking.userName}</span>
        </div>
      </div>

      {showActions && onAction &&
      <div className="pt-4 border-t border-cream-100 flex justify-end gap-2">
          {booking.status === 'PENDING' ?
        <>
              <button
            onClick={() => onAction(booking.id, 'reject')}
            className="px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors">

                Reject
              </button>
              <button
            onClick={() => onAction(booking.id, 'approve')}
            className="px-3 py-1.5 text-sm font-medium text-green-600 hover:bg-green-50 rounded-lg transition-colors">

                Approve
              </button>
            </> :

        <button
          onClick={() => onAction(booking.id, 'cancel')}
          className="text-sm text-gray-400 hover:text-red-500">

              Cancel Booking
            </button>
        }
        </div>
      }
    </motion.div>);

}