# README: Unlock Your Wardrobe

Unlock Your Wardrobe is a digital wardrobe where you can save clothing items,
browse outfits, and mark outfits as favourites. The Style Assistant uses
Google Gemini to suggest outfits based on the clothes in your wardrobe.

Node.js runs the website and API, and PostgreSQL stores the wardrobe data.

## 0. Prerequisites

You need:

- A running PostgreSQL server and an account that can create databases and roles.
- DataGrip (or similar SQL database GUI tool) to connect to PostgreSQL and run the SQL scripts.
- Node.js with support for `--env-file`, plus npm. 
- VS Code to open the project and run the API.
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey).

Clone or download the repository from GitHub. In VS Code, choose
**File → Open Folder…** and select the folder that contains `API`, `database`,
and `website`.

### 0.1 Node.js installation guide

1. *Download the installer for your operating system from the [Node.js website](https://nodejs.org/en/download).*
2. *Run the installer and keep the default options. The installer includes npm.*
3. *Restart VS Code after installation so its terminal can find Node.js.*

## 1. Set up the database in DataGrip

1. Open DataGrip and connect to your local PostgreSQL server with an account
   such as `postgres`.
2. Create an empty database named `wardrobe` if you are setting up the project
   for the first time.
3. Open a query console connected to `wardrobe`. Run `SELECT current_database();`
   and check that the result is `wardrobe`.
4. Run the scripts from the `database` folder in this order.

| Order | SQL script | What it does |
| --- | --- | --- |
| 1 | `1. create_tables.sql` | Creates the `wardrobe` schema and its tables, including the `colour` and `is_favourite` columns. |
| 2 | `2. grant-api-access.sql` | Sets up API access and inserts the clothing categories used by the Add to Wardrobe form. |
| 3 | `3. demo-data.sql` | Adds a demo user, a wardrobe, clothing items, and outfits. Run it once on a fresh setup. |

**Before running script 2**, check whether the API role already exists.

```sql
SELECT rolname
FROM pg_roles
WHERE rolname = 'wardrobe_api';
```

- **No rows returned.** Run the `CREATE ROLE` statement with a *password* of your
  choice, then run the rest of script 2. Keep the password placeholder in the
  repository file.
- **`wardrobe_api` is returned.** Skip the `CREATE ROLE` statement and run the
  rest of script 2. Use the existing role password in `API/.env`. The role
  belongs to the PostgreSQL server and survives if you recreate the database.

After running script 3, find the `user_id` for the demo wardrobe.

```sql
SELECT user_id, wardrobe_name
FROM wardrobe.wardrobe
ORDER BY user_id;
```

On a fresh setup, the demo wardrobe uses `user_id` `1`. If you already have a
working wardrobe database, use the query above to find the existing
`user_id`. The website uses the configured wardrobe without a sign-in step.

## 2. Install the API dependencies in VS Code

1. In the VS Code **Explorer**, right-click the `API` folder and select
   **Open in Integrated Terminal**.
2. Check that the terminal path ends in `API`, the folder that contains
   `server.cjs` and `package.json`.
3. Run this command in that terminal.

   ```sh
   npm install
   ```

   If Windows PowerShell blocks `npm.ps1`, run `npm.cmd install` instead.

## 3. Configure the API

In the VS Code **Explorer**, right-click the `API` folder, select **New File**,
and name it `.env`. The file should sit next to `server.cjs`.

Add the following to `API/.env`.

```dotenv
GEMINI_API_KEY=your_gemini_api_key <- change this
PGHOST=127.0.0.1
PGPORT=5432
PGDATABASE=wardrobe
PGUSER=wardrobe_api
PGPASSWORD=your_wardrobe_api_password <- change this
WARDROBE_USER_ID=1
```

- Replace `GEMINI_API_KEY` with your own Gemini API key.
- Replace `PGPASSWORD` with the password for `wardrobe_api`.
- Set `WARDROBE_USER_ID` to the `user_id` you found in DataGrip.
- Update `PGHOST` and `PGPORT` if your PostgreSQL server uses a different host
  or port.

Each team member creates their own `.env` file. Keep `API/.env` and real
passwords out of Git.

## 4. Start the API and open the website

Run this command in the same VS Code terminal, with the path ending in `API`.

```sh
node --env-file=.env server.cjs
```

When the terminal shows that the API is running, open
[Unlock Your Wardrobe](http://127.0.0.1:3000/) in your browser. Keep the terminal
open while using the app.

After editing `.env` or `server.cjs`, press **Ctrl+C** in the terminal and run
the start command again.

## 5. Test the setup

1. Open **Wardrobe** and check that the demo clothes are visible.
2. Open **Add to Wardrobe**. Add **Purple corduroy shirt** with **Top** as its
   category and **Purple** as its colour. Return to **Wardrobe**, refresh the
   page, and check that the shirt is still there.
3. Open **Explore Outfits** and check that **Everyday Casual** and
   **Weekend Outfit** appear. The demo outfits have names but may contain no
   clothing items.
4. Mark **Everyday Casual** as a favourite. Refresh the page and check that it
   is still marked and appears on the favourites page.
5. Open **Style Assistant** and ask, “How can I style my purple corduroy shirt
   using clothes I already own?” Check that the suggestion uses items from
   your wardrobe.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| Script 2 says `role "wardrobe_api" already exists`. | Skip the `CREATE ROLE` statement and run the rest of script 2 against `wardrobe`. |
| The browser cannot connect to port `3000`. | Check that `server.cjs` is running in the VS Code terminal. |
| The server says `GEMINI_API_KEY` is missing. | Check that `API/.env` contains the key and that you started the server with `node --env-file=.env server.cjs` from the `API` folder. |
| PostgreSQL rejects the connection. | Check that PostgreSQL is running and that the host, port, username, and password in `.env` match your local setup. |
| The API cannot find a wardrobe. | Check that `WARDROBE_USER_ID` matches a `user_id` in `wardrobe.wardrobe`. |
| Saving clothes or loading outfits fails. | Check the API terminal for the error. Make sure all `GRANT` statements in script 2 ran against `wardrobe`. |
| Gemini returns HTTP `503`. | Try the Style Assistant again later. You can still test whether clothes and favourites are saved by refreshing their pages. |
