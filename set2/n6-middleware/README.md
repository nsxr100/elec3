# N6: Middleware and API Testing

Run from this activity folder:

```powershell
node index.js
```

Port 8002; in-memory resource: students.

| Method | URL | Meaning |
| --- | --- | --- |
| GET | /api/students | Get all items |
| GET | /api/students/:id | Get one or 404 |
| POST | /api/students | Create; returns 201 |
| PUT | /api/students/:id | Replace editable fields |
| DELETE | /api/students/:id | Remove an item |

POST/PUT JSON needs name and average. Invalid input returns 400.
Use the included Postman collection; data resets after restart.

Logger prints method, URL and time, then next() passes to the JSON-header middleware. Its next() runs the route. Test all five endpoints in Postman or Thunder Client yourself.
