from django.db import models
from django.contrib.auth.models import AbstractUser
from django.core.validators import MinValueValidator

class CampusUser(AbstractUser):
    """Extended User model for campus management"""
    USER_ROLES = [
        ('STUDENT', 'Student'),
        ('STAFF', 'Staff'),
        ('ADMIN', 'Admin'),
    ]
    USER_STATUS = [
        ('ACTIVE', 'Active'),
        ('INACTIVE', 'Inactive'),
    ]
    
    role = models.CharField(max_length=10, choices=USER_ROLES, default='STUDENT')
    status = models.CharField(max_length=10, choices=USER_STATUS, default='ACTIVE')
    phone = models.CharField(max_length=20, blank=True, null=True)
    avatar = models.CharField(max_length=5, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'campus_users'
    
    def __str__(self):
        return f"{self.get_full_name()} ({self.role})"


class CampusResource(models.Model):
    """Model for campus resources (labs, classrooms, etc.)"""
    RESOURCE_TYPES = [
        ('LAB', 'Lab'),
        ('CLASSROOM', 'Classroom'),
        ('EVENT_HALL', 'Event Hall'),
        ('COMPUTER', 'Computer'),
    ]
    RESOURCE_STATUS = [
        ('AVAILABLE', 'Available'),
        ('MAINTENANCE', 'Maintenance'),
    ]
    
    name = models.CharField(max_length=200)
    type = models.CharField(max_length=20, choices=RESOURCE_TYPES)
    capacity = models.IntegerField(validators=[MinValueValidator(1)])
    status = models.CharField(max_length=20, choices=RESOURCE_STATUS, default='AVAILABLE')
    features = models.JSONField(default=list, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'campus_resources'
        ordering = ['name']
    
    def __str__(self):
        return f"{self.name} ({self.type})"


class CampusBooking(models.Model):
    """Model for resource bookings"""
    PRIORITY_LEVELS = [
        ('HIGH', 'High'),
        ('NORMAL', 'Normal'),
    ]
    BOOKING_STATUS = [
        ('PENDING', 'Pending'),
        ('APPROVED', 'Approved'),
        ('REJECTED', 'Rejected'),
    ]
    
    user = models.ForeignKey(CampusUser, on_delete=models.CASCADE, related_name='bookings')
    resource = models.ForeignKey(CampusResource, on_delete=models.CASCADE, related_name='bookings')
    booking_date = models.DateField()
    start_time = models.TimeField()
    end_time = models.TimeField()
    priority_level = models.CharField(max_length=10, choices=PRIORITY_LEVELS, default='NORMAL')
    status = models.CharField(max_length=10, choices=BOOKING_STATUS, default='PENDING')
    purpose = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'campus_bookings'
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.get_full_name()} - {self.resource.name} on {self.booking_date}"
