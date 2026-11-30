# ParkWise Garage

INFR3120 - Assignment 3

Isaiah Olokude #101021696

ParkWise is a CRUD web app for a parking garage. You can check in vehicles, see a list of every vehicle in the garage, edit them (for example move a car to a different spot or check it out), and delete them.

Built with Node.js, Express, MongoDB (Mongoose) and EJS.

![alt text](image.png)

## Features

- Splash / home page that shows how many spots are open
- Shared header and footer (EJS partials)
- Directory page that lists all the vehicles in the database, with search and a filter by level
- Add, edit and delete vehicles
- Delete confirmation page before anything is deleted, and a success message after
- Validation on the server (required fields, plate format, spot 1-150) with error messages on the form
- Two vehicles can't be put in the same spot

## CSS

I wrote my own CSS in `public/css/style.css` on top of Bootstrap 5. I kept it simple and minimal: a dark navbar, home page banner, title bars and footer, with white boxes for the forms and the level counts.

## Security

- The MongoDB username and password are in a `.env` file, which is in `.gitignore` so it never gets uploaded. `.env.example` shows what it should look like.
- The connection string is used in `config/db.js`, not in `app.js`.
- Helmet sets secure HTTP headers.
- express-rate-limit limits each IP to 300 requests per 15 minutes.
- Only the expected form fields are saved, and Mongoose validates everything before it goes in the database.
- EJS escapes output (`<%= %>`) so HTML/scripts typed into the form don't run.
- Invalid IDs show a 404 page instead of crashing.


## Routes

| Method | Route | What it does |
|---|---|---|
| GET | / | Home page |
| GET | /vehicles | List all vehicles |
| GET | /vehicles/add | Show the add form |
| POST | /vehicles/add | Add a vehicle |
| GET | /vehicles/edit/:id | Show the edit form |
| POST | /vehicles/edit/:id | Save changes |
| GET | /vehicles/delete/:id | Delete confirmation page |
| POST | /vehicles/delete/:id | Delete the vehicle |

## Folder structure

```
app.js            express setup, middleware, routes
server.js         loads .env, connects to the database, starts the server
config/           db.js (database connection), seed.js (sample data)
models/           vehicle.js (Mongoose schema)
controllers/      vehicle.js (CRUD logic), index.js (home page)
routes/           index.js, vehicles.js
views/            EJS pages + partials/header.ejs and partials/footer.ejs
public/           css/style.css, img/
docs/             project plan (Word) and screenshots
```

## Screenshots

Directory:

![Directory](docs/screenshots/directory.png)

Delete confirmation:

![Delete confirmation](docs/screenshots/delete-confirm.png)

## Project plan

The project plan is in `docs/ParkWise_Project_Plan.docx`.
