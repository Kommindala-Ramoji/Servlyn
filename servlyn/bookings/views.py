from django.contrib.auth.decorators import login_required
from django.shortcuts import redirect, render
from catalog.services_data import (
    get_professionals_for_service,
    get_service,
    get_services,
    get_variant_for_service,
)

SAMPLE_BOOKINGS = [
    {
        'id': 1042,
        'service': get_service('sofa-cleaning'),
        'variant': get_variant_for_service(get_service('sofa-cleaning'), 'sofa-cleaning-3-seater'),
        'professional': get_professionals_for_service(get_service('sofa-cleaning'))[0],
        'booking_date': '2027-01-04',
        'slot': '11:30 AM - 01:30 PM',
        'address': 'Flat 402, Palm Grove Residency, Indiranagar, Bengaluru',
        'instructions': 'Please call at the main gate on arrival.',
        'status': 'Confirmed',
    },
    {
        'id': 1041,
        'service': get_service('ac-repair'),
        'variant': get_variant_for_service(get_service('ac-repair'), 'ac-repair-cooling-problems'),
        'professional': get_professionals_for_service(get_service('ac-repair'))[1],
        'booking_date': '2026-12-22',
        'slot': '02:30 PM - 04:30 PM',
        'address': 'Flat 402, Palm Grove Residency, Indiranagar, Bengaluru',
        'instructions': 'Bedroom split AC unit.',
        'status': 'Completed',
    },
]


@login_required(login_url='/accounts/login/')
def my_bookings_view(request):
    """Render My Bookings for authenticated users."""
    return render(request, 'bookings/my_bookings.html', {'bookings': SAMPLE_BOOKINGS})


@login_required(login_url='/accounts/login/')
def book_service_view(request, identifier=None):
    """Require authentication and let user select variant, professional, date, and slot."""
    lookup = identifier or request.GET.get('service')
    service = get_service(lookup) if lookup else get_services()[0]
    selected_variant = get_variant_for_service(service, request.GET.get('variant'))
    professionals = get_professionals_for_service(service)

    if request.method == 'POST':
        chosen_slug = request.POST.get('service') or service['slug']
        chosen_service = get_service(chosen_slug) or service
        chosen_variant = get_variant_for_service(chosen_service, request.POST.get('variant'))
        chosen_pros = get_professionals_for_service(chosen_service)
        pro_id = request.POST.get('professional')
        chosen_pro = next((p for p in chosen_pros if str(p['id']) == str(pro_id)), chosen_pros[0])

        booking_preview = {
            'id': 1043,
            'service': chosen_service,
            'variant': chosen_variant,
            'professional': chosen_pro,
            'booking_date': request.POST.get('booking_date', '2027-01-05'),
            'slot': request.POST.get('slot', '09:00 AM - 11:00 AM'),
            'address': f"{request.POST.get('address', '')}, {request.POST.get('city', '')} - {request.POST.get('pincode', '')}".strip(' ,-'),
            'instructions': request.POST.get('instructions', ''),
            'status': 'Confirmed',
        }
        return render(request, 'bookings/booking_summary.html', {'booking': booking_preview})

    return render(
        request,
        'bookings/book_service.html',
        {
            'service': service,
            'all_services': get_services(),
            'variants': service['variants'],
            'selected_variant': selected_variant,
            'professionals': professionals,
        },
    )


@login_required(login_url='/accounts/login/')
def booking_summary_view(request, booking_id=1042):
    """Render the Booking Confirmation Summary page."""
    booking = next((b for b in SAMPLE_BOOKINGS if b['id'] == booking_id), SAMPLE_BOOKINGS[0])
    return render(request, 'bookings/booking_summary.html', {'booking': booking})


@login_required(login_url='/accounts/login/')
def booking_detail_view(request, booking_id=1042):
    """Render a Booking Detail page."""
    booking = next((b for b in SAMPLE_BOOKINGS if b['id'] == booking_id), SAMPLE_BOOKINGS[0])
    return render(request, 'bookings/booking_detail.html', {'booking': booking})


@login_required(login_url='/accounts/login/')
def write_review_view(request, booking_id=1042):
    """Render the Write a Review page."""
    booking = next((b for b in SAMPLE_BOOKINGS if b['id'] == booking_id), SAMPLE_BOOKINGS[0])
    return render(request, 'bookings/write_review.html', {'booking': booking})


@login_required(login_url='/accounts/login/')
def cancel_booking_view(request, booking_id=1042):
    """Redirect to My Bookings."""
    return redirect('bookings:my_bookings')
