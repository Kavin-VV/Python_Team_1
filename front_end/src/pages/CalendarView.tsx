import React, { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';
import { BookingModal } from '../components/BookingModal';
import { Filter } from 'lucide-react';
import { ResourceType } from '../types';
export function CalendarView() {
  const { bookings, resources } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [filterType, setFilterType] = useState<ResourceType | 'ALL'>('ALL');
  const handleDateClick = (arg: any) => {
    setSelectedDate(arg.dateStr);
    setIsModalOpen(true);
  };
  const getEventColor = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return '#22c55e';
      case 'PENDING':
        return '#f59e0b';
      case 'REJECTED':
        return '#ef4444';
      default:
        return '#9ca3af';
    }
  };
  const filteredBookings =
  filterType === 'ALL' ?
  bookings :
  bookings.filter((b) => b.resourceType === filterType);
  const events = filteredBookings.map((b) => ({
    id: b.id,
    title: `${b.resourceName} - ${b.userName}`,
    start: `${b.bookingDate}T${b.startTime}`,
    end: `${b.bookingDate}T${b.endTime}`,
    backgroundColor: getEventColor(b.status),
    borderColor: getEventColor(b.status),
    extendedProps: {
      status: b.status,
      priority: b.priorityLevel
    }
  }));
  return (
    <motion.div
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
      className="max-w-7xl mx-auto h-[calc(100vh-100px)] flex flex-col">

      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            Calendar
          </h1>
          <p className="text-gray-500 mt-1">
            View and manage bookings across campus.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white p-2 rounded-xl border border-cream-200 shadow-sm">
          <Filter size={18} className="text-gray-400 ml-2" />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as any)}
            className="bg-transparent border-none text-sm font-medium text-gray-700 focus:ring-0 cursor-pointer">

            <option value="ALL">All Resources</option>
            <option value="LAB">Laboratories</option>
            <option value="CLASSROOM">Classrooms</option>
            <option value="EVENT_HALL">Event Halls</option>
            <option value="COMPUTER">Computer Stations</option>
          </select>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-2xl shadow-soft border border-cream-100 p-6 overflow-hidden">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay'
          }}
          events={events}
          dateClick={handleDateClick}
          height="100%"
          slotMinTime="08:00:00"
          slotMaxTime="20:00:00"
          allDaySlot={false}
          eventTimeFormat={{
            hour: '2-digit',
            minute: '2-digit',
            meridiem: false
          }} />

      </div>

      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialDate={selectedDate} />

    </motion.div>);

}