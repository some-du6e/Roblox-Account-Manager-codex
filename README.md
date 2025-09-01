# Roblox Account Manager Neutralino Rewrite

This project is a rewrite of the [Roblox Account Manager](https://github.com/ic3w0lf22/Roblox-Account-Manager) using [NeutralinoJS](https://neutralino.js.org/). It uses Chrome in browser mode and stores simple account profiles that open Roblox in separate Chrome user data directories.

## Development

```
npm install -g @neutralinojs/neu
neu run
```

This opens the app in Chrome via Neutralino's browser mode.

## Usage

- Add a username in the form field and click **Add Account**.
- Click **Open** next to an account to launch Roblox in Chrome with a dedicated profile directory.
- Log in once in the opened window; subsequent launches for that username will reuse the session.
