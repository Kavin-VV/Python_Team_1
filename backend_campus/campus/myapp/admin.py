from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CampusUser, CampusResource, CampusBooking


@admin.register(CampusUser)
class CampusUserAdmin(UserAdmin):
    list_display = ['username', 'email', 'first_name', 'last_name', 'role', 'status']
    list_filter = ['role', 'status', 'is_staff']
    fieldsets = UserAdmin.fieldsets + (
        ('Campus Info', {'fields': ('role', 'status', 'phone', 'avatar')}),
    )
    add_fieldsets = UserAdmin.add_fieldsets + (
        ('Campus Info', {'fields': ('role', 'status', 'phone')}),
    )


@admin.register(CampusResource)
class CampusResourceAdmin(admin.ModelAdmin):
    list_display = ['name', 'type', 'capacity', 'status', 'created_at']
    list_filter = ['type', 'status']
    search_fields = ['name']


@admin.register(CampusBooking)
class CampusBookingAdmin(admin.ModelAdmin):
    list_display = ['user', 'resource', 'booking_date', 'start_time', 'end_time', 'status', 'priority_level']
    list_filter = ['status', 'priority_level', 'booking_date']
    search_fields = ['user__username', 'resource__name']
    date_hierarchy = 'booking_date'
