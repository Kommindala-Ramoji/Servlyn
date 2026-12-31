# SERVLYN — Home Services Marketplace

A Django-based home services booking platform featuring a 3-level service catalogue (**Category → Service → ServiceVariant**), interactive 3D hero showcase, and customer booking workflow.

## Project Structure

- `accounts/` — Customer registration, login, profile management
- `catalog/` — Categories, services, service variants, and search
- `professionals/` — Service providers and service mappings
- `bookings/` — Slot scheduling, booking summaries, and tracking
- `reviews/` — Customer ratings and reviews

## Local Setup

1. Create and activate a virtual environment:
   ```powershell
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   ```
2. Install dependencies:
   ```powershell
   pip install -r servlyn/requirements.txt
   ```
3. Copy the environment template and set your own local database credentials:
   ```powershell
   copy servlyn\.env.example servlyn\.env
   ```
4. Create the MySQL database (`servlyn_db`), apply migrations, and start the server:
   ```powershell
   cd servlyn
   python manage.py migrate
   python manage.py runserver
   ```
