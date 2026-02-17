import React, { useMemo, useState, createContext, useContext } from 'react';
import {
  CampusUser,
  CampusResource,
  CampusBooking,
  ResourceType,
  BookingStatus } from
'../types';
import {
  initialUsers,
  initialResources,
  initialBookings } from
'../services/mockData';
import {
  checkConflict,
  getPriorityLevel,
  getInitialStatus,
  simulateEmailNotification } from
'../services/bookingService';
import { useAuth } from './AuthContext';
interface DataContextType {
  users: CampusUser[];
  resources: CampusResource[];
  bookings: CampusBooking[];
  // Resource CRUD
  addResource: (resource: Omit<CampusResource, 'id' | 'createdAt'>) => void;
  updateResource: (id: string, updates: Partial<CampusResource>) => void;
  deleteResource: (id: string) => void;
  toggleMaintenance: (id: string) => void;
  // Booking CRUD
  createBooking: (
  booking: Omit<
    CampusBooking,
    'id' |
    'createdAt' |
    'status' |
    'priorityLevel' |
    'userName' |
    'resourceName' |
    'resourceType'>)

  => Promise<{
    success: boolean;
    message: string;
  }>;
  cancelBooking: (id: string) => void;
  // Admin Actions
  approveBooking: (id: string) => void;
  rejectBooking: (id: string) => void;
  toggleUserStatus: (id: string) => void;
  // Computed
  pendingBookings: CampusBooking[];
  getUserBookings: (userId: string) => CampusBooking[];
  getResourceBookings: (resourceId: string) => CampusBooking[];
  stats: {
    totalUsers: number;
    totalBookings: number;
    pendingCount: number;
    activeResources: number;
  };
}
const DataContext = createContext<DataContextType | undefined>(undefined);
export function DataProvider({ children }: {children: ReactNode;}) {
  const { currentUser } = useAuth();
  const [users, setUsers] = useState<CampusUser[]>(initialUsers);
  const [resources, setResources] = useState<CampusResource[]>(initialResources);
  const [bookings, setBookings] = useState<CampusBooking[]>(initialBookings);
  // --- Resource Actions ---
  const addResource = (
  resourceData: Omit<CampusResource, 'id' | 'createdAt'>) =>
  {
    const newResource: CampusResource = {
      ...resourceData,
      id: `r${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setResources((prev) => [...prev, newResource]);
  };
  const updateResource = (id: string, updates: Partial<CampusResource>) => {
    setResources((prev) =>
    prev.map((r) =>
    r.id === id ?
    {
      ...r,
      ...updates
    } :
    r
    )
    );
  };
  const deleteResource = (id: string) => {
    setResources((prev) => prev.filter((r) => r.id !== id));
  };
  const toggleMaintenance = (id: string) => {
    setResources((prev) =>
    prev.map((r) => {
      if (r.id === id) {
        return {
          ...r,
          status: r.status === 'MAINTENANCE' ? 'AVAILABLE' : 'MAINTENANCE'
        };
      }
      return r;
    })
    );
  };
  // --- Booking Actions ---
  const createBooking = async (
  bookingData: Omit<
    CampusBooking,
    'id' |
    'createdAt' |
    'status' |
    'priorityLevel' |
    'userName' |
    'resourceName' |
    'resourceType'>)

  : Promise<{
    success: boolean;
    message: string;
  }> => {
    if (!currentUser)
    return {
      success: false,
      message: 'Not authenticated'
    };
    const resource = resources.find((r) => r.id === bookingData.resourceId);
    if (!resource)
    return {
      success: false,
      message: 'Resource not found'
    };
    if (resource.status === 'MAINTENANCE') {
      return {
        success: false,
        message: 'Resource is under maintenance'
      };
    }
    const priorityLevel = getPriorityLevel(currentUser.role);
    const initialStatus = getInitialStatus(currentUser.role);
    const newBookingTemp: Partial<CampusBooking> = {
      ...bookingData,
      priorityLevel
    };
    const conflict = checkConflict(newBookingTemp, bookings);
    if (conflict.hasConflict) {
      if (conflict.canOverride && conflict.conflictingBooking) {
        // Handle Override Logic
        // 1. Mark conflicting booking as REJECTED
        const conflictedId = conflict.conflictingBooking.id;
        setBookings((prev) =>
        prev.map((b) =>
        b.id === conflictedId ?
        {
          ...b,
          status: 'REJECTED'
        } :
        b
        )
        );
        // Notify the user who got bumped
        const bumpedUser = users.find(
          (u) => u.id === conflict.conflictingBooking!.userId
        );
        if (bumpedUser) {
          simulateEmailNotification(
            'BOOKING_OVERRIDDEN',
            conflict.conflictingBooking,
            bumpedUser.email
          );
        }
      } else {
        return {
          success: false,
          message: conflict.message || 'Conflict detected'
        };
      }
    }
    const newBooking: CampusBooking = {
      ...bookingData,
      id: `b${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      resourceName: resource.name,
      resourceType: resource.type,
      priorityLevel,
      status: initialStatus,
      createdAt: new Date().toISOString()
    };
    setBookings((prev) => [...prev, newBooking]);
    simulateEmailNotification('BOOKING_CREATED', newBooking, currentUser.email);
    return {
      success: true,
      message:
      initialStatus === 'APPROVED' ?
      'Booking confirmed!' :
      'Booking request sent for approval.'
    };
  };
  const cancelBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };
  // --- Admin Actions ---
  const approveBooking = (id: string) => {
    setBookings((prev) =>
    prev.map((b) => {
      if (b.id === id) {
        const updated = {
          ...b,
          status: 'APPROVED' as BookingStatus
        };
        // Notify user
        const user = users.find((u) => u.id === b.userId);
        if (user)
        simulateEmailNotification('BOOKING_APPROVED', updated, user.email);
        return updated;
      }
      return b;
    })
    );
  };
  const rejectBooking = (id: string) => {
    setBookings((prev) =>
    prev.map((b) => {
      if (b.id === id) {
        const updated = {
          ...b,
          status: 'REJECTED' as BookingStatus
        };
        // Notify user
        const user = users.find((u) => u.id === b.userId);
        if (user)
        simulateEmailNotification('BOOKING_REJECTED', updated, user.email);
        return updated;
      }
      return b;
    })
    );
  };
  const toggleUserStatus = (id: string) => {
    setUsers((prev) =>
    prev.map((u) =>
    u.id === id ?
    {
      ...u,
      status: u.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'
    } :
    u
    )
    );
  };
  // --- Computed Data ---
  const pendingBookings = useMemo(
    () => bookings.filter((b) => b.status === 'PENDING'),
    [bookings]
  );
  const getUserBookings = (userId: string) =>
  bookings.filter((b) => b.userId === userId);
  const getResourceBookings = (resourceId: string) =>
  bookings.filter((b) => b.resourceId === resourceId);
  const stats = useMemo(
    () => ({
      totalUsers: users.length,
      totalBookings: bookings.length,
      pendingCount: pendingBookings.length,
      activeResources: resources.filter((r) => r.status === 'AVAILABLE').length
    }),
    [users, bookings, resources, pendingBookings]
  );
  return (
    <DataContext.Provider
      value={{
        users,
        resources,
        bookings,
        addResource,
        updateResource,
        deleteResource,
        toggleMaintenance,
        createBooking,
        cancelBooking,
        approveBooking,
        rejectBooking,
        toggleUserStatus,
        pendingBookings,
        getUserBookings,
        getResourceBookings,
        stats
      }}>

      {children}
    </DataContext.Provider>);

}
export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}