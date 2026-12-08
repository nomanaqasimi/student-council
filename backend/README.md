# Student Counselling Portal — Authentication Backend

Express.js + Node.js + MongoDB (Mongoose) authentication server for the **Student Counselling & Guidance Portal**.

## MongoDB Collections
1. **`students`** ([models/Student.js](models/Student.js))
2. **`counsellors`** ([models/Counsellor.js](models/Counsellor.js))

## Features Implemented
- **Only Authentication** (`register`, `login`, `me`) + API health check (`/api/v1/health`).
- **All Requests Pending**: Every newly registered Student or Counsellor is saved in MongoDB (`students` or `counsellors` collection) with `status: "pending"` and `isApproved: false`.
- **Approval Disabled**: `PATCH /api/v1/auth/requests/:id/approve` intentionally returns `501 Not Implemented` so no requests are approved yet.
- **Security**: `bcryptjs` password hashing, `jsonwebtoken` Bearer auth, public admin registration blocked (`403 Forbidden`).

## Endpoints
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/health` | Public | Server & MongoDB health check |
| `POST` | `/api/v1/auth/register` | Public | Register into `students` or `counsellors` collection (`status: "pending"`) |
| `POST` | `/api/v1/auth/login` | Public | Login against `students`/`counsellors` & receive JWT |
| `GET` | `/api/v1/auth/me` | Private | Get authenticated user profile from MongoDB |
| `GET` | `/api/v1/auth/requests/pending` | Private | List pending requests from both collections |
| `PATCH` | `/api/v1/auth/requests/:id/approve` | Stub | Disabled (`501 Not Implemented`) |
