"use client";

import { useRef, useState } from "react";
import { X } from "lucide-react";
import type { FeaturedProject } from "./Portfolio";

export default function ProjectPreview({ project, fullPreview = false }: { project: FeaturedProject; fullPreview?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const preview = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <>
      {fullPreview && !playing && (
        <iframe
          title={`${project.title} preview`}
          tabIndex={-1}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full"
          src={`https://www.youtube.com/embed/${project.id}?autoplay=1&mute=1&loop=1&playlist=${project.id}&playsinline=1&controls=0&rel=0`}
          allow="autoplay; encrypted-media"
        />
      )}
      <button
        type="button"
        aria-label={`Play ${project.title}`}
        aria-haspopup="dialog"
        className="absolute inset-0 overflow-hidden"
        onClick={() => {
          preview.current?.pause();
          dialog.current?.showModal();
          setPlaying(true);
        }}
      >
        {!fullPreview && (
          <video
            ref={preview}
            src={`/videos/${project.id}.mp4`}
            muted autoPlay loop playsInline
            className="absolute inset-0 size-full object-contain motion-safe:transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
        )}
      </button>
      <dialog
        ref={dialog}
        aria-label={project.title}
        className={`fixed m-auto rounded-2xl bg-black text-white backdrop:bg-black/85 backdrop:backdrop-blur-md ${
          project.landscape ? "w-[min(92vw,144dvh,1200px)]" : "w-[min(90vw,46dvh)]"
        }`}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onClose={() => {
          setPlaying(false);
          preview.current?.play().catch(() => {});
        }}
      >
        <div className="flex items-center justify-between pl-4 text-sm">
          {project.title}
          <button type="button" aria-label="Close video" className="cursor-pointer p-3 hover:text-accent" onClick={() => dialog.current?.close()}>
            <X size={20} />
          </button>
        </div>
        {playing && (
          <iframe
            className={project.landscape ? "aspect-video w-full" : "aspect-[9/16] w-full"}
            title={project.title}
            src={`https://www.youtube.com/embed/${project.id}?autoplay=1&playsinline=1&controls=1`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        )}
      </dialog>
    </>
  );
}
