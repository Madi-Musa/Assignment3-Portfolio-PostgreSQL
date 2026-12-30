# Assignment 3: API and Database Integration with PostgreSQL

## Personal Portfolio Management System

Name: Madi Mussa  
Group: SE-2509  
Course: Web Technologies 2

## Project Description

This project is an improved version of Assignment 2. The main purpose is to connect an Express.js REST API to a PostgreSQL database.

Instead of storing profiles in a JavaScript array, the application now stores them in PostgreSQL.

The project supports CRUD operations, title filtering, input validation and error handling.

## Technologies Used

- Node.js
- Express.js
- PostgreSQL
- pgAdmin 4
- Postman
- dotenv
- pg

## Project Structure

```text
config/
    db.js
controllers/
    profileController.js
database/
    schema.sql
    seed.sql
middleware/
    validateProfile.js
models/
    profileModel.js
routes/
    profileRoutes.js
screenshots/
app.js
.env.example
.gitignore
package.json
package-lock.json
README.md
```

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

The PostgreSQL and dotenv packages were added using:

```bash
npm install pg dotenv
```

### 2. Create the database

Open pgAdmin 4 and create a database named `portfolio_db`.

![Database created](screenshots/01-database-created.png)

### 3. Configure environment variables

Create a `.env` file using `.env.example`.

```env
PGHOST=localhost
PGPORT=5432
PGDATABASE=portfolio_db
PGUSER=postgres
PGPASSWORD=your_password
```

The `.env` file and `node_modules` folder are excluded using `.gitignore`.

### 4. Database connection

The application uses `pg.Pool` to connect to PostgreSQL.

Before starting the Express server, the application checks the database connection.

```sql
SELECT current_database() AS db;
```

![Database connection](screenshots/02-database-connection.png)

### 5. Create the profiles table

Open the Query Tool for `portfolio_db` and execute `database/schema.sql`.

```sql
CREATE TABLE profiles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    professional_title VARCHAR(100) NOT NULL,
    bio TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

![Table creation](screenshots/03-schema-created.png)

### 6. Insert sample data

Execute `database/seed.sql` after creating the table.

```sql
INSERT INTO profiles (name, email, professional_title)
VALUES
('Arman', 'arman@example.com', 'Backend Developer'),
('Dias', 'dias@example.com', 'Frontend Developer'),
('Aruzhan', 'aruzhan@example.com', 'Data Analyst');
```

Check the inserted profiles:

```sql
SELECT * FROM profiles ORDER BY id;
```

![Seed data](screenshots/04-seed-data.png)

### 7. Start the server

```bash
node app.js
```

Base URL:

http://localhost:3000

## MVC Architecture

- Model: Executes SQL queries and communicates with PostgreSQL.
- Controller: Processes requests and returns responses.
- Routes: Defines API endpoints.
- Middleware: Validates incoming data.
- Config: Manages the database connection pool.

All SQL queries containing user input use parameterized values such as `$1` and `$2`.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/profiles | Get all profiles |
| GET | /api/profiles/:id | Get a profile by ID |
| GET | /api/profiles?title=developer | Filter profiles by title |
| POST | /api/profiles | Create a new profile |
| PUT | /api/profiles/:id | Update a profile |
| DELETE | /api/profiles/:id | Delete a profile |

## Validation and Error Handling

The name, email and professional_title fields are required.

The bio field is optional.

The application also checks email formats, profile IDs and duplicate email addresses.

| Status Code | Description |
|-------------|-------------|
| 200 | Successful request |
| 201 | Profile created |
| 204 | Profile deleted |
| 400 | Invalid request |
| 404 | Profile or route not found |
| 409 | Duplicate email |
| 500 | Internal server error |

## API Testing

### Test 1: Get all profiles

Expected: 200 OK and three profiles.

Actual: 200 OK, three profiles returned.

![Get all profiles](screenshots/05-get-all.png)

### Test 2: Filter profiles by title

Request: GET /api/profiles?title=developer

Expected: 200 OK and two developer profiles.

Actual: 200 OK, two profiles returned.

![Title filter](screenshots/06-get-filter.png)

### Test 3: Filter with no matching profiles

Request: GET /api/profiles?title=doctor

Expected: 200 OK and an empty array.

Actual: 200 OK, empty array returned.

![Empty filter](screenshots/07-get-empty.png)

### Test 4: Create a profile

Request: POST /api/profiles

```json
{
    "name": "Dana",
    "email": "dana@example.com",
    "professional_title": "Designer"
}
```

Expected: 201 Created.

Actual: 201 Created, profile ID 4.

![Create profile](screenshots/08-post-create.png)

### Test 5: Persistence check in Postman

The server is restarted without running the SQL scripts again.

Request: GET /api/profiles/4

Expected: 200 OK and Dana's profile.

Actual: 200 OK, Dana's profile returned with the same ID and email.

![Persistence in Postman](screenshots/09-persistence-postman.png)

### Test 6: Persistence check in PostgreSQL

```sql
SELECT * FROM profiles WHERE email = 'dana@example.com';
```

Expected: Dana's profile remains in the database.

Actual: The profile was found with ID 4.

![Database persistence](screenshots/10-persistence-database.png)

### Test 7: Update the profile

Request: PUT /api/profiles/4

```json
{
    "name": "Dana",
    "email": "dana@example.com",
    "professional_title": "Data Engineer"
}
```

Expected: 200 OK.

Actual: 200 OK, professional title updated.

![Update profile](screenshots/11-put-update.png)

### Test 8: Verify the updated profile in PostgreSQL

```sql
SELECT * FROM profiles WHERE id = 4;
```

Expected: Professional title is Data Engineer.

Actual: The title was successfully updated.

![Updated profile in database](screenshots/12-database-updated.png)

### Test 9: Duplicate email

Expected: 409 Conflict.

Actual: 409 Conflict with the message "Email already exists".

![Duplicate email](screenshots/13-error-409.png)

### Test 10: Missing required field

A POST request was sent without the name field.

Expected: 400 Bad Request.

Actual: 400 Bad Request.

![Validation error](screenshots/14-error-400.png)

### Test 11: Delete the profile

Request: DELETE /api/profiles/4

Expected: 204 No Content.

Actual: 204 No Content.

![Delete profile](screenshots/15-delete-profile.png)

### Test 12: Get the deleted profile

Request: GET /api/profiles/4

Expected: 404 Not Found.

Actual: 404 Not Found with the message "Profile not found".

![Profile not found](screenshots/16-error-404.png)

### Test 13: Final database verification

```sql
SELECT * FROM profiles ORDER BY id;
```

Expected: The three original profiles remain.

Actual: Arman, Dias and Aruzhan remain in the database.

![Final database result](screenshots/17-database-final.png)

## Reflection

In this assignment, I learned how to connect an Express application to PostgreSQL and perform CRUD operations using SQL queries.

PostgreSQL provides data persistence because the data remains stored even when the Node.js server is stopped or restarted.

One issue I encountered was placing the config folder and .env file inside the controllers folder. Node.js could not find the database configuration. I resolved this issue by moving both to the main project folder.

## Conclusion

The Express API was successfully integrated with PostgreSQL. CRUD operations, title filtering, validation and error handling were tested using Postman and pgAdmin.