import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { ResourceModal } from '../components/ResourceModal';
import { EmptyState } from '../components/EmptyState';
import { getNextAvailableSlot } from '../services/bookingService';
import { ResourceType, CampusResource } from '../types';
import {
  Package,
  Monitor,
  BookOpen,
  Building2,
  MoreHorizontal,
  Plus,
  Filter,
  Wrench } from
'lucide-react';
export function Resources() {
  const { resources, bookings, deleteResource, toggleMaintenance } = useData();
  const { currentUser } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<
    CampusResource | undefined>(
    undefined);
  const [filterType, setFilterType] = useState<ResourceType | 'ALL'>('ALL');
  const isAdmin = currentUser?.role === 'ADMIN';
  const handleEdit = (resource: CampusResource) => {
    setEditingResource(resource);
    setIsModalOpen(true);
  };
  const handleAdd = () => {
    setEditingResource(undefined);
    setIsModalOpen(true);
  };
  const filteredResources =
  filterType === 'ALL' ?
  resources :
  resources.filter((r) => r.type === filterType);
  const getIcon = (type: ResourceType) => {
    switch (type) {
      case 'LAB':
        return <Monitor className="text-blue-600" />;
      case 'CLASSROOM':
        return <BookOpen className="text-amber-600" />;
      case 'EVENT_HALL':
        return <Building2 className="text-purple-600" />;
      case 'COMPUTER':
        return <Monitor className="text-green-600" />;
      default:
        return <Package />;
    }
  };
  const getTypeColor = (type: ResourceType) => {
    switch (type) {
      case 'LAB':
        return 'bg-blue-400';
      case 'CLASSROOM':
        return 'bg-amber-400';
      case 'EVENT_HALL':
        return 'bg-purple-400';
      case 'COMPUTER':
        return 'bg-green-400';
      default:
        return 'bg-gray-400';
    }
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

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            Resources
          </h1>
          <p className="text-gray-500 mt-1">
            Manage rooms, equipment, and assets.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white p-2 rounded-xl border border-cream-200 shadow-sm">
            <Filter size={18} className="text-gray-400 ml-2" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className="bg-transparent border-none text-sm font-medium text-gray-700 focus:ring-0 cursor-pointer">

              <option value="ALL">All Types</option>
              <option value="LAB">Labs</option>
              <option value="CLASSROOM">Classrooms</option>
              <option value="EVENT_HALL">Halls</option>
              <option value="COMPUTER">Computers</option>
            </select>
          </div>

          {isAdmin &&
          <button
            onClick={handleAdd}
            className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-5 py-2.5 rounded-xl font-medium shadow-sm hover:shadow-md hover:brightness-105 transition-all flex items-center gap-2">

              <Plus size={18} /> Add Resource
            </button>
          }
        </div>
      </div>

      {filteredResources.length === 0 ?
      <EmptyState
        title="No resources found"
        description="Try adjusting your filters or add a new resource."
        actionLabel={isAdmin ? 'Add Resource' : undefined}
        onAction={isAdmin ? handleAdd : undefined} /> :


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource, i) => {
          const nextSlot = getNextAvailableSlot(
            resource.id,
            bookings,
            new Date().toISOString().split('T')[0]
          );
          const bookingCount = bookings.filter(
            (b) => b.resourceId === resource.id
          ).length;
          return (
            <motion.div
              key={resource.id}
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: i * 0.05
              }}
              className="bg-white rounded-2xl p-6 shadow-soft border border-cream-100 hover:shadow-card transition-all group relative overflow-hidden">

                <div
                className={`absolute top-0 left-0 w-1 h-full ${getTypeColor(resource.type)}`} />


                <div className="flex justify-between items-start mb-4 pl-2">
                  <div className="p-3 bg-cream-50 rounded-xl group-hover:bg-amber-50 transition-colors">
                    {getIcon(resource.type)}
                  </div>
                  {isAdmin &&
                <div className="flex gap-1">
                      <button
                    onClick={() => toggleMaintenance(resource.id)}
                    className={`p-2 rounded-lg transition-colors ${resource.status === 'MAINTENANCE' ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'}`}
                    title="Toggle Maintenance">

                        <Wrench size={18} />
                      </button>
                      <button
                    onClick={() => handleEdit(resource)}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">

                        <MoreHorizontal size={18} />
                      </button>
                    </div>
                }
                </div>

                <div className="pl-2">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    {resource.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">
                    {resource.type} • Capacity: {resource.capacity}
                  </p>

                  <div className="flex items-center gap-2 mb-6">
                    <span
                    className={`w-2.5 h-2.5 rounded-full ${resource.status === 'AVAILABLE' ? 'bg-green-500' : 'bg-red-500'}`} />

                    <span className="text-sm font-medium text-gray-700 capitalize">
                      {resource.status === 'AVAILABLE' ?
                    'Available Now' :
                    'Maintenance'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-cream-100">
                    <div className="text-xs text-gray-500">
                      <span className="block font-medium text-gray-900">
                        Next Slot
                      </span>
                      {nextSlot}
                    </div>
                    <div className="text-xs text-gray-500 text-right">
                      <span className="block font-medium text-gray-900">
                        {bookingCount}
                      </span>
                      Bookings
                    </div>
                  </div>
                </div>
              </motion.div>);

        })}
        </div>
      }

      <ResourceModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        resource={editingResource} />

    </motion.div>);

}