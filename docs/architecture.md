
# PulseGrid Architecture

```mermaid
flowchart TD
    A[React Frontend] <-->|HTTP / JSON| B[Express REST API]
    B <-->|Mongoose| C[(MongoDB)]

    D[Device Simulator / Postman] -->|Telemetry API| B

    B --> E[Authentication and RBAC]
    B --> F[Business Logic]
    F --> G[Threshold Evaluation]
    G --> H[Alert Generation]
    F --> I[Activity Logging]
```
