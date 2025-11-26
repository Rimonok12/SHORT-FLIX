'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [shorts, setShorts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');

  // LOAD SHORTS
  const loadShorts = async (term = '') => {
    const res = await fetch(`/api/shorts${term ? `?search=${term}` : ''}`);
    const data = await res.json();
    setShorts(data);
    setSelected(data[0] || null);
  };

  // INITIAL LOAD
  useEffect(() => {
    Promise.resolve().then(() => loadShorts());
  }, []);

  // AUTOPLAY SELECTED
  useEffect(() => {
    const v = document.getElementById('selectedVideo');
    v?.play().catch(() => {});
  }, [selected]);

  // SEARCH
  const handleSearch = (value) => {
    setSearch(value);
    loadShorts(value);
  };

  // POST NEW VIDEO
  const handleAddShort = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);

    await fetch('/api/shorts', {
      method: 'POST',
      body: JSON.stringify({
        title: form.get('title'),
        videoUrl: form.get('videoUrl'),
        tags: form
          .get('tags')
          .split(',')
          .map((t) => t.trim()),
      }),
      headers: { 'Content-Type': 'application/json' },
    });

    loadShorts();
  };

  return (
    <div className="min-h-screen p-4 md:p-6 max-w-6xl mx-auto">
      {/* HEADER */}
      <h1 className="app-title mb-8 text-center">ShortFlix 🎬</h1>

      {/* SEARCH BAR */}
      <input
        className="w-full p-3 mb-8 rounded-xl bg-neutral-900 border border-neutral-700 
                   focus:ring focus:ring-[--accent-red] outline-none"
        placeholder="Search shorts..."
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
      />

      {/* SELECTED PLAYER */}
      {selected && (
        <div className="flex flex-col items-center gap-4 mb-12">
          <div className="player-wrapper w-full">
            <video
              id="selectedVideo"
              src={selected.videoUrl}
              controls
              autoPlay
              muted
              className="shorts-video"
            />
          </div>

          <h2 className="text-xl font-bold text-center">{selected.title}</h2>

          <div className="flex gap-2 flex-wrap justify-center">
            {selected.tags.map((tag) => (
              <span key={tag} className="tag-chip">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* GRID */}
      <h3 className="text-xl font-semibold mb-4">Explore Shorts</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {shorts.map((short) => (
          <div
            key={short.id}
            onClick={() => setSelected(short)}
            className="shorts-card cursor-pointer"
          >
            <div className="shorts-ratio">
              <video
                src={short.videoUrl}
                muted
                loop
                playsInline
                className="shorts-video"
              />
            </div>
            <p className="p-2 text-center opacity-80 text-sm">{short.title}</p>
          </div>
        ))}
      </div>

      {/* POST FORM */}
      <h3 className="text-xl font-semibold mt-12 mb-4">
        Add New Short (POST Demo)
      </h3>

      <form
        onSubmit={handleAddShort}
        className="grid gap-3 bg-neutral-900 p-6 rounded-xl border border-neutral-800"
      >
        <input
          name="title"
          required
          className="p-3 bg-neutral-800 rounded-lg"
          placeholder="Title"
        />
        <input
          name="videoUrl"
          required
          className="p-3 bg-neutral-800 rounded-lg"
          placeholder="Video URL"
        />
        <input
          name="tags"
          required
          className="p-3 bg-neutral-800 rounded-lg"
          placeholder="Tags (comma separated)"
        />

        <button className="btn-gradient">Add Short</button>
      </form>
    </div>
  );
}
