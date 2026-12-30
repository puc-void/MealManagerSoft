# SmartMeal — API Architecture

Base URL: `/api`

## Response Envelope
All endpoints return a consistent JSON structure:
```json
{
  "success": true,
  "message": "Operation completed",
  "data": {},
  "meta": { "page": 1, "limit": 20, "total": 100 }
}
```
Errors return:
```json
{
  "success": false,
  "message": "Human-readable error message",
  "errors": [{ "field": "email", "message": "Invalid email" }]
}
```

## Endpoint Groups
- **Auth (`/api/auth`)**: `POST /register`, `POST /login`, `POST /logout`, `POST /refresh`, `GET /me`, `POST /forgot-password`, `POST /reset-password`, `PUT /profile`, `PUT /change-password`
- **Messes (`/api/messes`)**: `GET /`, `POST /`, `GET /:id`, `PUT /:id`, `DELETE /:id`, `POST /:id/invitations`, `POST /join`
- **Members (`/api/members`)**: `GET /`, `POST /`, `GET /:id`, `PUT /:id`, `DELETE /:id`
- **Meals (`/api/meals`)**: `GET /`, `GET /today`, `GET /monthly`, `GET /member/:memberId`, `POST /`, `POST /bulk`, `PUT /:id`, `DELETE /:id`
- **Deposits (`/api/deposits`)**: `GET /`, `POST /`, `PUT /:id/approve`, `PUT /:id/reject`
- **Bazar (`/api/bazar`)**: `GET /`, `POST /`, `GET /:id`, `PUT /:id`, `DELETE /:id`
- **Expenses (`/api/expenses`)**: `GET /`, `POST /`, `PUT /:id`, `DELETE /:id`
- **Settlements (`/api/settlements`)**: `GET /`, `POST /calculate`, `POST /:id/approve`, `POST /:id/reopen`, `GET /:id`
- **Reports (`/api/reports`)**: `GET /daily`, `GET /monthly`, `GET /financial`, `GET /member/:memberId`
- **Notifications (`/api/notifications`)**: `GET /`, `PUT /:id/read`, `PUT /read-all`

