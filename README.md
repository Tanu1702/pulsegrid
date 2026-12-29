
# PulseGrid

**Equipment Monitoring and Maintenance Coordination Platform**

PulseGrid is a full-stack web application designed to help businesses monitor equipment, identify potential operational problems and coordinate maintenance activities.

## Problem Statement

Businesses such as supermarkets, factories and warehouses depend on equipment that must operate within acceptable conditions.

Monitoring this equipment manually can make it difficult to identify problems early, track maintenance requests and coordinate technicians.

PulseGrid aims to centralise equipment monitoring and maintenance coordination in one application.

## Intended Users

PulseGrid supports three types of users:

- **Administrators:** Manage users, register equipment and configure monitoring thresholds.
- **Operators:** Monitor equipment, review alerts, acknowledge issues and assign technicians.
- **Technicians:** Investigate assigned alerts, record resolution notes and resolve maintenance issues.

## Core Features

- User authentication and role-based access control.
- Equipment registration and management.
- Device telemetry ingestion through REST APIs.
- Threshold-based anomaly detection.
- Automatic alert generation.
- Alert acknowledgement and technician assignment.
- Maintenance resolution tracking.
- Dashboard displaying equipment status and alerts.
- Activity history for important operations.

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- CSS
- React Router
- Context API

### Backend
- Node.js
- Express.js
- REST APIs
- JavaScript

### Database
- MongoDB
- Mongoose

### Authentication and Security
- JWT
- bcrypt
- Role-based access control
- Input validation

## System Overview

The application follows a client-server architecture.

The React frontend communicates with the Express backend through REST APIs. The backend handles business logic and database operations using MongoDB.

Device readings will initially be simulated through API requests rather than requiring physical IoT hardware.

## Project Status

Currently in the planning and initial development stage.

## Future Improvements

Potential improvements include real IoT integrations, enhanced monitoring visualisations and deployment to a cloud platform.

---

This project is being developed as a full-stack portfolio project to demonstrate practical software engineering, API development, database design and application security skills.
