import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertTriangle, CheckCircle, Info, Loader2 } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import {
  checkConflict,
  getPriorityLevel,
  getInitialStatus } from
'../services/bookingService';
import { CampusBooking } from '../types';
interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDate?: string;
  initialResource?: string;
}
export function BookingModal({
  isOpen,
  onClose,
  initialDate,
  initialResource
}: BookingModalProps) {
  const { resources, bookings, createBooking } = useData();
  const { currentUser } = useAuth();
  const [resourceId, setResourceId] = useState(initialResource || '');
  const [date, setDate] = useState(
    initialDate || new Date().toISOString().split('T')[0]
  );
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:00');
  const [purpose, setPurpose] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [conflictState, setConflictState] = useState<{
    hasConflict: boolean;
    canOverride: boolean;
    message?: string;
  } | null>(null);
  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setResourceId(
        initialResource || (resources.length > 0 ? resources[0].id : '')
      );
      setDate(initialDate || new Date().toISOString().split('T')[0]);
      setStartTime('09:00');
      setEndTime('10:00');
      setPurpose('');
      setConflictState(null);
    }
  }, [isOpen, initialResource, initialDate, resources]);
  // Real-time conflict check
  useEffect(() => {
    if (!resourceId || !date || !startTime || !endTime || !currentUser) return;
    const priorityLevel = getPriorityLevel(currentUser.role);
    const tempBooking: Partial<CampusBooking> = {
      resourceId,
      bookingDate: date,
      startTime,
      endTime,
      priorityLevel
    };
    const result = checkConflict(tempBooking, bookings);
    setConflictState({
      hasConflict: result.hasConflict,
      canOverride: result.canOverride,
      message: result.message
    });
  }, [resourceId, date, startTime, endTime, bookings, currentUser]);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (conflictState?.hasConflict && !conflictState.canOverride) return;
    setIsSubmitting(true);
    try {
      const result = await createBooking({
        resourceId,
        bookingDate: date,
        startTime,
        endTime,
        purpose
      });
      if (result.success) {
        onClose();
      } else {
        alert(result.message);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };
  if (!isOpen || !currentUser) return null;
  const selectedResource = resources.find((r) => r.id === resourceId);
  const isMaintenance = selectedResource?.status === 'MAINTENANCE';
  const userPriority = getPriorityLevel(currentUser.role);
  const initialStatus = getInitialStatus(currentUser.role);
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          exit={{
            opacity: 0,
            scale: 0.95
          }}
          className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-white/20">

          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-cream-50/50">
            <h2 className="text-xl font-bold text-gray-900">New Booking</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors">

              <X size={20} className="text-gray-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Resource Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Resource
              </label>
              <select
                value={resourceId}
                onChange={(e) => setResourceId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all bg-white">

                {resources.map((r) =>
                <option
                  key={r.id}
                  value={r.id}
                  disabled={r.status === 'MAINTENANCE'}>

                    {r.name} ({r.type}){' '}
                    {r.status === 'MAINTENANCE' ? '- Maintenance' : ''}
                  </option>
                )}
              </select>
              {isMaintenance &&
              <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertTriangle size={12} /> This resource is currently under
                  maintenance.
                </p>
              }
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all" />

              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Start
                  </label>
                  <input
                    type="time"
                    required
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full px-2 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all text-center" />

                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    End
                  </label>
                  <input
                    type="time"
                    required
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full px-2 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all text-center" />

                </div>
              </div>
            </div>

            {/* Purpose */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Purpose (Optional)
              </label>
              <input
                type="text"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                placeholder="e.g. Study Group, Exam, Event"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all" />

            </div>

            {/* Status & Priority Info */}
            <div className="flex gap-3">
              <div
                className={`flex-1 p-3 rounded-xl border ${userPriority === 'HIGH' ? 'bg-amber-50 border-amber-100 text-amber-800' : 'bg-gray-50 border-gray-100 text-gray-600'}`}>

                <span className="text-xs font-bold uppercase tracking-wider block mb-0.5">
                  Priority
                </span>
                <span className="font-semibold">{userPriority}</span>
              </div>
              <div
                className={`flex-1 p-3 rounded-xl border ${initialStatus === 'APPROVED' ? 'bg-green-50 border-green-100 text-green-800' : 'bg-blue-50 border-blue-100 text-blue-800'}`}>

                <span className="text-xs font-bold uppercase tracking-wider block mb-0.5">
                  Approval
                </span>
                <span className="font-semibold">
                  {initialStatus === 'APPROVED' ?
                  'Auto-Approve' :
                  'Needs Review'}
                </span>
              </div>
            </div>

            {/* Conflict Alert */}
            {conflictState &&
            <div
              className={`p-4 rounded-xl border text-sm flex items-start gap-3 ${conflictState.hasConflict ? conflictState.canOverride ? 'bg-amber-50 border-amber-200 text-amber-800' : 'bg-red-50 border-red-200 text-red-800' : 'bg-green-50 border-green-200 text-green-800'}`}>

                {conflictState.hasConflict ?
              conflictState.canOverride ?
              <Info className="shrink-0 mt-0.5" size={16} /> :

              <AlertTriangle className="shrink-0 mt-0.5" size={16} /> :


              <CheckCircle className="shrink-0 mt-0.5" size={16} />
              }
                <div>
                  <p className="font-medium">{conflictState.message}</p>
                </div>
              </div>
            }

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-colors">

                Cancel
              </button>
              <button
                type="submit"
                disabled={
                isSubmitting ||
                isMaintenance ||
                conflictState?.hasConflict && !conflictState.canOverride
                }
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold shadow-lg shadow-amber-200 hover:shadow-xl hover:brightness-105 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">

                {isSubmitting ?
                <Loader2 className="animate-spin" size={20} /> :

                'Confirm Booking'
                }
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>);

}