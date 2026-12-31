from django.urls import path
from . import views

app_name = 'catalog'

urlpatterns = [
    path('', views.home_view, name='home'),
    path('category/<str:identifier>/', views.category_view, name='category'),
    path('service/', views.service_detail_view, name='service_detail_query'),
    path('service/<str:identifier>/', views.service_detail_view, name='service_detail'),
    path('search/', views.search_view, name='search'),
]
