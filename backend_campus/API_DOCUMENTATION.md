# Campus Resource Management API Documentation

Base URL: `http://localhost:8000/api`

## Authentication

All endpoints except login and register require authentication using Token Authentication.

Include the token in the Authorization header:
```
Authorization: Token <your-token-here>
```

---

## Authentication Endpoints

### Login
**POST** `/auth/login/`

Request:
```json
{
  "email": "admin@campus.edu",
  "password": "password123"
}
```

Response:
```json
{
  "token": "9944b09199c62bcf9418ad846dd0e4bbdfc6ee4b",
  "user": {
    "id": 1,
    "name": "Admin User",
    "email": "admin@campus.edu",
    "role": "ADMIN",
    "status": "ACTIVE",
    "avatar": "A",
    "created_at": "2023-01-01T00:00:00Z"
  }
}
```

### Register
**POST** `/auth/register/`

Request:
```json
{
  "username": "newuser",
  "email": "newuser@campus.edu",
  "password": "securepass123",
  "password2": "securepass123",
  "first_name": "New",
  "last_name": "User",
  "phone": "1234567890",
  "role": "STUDENT"
}
```

### Logout
**POST** `/auth/logout/`

Requires authentication. Deletes the user's token.

---

## User Endpoints

### List Users
**GET** `/users/`

Response:
```json
[
  {
    "id": 1,
    "name": "Admin User",
    "email": "admin@campus.edu",
    "phone": null,
    "role": "ADMIN",
    "status": "ACTIVE",
    "avatar": "A",
    "created_at": "2023-01-01T00:00:00Z"
  }
]
```

### Get User
**GET** `/users/{id}/`

### Update User
**PUT/PATCH** `/users/{id}/`

### Toggle User Status
**POST** `/users/{id}/toggle_status/`

Toggles between ACTIVE and INACTIVE status.

---

## Resource Endpoints

### List Resources
**GET** `/resources/`

Response:
```json
[
  {
    "id": 1,
    "name": "Computer Lab A",
    "type": "LAB",
    "capacity": 30,
    "status": "AVAILABLE",
    "features": [],
    "created_at": "2023-01-01T00:00:00Z"
  }
]
```

### Create Resource
**POST** `/resources/`

Request:
```json
{
  "name": "New Lab",
  "type": "LAB",
  "capacity": 25,
  "status": "AVAILABLE",
  "features": ["Projector", "Whiteboard"]
}
```

### Get Resource
**GET** `/resources/{id}/`

### Update Resource
**PUT/PATCH** `/resources/{id}/`

### Delete Resource
**DELETE** `/resources/{id}/`

### Toggle Maintenance
**POST** `/resources/{id}/toggle_maintenance/`

Toggles between AVAILABLE and MAINTENANCE status.

---

## Booking Endpoints

### List Bookings
**GET** `/bookings/`

Query Parameters:
- `status` - Filter by status (PENDING, APPROVED, REJECTED)
- `resource_id` - Filter by resource
- `date` - Filter by date (YYYY-MM-DD)

Response:
```json
[
  {
    "id": 1,
    "user_id": 2,
    "user_name": "Sarah Smith",
    "resource_id": 1,
    "resource_name": "Computer Lab A",
    "resource_type": "LAB",
    "booking_date": "2026-02-17",
    "start_time": "09:00:00",
    "end_time": "11:00:00",
    "priority_level": "HIGH",
    "status": "APPROVED",
    "purpose": "CS101 Final Exam",
    "created_at": "2023-10-01T10:00:00Z"
  }
]
```

### Create Booking
**POST** `/bookings/`

Request:
```json
{
  "resource": 1,
  "booking_date": "2026-02-20",
  "start_time": "10:00",
  "end_time": "12:00",
  "purpose": "Team Meeting"
}
```

Response:
```json
{
  "booking": {
    "id": 7,
    "user_id": 1,
    "user_name": "Admin User",
    "resource_id": 1,
    "resource_name": "Computer Lab A",
    "resource_type": "LAB",
    "booking_date": "2026-02-20",
    "start_time": "10:00:00",
    "end_time": "12:00:00",
    "priority_level": "HIGH",
    "status": "APPROVED",
    "purpose": "Team Meeting",
    "created_at": "2026-02-17T10:30:00Z"
  },
  "message": "Booking confirmed!"
}
```

### Get Booking
**GET** `/bookings/{id}/`

### Delete Booking (Cancel)
**DELETE** `/bookings/{id}/`

### Approve Booking
**POST** `/bookings/{id}/approve/`

Admin/Staff only. Changes status to APPROVED.

### Reject Booking
**POST** `/bookings/{id}/reject/`

Admin/Staff only. Changes status to REJECTED.

### Get Pending Bookings
**GET** `/bookings/pending/`

Returns all bookings with PENDING status.

### Get My Bookings
**GET** `/bookings/my_bookings/`

Returns bookings for the authenticated user.

### Get Statistics
**GET** `/bookings/stats/`

Response:
```json
{
  "totalUsers": 8,
  "totalBookings": 6,
  "pendingCount": 1,
  "activeResources": 7
}
```

---

## Business Rules

### Priority System
- **STAFF/ADMIN**: HIGH priority, bookings auto-approved
- **STUDENT**: NORMAL priority, bookings require admin approval

### Conflict Resolution
1. System checks for time overlaps on the same resource and date
2. If HIGH priority booking conflicts with NORMAL priority:
   - HIGH priority booking is created
   - NORMAL priority booking is automatically REJECTED
3. If same priority levels conflict:
   - Booking is rejected with conflict message
4. Resources under MAINTENANCE cannot be booked

### Booking Status Flow
- **STUDENT**: Creates booking → PENDING → Admin approves/rejects
- **STAFF/ADMIN**: Creates booking → APPROVED (if no conflict)

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Resource is under maintenance"
}
```

### 401 Unauthorized
```json
{
  "detail": "Authentication credentials were not provided."
}
```

### 403 Forbidden
```json
{
  "error": "Only admins and staff can approve bookings"
}
```

### 404 Not Found
```json
{
  "detail": "Not found."
}
```
