from django.db import models


class Professional(models.Model):
    name = models.CharField(max_length=120)
    phone = models.CharField(max_length=15)
    photo = models.ImageField(upload_to='professionals/', blank=True, null=True)
    specialty = models.CharField(max_length=120, blank=True)
    experience_years = models.PositiveSmallIntegerField(default=1)
    rating = models.DecimalField(max_digits=3, decimal_places=2, default=4.8)
    license_number = models.CharField(max_length=80, blank=True)
    is_verified = models.BooleanField(default=True)
    is_active = models.BooleanField(default=True)
    services = models.ManyToManyField(
        'catalog.Service',
        through='ProfessionalService',
        related_name='professionals',
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class ProfessionalService(models.Model):
    professional = models.ForeignKey(Professional, on_delete=models.CASCADE)
    service = models.ForeignKey('catalog.Service', on_delete=models.CASCADE)

    class Meta:
        unique_together = ('professional', 'service')

    def __str__(self):
        return f'{self.professional.name} - {self.service.name}'
