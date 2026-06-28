# API Documentation

## Base URL
When running locally with Docker:
`http://localhost:5001`

## Endpoints

### 1. Send Email
**POST** `/send-email`

Sends an email using the configured SMTP server and logs the request to Firebase Firestore.

**Request Body:**
```json
{
  "name": "User Name",
  "email": "user@example.com",
  "message": "The content of the message",
  "service": "optional service category (e.g., 'web-development')"
}
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "messageId": "<message-id-from-smtp>",
  "firestoreDocId": "<id-of-created-document>",
  "message": "Email sent..."
}
```

**Error Response (400 Bad Request):**
```json
{
  "error": "Missing required fields: name, email, message"
}
```

**Error Response (500 Internal Server Error):**
```json
{
  "error": "Failed to send email",
  "details": "Error description..."
}
```

### 2. Health Check
**GET** `/health`

Checks if the server is running.

**Response (200 OK):**
```json
{
  "status": "Mail server is running"
}
```
