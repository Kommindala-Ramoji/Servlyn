from django.urls import path
from . import views

app_name = 'bookings'

urlpatterns = [
    path('', views.my_bookings_view, name='my_bookings'),
    path('book/', views.book_service_view, name='book_service_select'),
    path('book/<str:identifier>/', views.book_service_view, name='book_service'),
    path('<int:booking_id>/summary/', views.booking_summary_view, name='booking_summary'),
    path('<int:booking_id>/', views.booking_detail_view, name='booking_detail'),
    path('<int:booking_id>/review/', views.write_review_view, name='write_review'),
    path('<int:booking_id>/cancel/', views.cancel_booking_view, name='cancel_booking'),
]
