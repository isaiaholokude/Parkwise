# ParkWise Garage

INFR3120 - Assignment 3
By Isaiah Olokude (Student ID: 101021696)

ParkWise is a CRUD web app for a parking garage. You can check in vehicles, see a list of every vehicle in the garage, edit them (for example move a car to a different spot or check it out), and delete them.

Built with Node.js, Express, MongoDB (Mongoose) and EJS. Users log in with their Google or GitHub account.

**Live site:** https://YOUR-APP-NAME.onrender.com  (deployed on Render, database on MongoDB Atlas)

![Home page](docs/screenshots/home.png)

## Features

- Splash / home page that shows how many spots are open
- Shared header and footer (EJS partials)
- Directory page that lists all the vehicles in the database, with search and a filter by level
- Add, edit and delete vehicles
- Delete confirmation page before anything is deleted, and a success message after
- Validation on the server (required fields, plate format, spot 1-150) with error messages on the form
- Two vehicles can't be put in the same spot
- Log in with Google or GitHub
- Anyone can view the directory, but only logged in users can add, edit or delete vehicles

## Login (Google and GitHub)

Login uses Passport.js with `passport-google-oauth20` and `passport-github2`.

- The login page (`/login`) has a "Log in with Google" and a "Log in with GitHub" button.
- The first time someone logs in, they are saved in the `users` collection (`models/user.js`).
- Sessions are stored in MongoDB with `express-session` and `connect-mongo`, so you stay logged in.
- `config/auth.js` has a `requireAuth` middleware. It is used on every add, edit and delete route in `routes/vehicles.js`, so if you are not logged in you get sent to the login page.
- When you are not logged in, the Check In, Edit and Delete buttons are hidden and the directory is view only.

![Login page](docs/screenshots/login.png)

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
- The Google/GitHub client secrets and the session secret are also in `.env`.
- The login cookie is `httpOnly`, `sameSite=lax`, and HTTPS only when the site is deployed.
- Log out is a POST request.

## How to run it

1. Install the packages:
   ```
   npm install
   ```
2. Make a free cluster on [MongoDB Atlas](https://www.mongodb.com/), add a database user, allow your IP address, and copy the connection string (Connect > Drivers).
3. Set up the Google and GitHub logins (see below).
4. Copy `.env.example` to a new file called `.env` and fill it in:
   ```
   PORT=3000
   MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/parkwise?retryWrites=true&w=majority
   SESSION_SECRET=any-long-random-string
   GOOGLE_CLIENT_ID=...
   GOOGLE_CLIENT_SECRET=...
   GITHUB_CLIENT_ID=...
   GITHUB_CLIENT_SECRET=...
   ```
5. (Optional) add some sample vehicles. This deletes any vehicles that are already there.
   ```
   npm run seed
   ```
6. Start the app and go to http://localhost:3000
   ```
   npm start
   ```

### Google login setup

1. Go to the [Google Cloud Console](https://console.cloud.google.com/) and make a new project.
2. APIs & Services > OAuth consent screen: pick "External", fill in the app name and your email, and save.
3. APIs & Services > Credentials > Create Credentials > OAuth client ID > "Web application".
4. Under "Authorized redirect URIs" add:
   - `http://localhost:3000/auth/google/callback`
   - `https://YOUR-APP-NAME.onrender.com/auth/google/callback`
5. Copy the Client ID and Client Secret into `.env`.

### GitHub login setup

1. GitHub > Settings > Developer settings > OAuth Apps > New OAuth App.
2. Homepage URL: your site address. Authorization callback URL: `https://YOUR-APP-NAME.onrender.com/auth/github/callback` (or `http://localhost:3000/auth/github/callback` for testing locally).
3. Copy the Client ID, then generate a Client Secret, and put both in `.env`.

## Deployment

- **Database:** MongoDB Atlas (cloud). In Network Access I allowed `0.0.0.0/0` so the Render server can connect.
- **Website:** Render (Web Service connected to this GitHub repo).
  - Build command: `npm install`
  - Start command: `npm start`
  - Environment variables: the same ones as `.env`, plus `NODE_ENV=production`. (`BASE_URL` can be left out - the app works out its own address for the login callbacks.)

## Routes

| Method | Route | What it does | Login needed? |
|---|---|---|---|
| GET | / | Home page | No |
| GET | /vehicles | List all vehicles | No |
| GET | /vehicles/add | Show the add form | Yes |
| POST | /vehicles/add | Add a vehicle | Yes |
| GET | /vehicles/edit/:id | Show the edit form | Yes |
| POST | /vehicles/edit/:id | Save changes | Yes |
| GET | /vehicles/delete/:id | Delete confirmation page | Yes |
| POST | /vehicles/delete/:id | Delete the vehicle | Yes |
| GET | /privacy | Privacy policy (linked on the Google login screen) | No |
| GET | /login | Login page | No |
| GET | /auth/google, /auth/github | Start logging in with Google / GitHub | No |
| GET | /auth/google/callback, /auth/github/callback | Where Google / GitHub send you back | No |
| POST | /logout | Log out | Yes |

## Folder structure

```
app.js            express setup, middleware, routes
server.js         loads .env, connects to the database, starts the server
config/           db.js (database), passport.js (Google/GitHub login), auth.js (requireAuth), seed.js
models/           vehicle.js and user.js (Mongoose schemas)
controllers/      vehicle.js (CRUD logic), index.js (home page)
routes/           index.js, vehicles.js, auth.js (login/logout)
views/            EJS pages + partials/header.ejs and partials/footer.ejs
public/           css/style.css, img/
docs/             project plan (Word) and screenshots
```

## Screenshots

Directory when logged in (Edit and Delete buttons):

![Directory logged in](docs/screenshots/loggedin-directory.png)

Directory when not logged in (view only):

![Directory guest](docs/screenshots/guest-directory.png)

Delete confirmation:

![Delete confirmation](docs/screenshots/delete-confirm.png)

## Project plan

The project plan is in `docs/ParkWise_Project_Plan.docx`.
