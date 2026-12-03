# N6 — Middleware and API Testing

**Student:** Jessie B. Maralit | **Section:** IV-BSIT A | **Course:** ELEC 3

This API stores students in an in-memory JavaScript array. Data resets when the server restarts.

N6 copies N5 and adds `loggerMiddleware()` and `jsonMiddleware()`; each calls `next()` before the route handler.

Run in the `n6-middleware` folder:

```powershell
node server.js
```

Base URL: `http://localhost:8002`

| HTTP method | Endpoint | Action | Successful status |
|---|---|---|---|
| GET | `/api/students` | List all students | 200 |
| GET | `/api/students/1` | Get student by ID | 200 |
| POST | `/api/students` | Add student from JSON body | 201 |
| PUT | `/api/students/1` | Update student by ID | 200 |
| DELETE | `/api/students/1` | Delete student by ID | 200 |

POST and PUT JSON body example:

```json
{ "name": "Taylor", "section": "IV-BSIT A" }
```

Missing IDs return `404` JSON. Missing name/section or invalid JSON returns `400` JSON.
Test POST, PUT and DELETE using Thunder Client or Postman (they cannot be tested by just browsing to a URL).
