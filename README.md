🎬 ShortFlix — Mini Video Streaming Platform

A full-stack take-home assignment for the DCITM Full-Stack Developer role.

🚀 Overview

ShortFlix is a mini Netflix/TikTok-style platform built with Next.js, featuring a modern UI, vertical short-video player, swipe navigation, and a lightweight Node.js API.
Users can browse shorts, search/filter them, swipe vertically to navigate full-screen videos, and even add their own clips in real time through a simple POST form.

This project is fully deployed on Vercel and uses in-memory APIs (no database required), as requested in the assignment.

🛠️ Tech Stack
Frontend

⚛️ Next.js 14 (App Router)

🎨 TailwindCSS v4 (with custom colors & gradients)

📱 Mobile-first responsive layout

🎥 Full-screen swipe viewer (TikTok-style)

Backend

🌐 Next.js API Routes

🟢 GET /api/shorts – returns list of videos

🟢 POST /api/shorts – adds new video (in-memory)

Deployment

▲ Vercel – live frontend + API hosting

✨ Features
🎥 Short Video Grid (Netflix-Style)

Clean card layout

Titles + tags displayed

Responsive on all devices

📱 Swipeable Full-Screen Viewer

Swipe up/down to navigate shorts

Auto-play selected short

Loop playback

Smooth transitions

Scroll snapping for natural TikTok-like UX

🔎 Search & Filtering

Filter by title or tags

Instant results

➕ Add Your Own Shorts (POST Demo)

Simple floating form

Adds new videos dynamically

New videos instantly appear in swipe mode

🎨 Aesthetic Theme

Red–Black–Ash modern color palette

Gradient title text

Glow effects on hover

Beautiful buttons with red → ash → black gradient

📡 API Endpoints
GET /api/shorts

Returns an array of 5–10 short video objects:

[
{
"id": 1,
"videoUrl": "https://example.com/video.mp4",
"title": "Sample Title",
"tags": ["tag1", "tag2"]
}
]

POST /api/shorts

Adds a new short (stored in memory):

{
"title": "New Clip",
"videoUrl": "https://example.com/video.mp4",
"tags": ["fun", "short"]
}

🧪 How to Run Locally
npm install
npm run dev

Open:

👉 http://localhost:3000

🧱 Project Structure
shortflix/
├─ app/
│ ├─ page.js → main UI
│ ├─ layout.js → global layout
│ ├─ globals.css → global theme
│ └─ api/
│ └─ shorts/
│ └─ route.js → GET + POST API
├─ public/
├─ package.json
├─ README.md
└─ next.config.js

🌐 Deployment

Deploy instantly using Vercel:

vercel deploy

Frontend will be live at:

https://your-app.vercel.app

API will be live at:

https://your-app.vercel.app/api/shorts

As required, the frontend hits the live API—no localhost requests.

🚧 Possible Improvements (Future Work)

❤️ Like button (localStorage persistence)

💬 Comment drawer on each short

⏭ Auto-next when short ends

🌗 Theme toggle (Dark/Ash vs Light)

🔄 Realtime storage or database integration

👤 Authentication and user-submitted playlists

📬 Contact

Rimon Debnath
Full-Stack Engineer
GitHub: https://github.com/rimonok12

Email: rimonok12@gmail.com
