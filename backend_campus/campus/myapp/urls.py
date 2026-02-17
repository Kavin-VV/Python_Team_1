from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'users', views.CampusUserViewSet, basename='user')
router.register(r'resources', views.CampusResourceViewSet, basename='resource')
router.register(r'bookings', views.CampusBookingViewSet, basename='booking')

urlpatterns = [
    path('auth/login/', views.login_view, name='login'),
    path('auth/register/', views.register_view, name='register'),
    path('auth/logout/', views.logout_view, name='logout'),
    path('', include(router.urls)),
]
