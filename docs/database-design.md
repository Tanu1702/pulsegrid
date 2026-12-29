
# PulseGrid Database Design

PulseGrid initially uses five MongoDB collections.

## 1. Users
Stores registered users.

Fields:
- name
- email (unique)
- password (bcrypt hash)
- role (admin, operator, technician)

## 2. Devices
Stores monitored equipment.

Fields:
- name
- type
- location
- status
- thresholds
- lastSeen

## 3. Telemetry
Stores device readings.

Fields:
- deviceId (reference to Devices)
- temperature
- vibration
- operatingStatus
- timestamp

## 4. Alerts
Stores detected equipment problems.

Fields:
- deviceId (reference to Devices)
- type
- severity
- description
- status
- assignedTechnician (reference to Users)
- resolutionNote
- createdAt
- resolvedAt

## 5. Activity
Stores important application actions.

Fields:
- userId (reference to Users)
- alertId (reference to Alerts)
- action
- description
- timestamp

## Relationships

- One Device can have multiple Telemetry records.
- One Device can have multiple Alerts.
- One User can be assigned multiple Alerts as a technician.
- One User can perform multiple Activity actions.
- One Alert can have multiple Activity records.

## Important Design Decisions

- Passwords are stored as bcrypt hashes.
- MongoDB ObjectId references connect related collections.
- Telemetry is stored separately to accommodate frequent readings.
- Alerts can initially remain unassigned.
- Activity records preserve important operational history.
- Resolution notes are stored with the corresponding Alert.

## Initial Alert Lifecycle

Open → Acknowledged → Assigned → Resolved

The backend will validate every state transition and enforce role permissions.
