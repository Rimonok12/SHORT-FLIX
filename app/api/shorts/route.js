// app/api/shorts/route.js

let shorts = [
  {
    id: 1,
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    title: 'Big Buck Bunny',
    tags: ['animation', 'funny'],
  },
  {
    id: 2,
    videoUrl: 'https://samplelib.com/lib/preview/mp4/sample-5s.mp4',
    title: 'Sample Clip 5s',
    tags: ['demo', 'short'],
  },
  {
    id: 3,
    videoUrl: 'https://samplelib.com/lib/preview/mp4/sample-10s.mp4',
    title: 'Sample Clip 10s',
    tags: ['demo'],
  },
  {
    id: 4,
    videoUrl: 'https://samplelib.com/lib/preview/mp4/sample-15s.mp4',
    title: 'Fast City B-Roll',
    tags: ['city', 'b-roll'],
  },
  {
    id: 5,
    videoUrl: 'https://samplelib.com/lib/preview/mp4/sample-10s.mp4',
    title: 'Park Walk',
    tags: ['park', 'nature'],
  },
];

// GET /api/shorts?search=...
export async function GET(request) {
  const url = new URL(request.url);
  const search = url.searchParams.get('search');

  if (search) {
    const term = search.toLowerCase();
    const filtered = shorts.filter(
      (s) =>
        s.title.toLowerCase().includes(term) ||
        s.tags.some((t) => t.toLowerCase().includes(term))
    );
    return Response.json(filtered);
  }

  return Response.json(shorts);
}

// POST /api/shorts  (demo in-memory add)
export async function POST(request) {
  const body = await request.json();

  if (!body.videoUrl || !body.title) {
    return Response.json({ error: 'Missing fields' }, { status: 400 });
  }

  const newShort = {
    id: shorts.length + 1,
    videoUrl: body.videoUrl,
    title: body.title,
    tags: body.tags || [],
  };

  shorts.push(newShort);

  return Response.json(newShort);
}
