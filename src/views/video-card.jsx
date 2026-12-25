import React, { useState } from "react";
import { getVideosForTopic } from "../data/videos.js";
import { PlayCircle } from "../ui/icons.jsx";

/** O player do YouTube só carrega depois do clique: até lá é uma imagem leve. */
export function VideoCard({ video }) {
  const [playing, setPlaying] = useState(false);
  const [broken, setBroken] = useState(false);
  return (
    <div>
      <div className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "16 / 9", background: "var(--ink)" }}>
        {playing ? (
          <iframe className="absolute inset-0 w-full h-full" src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`} title={video.title} allow="autoplay; encrypted-media; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        ) : (
          <button type="button" className="absolute inset-0 w-full h-full grid place-items-center text-white" aria-label={`Assistir: ${video.title}`} onClick={() => setPlaying(true)}>
            {!broken && <img className="absolute inset-0 w-full h-full object-cover" src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" onError={() => setBroken(true)} />}
            <span className="relative rounded-full p-1.5" style={{ background: "var(--cobalt)" }}><PlayCircle size={38} aria-hidden="true" /></span>
          </button>
        )}
      </div>
      <p className="font-semibold mt-2" lang="es">{video.title}</p>
      <p className="soft">{video.channel}{video.level && `, nível ${video.level}`}</p>
      {video.description && <p className="mt-1">{video.description.replace(/ — /g, ": ")}</p>}
      <a className="link inline-block py-1.5" href={`https://www.youtube.com/watch?v=${video.youtubeId}`} target="_blank" rel="noopener noreferrer">Abrir no YouTube</a>
    </div>
  );
}
export function LessonVideos({ topic }) {
  const videos = getVideosForTopic(topic).slice(0, 3);
  if (!videos.length) return null;
  return <section className="mt-10"><h2 className="mb-3">Para ver com calma</h2><div className="grid gap-6 sm:grid-cols-2">{videos.map((v) => <VideoCard key={v.id} video={v} />)}</div></section>;
}
