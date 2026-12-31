from django.http import Http404
from django.shortcuts import render
from .services_data import (
    get_categories,
    get_category,
    get_professionals_for_service,
    get_service,
    get_services_for_category,
    get_variant_for_service,
    search_services,
)


def home_view(request):
    """Render the SERVLYN landing page showcasing the 13 main service categories."""
    return render(
        request,
        'catalog/home.html',
        {
            'categories': get_categories(),
        },
    )


def category_view(request, identifier):
    """Render a category page with its services and category switcher."""
    category = get_category(identifier)
    if not category:
        raise Http404('Category not found')

    return render(
        request,
        'catalog/category.html',
        {
            'category': category,
            'services': get_services_for_category(category['slug']),
            'all_categories': get_categories(),
        },
    )


def service_detail_view(request, identifier=None):
    """Render a service detail page with selectable variants and professionals."""
    lookup = identifier or request.GET.get('service')
    service = get_service(lookup)
    if not service:
        raise Http404('Service not found')

    selected_variant = get_variant_for_service(service, request.GET.get('variant'))
    professionals = get_professionals_for_service(service)

    return render(
        request,
        'catalog/service_detail.html',
        {
            'service': service,
            'selected_variant': selected_variant,
            'professionals': professionals,
        },
    )


def search_view(request):
    """Render search results filtered by query string and optional category."""
    query = request.GET.get('q', '').strip()
    category_slug = request.GET.get('category', '').strip()
    return render(
        request,
        'catalog/search_results.html',
        {
            'query': query,
            'category_slug': category_slug,
            'categories': get_categories(),
            'services': search_services(query, category_slug),
        },
    )
