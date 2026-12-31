from django.contrib.auth.models import User
from django.db import models


class Booking(models.Model):
    class Status(models.TextChoices):
        PENDING = 'Pending', 'Pending'
        CONFIRMED = 'Confirmed', 'Confirmed'
        IN_PROGRESS = 'In Progress', 'In Progress'
        COMPLETED = 'Completed', 'Completed'
        CANCELLED = 'Cancelled', 'Cancelled'

    class Slot(models.TextChoices):
        MORNING = '09:00 AM - 11:00 AM', 'Morning (09:00 AM - 11:00 AM)'
        MIDDAY = '11:30 AM - 01:30 PM', 'Midday (11:30 AM - 01:30 PM)'
        AFTERNOON = '02:30 PM - 04:30 PM', 'Afternoon (02:30 PM - 04:30 PM)'
        EVENING = '05:00 PM - 07:00 PM', 'Evening (05:00 PM - 07:00 PM)'

    reference_code = models.CharField(max_length=20, unique=True, blank=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='bookings')
    service = models.ForeignKey('catalog.Service', on_delete=models.PROTECT, related_name='bookings')
    variant = models.ForeignKey(
        'catalog.ServiceVariant',
        on_delete=models.PROTECT,
        related_name='bookings',
        null=True,
        blank=True,
    )
    professional = models.ForeignKey(
        'professionals.Professional',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='bookings',
    )
    booking_date = models.DateField()
    slot = models.CharField(max_length=40, choices=Slot.choices)
    contact_phone = models.CharField(max_length=15)
    address = models.TextField()
    city = models.CharField(max_length=100)
    pincode = models.CharField(max_length=10)
    instructions = models.TextField(blank=True)
    price = models.DecimalField(max_digits=8, decimal_places=2)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.CONFIRMED)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        if not self.reference_code:
            self.reference_code = f'SRV-{1000 + self.id}'
            super().save(update_fields=['reference_code'])

    def __str__(self):
        return f'{self.reference_code or self.id} — {self.service.name}'
