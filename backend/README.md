# Student Counselling Portal — Authentication & Admin Backend

Express.js + Node.js + MongoDB (Mongoose) server for the **Student Counselling & Guidance Portal**.

## MongoDB Collections
1. **`students`** ([models/Student.js](models/Student.js)) — `status: 'active' | 'disabled'` (`default: 'active'`)
2. **`counsellors`** ([models/Counsellor.js](models/Counsellor.js)) — `status: 'active' | 'disabled'` (`default: 'active'`)
3. **`admins`** ([models/Admin.js](models/Admin.js)) — seeded securely from `.env` (`ADMIN_EMAIL` / `ADMIN_PASSWORD`)

## Endpoints
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/health` | Public | Server & MongoDB health check |
| `POST` | `/api/v1/auth/register` | Public | Register `student` or `counsellor` (`status: 'active'`) |
| `POST` | `/api/v1/auth/login` | Public | Login (`admin`, `counsellor`, `student`); blocks disabled users (`403`) |
| `GET` | `/api/v1/auth/me` | Private | Get authenticated user profile |
| `GET` | `/api/v1/auth/counsellors` | Public | List active counsellors from MongoDB |
| `GET` | `/api/v1/admin/students` | Admin | List all students (active & disabled) |
| `PATCH` | `/api/v1/admin/students/:id/status` | Admin | Toggle student status (`active` ↔ `disabled`) |
| `DELETE` | `/api/v1/admin/students/:id` | Admin | Permanently delete student from MongoDB |
| `GET` | `/api/v1/admin/counsellors` | Admin | List all counsellors (active & disabled) |
| `PATCH` | `/api/v1/admin/counsellors/:id/status` | Admin | Toggle counsellor status (`active` ↔ `disabled`) |
| `DELETE` | `/api/v1/admin/counsellors/:id` | Admin | Permanently delete counsellor from MongoDB |
