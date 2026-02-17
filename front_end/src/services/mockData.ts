import { CampusUser, CampusResource, CampusBooking } from '../types';

export const initialUsers: CampusUser[] = [
{
  id: 'u1',
  name: 'Admin User',
  email: 'admin@campus.edu',
  password: 'password123',
  role: 'ADMIN',
  status: 'ACTIVE',
  createdAt: '2023-01-01T00:00:00Z',
  avatar: 'A'
},
{
  id: 'u2',
  name: 'Dr. Sarah Smith',
  email: 'sarah.smith@campus.edu',
  password: 'password123',
  role: 'STAFF',
  status: 'ACTIVE',
  createdAt: '2023-01-15T00:00:00Z',
  avatar: 'S'
},
{
  id: 'u3',
  name: 'Prof. John Doe',
  email: 'john.doe@campus.edu',
  password: 'password123',
  role: 'STAFF',
  status: 'ACTIVE',
  createdAt: '2023-02-01T00:00:00Z',
  avatar: 'J'
},
{
  id: 'u4',
  name: 'Alice Student',
  email: 'alice@student.campus.edu',
  password: 'password123',
  role: 'STUDENT',
  status: 'ACTIVE',
  createdAt: '2023-08-20T00:00:00Z',
  avatar: 'A'
},
{
  id: 'u5',
  name: 'Bob Student',
  email: 'bob@student.campus.edu',
  password: 'password123',
  role: 'STUDENT',
  status: 'ACTIVE',
  createdAt: '2023-08-21T00:00:00Z',
  avatar: 'B'
},
{
  id: 'u6',
  name: 'Charlie Student',
  email: 'charlie@student.campus.edu',
  password: 'password123',
  role: 'STUDENT',
  status: 'INACTIVE',
  createdAt: '2023-08-22T00:00:00Z',
  avatar: 'C'
},
{
  id: 'u7',
  name: 'Emily Staff',
  email: 'emily@campus.edu',
  password: 'password123',
  role: 'STAFF',
  status: 'ACTIVE',
  createdAt: '2023-03-10T00:00:00Z',
  avatar: 'E'
},
{
  id: 'u8',
  name: 'David Admin',
  email: 'david@campus.edu',
  password: 'password123',
  role: 'ADMIN',
  status: 'ACTIVE',
  createdAt: '2023-01-05T00:00:00Z',
  avatar: 'D'
}];


export const initialResources: CampusResource[] = [
{
  id: 'r1',
  name: 'Computer Lab A',
  type: 'LAB',
  capacity: 30,
  status: 'AVAILABLE',
  createdAt: '2023-01-01T00:00:00Z'
},
{
  id: 'r2',
  name: 'Advanced Robotics Lab',
  type: 'LAB',
  capacity: 15,
  status: 'MAINTENANCE',
  createdAt: '2023-01-01T00:00:00Z'
},
{
  id: 'r3',
  name: 'Lecture Hall 101',
  type: 'CLASSROOM',
  capacity: 150,
  status: 'AVAILABLE',
  createdAt: '2023-01-01T00:00:00Z'
},
{
  id: 'r4',
  name: 'Seminar Room B',
  type: 'CLASSROOM',
  capacity: 40,
  status: 'AVAILABLE',
  createdAt: '2023-01-01T00:00:00Z'
},
{
  id: 'r5',
  name: 'Main Auditorium',
  type: 'EVENT_HALL',
  capacity: 500,
  status: 'AVAILABLE',
  createdAt: '2023-01-01T00:00:00Z'
},
{
  id: 'r6',
  name: 'Student Center Hall',
  type: 'EVENT_HALL',
  capacity: 200,
  status: 'AVAILABLE',
  createdAt: '2023-01-01T00:00:00Z'
},
{
  id: 'r7',
  name: 'High-Perf Computer 1',
  type: 'COMPUTER',
  capacity: 1,
  status: 'AVAILABLE',
  createdAt: '2023-01-01T00:00:00Z'
},
{
  id: 'r8',
  name: 'High-Perf Computer 2',
  type: 'COMPUTER',
  capacity: 1,
  status: 'AVAILABLE',
  createdAt: '2023-01-01T00:00:00Z'
}];


const today = new Date().toISOString().split('T')[0];
const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

export const initialBookings: CampusBooking[] = [
{
  id: 'b1',
  userId: 'u2',
  userName: 'Dr. Sarah Smith',
  resourceId: 'r1',
  resourceName: 'Computer Lab A',
  resourceType: 'LAB',
  bookingDate: today,
  startTime: '09:00',
  endTime: '11:00',
  priorityLevel: 'HIGH',
  status: 'APPROVED',
  createdAt: '2023-10-01T10:00:00Z',
  purpose: 'CS101 Final Exam'
},
{
  id: 'b2',
  userId: 'u4',
  userName: 'Alice Student',
  resourceId: 'r3',
  resourceName: 'Lecture Hall 101',
  resourceType: 'CLASSROOM',
  bookingDate: today,
  startTime: '13:00',
  endTime: '14:00',
  priorityLevel: 'NORMAL',
  status: 'PENDING',
  createdAt: '2023-10-02T09:30:00Z',
  purpose: 'Study Group'
},
{
  id: 'b3',
  userId: 'u3',
  userName: 'Prof. John Doe',
  resourceId: 'r5',
  resourceName: 'Main Auditorium',
  resourceType: 'EVENT_HALL',
  bookingDate: tomorrow,
  startTime: '10:00',
  endTime: '12:00',
  priorityLevel: 'HIGH',
  status: 'APPROVED',
  createdAt: '2023-10-03T14:00:00Z',
  purpose: 'Guest Lecture Series'
},
{
  id: 'b4',
  userId: 'u5',
  userName: 'Bob Student',
  resourceId: 'r7',
  resourceName: 'High-Perf Computer 1',
  resourceType: 'COMPUTER',
  bookingDate: today,
  startTime: '15:00',
  endTime: '17:00',
  priorityLevel: 'NORMAL',
  status: 'APPROVED',
  createdAt: '2023-10-04T11:00:00Z',
  purpose: 'Rendering Project'
},
{
  id: 'b5',
  userId: 'u4',
  userName: 'Alice Student',
  resourceId: 'r4',
  resourceName: 'Seminar Room B',
  resourceType: 'CLASSROOM',
  bookingDate: tomorrow,
  startTime: '09:00',
  endTime: '10:00',
  priorityLevel: 'NORMAL',
  status: 'REJECTED',
  createdAt: '2023-10-05T08:00:00Z',
  purpose: 'Club Meeting'
},
{
  id: 'b6',
  userId: 'u2',
  userName: 'Dr. Sarah Smith',
  resourceId: 'r3',
  resourceName: 'Lecture Hall 101',
  resourceType: 'CLASSROOM',
  bookingDate: today,
  startTime: '14:00',
  endTime: '16:00',
  priorityLevel: 'HIGH',
  status: 'APPROVED',
  createdAt: '2023-10-06T12:00:00Z',
  purpose: 'Faculty Meeting'
}];