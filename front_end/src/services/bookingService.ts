import {
  CampusBooking,
  CampusUser,
  ConflictResult,
  PriorityLevel,
  BookingStatus } from
'../types';

/**
 * Determines the priority level based on user role.
 * STAFF/ADMIN -> HIGH
 * STUDENT -> NORMAL
 */
export const getPriorityLevel = (role: CampusUser['role']): PriorityLevel => {
  return role === 'STAFF' || role === 'ADMIN' ? 'HIGH' : 'NORMAL';
};

/**
 * Determines the initial booking status based on user role.
 * STAFF/ADMIN -> APPROVED (if no conflict)
 * STUDENT -> PENDING (requires admin approval)
 */
export const getInitialStatus = (role: CampusUser['role']): BookingStatus => {
  return role === 'STAFF' || role === 'ADMIN' ? 'APPROVED' : 'PENDING';
};

/**
 * Checks for conflicts between a new booking request and existing bookings.
 *
 * LOGIC:
 * 1. Filter existing bookings for the same resource on the same date.
 * 2. Check for time overlap: (StartA < EndB) and (EndA > StartB).
 * 3. If overlap exists:
 *    - If new booking is HIGH priority and existing is NORMAL priority -> Override allowed.
 *    - Otherwise -> Conflict exists, no override.
 */
export const checkConflict = (
newBooking: Partial<CampusBooking>,
existingBookings: CampusBooking[])
: ConflictResult => {
  // Filter for relevant bookings (same resource, same date, not rejected/cancelled)
  const relevantBookings = existingBookings.filter(
    (b) =>
    b.resourceId === newBooking.resourceId &&
    b.bookingDate === newBooking.bookingDate &&
    b.status !== 'REJECTED' &&
    b.id !== newBooking.id // Exclude self if updating
  );

  for (const existing of relevantBookings) {
    // Check time overlap
    // Note: Times are strings "HH:mm", lexicographical comparison works for 24h format
    const overlap =
    newBooking.startTime! < existing.endTime &&
    newBooking.endTime! > existing.startTime;

    if (overlap) {
      // Conflict detected! Check priority rules.
      const canOverride =
      newBooking.priorityLevel === 'HIGH' &&
      existing.priorityLevel === 'NORMAL';

      return {
        hasConflict: true,
        conflictingBooking: existing,
        canOverride,
        message: canOverride ?
        `Conflict with ${existing.userName} (${existing.startTime}-${existing.endTime}). Your HIGH priority allows you to override.` :
        `Conflict with ${existing.userName} (${existing.startTime}-${existing.endTime}). Please choose another time.`
      };
    }
  }

  return {
    hasConflict: false,
    canOverride: false,
    message: 'Slot available.'
  };
};

/**
 * Simulates sending an email notification.
 */
export const simulateEmailNotification = (
type:
'BOOKING_CREATED' |
'BOOKING_APPROVED' |
'BOOKING_REJECTED' |
'BOOKING_OVERRIDDEN',
booking: CampusBooking,
recipientEmail: string) =>
{
  console.log(`[EMAIL SIMULATION] To: ${recipientEmail}`);
  console.log(`[EMAIL SIMULATION] Subject: CampusSpace Notification - ${type}`);
  console.log(
    `[EMAIL SIMULATION] Body: Your booking for ${booking.resourceName} on ${booking.bookingDate} has been updated. Status: ${booking.status}`
  );
  console.log('------------------------------------------------');
};

/**
 * Finds the next available 1-hour slot for a resource given a date.
 * Simple heuristic: checks hourly slots from 08:00 to 18:00.
 */
export const getNextAvailableSlot = (
resourceId: string,
bookings: CampusBooking[],
date: string)
: string => {
  const startHour = 8;
  const endHour = 18;

  // Filter bookings for this resource and date
  const dayBookings = bookings.filter(
    (b) =>
    b.resourceId === resourceId &&
    b.bookingDate === date &&
    b.status !== 'REJECTED'
  );

  for (let hour = startHour; hour < endHour; hour++) {
    const currentSlotStart = `${hour.toString().padStart(2, '0')}:00`;
    const currentSlotEnd = `${(hour + 1).toString().padStart(2, '0')}:00`;

    const isBlocked = dayBookings.some(
      (b) => currentSlotStart < b.endTime && currentSlotEnd > b.startTime
    );

    if (!isBlocked) {
      return currentSlotStart;
    }
  }

  return 'None today';
};