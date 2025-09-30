import dotenv from 'dotenv';
import { AtpAgent } from '@atproto/api';

dotenv.config();

const agent = new AtpAgent({
  service: 'https://bsky.social',
});

await agent.login({
  identifier: process.env.BLUESKY_USERNAME,
  password: process.env.BLUESKY_PASSWORD,
});

postIt('Hello Blue Sky!');

async function postIt(txt) {
  const record = {
    $type: 'app.bsky.feed.post',
    text: txt,
  };
  const response = await agent.post(record);
  console.log('Posted single skeet!', response.validationStatus, response.uri);
}
