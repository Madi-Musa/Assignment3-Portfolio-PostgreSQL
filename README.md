# Assignment 2: Personal Portfolio Management System

**Name:** Madi Mussa  
**Group:** SE-2509

## Objective

The objective of this assignment is to create a REST API
using Node.js, Express.js and MVC architecture.

## Project Setup

I initialized a Node.js project and installed Express.

```bash
npm init -y
npm install express
node app.js
```

## MVC Architecture

- Model: Stores profile data.
- Controller: Handles CRUD operations.
- Routes: Defines API endpoints.
- Middleware: Validates requests.
- App.js: Configures the Express server.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/profiles | Get all profiles |
| GET | /api/profiles/:id | Get profile by ID |
| POST | /api/profiles | Create profile |
| PUT | /api/profiles/:id | Update profile |
| DELETE | /api/profiles/:id | Delete profile |

## Postman Testing

### Test 1: Get All Profiles

I retrieved all profiles using a GET request.

![GET All](screenshots/get-all.png)

### Test 2: Get Profile by ID

I retrieved a specific profile using its ID.

![GET By ID](screenshots/get-by-id.png)

### Test 3: Create Profile

I created a new profile using a POST request.

![POST](screenshots/post.png)

### Test 4: Update Profile

I updated an existing profile using a PUT request.

![PUT](screenshots/put.png)

### Test 5: Delete Profile

I deleted a profile using a DELETE request.

![DELETE](screenshots/delete.png)

### Test 6: Invalid Request

The validation middleware returned 400 Bad Request.

![400 Error](screenshots/error-400.png)

### Test 7: Profile Not Found

The server returned 404 for a nonexistent profile.

![404 Profile](screenshots/error-404-profile.png)

### Test 8: Unknown Route

The server returned 404 for an undefined route.

![404 Route](screenshots/error-404-route.png)

### Test 9: Internal Server Error

I tested the centralized error-handling middleware.

![500 Error](screenshots/error-500.png)

## Conclusion

During this assignment, I learned how to create
a REST API using Express.js and MVC architecture.
I implemented CRUD operations, validation middleware
and error handling. I tested the API using Postman.