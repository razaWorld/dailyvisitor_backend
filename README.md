# DailyVisitor Backend
for testing http://localhost:5000/


Express.js + MongoDB Atlas backend for a visitor check-in/check-out management system.

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in your values:
   ```
   cp .env.example .env
   ```
   - `MONGO_URI`: your MongoDB Atlas connection string (Database > Connect > Drivers)
   - `JWT_SECRET`: any long random string (e.g. generate with `openssl rand -base64 32`)

3. Run in development (auto-restart on changes):
   ```
   npm run dev
   ```
   Or in production:
   ```
   npm start
   ```

Server runs on `http://localhost:5000` by default.

## API Endpoints

### Auth
| Method | Route              | Description                  | Auth required |
|--------|---------------------|-------------------------------|----------------|
| POST   | /api/auth/register  | Register a new staff/admin    | No             |
| POST   | /api/auth/login      | Login, returns JWT token      | No             |
| GET    | /api/auth/me          | Get current logged-in user    | Yes            |

Register/Login body example:
```json
{ "name": "Ali", "email": "ali@example.com", "password": "secret123" }
```

Use the returned `token` in subsequent requests:
```
Authorization: Bearer <token>
```

### Visitors (all require auth)
| Method | Route                     | Description                              |
|--------|----------------------------|--------------------------------------------|
| POST   | /api/visitors               | Check in a new visitor                    |
| GET    | /api/visitors               | List visitors (filters: ?status=, ?date=) |
| GET    | /api/visitors/:id            | Get a single visitor                      |
| PUT    | /api/visitors/:id             | Update visitor details                    |
| PUT    | /api/visitors/:id/checkout    | Mark visitor as checked out               |
| DELETE | /api/visitors/:id             | Delete a visitor record                   |

Check-in body example:
```json
{
  "name": "John Doe",
  "phone": "03001234567",
  "email": "john@example.com",
  "purpose": "Meeting",
  "hostName": "Sara Khan",
  "department": "Sales"
}
```

## Notes
- Passwords are hashed with bcrypt before saving.
- Update `MONGO_URI` in `.env` after you reset your Atlas DB user password.
- CORS is open to all origins by default — restrict it in `server.js` before deploying to production.


Invoke-WebRequest -Uri http://localhost:5000/api/auth/register -Method POST -ContentType "application/json" -Body '{"name":"Ali","email":"ali@example.com","password":"secret123"}' -UseBasicParsing