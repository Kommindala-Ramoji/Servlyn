from django.contrib import messages
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from django.shortcuts import redirect, render
from django.utils.http import url_has_allowed_host_and_scheme
from .models import Profile


def _safe_next_url(request):
    candidate = request.GET.get('next') or request.POST.get('next') or ''
    if candidate and url_has_allowed_host_and_scheme(
        candidate,
        allowed_hosts={request.get_host()},
        require_https=request.is_secure(),
    ):
        return candidate
    return ''


def login_view(request):
    """Sign in with username or email and redirect back to ?next= if provided."""
    next_url = _safe_next_url(request)
    if request.user.is_authenticated:
        return redirect(next_url or 'catalog:home')

    error = None
    if request.method == 'POST':
        identifier = request.POST.get('username', '').strip()
        password = request.POST.get('password', '')
        remember_me = request.POST.get('remember_me')

        username_to_auth = identifier
        if '@' in identifier:
            matched_user = User.objects.filter(email__iexact=identifier).first()
            if matched_user:
                username_to_auth = matched_user.username

        user = authenticate(request, username=username_to_auth, password=password)
        if user is not None:
            login(request, user)
            if not remember_me:
                request.session.set_expiry(0)
            messages.success(request, f'Welcome back, {user.first_name or user.username}!')
            return redirect(next_url or 'catalog:home')

        error = 'Invalid username/email or password.'

    return render(request, 'accounts/login.html', {'error': error, 'next': next_url})


def register_view(request):
    """Register a new customer account and redirect back to ?next= if provided."""
    next_url = _safe_next_url(request)
    if request.user.is_authenticated:
        return redirect(next_url or 'catalog:home')

    error = None
    if request.method == 'POST':
        full_name = request.POST.get('full_name', '').strip()
        username = request.POST.get('username', '').strip()
        email = request.POST.get('email', '').strip()
        password = request.POST.get('password', '')
        confirm_password = request.POST.get('confirm_password', '')

        if not all([full_name, username, email, password, confirm_password]):
            error = 'Please fill in all required fields.'
        elif password != confirm_password:
            error = 'Passwords do not match.'
        elif User.objects.filter(username__iexact=username).exists():
            error = 'That username is already taken.'
        elif User.objects.filter(email__iexact=email).exists():
            error = 'An account with this email already exists.'
        else:
            parts = full_name.split(None, 1)
            first_name = parts[0]
            last_name = parts[1] if len(parts) > 1 else ''
            user = User.objects.create_user(
                username=username,
                email=email,
                password=password,
                first_name=first_name,
                last_name=last_name,
            )
            Profile.objects.create(
                user=user,
                phone=request.POST.get('phone', '').strip(),
            )
            login(request, user)
            messages.success(request, f'Welcome to SERVLYN, {first_name}!')
            return redirect(next_url or 'catalog:home')

    return render(request, 'accounts/register.html', {'error': error, 'next': next_url})


def forgot_password_view(request):
    """Render the Forgot Password page."""
    if request.method == 'POST':
        messages.info(request, 'If an account matches that email, reset instructions have been sent.')
        return redirect('accounts:login')
    return render(request, 'accounts/forgot_password.html')


@login_required(login_url='/accounts/login/')
def profile_view(request):
    """Render and update the authenticated user's profile."""
    if request.method == 'POST':
        request.user.first_name = request.POST.get('first_name', '').strip()
        request.user.last_name = request.POST.get('last_name', '').strip()
        request.user.email = request.POST.get('email', '').strip()
        request.user.save()
        messages.success(request, 'Profile updated successfully.')
        return redirect('accounts:profile')
    return render(request, 'accounts/profile.html')


def logout_view(request):
    """Sign out via POST and redirect to the homepage."""
    if request.method == 'POST':
        logout(request)
        messages.info(request, 'You have been signed out.')
    return redirect('catalog:home')
