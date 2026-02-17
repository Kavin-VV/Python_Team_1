import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}
export function EmptyState({
  title,
  description,
  actionLabel,
  onAction
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.95
      }}
      animate={{
        opacity: 1,
        scale: 1
      }}
      className="flex flex-col items-center justify-center py-16 px-4 text-center bg-white rounded-2xl border border-dashed border-cream-300">

      <div className="w-48 h-32 mb-6 relative">
        <svg
          viewBox="0 0 200 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full">

          <circle cx="100" cy="75" r="40" fill="#FFFBEB" />
          <circle cx="130" cy="50" r="20" fill="#FEF3C7" />
          <circle cx="70" cy="100" r="15" fill="#FEF3C7" />
          <rect
            x="60"
            y="60"
            width="80"
            height="60"
            rx="8"
            fill="white"
            stroke="#FCD34D"
            strokeWidth="2"
            strokeDasharray="4 4" />

          <path
            d="M90 90L110 90"
            stroke="#FCD34D"
            strokeWidth="2"
            strokeLinecap="round" />

          <path
            d="M90 100L105 100"
            stroke="#FCD34D"
            strokeWidth="2"
            strokeLinecap="round" />

        </svg>
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 max-w-sm mb-8">{description}</p>
      {actionLabel && onAction &&
      <button
        onClick={onAction}
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-medium shadow-sm hover:shadow-md hover:brightness-105 transition-all active:scale-95">

          <Plus size={18} />
          {actionLabel}
        </button>
      }
    </motion.div>);

}