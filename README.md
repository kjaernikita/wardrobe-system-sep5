# README: Unlock Your Wardrobe

Unlock Your Wardrobe lets users add clothing to a digital wardrobe and ask the
Style Assistant for outfit suggestions. The Node.js backend stores clothing
items in PostgreSQL and calls Google Gemini using a server-side API key.

## Run locally

You need Node.js with support for `--env-file`, npm, PostgreSQL, a Gemini API
key for the Style Assistant, and the Live Server extension for VS Code.

### 1. Set up PostgreSQL

Open DataGrip and connect to your local PostgreSQL server.

- **New setup:** Create a database named `wardrobe`. Connect to it and run
  `database/create_tables.sql`, then `database/add-wardrobe-item.sql`.
- **Existing setup:** If you already have the project tables in the `wardrobe`
  database, run `database/add-wardrobe-item.sql`. It adds the `colour` column
  to `wardrobe.clothing_item` if the column is missing.

To test Add to Wardrobe, the database must already contain a wardrobe record
for the app to add the clothing item to.

### 2. Install the API dependencies

1. Open the repository root in VS Code using **File → Open Folder…**.
2. In the **Explorer**, right-click the `API` folder and choose
   **Open in Integrated Terminal**.
3. On Windows, select **PowerShell** if needed and check that the prompt ends
   in `\API>`. Run:

   ```powershell
   npm.cmd install
   ```

   On macOS or Linux, run `npm install` from the `API` folder.

### 3. Configure and start the API

Create a file named `.env` inside `API`, next to `server.cjs`:

```dotenv
GEMINI_API_KEY=your_gemini_api_key
PGHOST=127.0.0.1
PGPORT=5432
PGDATABASE=wardrobe
PGUSER=postgres
PGPASSWORD=your_postgresql_password
```

Replace the placeholders with your own values. Adjust the PostgreSQL settings
if your DataGrip connection uses a different host, port, or username. Keep
`/API/.env` in `.gitignore` and store the Gemini API key on the server side.

From the same terminal in the `API` folder, run:

```sh
node --env-file=.env server.cjs
```

Keep the terminal open while using the app. The API listens on
`http://127.0.0.1:3000`.

### 4. Open and test the website

Start Live Server from the repository root.

- **Add to Wardrobe:** Open [Add to Wardrobe](http://127.0.0.1:5500/website/add-wardrobe.html),
  submit a clothing item, and check that it appears in `wardrobe.clothing_item`
  in DataGrip.
- **Style Assistant:** Open [Style Assistant](http://127.0.0.1:5500/website/styleassistant.html)
  and ask a question such as “What can I wear to a job interview?”
