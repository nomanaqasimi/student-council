# Student Counselling Portal — Authentication Backend

Express.js + Node.js + MongoDB (Mongoose) authentication server for the **Student Counselling & Guidance Portal**.

## MongoDB Collections
1. **`students`** ([models/Student.js](models/Student.js))
2. **`counsellors`** ([models/Counsellor.js](models/Counsellor.js))

## Features Implemented
- **Authentication Only** (`register`, `login`, `me`) + API health check (`/api/v1/health`) + read-only `/counsellors` list.
- **Security**: `bcryptjs` password hashing, `jsonwebtoken` Bearer auth, public admin registration blocked (`403 Forbidden`).

## Endpoints
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/health` | Public | Server & MongoDB health check |
| `POST` | `/api/v1/auth/register` | Public | Register into `students` or `counsellors` collection |
| `POST` | `/api/v1/auth/login` | Public | Login against `students`/`counsellors` & receive JWT |
| `GET` | `/api/v1/auth/me` | Private | Get authenticated user profile from MongoDB |
| `GET` | `/api/v1/auth/counsellors` | Public | List counsellors from MongoDB for directory search |
