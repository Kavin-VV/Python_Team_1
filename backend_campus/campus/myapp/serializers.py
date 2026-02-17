from rest_framework import serializers
from django.contrib.auth.password_validation import validate_password
from .models import CampusUser, CampusResource, CampusBooking


class CampusUserSerializer(serializers.ModelSerializer):
    """Serializer for CampusUser model"""
    name = serializers.SerializerMethodField()
    
    class Meta:
        model = CampusUser
        fields = ['id', 'name', 'email', 'phone', 'role', 'status', 'avatar', 'created_at']
        read_only_fields = ['id', 'created_at']
    
    def get_name(self, obj):
        return obj.get_full_name() or obj.username


class UserRegistrationSerializer(serializers.ModelSerializer):
    """Serializer for user registration"""
    password = serializers.CharField(write_only=True, required=True, validators=[validate_password])
    password2 = serializers.CharField(write_only=True, required=True)
    first_name = serializers.CharField(required=True)
    last_name = serializers.CharField(required=True)
    
    class Meta:
        model = CampusUser
        fields = ['username', 'email', 'password', 'password2', 'first_name', 'last_name', 'phone', 'role']
    
    def validate(self, attrs):
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({"password": "Password fields didn't match."})
        return attrs
    
    def create(self, validated_data):
        validated_data.pop('password2')
        user = CampusUser.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            first_name=validated_data['first_name'],
            last_name=validated_data['last_name'],
            phone=validated_data.get('phone', ''),
            role=validated_data.get('role', 'STUDENT'),
            avatar=validated_data['first_name'][0].upper() if validated_data.get('first_name') else 'U'
        )
        user.set_password(validated_data['password'])
        user.save()
        return user


class CampusResourceSerializer(serializers.ModelSerializer):
    """Serializer for CampusResource model"""
    
    class Meta:
        model = CampusResource
        fields = ['id', 'name', 'type', 'capacity', 'status', 'features', 'created_at']
        read_only_fields = ['id', 'created_at']


class CampusBookingSerializer(serializers.ModelSerializer):
    """Serializer for CampusBooking model"""
    user_name = serializers.SerializerMethodField()
    resource_name = serializers.CharField(source='resource.name', read_only=True)
    resource_type = serializers.CharField(source='resource.type', read_only=True)
    user_id = serializers.IntegerField(source='user.id', read_only=True)
    resource_id = serializers.IntegerField(source='resource.id', read_only=True)
    
    class Meta:
        model = CampusBooking
        fields = [
            'id', 'user_id', 'user_name', 'resource_id', 'resource_name', 
            'resource_type', 'booking_date', 'start_time', 'end_time', 
            'priority_level', 'status', 'purpose', 'created_at'
        ]
        read_only_fields = ['id', 'user_name', 'resource_name', 'resource_type', 'created_at']
    
    def get_user_name(self, obj):
        return obj.user.get_full_name() or obj.user.username


class BookingCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating bookings"""
    
    class Meta:
        model = CampusBooking
        fields = ['resource', 'booking_date', 'start_time', 'end_time', 'purpose']
    
    def validate(self, attrs):
        if attrs['start_time'] >= attrs['end_time']:
            raise serializers.ValidationError("End time must be after start time")
        return attrs
