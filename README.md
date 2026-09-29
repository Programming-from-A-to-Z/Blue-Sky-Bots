# Bluesky Bots

Example [Bluesky](https://bsky.app) bots in Node.js, built with the official [`@atproto/api`](https://www.npmjs.com/package/@atproto/api) library.

| File           | What it does                                                   |
| -------------- | -------------------------------------------------------------- |
| `bot-basic.js` | Posts a single text post ("skeet").                            |
| `bot-img.js`   | Draws a random walk on a canvas and posts it as an image.      |
| `bot-reply.js` | Runs continuously and replies "Hello" whenever it's mentioned. |

## Setup

1. Install [Node.js](https://nodejs.org) 20.12 or newer (check with `node --version`).
2. Install dependencies:

   ```sh
   npm install
   ```

3. Create an account for your bot on Bluesky, then make an **app password** under **Settings → Privacy and security → App passwords**. Don't use your real account password.
4. Copy `env-sample` to a new file called `.env`:

   ```sh
   cp env-sample .env
   ```

   Then fill in your bot's handle and app password:

   ```
   BLUESKY_USERNAME=yourbot.bsky.social
   BLUESKY_PASSWORD=xxxx-xxxx-xxxx-xxxx
   ```

   `.env` is listed in `.gitignore`, so your password won't be committed. Node reads this file itself with `process.loadEnvFile()`, so you don't need the `dotenv` package.

## Running the bots

```sh
npm run basic   # post "Hello Blue Sky!"
npm run img     # post a random walk image
npm run reply   # listen for mentions and reply
```

## Resources

- [AT Protocol docs](https://atproto.com/docs)
- [Bluesky developer docs](https://bsky.network/docs/protocol-services)
- [`@atproto/api` on npm](https://www.npmjs.com/package/@atproto/api)
- [Bluesky rate limits](https://bsky.network/docs/rate-limits)
