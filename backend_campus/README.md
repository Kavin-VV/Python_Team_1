# Campus Resource Management Backend

Django REST API backend for the Campus Resource Management System.

## Features

- User authentication with role-based access (Student, Staff, Admin)
- Resource management (Labs, Classrooms, Event Halls, Computers)
- Booking system with conflict detection and priority-based override
- Admin approval workflow for student bookings
- RESTful API endpoints

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend_campus
pip install -r requirements.txt
```

### 2. Run Migrations

```bash
cd campus
python manage.py makemigrations
python manage.py migrate
```

### 3. Populate Initial Data

```bash
python manage.py populate_data
```

This creates:
- 8 users (admins, staff, students)
- 8 resources (labs, classrooms, halls, computers)
- 6 sample bookings

### 4. Create Superuser (Optional)

```bash
python manage.py createsuperuser
```

### 5. Run Development Server

```bash
python manage.py runserver
```

The API will be available at `http://localhost:8000/api/`

## API Endpoints

### Authentication
- `POST /api/auth/login/` - Login
- `POST /api/auth/register/` - Register new user
- `POST /api/auth/logout/` - Logout

### Users
- `GET /api/users/` - List all users
- `GET /api/users/{id}/` - Get user details
- `POST /api/users/{id}/toggle_status/` - Toggle user active/inactive

### Resources
- `GET /api/resources/` - List all resources
- `POST /api/resources/` - Create resource
- `GET /api/resources/{id}/` - Get resource details
- `PUT /api/resources/{id}/` - Update resource
- `DELETE /api/resources/{id}/` - Delete resource
- `POST /api/resources/{id}/toggle_maintenance/` - Toggle maintenance status

### Bookings
- `GET /api/bookings/` - List bookings (filtered by role)
- `POST /api/bookings/` - Create booking
- `GET /api/bookings/{id}/` - Get booking details
- `DELETE /api/bookings/{id}/` - Cancel booking
- `POST /api/bookings/{id}/approve/` - Approve booking (Admin/Staff only)
- `POST /api/bookings/{id}/reject/` - Reject booking (Admin/Staff only)
- `GET /api/bookings/pending/` - Get pending bookings
- `GET /api/bookings/my_bookings/` - Get current user's bookings
- `GET /api/bookings/stats/` - Get dashboard statistics

## Default Users

| Email | Password | Role |
|-------|----------|------|
| admin@campus.edu | password123 | Admin |
| sarah.smith@campus.edu | password123 | Staff |
| john.doe@campus.edu | password123 | Staff |
| alice@student.campus.edu | password123 | Student |
| bob@student.campus.edu | password123 | Student |

## Business Logic

### Priority System
- Staff/Admin: HIGH priority, auto-approved
- Students: NORMAL priority, requires approval

### Conflict Resolution
- HIGH priority bookings can override NORMAL priority bookings
- Same priority bookings cannot override each other
- Resources under maintenance cannot be booked

## Admin Panel

Access the Django admin at `http://localhost:8000/admin/`
