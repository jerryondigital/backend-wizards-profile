# Backend Wizards – Stage 0: Dynamic Profile Endpoint

This is a simple RESTful API built with **Node.js + Express** for the Backend Wizards Stage 0 task.

## 🚀 Endpoint
`GET /me`

### Example Response
```json
{
  "status": "success",
  "user": {
    "email": "jerryofugbudie@gmail.com",
    "name": "Jerry Ofugbudie",
    "stack": "Node.js/Express"
  },
  "timestamp": "2025-10-15T12:34:56.789Z",
  "fact": "Cats sleep 70% of their lives."
}
