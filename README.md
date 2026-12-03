# README: Unlock Your Wardrobe

Unlock Your Wardrobe is a digital wardrobe. You can save clothing items and ask
the Style Assistant for outfit suggestions based on the clothes you own.

The app uses Node.js to run the website and API, PostgreSQL to store clothing
items, and Google Gemini to generate outfit suggestions.

## Before you start

You need:

- A running PostgreSQL server and a PostgreSQL username and password.
- DataGrip to connect to PostgreSQL and run the setup scripts.
- Node.js with support for `--env-file`, plus npm.
- VS Code to open the project and run the API.
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey).

Clone or download the repository from GitHub. In VS Code, choose
**File → Open Folder…** and select the project folder that contains `API`,
`database`, and `website`.

## 1. Set up the database in DataGrip

1. Open DataGrip and connect to your local PostgreSQL server.
2. If you are setting up the project for the first time, create a database named
   `wardrobe`. In DataGrip, you can right-click the PostgreSQL data source and
   select **New → Database**.
3. Select the `wardrobe` database. Open a query console for that database, or open
   each SQL file and select the `wardrobe` database as its connection.
4. Run the scripts below in order. Use the PostgreSQL account that owns the
   database tables and can create roles, such as your local `postgres` account.

| Order | SQL script | When to run it |
| --- | --- | --- |
| 1 | `database/create_tables.sql` | Run on a new `wardrobe` database. It creates the schema and tables. |
| 2 | `database/grant-api-access.sql` | Run if the `wardrobe_api` role does not exist. Before running it, replace the password placeholder in the SQL you execute with a password of your choice. Keep the placeholder in the repository file. |
| 3 | `database/complete-wardrobe-setup.sql` | Run after the tables and `wardrobe_api` role exist. It adds the `colour` column if needed, adds the categories used by the form, and grants the API role the required permissions. |
| 4 | `database/demo-data.sql` | Run once to create a demo user, a wardrobe, and some clothes. Save the `user_id` shown in the results. |

If you already have the project tables and the `wardrobe_api` role, start at
step 3. If you already have a demo wardrobe, use its existing `user_id` instead
of running `demo-data.sql` again. You can find it by running this query in the
`wardrobe` database:

```sql
SELECT user_id, wardrobe_name
FROM wardrobe.wardrobe
ORDER BY user_id;
```

The app uses the demo wardrobe you choose in the next step. There is no sign-in
step in the website.

## 2. Install the API dependencies in VS Code

1. In the VS Code **Explorer**, right-click the `API` folder.
2. Select **Open in Integrated Terminal**. The terminal path should end in `API`,
   the folder that contains `server.cjs` and `package.json`.
3. Run this command in the terminal:

   ```sh
   npm install
   ```

   If Windows PowerShell blocks `npm.ps1`, run `npm.cmd install` instead.

## 3. Create the API configuration file

In the VS Code **Explorer**, right-click the `API` folder, select **New File**,
and name it `.env`. It should be next to `server.cjs`.

Paste this into `API/.env`:

```dotenv
GEMINI_API_KEY=your_gemini_api_key
PGHOST=127.0.0.1
PGPORT=5432
PGDATABASE=wardrobe
PGUSER=wardrobe_api
PGPASSWORD=your_wardrobe_api_password
WARDROBE_USER_ID=your_demo_user_id
```

Replace the three placeholder values:

- `GEMINI_API_KEY` is your Gemini API key.
- `PGPASSWORD` is the password you set for the PostgreSQL role `wardrobe_api`.
- `WARDROBE_USER_ID` is the numeric `user_id` from DataGrip, for example `1`.

If your PostgreSQL server uses a different host or port, update `PGHOST` and
`PGPORT`. Keep `API/.env` out of Git. Each team member creates their own copy
with their local credentials.

## 4. Start the API and open the website

In the same VS Code terminal, with the path ending in `API`, run:

```sh
node --env-file=.env server.cjs
```

When the terminal shows that the Wardrobe API is running, open
[Unlock Your Wardrobe](http://127.0.0.1:3000/) in your browser. Keep the terminal
open while using the app.

To restart after editing `.env` or `server.cjs`, press **Ctrl+C** in that terminal
and run the same command again.

## 5. Test the setup

1. Open [Add to Wardrobe](http://127.0.0.1:3000/add-wardrobe.html).
2. Add **Purple corduroy shirt**. Select **Top** as the category and **Purple** as
   the colour.
3. After saving, check that the shirt appears on the
   [Wardrobe page](http://127.0.0.1:3000/wardrobe.html). You can also open
   [the clothing API](http://127.0.0.1:3000/api/clothing-items) to check that the
   API returns the saved item.
4. Open [Style Assistant](http://127.0.0.1:3000/styleassistant.html) and ask:
   **“How can I style my purple corduroy shirt using clothes I already own?”**
5. Check that the suggestion uses items from your wardrobe.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| The browser cannot connect to port `3000`. | Check that `server.cjs` is running in the VS Code terminal. |
| The server says `GEMINI_API_KEY` is missing. | Check that `API/.env` exists, contains the key, and is loaded by the start command. |
| PostgreSQL rejects the connection. | Check that PostgreSQL is running and that the host, port, username, and password in `.env` match your setup. |
| The API cannot find a wardrobe. | Check that `WARDROBE_USER_ID` matches a `user_id` in `wardrobe.wardrobe`. |
| Saving an item fails. | Check the terminal for the error. Make sure `complete-wardrobe-setup.sql` ran against the `wardrobe` database. |
| The terminal shows that Gemini returned HTTP `503`. | Try the same question again later. You can verify saving separately through the Wardrobe page or clothing API. |
