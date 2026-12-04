# Mobile Notify (SOS)

A lightweight web application that sends alert messages along with your current GPS location to your mobile device using [ntfy](https://ntfy.sh/).

## Features

- **Instant Push Notifications**: Sends messages via HTTP `POST` to an `ntfy.sh` topic (or self-hosted ntfy instance).
- **Automatic Geolocation**: Uses the browser's Geolocation API (`navigator.geolocation`) to attach your current latitude and longitude to each message.
- **High-Priority Alerts**: Dispatches notifications with Priority `4` (High) so alerts stand out on your device.
- **Input Validation**: Prevents sending empty messages and displays an inline error prompt.
- **Private Endpoint Configuration**: Keeps your topic URL out of version control via `.gitignore`.

## Project Structure

```text
Mobile_notify/
├── ntfy.html     # UI markup and styling
├── script.js     # Geolocation lookup, validation, and ntfy POST request
├── config.js     # Local ntfy topic URL configuration (gitignored)
└── .gitignore    # Excludes config.js from Git
```

## Setup

### 1. Subscribe to a topic on your mobile device

1. Install the **ntfy** app on [Android](https://play.google.com/store/apps/details?id=io.heckel.ntfy) or [iOS](https://apps.apple.com/app/ntfy/id1625396347) (or use the ntfy web app).
2. Subscribe to a unique, hard-to-guess topic name (anyone who knows a public `ntfy.sh` topic name can send/read notifications on it).

### 2. Configure `config.js`

`config.js` is listed in `.gitignore` so your topic URL is not committed. Create or update `config.js` in the project root:

```js
const url = "https://ntfy.sh/your-unique-topic";
```

### 3. Run the app

Open `ntfy.html` in your browser, or serve the folder with a local web server (recommended so the browser's Geolocation API has a secure context):

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000/ntfy.html`.

> **Note:** Most browsers require HTTPS or `http://localhost` to allow `navigator.geolocation.getCurrentPosition`.

## Usage

1. Type your message into the input field.
2. Click **Send**.
3. Grant location permission when prompted by your browser.
4. Your subscribed mobile device will receive a notification containing the message and your `latitude,longitude` coordinates.

## Notification Details

In `script.js`, outgoing requests include the following headers:

- `Title`: `Web Applic`
- `Priority`: `4` (High)
- `Tags`: `computer`
- **Body**: `msg recieved : <message> My location: <lat>,<lon>`
