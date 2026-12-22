# Personal Portfolio Management System

**Assignment 2** — Web Application Architecture with Express  
**Student** — Kantarbayev Alibek  
**Group** — SE-2513

## Objective

Build an Express REST API for managing portfolio profiles and their skills. The application uses MVC organization for the API, with JSON as the response format.

## 1. Set up and start the server

The initial setup used `npm init -y` and `npm install express`. To run the completed project with Node.js 22 or newer, open a terminal in the project folder and run:

```sh
npm ci
npm start
```

The API listens on `http://127.0.0.1:3000`. Open `http://127.0.0.1:3000/api/profiles` to see the profile list. It starts as an empty JSON array.

![Clean npm install, Express version, server startup, and the first successful GET request](docs/screenshots/setup.png)

## 2. Organize the application with MVC

| Component | Responsibility |
| --- | --- |
| `server.js` | Starts the HTTP server on port 3000. |
| `app.js` | Enables `express.json()`, mounts the profile router, and defines the JSON error handlers. |
| `routes/` | Defines the HTTP methods and paths using `express.Router()`. The profile router mounts the skill router under each profile. |
| `controllers/` | Finds the requested resource, calls the model, and returns the appropriate status and response. |
| `models/` | Manages profiles and skills in memory. Profiles contain their own arrays of skills. |
| `middleware/` | Validates request bodies and defines the application error type. |

Data lasts for the life of the server process. Restarting the server clears the arrays.

![Project structure and modular routing source](docs/screenshots/mvc.png)

## 3. Manage profiles

| Method | Endpoint | Success | Result |
| --- | --- | --- | --- |
| GET | `/api/profiles` | 200 | Array of profiles |
| GET | `/api/profiles/:id` | 200 | One profile |
| POST | `/api/profiles` | 201 | Created profile and its `Location` header |
| PUT | `/api/profiles/:id` | 200 | Updated profile |
| DELETE | `/api/profiles/:id` | 204 | Empty response |

Send a JSON object with `Content-Type: application/json` for POST and PUT. Each of the four fields below is required. The server generates the profile's `id` and starts its `skills` array empty. A profile PUT replaces the four editable fields and preserves the ID and skills.

```json
{
  "name": "Sam Rivera",
  "email": "sam.rivera@example.com",
  "title": "Backend Developer",
  "biography": "I build APIs and write integration tests."
}
```

![Postman results for profile creation, retrieval, update, deletion, and the GET after deletion](docs/screenshots/profiles.png)

## 4. Manage skills

| Method | Endpoint | Success | Result |
| --- | --- | --- | --- |
| GET | `/api/profiles/:id/skills` | 200 | Array of skills for that profile |
| GET | `/api/profiles/:id/skills/:skillId` | 200 | One skill |
| POST | `/api/profiles/:id/skills` | 201 | Created skill and its `Location` header |
| PUT | `/api/profiles/:id/skills/:skillId` | 200 | Renamed skill |
| DELETE | `/api/profiles/:id/skills/:skillId` | 204 | Empty response |

Send `{"name":"Express.js"}` as the JSON body for a skill POST or PUT. A skill has a server-generated ID and belongs to one profile. Deleting a profile also removes its skills.

![Postman results for the skill endpoints and preservation of skills after a profile update](docs/screenshots/skills.png)

## 5. Validate input and handle errors

Validation checks for a JSON object with the required non-empty strings and a valid email format. The error response has an `error.code` and an `error.message`. Field validation also reports problems in `error.fields`.

| Status | Condition |
| --- | --- |
| 400 | Required fields are missing or invalid, the body has the wrong shape, or the JSON cannot be parsed |
| 404 | The profile, skill, or route was not found |
| 500 | An unexpected server error occurred |

![Postman results for invalid input, rejected updates, and an unknown route](docs/screenshots/validation.png)

The `npm test` check simulates a model failure and verifies that the centralized middleware logs the failure and returns a generic JSON 500 response.

![Node test confirming the JSON 500 response](docs/screenshots/server-error.png)

## 6. Run the Postman checks

Import [the Postman collection](postman/portfolio-api.postman_collection.json) and run all three folders in order. The collection saves generated IDs for later requests and deletes the sample resources at the end of each folder. Its default base URL is `http://127.0.0.1:3000`.

With the server running, the same collection can be run locally through Postman CLI.

```sh
postman collection run postman/portfolio-api.postman_collection.json --no-report-events
```

The recorded Postman CLI run completed **28 requests and passed 80 assertions**.

![Postman CLI run summary showing 28 requests, 80 passed assertions, and zero failures](docs/screenshots/postman-summary.png)

## Summary

The work started with the Express server and the profile data model. The profile routes and controllers were added first, then the same structure was used for skills. Shared validation and error handling kept response formats consistent. The Postman collection confirmed the resource lifecycles and error responses, and the isolated server test checked the unexpected-error path.
