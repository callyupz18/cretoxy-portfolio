"use client";

import { useRef, useState } from "react";
import { clips as allClips, type Clip } from "../data";

type ClipGroup = {
  label: string;
  clips: Clip[];
};

function groupByStyle(clips: Clip[]): ClipGroup[] {
  const groups = new Map<string, Clip[]>();
  for (const clip of clips) {
    const label = clip.style.trim();
    const existing = groups.get(label);
    if (existing) {
      existing.push(clip);
    } else {
      groups.set(label, [clip]);
    }
  }
  return Array.from(groups, ([label, items]) => ({ label, clips: items }));
}

export default function ClipGallery() {
  const [failed, setFailed] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const available = allClips.filter((clip) => !failed.includes(clip.src));

  function handlePlay(event: React.SyntheticEvent<HTMLVideoElement>) {
    const playing = event.currentTarget;
    const videos = containerRef.current?.querySelectorAll("video");
    videos?.forEach((video) => {
      if (video !== playing && !video.paused) {
        video.pause();
      }
    });
  }

  function handleError(src: string) {
    setFailed((current) =>
      current.includes(src) ? current : [...current, src],
    );
  }

  if (available.length === 0) {
    return (
      <p className="rounded-[1.125rem] border border-dashed border-white/10 bg-[#0d1519] p-8 text-center text-sm text-[#91a1aa]">
        Clips coming soon
      </p>
    );
  }

  const groups = groupByStyle(available);

  return (
    <div ref={containerRef} className="space-y-10">
      {groups.map((group) => (
        <div key={group.label || "all-clips"}>
          {group.label ? (
            <h3 className="mb-4 text-sm font-semibold text-[#91a1aa]">
              {group.label}
            </h3>
          ) : null}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {group.clips.map((clip) => (
              <figure key={clip.src} className="m-0 min-w-0">
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.125rem] border border-white/10 bg-[#0d1519]">
                  <video
                    src={clip.src}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={clip.title}
                    className="h-full w-full object-cover"
                    onPlay={handlePlay}
                    onError={() => handleError(clip.src)}
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
                <figcaption className="mt-2">
                  <p className="text-sm font-medium leading-snug text-[#f5fbff]">
                    {clip.title}
                  </p>
                  {clip.length ? (
                    <p className="mt-1 text-xs text-[#91a1aa]">{clip.length}</p>
                  ) : null}
                  {clip.creator ? (
                    <p className="mt-1 text-xs text-[#91a1aa]">
                      {clip.creator}
                    </p>
                  ) : null}
                  {clip.editor ? (
                    <p className="mt-1 text-xs text-[#91a1aa]">{clip.editor}</p>
                  ) : null}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
