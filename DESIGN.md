# Warehouse System Design

## 1. Interpretation and assumptions

The application represents a warehouse with a 5×5 grid containing 25 locations. A1 is reserved as a transfer point, leaving 24 locations available for pallet storage.

The following assumptions were made:

- Each storage location can hold only one pallet.
- A1 cannot be used for permanent storage.
- A single shuttle handles pallet transfers.
- Loading and unloading operations complete immediately without physical movement simulation.
- Shuttle status and battery percentage are stored in the database.
- Unloaded pallets leave active inventory but remain in the database for historical records.
- All demonstration records are synthetic.

## 2. Architecture

The frontend is a React and TypeScript single-page application built with Vite. It communicates with the Django REST Framework API using REST requests and JWT authentication.

Django authenticates requests, enforces role permissions, validates input, and manages database operations through the ORM.

### Technology stack

| Component | Technology |
| --- | --- |
| Frontend | React, TypeScript, Vite |
| UI components | Material UI |
| API | Django REST Framework |
| Authentication | JWT |
| Data fetching | TanStack Query |
| Charts | Recharts |
| Local database | SQLite |
| Hosted database | PostgreSQL |
| End-to-end testing | Playwright |

### Deployment architecture

- Frontend: Vercel
- Backend: Render with Gunicorn
- Database: Neon PostgreSQL

Hosted frontend: https://iitb-warehouse-ui.vercel.app/

Hosted API: https://iitb-warehouse-api-krnn.onrender.com/

The frontend communicates with the hosted API over HTTPS. CORS restricts browser access to configured origins.

SQLite is retained for reproducible local evaluation, while PostgreSQL provides persistent hosted storage.

## 3. Data model

| Entity | Relationship and purpose |
| --- | --- |
| User | Stores account information and role. A user can perform many warehouse operations. |
| StorageLocation | Holds at most one current pallet through an optional one-to-one relationship. A1 is reserved as the transfer point. |
| Pallet | Stores pallet number, barcode, product name, quantity, loading time and unloading time. Pallet numbers and barcodes are unique. |
| WarehouseOperation | Records load and unload operations and references the pallet, location and acting user. |
| Shuttle | Stores the shuttle identifier, operational status and battery percentage. Its primary row is also used to coordinate stock writes on PostgreSQL. |
| OccupancySnapshot | Stores the occupied-location count by date for historical dashboard reporting. |

## 4. Application workflows

### Authentication

The API issues JWT tokens after successful login. The frontend uses the authenticated user's role to determine available pages and actions.

The backend independently enforces authorization rather than relying on frontend restrictions.

### Loading a pallet

1. The user enters the pallet number, barcode, product name, quantity and destination.
2. The backend validates the input and checks whether the destination is available.
3. A pallet record is created and assigned to the selected storage location.
4. An operation record and daily occupancy snapshot are updated.
5. The frontend refreshes the warehouse state.

### Unloading a pallet

1. The user selects an occupied storage location.
2. The backend verifies the location and expected pallet ID.
3. The pallet is removed from the location and its unloading time is recorded.
4. An operation record and occupancy snapshot are updated.
5. The storage location becomes available again.

The pallet record is retained for audit purposes.

### Shuttle monitoring

The shuttle page displays its identifier, status and battery percentage using database-backed values.

Physical movement, battery consumption and hardware communication are outside the scope of this implementation.

### User management

Administrators can create accounts, assign supported roles, reset passwords and disable user access.

Disabling accounts instead of deleting them preserves relationships with historical warehouse operations.

## 5. Role-based permissions

| Feature | Admin | Auditor | Technician |
| --- | --- | --- | --- |
| View warehouse | Yes | Yes | Yes |
| View pallet details | Yes | Yes | Yes |
| View shuttle status | Yes | Yes | Yes |
| Load and unload pallets | Yes | No | Yes |
| View analytics | Yes | Yes | No |
| Manage users | Yes | No | No |

Permissions are enforced at both the frontend and API levels.

## 6. Validation and failure handling

The backend is the authoritative source of warehouse state.

The application validates the following conditions:

- A1 cannot be selected as a storage destination.
- A storage location cannot hold multiple pallets.
- Pallet numbers and barcodes must be unique.
- Pallet quantities must be positive.
- Empty locations cannot be unloaded.
- Unload requests must reference the expected pallet.
- Unauthorized users cannot perform restricted operations.

Stock operations are executed within database transactions. Inventory changes, operation records and occupancy snapshots are committed together.

Conditional updates detect stale warehouse state and prevent conflicting operations. Failed requests return appropriate errors without intentionally leaving partial inventory changes.

## 7. Concurrency handling

Multiple technicians may attempt to load pallets into the same location.

On PostgreSQL, stock services acquire a lock on the primary shuttle row to serialize stock operations. The destination is validated against the current database state before completing the operation.

Conditional updates and database constraints provide additional protection against conflicting writes.

This approach prioritizes consistency and simplicity over maximum throughput. Serializing operations across different locations is acceptable for a small warehouse with a single shuttle.

SQLite does not provide equivalent row-level locking, so concurrent write behavior differs during local evaluation.

## 8. Warehouse synchronization

The warehouse, dashboard and shuttle queries use a three-second polling interval.

Polling was selected instead of WebSockets because it provides a simpler implementation for a small warehouse application.

The frontend refreshes warehouse data after stock operations. Other sessions receive updated data through periodic polling.

Update latency depends on the polling interval, browser scheduling and network response time.

## 9. Historical occupancy

The dashboard displays current occupancy, available storage capacity and occupancy history for the past seven days.

Each daily occupancy snapshot represents the number of occupied storage locations recorded for that date.

Free capacity is calculated as:

`Free capacity = 24 - occupied locations`

Historical demonstration records are generated using synthetic sample data during database initialization. They illustrate historical occupancy