import { Agent, CredentialSession } from '@atproto/api';

// Load BLUESKY_USERNAME and BLUESKY_PASSWORD from .env (built into Node 20.12+)
process.loadEnvFile();

const session = new CredentialSession(new URL('https://bsky.social'));
await session.login({
  identifier: process.env.BLUESKY_USERNAME,
  password: process.env.BLUESKY_PASSWORD,
});
const agent = new Agent(session);

await postIt('Hello Blue Sky!');

async function postIt(txt) {
  const record = {
    $type: 'app.bsky.feed.post',
    text: txt,
  };
  const response = await agent.post(record);
  console.log('Posted single skeet!', response.validationStatus, response.uri);
}
