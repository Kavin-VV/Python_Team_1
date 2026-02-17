export type UserRole = 'STUDENT' | 'STAFF' | 'ADMIN';
export type UserStatus = 'ACTIVE' | 'INACTIVE';
export type ResourceType = 'LAB' | 'CLASSROOM' | 'EVENT_HALL' | 'COMPUTER';
export type ResourceStatus = 'AVAILABLE' | 'MAINTENANCE';
export type BookingStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type PriorityLevel = 'HIGH' | 'NORMAL';

export interface CampusUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  password?: string; // In a real app, this would be hashed. Here just for mock auth.
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  avatar?: string; // Optional for UI display
}

export interface CampusResource {
  id: string;
  name: string;
  type: ResourceType;
  capacity: number;
  status: ResourceStatus;
  createdAt: string;
  features?: string[]; // Optional list of features (e.g., "Projector", "Whiteboard")
}

export interface CampusBooking {
  id: string;
  userId: string;
  userName: string; // Denormalized for easier display
  resourceId: string;
  resourceName: string; // Denormalized
  resourceType: ResourceType; // Denormalized for charts
  bookingDate: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  priorityLevel: PriorityLevel;
  status: BookingStatus;
  createdAt: string;
  purpose?: string; // Optional description
}

export interface Stat {
  label: string;
  value: string | number;
  trend?: string;
  trendDirection?: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
  color?: string;
}

export interface ConflictResult {
  hasConflict: boolean;
  conflictingBooking?: CampusBooking;
  canOverride: boolean;
  message?: string;
}