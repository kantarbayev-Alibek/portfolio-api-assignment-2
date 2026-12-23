# Personal Portfolio API

**Assignment 2** — Web Application Architecture with Express  
**Student** — Kantarbayev Alibek  
**Group** — SE-2513

This project is a REST API for portfolio profiles and their skills. You can create, read, update, and delete both.

## 1. Run the API

Use Node.js 22 or newer. Open a terminal in the project folder.

```sh
npm ci
npm start
```

The server runs at `http://127.0.0.1:3000`. Open `/api/profiles` there to get an empty list (`[]`) on a fresh start. The project was set up with `npm init -y` and `npm install express`. The lockfile lets `npm ci` install the same dependencies.

![Terminal output showing npm ci and the installed Express version as JSON](docs/screenshots/setup.png)

## 2. Follow a request through the code

| File or folder | What it does |
| --- | --- |
| `server.js` | Starts the server on port 3000. |
| `app.js` | Reads JSON with `express.json()`, mounts the router, and handles errors. |
| `routes/` | Matches HTTP methods and paths using `express.Router()`. |
| `middleware/` | Checks that the request body has the required fields. |
| `controllers/` | Calls the model and sends a response with the right status code. |
| `models/` | Stores profiles and skills in arrays. Restarting the server clears the data. |

For example, a POST to `/api/profiles` passes through the router and the validator. The controller asks the model to save the profile, then sends it back as JSON with status `201`.

![VS Code Explorer showing the project folders and Express application code](docs/screenshots/mvc.png)

## 3. Manage profiles

| Method | Path | Success |
| --- | --- | --- |
| GET | `/api/profiles` | `200` with all profiles |
| GET | `/api/profiles/:id` | `200` with one profile |
| POST | `/api/profiles` | `201` with the new profile |
| PUT | `/api/profiles/:id` | `200` with the updated profile |
| DELETE | `/api/profiles/:id` | `204` with an empty response |

Use `Content-Type: application/json` for POST and PUT. Send all four editable fields. The server creates the `id` and an empty `skills` list. PUT keeps the existing ID and skills.

```json
{
  "name": "Sam Rivera",
  "email": "sam.rivera@example.com",
  "title": "Backend Developer",
  "biography": "I build APIs and write integration tests."
}
```

**Postman example** — Create a profile and check the `201` status and the JSON response.

![Expanded Postman report showing the JSON returned when a profile is created](docs/screenshots/profiles.png)

## 4. Manage skills

| Method | Path | Success |
| --- | --- | --- |
| GET | `/api/profiles/:id/skills` | `200` with the profile's skills |
| GET | `/api/profiles/:id/skills/:skillId` | `200` with one skill |
| POST | `/api/profiles/:id/skills` | `201` with the new skill |
| PUT | `/api/profiles/:id/skills/:skillId` | `200` with the renamed skill |
| DELETE | `/api/profiles/:id/skills/:skillId` | `204` with an empty response |

Send `{"name":"Express.js"}` for a skill POST or PUT. Each skill has its own ID and belongs to one profile. Deleting the profile removes its skills.

**Postman example** — Add a skill and check its ID and name in the response.

![Expanded Postman report showing the JSON returned by a skill request](docs/screenshots/skills.png)

## 5. Check errors

| Status | What it means |
| --- | --- |
| `400` | The body is invalid. Examples include missing fields, a bad email, and broken JSON. |
| `404` | The profile, skill, or route does not exist. |
| `500` | The server had an unexpected error. |

The error middleware returns an `error` object with a `code` and a `message`. Field validation can also return a `fields` object.

**Postman example** — Send a profile with missing fields and check that the JSON names each missing field.

![Expanded Postman report showing the 400 response and JSON field errors](docs/screenshots/validation.png)

Run `npm test` to check the `500` case. The test makes the model throw an error and checks that the API returns JSON with status `500`.

![Terminal output showing the passing JSON 500 test and the server starting on port 3000](docs/screenshots/server-error.png)

## 6. Run the full Postman collection

With the server running, import the [Postman collection](postman/portfolio-api.postman_collection.json) and run the three folders in order. The collection saves the IDs returned by the API and uses them in later requests. It removes the sample records when it finishes.

The local Postman CLI run sent **28 requests**. All **80 assertions** passed. The checks cover both HTTP status codes and JSON response values.

![Postman CLI report summary showing 28 requests, 80 passed assertions, and zero failures](docs/screenshots/postman-summary.png)

## Summary

The first GitHub upload grouped the setup, routes, controllers, models, and tests by folder. Profiles and skills use the same request flow and error format. The follow-up update added clearer test evidence and this walkthrough.

## Quick defense walkthrough

1. Start the server with `npm start` and explain what `express.json()` does.
2. Send a POST to create a profile. Show the `201` response and copy the new ID.
3. Use that ID in a GET or add a skill under that profile. Point out how the router, controller, and model work together.
4. Send a body with missing fields to show `400`. Then show how `npm test` checks an unexpected `500`.

## AI assistance

ChatGPT (Codex) helped write the Express code and Postman tests, run the checks, and revise this README.
