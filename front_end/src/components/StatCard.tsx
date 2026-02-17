import React from 'react';
import { motion } from 'framer-motion';
import { Stat } from '../types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
interface StatCardProps {
  stat: Stat;
  index: number;
}
export function StatCard({ stat, index }: StatCardProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        delay: index * 0.1,
        duration: 0.4
      }}
      className="bg-white p-6 rounded-2xl shadow-soft border border-cream-100 hover:shadow-card transition-shadow duration-300">

      <div className="flex justify-between items-start mb-4">
        <span className="text-2xl filter drop-shadow-sm">{stat.icon}</span>
        <div
          className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${stat.trendDirection === 'up' ? 'bg-green-50 text-green-700' : stat.trendDirection === 'down' ? 'bg-red-50 text-red-700' : 'bg-gray-50 text-gray-600'}`}>

          {stat.trendDirection === 'up' && <TrendingUp size={12} />}
          {stat.trendDirection === 'down' && <TrendingDown size={12} />}
          {stat.trendDirection === 'neutral' && <Minus size={12} />}
          {stat.trend}
        </div>
      </div>
      <h3 className="text-3xl font-bold text-gray-900 mb-1 tracking-tight">
        {stat.value}
      </h3>
      <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
    </motion.div>);

}