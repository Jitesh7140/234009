# Notification System Design

## Stage 1: API Design
- **Endpoint:** `GET /api/notifications`
- **Description:** Hum ek wrapper API banayenge jo external service se data legi aur priority sorting apply karegi.
- **Real-time:** Hum Server-Sent Events (SSE) ya WebSockets ka use karenge for instant delivery.

## Stage 2: Database Schema
Hum PostgreSQL use karenge:
- **Table:** `notifications`
- **Columns:**
  - `id`: UUID (Primary Key)
  - `type`: Enum ('Event', 'Result', 'Placement')
  - `message`: Text
  - `timestamp`: DateTime
  - `is_read`: Boolean (Default: false)

## Stage 3: Optimization
Query slow hone par hum `created_at` aur `type` columns par **B-Tree Indexing** apply karenge taaki sorting aur filtering fast ho jaye.