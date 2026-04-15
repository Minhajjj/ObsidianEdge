const https = require('https');
const fs = require('fs');

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        return download(response.headers.location, dest).then(resolve).catch(reject);
      }
      const file = fs.createWriteStream(dest);
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
};

const images = [
  { url: 'https://images.unsplash.com/photo-1620331307682-1dd051660685?q=80&w=1200&auto=format&fit=crop', name: 'hero.jpg' },
  { url: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=800&auto=format&fit=crop', name: 'service-hair.jpg' },
  { url: 'https://images.unsplash.com/photo-1629363447990-eb887f43ad83?q=80&w=800&auto=format&fit=crop', name: 'service-skin.jpg' },
  { url: 'https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?q=80&w=800&auto=format&fit=crop', name: 'service-nails.jpg' },
  { url: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1200&auto=format&fit=crop', name: 'work-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1600948836101-f9ff15e4a5cc?q=80&w=800&auto=format&fit=crop', name: 'work-2.jpg' },
  { url: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=800&auto=format&fit=crop', name: 'work-3.jpg' },
  { url: 'https://images.unsplash.com/photo-1603986877295-d0ffdef5ea30?q=80&w=800&auto=format&fit=crop', name: 'work-4.jpg' },
  { url: 'https://images.unsplash.com/photo-1595476108010-b4d1f10cfb14?q=80&w=800&auto=format&fit=crop', name: 'reason-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=800&auto=format&fit=crop', name: 'reason-2.jpg' },
  { url: 'https://images.unsplash.com/photo-1512496015851-a1fbcf69b0fa?q=80&w=800&auto=format&fit=crop', name: 'reason-3.jpg' },
  { url: 'https://images.unsplash.com/photo-1582090697968-3e4b78c6b7ee?q=80&w=800&auto=format&fit=crop', name: 'reason-4.jpg' },
  { url: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=800&auto=format&fit=crop', name: 'gallery-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1516975080661-46bd8e14620f?q=80&w=800&auto=format&fit=crop', name: 'gallery-2.jpg' },
  { url: 'https://images.unsplash.com/photo-1620331311520-246422fd82f9?q=80&w=800&auto=format&fit=crop', name: 'gallery-3.jpg' },
  { url: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=800&auto=format&fit=crop', name: 'gallery-4.jpg' },
  { url: 'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=800&auto=format&fit=crop', name: 'gallery-5.jpg' },
  { url: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=800&auto=format&fit=crop', name: 'gallery-6.jpg' },
];

fs.mkdirSync('./public/images', { recursive: true });

Promise.all(images.map(img => download(img.url, './public/images/' + img.name)))
  .then(() => console.log('Downloaded all images'))
  .catch(console.error);
