# Key Digital Marketing — API Reference

All endpoints return JSON in the shape:
- Success: `{ "success": true, "data": ... }`
- Error: `{ "success": false, "error": { "message": "...", "fieldErrors": { ... } } }`

---

## Public Endpoints

### `GET /api/health`
Database connectivity check.

**Response (`200`):**
```json
{ "status": "ok", "db": true }
```

### `POST /api/enquiries`
Submit a lead enquiry (rate limited to 5/hour per IP, protected by honeypot and Cloudflare Turnstile).

**Request:**
```json
{
  "name": "Selamawit Tadesse",
  "phone": "0939 05 22 26",
  "email": "selam@example.com",
  "serviceId": "clx...",
  "budgetRange": "25,000 - 50,000 ETB",
  "message": "We would like vertical videos for our salon launch.",
  "sourcePage": "/contact",
  "turnstileToken": "0.xxx",
  "website": ""
}
```

**Response (`201`):**
```json
{
  "success": true,
  "data": {
    "id": "cm...",
    "message": "Thank you! We received your enquiry and will contact you shortly."
  }
}
```

### `GET /api/projects`
List published & client-permitted projects for portfolio filtering.

**Query Parameters:** `industry`, `service` (slug), `featured` (`true`/`false`), `limit` (1–50), `cursor`

**Example:** `GET /api/projects?industry=BEAUTY&featured=true&limit=6`

**Response (`200`):**
```json
{
  "success": true,
  "data": {
    "projects": [
      {
        "id": "cm...",
        "slug": "sample-nail-artist-reels-campaign",
        "title": "Sample: Nail Artist Reels & Booking Growth",
        "clientName": "Sample Nail Studio",
        "industry": "BEAUTY",
        "results": [{ "label": "Reel Views (30 days)", "value": "145K+" }]
      }
    ],
    "nextCursor": null
  }
}
```

---

## Auth Endpoint

### `GET | POST /api/auth/[...nextauth]`
Auth.js v5 Credentials authentication endpoints (`/api/auth/signin`, `/api/auth/callback/credentials`, `/api/auth/session`, `/api/auth/signout`).

---

## Admin Endpoints (Authenticated; `401` if unauthenticated)

### `POST /api/upload/sign`
Generate a signed Cloudinary upload payload. Allowed folders: `projects`, `team`, `testimonials`, `site`.

**Request:**
```json
{ "folder": "projects", "resourceType": "video" }
```

**Response (`200`):**
```json
{
  "success": true,
  "data": {
    "signature": "...",
    "timestamp": 1766300000,
    "cloudName": "demo",
    "apiKey": "123456789012345",
    "folder": "key-digital/projects",
    "resourceType": "video"
  }
}
```

### `GET | POST /api/admin/projects` & `GET | PATCH | DELETE /api/admin/projects/[id]`
Manage portfolio projects (enforces `isPublished = true` requires `clientPermission = true` and max 4 results).

**Example `POST /api/admin/projects`:**
```json
{
  "title": "Sample Cafe Launch",
  "clientName": "Sample Cafe",
  "industry": "FOOD",
  "summary": "Short-form coffee reels and launch ads.",
  "problem": "Low weekday foot traffic.",
  "solution": "Shot 6 vertical Reels and ran local ads.",
  "posterUrl": "/brand/og-default.jpg",
  "clientPermission": true,
  "isPublished": true,
  "results": [{ "label": "Foot Traffic", "value": "+40%", "sortOrder": 1 }]
}
```

**Response (`201`):** `{ "success": true, "data": { "id": "cm...", "slug": "sample-cafe-launch", ... } }`

### `GET | POST /api/admin/services` & `GET | PATCH | DELETE /api/admin/services/[id]`
Manage services, included items, pricing, and FAQ items.

**Example `POST /api/admin/services`:**
```json
{
  "name": "Email Marketing",
  "shortDescription": "Automated customer retention flows.",
  "description": "Full email campaign strategy and execution for local brands.",
  "includedItems": ["Monthly newsletter", "Welcome sequence"],
  "audience": "E-commerce and hospitality brands.",
  "iconName": "Mail",
  "faq": [{ "question": "Which tool?", "answer": "Resend or Mailchimp." }],
  "isPublished": true
}
```

**Response (`201`):** `{ "success": true, "data": { "id": "cm...", "slug": "email-marketing", ... } }`

### `GET | POST /api/admin/testimonials` & `GET | PATCH | DELETE /api/admin/testimonials/[id]`
Manage client testimonials.

**Example `POST /api/admin/testimonials`:**
```json
{
  "quote": "They doubled our weekly bookings in one month.",
  "personName": "Abebe T.",
  "role": "Owner",
  "businessName": "Sample Studio",
  "isPublished": true
}
```

**Response (`201`):** `{ "success": true, "data": { "id": "cm...", ... } }`

### `GET | POST /api/admin/team` & `GET | PATCH | DELETE /api/admin/team/[id]`
Manage team member profiles.

**Example `POST /api/admin/team`:**
```json
{
  "name": "Sara Bekele",
  "role": "Video Editor",
  "bio": "Edits high-retention 9:16 Reels and TikToks.",
  "photoUrl": "/brand/og-default.jpg",
  "isPublished": true
}
```

**Response (`201`):** `{ "success": true, "data": { "id": "cm...", ... } }`

### `GET /api/admin/enquiries`
List enquiries with `status`, `search`, `page`, and `pageSize` query parameters.

**Response (`200`):**
```json
{
  "success": true,
  "data": { "items": [], "total": 0, "page": 1, "pageSize": 20, "totalPages": 1 }
}
```

### `GET | PATCH | DELETE /api/admin/enquiries/[id]`
View, update status/notes (`PATCH`), or delete (`DELETE`, **OWNER only**).

**Example `PATCH /api/admin/enquiries/cm...`:**
```json
{ "status": "CONTACTED", "notes": "Called at 2 PM, scheduled discovery call." }
```

**Response (`200`):** `{ "success": true, "data": { "id": "cm...", "status": "CONTACTED", ... } }`

### `GET /api/admin/enquiries/export`
Download filtered enquiries as `text/csv`.

**Response (`200`):** `Content-Type: text/csv; charset=utf-8`

### `GET | PATCH /api/admin/settings` (**OWNER only**)
Read or update the singleton `SiteSettings` row and revalidate cached settings.

**Example `PATCH /api/admin/settings`:** partial or full `SiteSettings` payload -> `{ "success": true, "data": { "id": "singleton", ... } }`.

### `GET | POST /api/admin/users` & `PATCH | DELETE /api/admin/users/[id]` (**OWNER only**)
List, create, update role/status, reset a password (`{ "password": "..." }`), or deactivate admin users (cannot deactivate or demote the last active `OWNER`).

**Example `POST /api/admin/users`:**
```json
{
  "email": "editor@keydigital.et",
  "name": "Content Editor",
  "password": "StrongPassword123!",
  "role": "EDITOR"
}
```

**Response (`201`):** `{ "success": true, "data": { "id": "cm...", "email": "editor@keydigital.et", "role": "EDITOR", "isActive": true } }`
