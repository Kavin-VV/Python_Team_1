import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
interface DatePickerStripProps {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
}
export function DatePickerStrip({
  selectedDate,
  onSelectDate
}: DatePickerStripProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  // Generate next 14 days
  const dates = Array.from(
    {
      length: 14
    },
    (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() + i);
      return d;
    }
  );
  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };
  const isSameDay = (d1: Date, d2: Date) => {
    return (
      d1.getDate() === d2.getDate() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getFullYear() === d2.getFullYear());

  };
  return (
    <div className="relative group">
      <button
        onClick={() => scroll('left')}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md p-1 rounded-full text-gray-400 hover:text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity -ml-2">

        <ChevronLeft size={20} />
      </button>

      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto scrollbar-hide py-2 px-1 snap-x"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}>

        {dates.map((date, i) => {
          const isSelected = isSameDay(date, selectedDate);
          const isToday = isSameDay(date, new Date());
          return (
            <motion.button
              key={i}
              whileHover={{
                scale: 1.05
              }}
              whileTap={{
                scale: 0.95
              }}
              onClick={() => onSelectDate(date)}
              className={`flex-shrink-0 w-16 h-20 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all snap-start ${isSelected ? 'bg-gradient-to-b from-amber-400 to-orange-500 text-white shadow-md ring-2 ring-amber-200 ring-offset-2' : 'bg-white text-gray-500 hover:bg-cream-50 border border-cream-200'}`}>

              <span
                className={`text-xs font-medium ${isSelected ? 'text-amber-100' : 'text-gray-400'}`}>

                {date.toLocaleDateString('en-US', {
                  weekday: 'short'
                })}
              </span>
              <span
                className={`text-xl font-bold ${isSelected ? 'text-white' : 'text-gray-900'}`}>

                {date.getDate()}
              </span>
              {isToday && !isSelected &&
              <span className="w-1 h-1 rounded-full bg-amber-500 mt-1" />
              }
              {isSelected &&
              <span className="w-1 h-1 rounded-full bg-white mt-1" />
              }
            </motion.button>);

        })}
      </div>

      <button
        onClick={() => scroll('right')}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md p-1 rounded-full text-gray-400 hover:text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity -mr-2">

        <ChevronRight size={20} />
      </button>
    </div>);

}