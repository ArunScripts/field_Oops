
# FieldOps - System Architecture

## Architecture Style

Modular Monolithic Architecture.

## Frontend

React + TypeScript

Responsible for:
- User interfaces
- Forms and validations
- API communication
- Dashboard and reports

## Backend

Django REST Framework

Responsible for:
- Business logic
- Authentication
- Authorization
- API endpoints
- Data validation

## Database

PostgreSQL

Responsible for:
- Organizations
- Users
- Customers
- Service requests
- Jobs
- Inventory
- Invoices
- Payments

## Supporting Services

Redis:
- Caching
- Background task broker

Celery:
- Background processing

## Infrastructure

Docker:
- Application containers

Nginx:
- Reverse proxy

Azure:
- Application hosting
- Database hosting
- Monitoring

## Communication

React → HTTP API → Django → PostgreSQL
