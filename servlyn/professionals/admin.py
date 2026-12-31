from django.contrib import admin
from .models import Professional, ProfessionalService


class ProfessionalServiceInline(admin.TabularInline):
    model = ProfessionalService
    extra = 1


@admin.register(Professional)
class ProfessionalAdmin(admin.ModelAdmin):
    list_display = ('name', 'phone', 'specialty', 'rating', 'is_verified', 'is_active')
    list_filter = ('is_verified', 'is_active')
    search_fields = ('name', 'phone', 'specialty', 'license_number')
    inlines = [ProfessionalServiceInline]
