from django.contrib import admin
from .models import Booking


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ('reference_code', 'user', 'service', 'variant', 'professional', 'booking_date', 'slot', 'price', 'status')
    list_filter = ('status', 'booking_date', 'city')
    search_fields = ('reference_code', 'user__username', 'service__name', 'contact_phone')
