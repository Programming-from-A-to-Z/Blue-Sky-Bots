import { Agent, CredentialSession } from '@atproto/api';

// Load BLUESKY_USERNAME and BLUESKY_PASSWORD from .env (built into Node 20.12+)
process.loadEnvFile();

const session = new CredentialSession(new URL('https://bsky.social'));
await session.login({
  identifier: process.env.BLUESKY_USERNAME,
  password: process.env.BLUESKY_PASSWORD,
});
const agent = new Agent(session);

// Check for new mentions every 10 seconds
setInterval(checkMentions, 10 * 1000);

async function checkMentions() {
  // Note the time *before* fetching so mentions that arrive mid-check
  // aren't marked as seen without a reply
  const seenAt = new Date().toISOString();
  const notifications = await agent.listNotifications();
  for (const notif of notifications.data.notifications) {
    if (notif.reason === 'mention' && !notif.isRead) {
      console.log('Got a mention!');
      const parent = { uri: notif.uri, cid: notif.cid };
      // If the mention is inside a thread, keep the reply in that thread
      const root = notif.record.reply?.root ?? parent;
      const record = {
        $type: 'app.bsky.feed.post',
        text: 'Hello',
        reply: { root, parent },
      };
      await agent.post(record);
      console.log('Replied with Hello');
    }
  }
  await agent.updateSeenNotifications(seenAt);
}
