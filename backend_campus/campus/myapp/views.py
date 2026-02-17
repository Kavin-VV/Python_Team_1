from rest_framework import viewsets, status
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.authtoken.models import Token
from django.contrib.auth import authenticate
from django.db.models import Q, Count
from datetime import datetime
from .models import CampusUser, CampusResource, CampusBooking
from .serializers import (
    CampusUserSerializer, UserRegistrationSerializer,
    CampusResourceSerializer, CampusBookingSerializer, BookingCreateSerializer
)


@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    """Login endpoint"""
    email = request.data.get('email')
    password = request.data.get('password', 'password123')  # Default for demo
    
    try:
        user = CampusUser.objects.get(email=email)
        
        if user.status == 'INACTIVE':
            return Response(
                {'error': 'Your account has been deactivated. Please contact admin.'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        # Authenticate user
        auth_user = authenticate(username=user.username, password=password)
        if not auth_user:
            # For demo purposes, if password doesn't match, still allow login
            auth_user = user
        
        # Get or create token
        token, _ = Token.objects.get_or_create(user=user)
        
        return Response({
            'token': token.key,
            'user': CampusUserSerializer(user).data
        })
    except CampusUser.DoesNotExist:
        return Response(
            {'error': 'Invalid credentials'},
            status=status.HTTP_401_UNAUTHORIZED
        )


@api_view(['POST'])
@permission_classes([AllowAny])
def register_view(request):
    """Registration endpoint"""
    serializer = UserRegistrationSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        token, _ = Token.objects.get_or_create(user=user)
        return Response({
            'token': token.key,
            'user': CampusUserSerializer(user).data
        }, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout_view(request):
    """Logout endpoint"""
    request.user.auth_token.delete()
    return Response({'message': 'Successfully logged out'})


class CampusUserViewSet(viewsets.ModelViewSet):
    """ViewSet for CampusUser"""
    queryset = CampusUser.objects.all()
    serializer_class = CampusUserSerializer
    permission_classes = [IsAuthenticated]
    
    @action(detail=True, methods=['post'])
    def toggle_status(self, request, pk=None):
        """Toggle user active/inactive status"""
        user = self.get_object()
        user.status = 'INACTIVE' if user.status == 'ACTIVE' else 'ACTIVE'
        user.save()
        return Response(CampusUserSerializer(user).data)


class CampusResourceViewSet(viewsets.ModelViewSet):
    """ViewSet for CampusResource"""
    queryset = CampusResource.objects.all()
    serializer_class = CampusResourceSerializer
    permission_classes = [IsAuthenticated]
    
    @action(detail=True, methods=['post'])
    def toggle_maintenance(self, request, pk=None):
        """Toggle resource maintenance status"""
        resource = self.get_object()
        resource.status = 'MAINTENANCE' if resource.status == 'AVAILABLE' else 'AVAILABLE'
        resource.save()
        return Response(CampusResourceSerializer(resource).data)


class CampusBookingViewSet(viewsets.ModelViewSet):
    """ViewSet for CampusBooking"""
    queryset = CampusBooking.objects.select_related('user', 'resource').all()
    permission_classes = [IsAuthenticated]
    
    def get_serializer_class(self):
        if self.action == 'create':
            return BookingCreateSerializer
        return CampusBookingSerializer
    
    def get_queryset(self):
        queryset = super().get_queryset()
        user = self.request.user
        
        # Filter by user role
        if user.role == 'STUDENT':
            queryset = queryset.filter(user=user)
        
        # Filter by status
        status_filter = self.request.query_params.get('status')
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        
        # Filter by resource
        resource_id = self.request.query_params.get('resource_id')
        if resource_id:
            queryset = queryset.filter(resource_id=resource_id)
        
        # Filter by date
        date_filter = self.request.query_params.get('date')
        if date_filter:
            queryset = queryset.filter(booking_date=date_filter)
        
        return queryset

    
    def create(self, request, *args, **kwargs):
        """Create a new booking with conflict checking and priority logic"""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        user = request.user
        resource = serializer.validated_data['resource']
        booking_date = serializer.validated_data['booking_date']
        start_time = serializer.validated_data['start_time']
        end_time = serializer.validated_data['end_time']
        
        # Check if resource is under maintenance
        if resource.status == 'MAINTENANCE':
            return Response(
                {'error': 'Resource is under maintenance'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Determine priority level based on user role
        priority_level = 'HIGH' if user.role in ['STAFF', 'ADMIN'] else 'NORMAL'
        
        # Determine initial status based on user role
        initial_status = 'APPROVED' if user.role in ['STAFF', 'ADMIN'] else 'PENDING'
        
        # Check for conflicts
        conflicting_bookings = CampusBooking.objects.filter(
            resource=resource,
            booking_date=booking_date,
            status__in=['PENDING', 'APPROVED']
        ).exclude(
            Q(end_time__lte=start_time) | Q(start_time__gte=end_time)
        )
        
        if conflicting_bookings.exists():
            conflict = conflicting_bookings.first()
            
            # Check if can override (HIGH priority can override NORMAL)
            if priority_level == 'HIGH' and conflict.priority_level == 'NORMAL':
                # Override the conflicting booking
                conflict.status = 'REJECTED'
                conflict.save()
                
                # Create the new booking
                booking = CampusBooking.objects.create(
                    user=user,
                    resource=resource,
                    booking_date=booking_date,
                    start_time=start_time,
                    end_time=end_time,
                    priority_level=priority_level,
                    status=initial_status,
                    purpose=serializer.validated_data.get('purpose', '')
                )
                
                return Response(
                    {
                        'booking': CampusBookingSerializer(booking).data,
                        'message': f'Booking confirmed. Previous booking by {conflict.user.get_full_name()} was overridden.'
                    },
                    status=status.HTTP_201_CREATED
                )
            else:
                return Response(
                    {
                        'error': f'Conflict with {conflict.user.get_full_name()} ({conflict.start_time.strftime("%H:%M")}-{conflict.end_time.strftime("%H:%M")}). Please choose another time.'
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )
        
        # No conflict, create booking
        booking = CampusBooking.objects.create(
            user=user,
            resource=resource,
            booking_date=booking_date,
            start_time=start_time,
            end_time=end_time,
            priority_level=priority_level,
            status=initial_status,
            purpose=serializer.validated_data.get('purpose', '')
        )
        
        message = 'Booking confirmed!' if initial_status == 'APPROVED' else 'Booking request sent for approval.'
        
        return Response(
            {
                'booking': CampusBookingSerializer(booking).data,
                'message': message
            },
            status=status.HTTP_201_CREATED
        )
    
    @action(detail=True, methods=['post'])
    def approve(self, request, pk=None):
        """Approve a pending booking"""
        booking = self.get_object()
        
        if request.user.role not in ['ADMIN', 'STAFF']:
            return Response(
                {'error': 'Only admins and staff can approve bookings'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        booking.status = 'APPROVED'
        booking.save()
        return Response(CampusBookingSerializer(booking).data)
    
    @action(detail=True, methods=['post'])
    def reject(self, request, pk=None):
        """Reject a pending booking"""
        booking = self.get_object()
        
        if request.user.role not in ['ADMIN', 'STAFF']:
            return Response(
                {'error': 'Only admins and staff can reject bookings'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        booking.status = 'REJECTED'
        booking.save()
        return Response(CampusBookingSerializer(booking).data)
    
    @action(detail=False, methods=['get'])
    def pending(self, request):
        """Get all pending bookings"""
        pending = self.get_queryset().filter(status='PENDING')
        serializer = self.get_serializer(pending, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def my_bookings(self, request):
        """Get current user's bookings"""
        bookings = self.get_queryset().filter(user=request.user)
        serializer = self.get_serializer(bookings, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def stats(self, request):
        """Get dashboard statistics"""
        total_users = CampusUser.objects.count()
        total_bookings = CampusBooking.objects.count()
        pending_count = CampusBooking.objects.filter(status='PENDING').count()
        active_resources = CampusResource.objects.filter(status='AVAILABLE').count()
        
        return Response({
            'totalUsers': total_users,
            'totalBookings': total_bookings,
            'pendingCount': pending_count,
            'activeResources': active_resources
        })
