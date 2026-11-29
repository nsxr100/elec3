# N5: REST API

Run from this activity folder:

```powershell
node index.js
```

Port 8001; in-memory resource: students.

| Method | URL | Meaning |
| --- | --- | --- |
| GET | /api/students | Get all items |
| GET | /api/students/:id | Get one or 404 |
| POST | /api/students | Create; returns 201 |
| PUT | /api/students/:id | Replace editable fields |
| DELETE | /api/students/:id | Remove an item |

POST/PUT JSON needs name and average. Invalid input returns 400.
Use the included Postman collection; data resets after restart.
