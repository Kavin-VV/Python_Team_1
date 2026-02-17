import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2 } from 'lucide-react';
import { useData } from '../context/DataContext';
import { CampusResource, ResourceType } from '../types';
interface ResourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  resource?: CampusResource; // If provided, edit mode
}
export function ResourceModal({
  isOpen,
  onClose,
  resource
}: ResourceModalProps) {
  const { addResource, updateResource } = useData();
  const [name, setName] = useState(resource?.name || '');
  const [type, setType] = useState<ResourceType>(resource?.type || 'CLASSROOM');
  const [capacity, setCapacity] = useState(resource?.capacity || 30);
  const [status, setStatus] = useState(resource?.status || 'AVAILABLE');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (resource) {
      updateResource(resource.id, {
        name,
        type,
        capacity,
        status
      });
    } else {
      addResource({
        name,
        type,
        capacity,
        status
      });
    }
    setIsSubmitting(false);
    onClose();
  };
  if (!isOpen) return null;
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
          className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-white/20">

          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-cream-50/50">
            <h2 className="text-xl font-bold text-gray-900">
              {resource ? 'Edit Resource' : 'Add Resource'}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors">

              <X size={20} className="text-gray-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Resource Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all"
                placeholder="e.g. Science Lab 101" />

            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as ResourceType)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all bg-white">

                <option value="CLASSROOM">Classroom</option>
                <option value="LAB">Laboratory</option>
                <option value="EVENT_HALL">Event Hall</option>
                <option value="COMPUTER">Computer Station</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Capacity
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  value={capacity}
                  onChange={(e) => setCapacity(parseInt(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all" />

              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all bg-white">

                  <option value="AVAILABLE">Available</option>
                  <option value="MAINTENANCE">Maintenance</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-colors">

                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold shadow-lg shadow-amber-200 hover:shadow-xl hover:brightness-105 transition-all active:scale-95 disabled:opacity-70 flex items-center justify-center gap-2">

                {isSubmitting ?
                <Loader2 className="animate-spin" size={20} /> :
                resource ?
                'Save Changes' :

                'Create Resource'
                }
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>);

}