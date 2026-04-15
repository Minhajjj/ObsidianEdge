import fs from 'fs';
import { pipeline } from 'stream/promises';

const imagesToFix = [
  { url: 'https://images.unsplash.com/photo-1620331307682-1dd051660685?q=80&w=1200&auto=format&fit=crop', name: 'hero.jpg' },
  { url: 'https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?q=80&w=800&auto=format&fit=crop', name: 'service-nails.jpg' },
  { url: 'https://images.unsplash.com/photo-1629363447990-eb887f43ad83?q=80&w=800&auto=format&fit=crop', name: 'service-skin.jpg' },
  { url: 'https://images.unsplash.com/photo-1600948836101-f9ff15e4a5cc?q=80&w=800&auto=format&fit=crop', name: 'work-2.jpg' },
  { url: 'https://images.unsplash.com/photo-1603986877295-d0ffdef5ea30?q=80&w=800&auto=format&fit=crop', name: 'work-4.jpg' },
  { url: 'https://images.unsplash.com/photo-1595476108010-b4d1f10cfb14?q=80&w=800&auto=format&fit=crop', name: 'reason-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1512496015851-a1fbcf69b0fa?q=80&w=800&auto=format&fit=crop', name: 'reason-3.jpg' },
  { url: 'https://images.unsplash.com/photo-1582090697968-3e4b78c6b7ee?q=80&w=800&auto=format&fit=crop', name: 'reason-4.jpg' },
  { url: 'https://images.unsplash.com/photo-1516975080661-46bd8e14620f?q=80&w=800&auto=format&fit=crop', name: 'gallery-2.jpg' }
];

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url} - ${res.status}`);
  const fileStream = fs.createWriteStream(dest);
  await pipeline(res.body, fileStream);
  console.log(`Saved: ${dest}`);
}

async function fixAll() {
  for (const img of imagesToFix) {
    try {
      await download(img.url, './public/images/' + img.name);
    } catch (e) {
      console.error(e.message);
    }
  }
}

fixAll();
