"use client";

import { useProjectPlayer } from "./useProjectPlayer";
import type { FeaturedProject } from "./Portfolio";

export default function ProjectPreview({ project }: { project: FeaturedProject }) {
  const { preview, openPlayer, player } = useProjectPlayer(project);

  return (
    <>
      <button
        type="button"
        aria-label={`Play ${project.title}`}
        aria-haspopup="dialog"
        className="absolute inset-0 overflow-hidden bg-black"
        onClick={openPlayer}
      >
        <video
          ref={preview}
          src={`/videos/${project.id}.mp4`}
          muted autoPlay loop playsInline
          className="absolute inset-0 size-full object-cover motion-safe:transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
      </button>
      {player}
    </>
  );
}
