# Postman Collection

This folder contains a Postman collection to test the Contact Form API used by the app.

- File: `ContactForm.postman_collection.json`
- Endpoint: `POST https://vernanbackend.ezlab.in/api/contact-us/`

## Import & Run
1. Open Postman and click Import.
2. Select `ContactForm.postman_collection.json`.
3. Open the request "Submit Contact (Valid)".
4. Click Send. You should get HTTP 200 and a JSON body like:

```json
{
  "created_at": "2025-10-10T05:40:50.371556Z",
  "email": "test@gmail.com",
  "id": 49,
  "message": "This is a message",
  "name": "Test user",
  "phone": "908766547",
  "updated_at": "2025-10-10T05:40:50.371556Z"
}
```

There are basic tests included to check status and fields.
