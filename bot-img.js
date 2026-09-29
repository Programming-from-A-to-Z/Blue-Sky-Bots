import { Agent, CredentialSession } from '@atproto/api';
import { createCanvas } from '@napi-rs/canvas';

// Load BLUESKY_USERNAME and BLUESKY_PASSWORD from .env (built into Node 20.12+)
process.loadEnvFile();

const session = new CredentialSession(new URL('https://bsky.social'));
await session.login({
  identifier: process.env.BLUESKY_USERNAME,
  password: process.env.BLUESKY_PASSWORD,
});
const agent = new Agent(session);

await goSkeet();

async function goSkeet() {
  const img = await generateImage();
  const txt = `random walk: 200 steps`;
  console.log(txt);
  await skeet(txt, img, 'A random walk pattern.');
}

async function skeet(content, img, altText) {
  const skeet = {
    $type: 'app.bsky.feed.post',
    text: content,
  };
  if (img) {
    skeet.embed = {
      $type: 'app.bsky.embed.images',
      images: [
        {
          image: img.blob,
          alt: altText,
          // Lets Bluesky lay out the image before it loads
          aspectRatio: { width: img.width, height: img.height },
        },
      ],
    };
  }
  const response = await agent.post(skeet);
  console.log('Posted image skeet!', response.uri);
}

async function generateImage() {
  const width = 1280;
  const height = 720;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, width, height);

  let x = width / 2;
  let y = height / 2;
  const stepSize = 1;
  for (let i = 0; i < 200; i++) {
    ctx.fillStyle = 'black';
    ctx.fillRect(x, y, stepSize, stepSize);
    const r = Math.floor(Math.random() * 4);
    switch (r) {
      case 0:
        x = x + stepSize;
        break;
      case 1:
        x = x - stepSize;
        break;
      case 2:
        y = y + stepSize;
        break;
      case 3:
        y = y - stepSize;
        break;
    }
  }
  const buffer = canvas.toBuffer('image/png');

  // Upload the image first; the post then references the returned blob
  const response = await agent.uploadBlob(buffer, {
    encoding: 'image/png',
  });

  return { blob: response.data.blob, width, height };
}
