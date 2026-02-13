"use client";

import { useState, useEffect } from "react";
import { Play, X } from "lucide-react";
import { impactVideos, getVideoEmbedUrl, getVideoThumbnailUrl } from "@/lib/impactVideos";

export function VideoImpactSection() {
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    if (!activeVideo) return;
    const handleEscape = (e) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [activeVideo]);

  if (!impactVideos?.length) return null;

  return (
    <section className="py-10 lg:py-18 bg-muted/30" aria-labelledby="video-impact-heading">
      <div className="container px-4 md:px-6 mx-auto">
        {/* Section header */}
        <div className="max-w-2xl mb-10 lg:mb-12">
          <span className="text-primary font-bold tracking-wider uppercase text-sm">
            See your impact
          </span>
          <h2 id="video-impact-heading" className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-secondary leading-tight mt-2">
            How your support helps, in real life
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mt-4">
            Watch how donations fund education, health, emergency aid, and community programmes—and the difference they make for children and families.
          </p>
        </div>

        {/* Video grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {impactVideos.map((video) => {
            const thumbUrl = getVideoThumbnailUrl(video);

            return (
              <article
                key={video.id}
                className="group rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-all duration-300 border border-border/50 hover:border-primary/20"
              >
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xl"
                  aria-label={`Play video: ${video.title}`}
                >
                  <div className="relative aspect-video bg-muted overflow-hidden">
                    {thumbUrl ? (
                      <img
                        src={thumbUrl}
                        alt=""
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full bg-linear-to-br from-muted to-muted-foreground/10 flex items-center justify-center">
                        <Play className="w-14 h-14 text-white/80" aria-hidden />
                      </div>
                    )}
                    <div
                      className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors"
                      aria-hidden
                    >
                      <span className="w-14 h-14 rounded-full bg-white/95 flex items-center justify-center text-primary shadow-lg transition-transform duration-200 group-hover:scale-110">
                        <Play className="w-6 h-6 ml-1" fill="currentColor" />
                      </span>
                    </div>
                  </div>
                  <div className="p-5 lg:p-6">
                    <h3 className="text-lg font-heading font-bold text-secondary leading-tight group-hover:text-primary transition-colors">
                      {video.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mt-2">
                      {video.description}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Modal: one video at a time */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Playing: ${activeVideo.title}`}
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Close video"
            >
              <X className="w-5 h-5" />
            </button>
            <iframe
              src={getVideoEmbedUrl(activeVideo)}
              title={activeVideo.title}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}
