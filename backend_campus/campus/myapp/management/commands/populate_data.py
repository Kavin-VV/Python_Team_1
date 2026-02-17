from django.core.management.base import BaseCommand
from django.utils import timezone
from datetime import date, timedelta
from myapp.models import CampusUser, CampusResource, CampusBooking


class Command(BaseCommand):
    help = 'Populate database with initial data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Populating database...')
        
        # Create Users
        users_data = [
            {'username': 'admin', 'email': 'admin@campus.edu', 'first_name': 'Admin', 'last_name': 'User', 'role': 'ADMIN'},
            {'username': 'sarah.smith', 'email': 'sarah.smith@campus.edu', 'first_name': 'Sarah', 'last_name': 'Smith', 'role': 'STAFF'},
            {'username': 'john.doe', 'email': 'john.doe@campus.edu', 'first_name': 'John', 'last_name': 'Doe', 'role': 'STAFF'},
            {'username': 'alice', 'email': 'alice@student.campus.edu', 'first_name': 'Alice', 'last_name': 'Student', 'role': 'STUDENT'},
            {'username': 'bob', 'email': 'bob@student.campus.edu', 'first_name': 'Bob', 'last_name': 'Student', 'role': 'STUDENT'},
            {'username': 'charlie', 'email': 'charlie@student.campus.edu', 'first_name': 'Charlie', 'last_name': 'Student', 'role': 'STUDENT', 'status': 'INACTIVE'},
            {'username': 'emily', 'email': 'emily@campus.edu', 'first_name': 'Emily', 'last_name': 'Staff', 'role': 'STAFF'},
            {'username': 'david', 'email': 'david@campus.edu', 'first_name': 'David', 'last_name': 'Admin', 'role': 'ADMIN'},
        ]
        
        users = {}
        for user_data in users_data:
            status = user_data.pop('status', 'ACTIVE')
            user, created = CampusUser.objects.get_or_create(
                username=user_data['username'],
                defaults={
                    **user_data,
                    'status': status,
                    'avatar': user_data['first_name'][0].upper()
                }
            )
            if created:
                user.set_password('password123')
                user.save()
                self.stdout.write(f'Created user: {user.username}')
            users[user_data['username']] = user
        
        # Create Resources
        resources_data = [
            {'name': 'Computer Lab A', 'type': 'LAB', 'capacity': 30, 'status': 'AVAILABLE'},
            {'name': 'Advanced Robotics Lab', 'type': 'LAB', 'capacity': 15, 'status': 'MAINTENANCE'},
            {'name': 'Lecture Hall 101', 'type': 'CLASSROOM', 'capacity': 150, 'status': 'AVAILABLE'},
            {'name': 'Seminar Room B', 'type': 'CLASSROOM', 'capacity': 40, 'status': 'AVAILABLE'},
            {'name': 'Main Auditorium', 'type': 'EVENT_HALL', 'capacity': 500, 'status': 'AVAILABLE'},
            {'name': 'Student Center Hall', 'type': 'EVENT_HALL', 'capacity': 200, 'status': 'AVAILABLE'},
            {'name': 'High-Perf Computer 1', 'type': 'COMPUTER', 'capacity': 1, 'status': 'AVAILABLE'},
            {'name': 'High-Perf Computer 2', 'type': 'COMPUTER', 'capacity': 1, 'status': 'AVAILABLE'},
        ]
        
        resources = {}
        for res_data in resources_data:
            resource, created = CampusResource.objects.get_or_create(
                name=res_data['name'],
                defaults=res_data
            )
            if created:
                self.stdout.write(f'Created resource: {resource.name}')
            resources[res_data['name']] = resource
        
        # Create Bookings
        today = date.today()
        tomorrow = today + timedelta(days=1)
        
        bookings_data = [
            {
                'user': users['sarah.smith'],
                'resource': resources['Computer Lab A'],
                'booking_date': today,
                'start_time': '09:00',
                'end_time': '11:00',
                'priority_level': 'HIGH',
                'status': 'APPROVED',
                'purpose': 'CS101 Final Exam'
            },
            {
                'user': users['alice'],
                'resource': resources['Lecture Hall 101'],
                'booking_date': today,
                'start_time': '13:00',
                'end_time': '14:00',
                'priority_level': 'NORMAL',
                'status': 'PENDING',
                'purpose': 'Study Group'
            },
            {
                'user': users['john.doe'],
                'resource': resources['Main Auditorium'],
                'booking_date': tomorrow,
                'start_time': '10:00',
                'end_time': '12:00',
                'priority_level': 'HIGH',
                'status': 'APPROVED',
                'purpose': 'Guest Lecture Series'
            },
            {
                'user': users['bob'],
                'resource': resources['High-Perf Computer 1'],
                'booking_date': today,
                'start_time': '15:00',
                'end_time': '17:00',
                'priority_level': 'NORMAL',
                'status': 'APPROVED',
                'purpose': 'Rendering Project'
            },
            {
                'user': users['alice'],
                'resource': resources['Seminar Room B'],
                'booking_date': tomorrow,
                'start_time': '09:00',
                'end_time': '10:00',
                'priority_level': 'NORMAL',
                'status': 'REJECTED',
                'purpose': 'Club Meeting'
            },
            {
                'user': users['sarah.smith'],
                'resource': resources['Lecture Hall 101'],
                'booking_date': today,
                'start_time': '14:00',
                'end_time': '16:00',
                'priority_level': 'HIGH',
                'status': 'APPROVED',
                'purpose': 'Faculty Meeting'
            },
        ]
        
        for booking_data in bookings_data:
            booking, created = CampusBooking.objects.get_or_create(
                user=booking_data['user'],
                resource=booking_data['resource'],
                booking_date=booking_data['booking_date'],
                start_time=booking_data['start_time'],
                defaults=booking_data
            )
            if created:
                self.stdout.write(f'Created booking: {booking}')
        
        self.stdout.write(self.style.SUCCESS('Database populated successfully!'))
