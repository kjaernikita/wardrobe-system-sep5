# Unlock Your Wardrobe

The Style Assistant uses the Wardrobe API to generate outfit suggestions with Google Gemini. The browser sends the user's question to the Node.js backend, and the backend calls Gemini using a server-side API key.

## Run locally

You need Node.js with support for `--env-file`, npm, a Gemini API key, and Live Server for VS Code.

1. Open the **integrated terminal** in VS Code and install the API dependencies.

   - Open the project folder in VS Code using **File → Open Folder…**.
   - In the **Explorer** on the left, right-click the `API` folder and select **Open in Integrated Terminal**.
   - On Windows, use **PowerShell**. If the terminal opens with a different shell, click the arrow next to **+** in the terminal panel and select **PowerShell**. Check that the prompt ends in `\API>`. If it opens in the project root, run `cd API` first.
   - Run this command in the terminal and wait for it to finish:

     ```powershell
     npm.cmd install
     ```

   On macOS or Linux, use the default integrated terminal and run `npm install` from the `API` folder.

2. Create `API/.env` next to `server.cjs`:

Insert the following code in the .env file
   ```dotenv
   GEMINI_API_KEY=insert_your_gemini_api_key
   ```

   Replace the placeholder with your own key. Keep `/API/.env` in the repository's `.gitignore` and keep the key out of frontend JavaScript.

3. Start the API from the same terminal:

   ```powershell
   node --env-file=.env server.cjs
   ```

   Keep this terminal open while using the chatbot. The API listens on `http://127.0.0.1:3000`.

4. Open the repository root in VS Code and start Live Server. Open [Style Assistant](http://127.0.0.1:5500/website/styleassistant.html) and send a message such as “What can I wear to a job interview?”

## How the API works

1. `website/styleassistant.js` sends the question as JSON to `POST http://127.0.0.1:3000/api/outfit`.
2. `API/server.cjs` handles the request and calls Gemini.
3. The frontend reads the `answer` field from the JSON response and displays it in the chat.

### Example request and response

Request body with `Content-Type: application/json`:

```json
{
  "question": "What can I wear to a job interview?"
}
```

Example response body:

```json
{
  "answer": "Pair a white shirt with black tailored trousers for a simple interview outfit."
}
```

## Troubleshooting

| Error | What to check |
| --- | --- |
| `GEMINI_API_KEY mangler i terminalen` | Check that `API/.env` contains a value for `GEMINI_API_KEY` and start the API with `--env-file=.env` from the `API` folder. |
| `ERR_CONNECTION_REFUSED` | Check that the Node.js server is still running on port `3000`. |
| `405 Method Not Allowed` on port `5500` | Check that the chat sends its request to the API on port `3000`. Port `5500` serves the website. |
| CORS error | Open the site using `http://127.0.0.1:5500`, the origin used by the local CORS setup. `localhost:5500` is a different origin. |

## Using the API online

The local API address points to the computer running the browser. A shared online version needs a hosted Node.js backend, a frontend configured to call it, and `GEMINI_API_KEY` set on the host.
