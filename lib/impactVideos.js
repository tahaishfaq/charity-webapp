/**
 * Impact / demonstration videos: how charity funds help in different ways.
 * Replace the placeholder entries with real video IDs when the client provides them.
 *
 * For YouTube: use the video ID from the URL (e.g. from https://www.youtube.com/watch?v=VIDEO_ID).
 * For Vimeo: use the numeric video ID (e.g. from https://vimeo.com/123456789).
 * Optional: add thumbnailUrl for Vimeo or custom thumbnails (YouTube auto-thumbnails are used if omitted).
 */
export const impactVideos = [
  {
    id: "1",
    title: "Education in action",
    description: "How your donations fund schools, books, and safe learning for children.",
    type: "youtube",
    videoId: "dQw4w9WgXcQ", // Replace with real YouTube video ID
  },
  {
    id: "2",
    title: "Health and care on the ground",
    description: "Clean water, nutrition, and medical support reaching families in need.",
    type: "youtube",
    videoId: "dQw4w9WgXcQ", // Replace with real YouTube video ID
  },
  {
    id: "3",
    title: "Emergency relief",
    description: "Rapid response and shelter when crises hit vulnerable communities.",
    type: "youtube",
    videoId: "dQw4w9WgXcQ", // Replace with real YouTube video ID
  },
  // Add more entries as the client provides videos. Vimeo example:
  // { id: "4", title: "...", description: "...", type: "vimeo", videoId: "123456789" },
];

function getYouTubeEmbedUrl(videoId) {
  return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
}

function getYouTubeThumbnailUrl(videoId, quality = "maxresdefault") {
  return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`;
}

function getVimeoEmbedUrl(videoId) {
  return `https://player.vimeo.com/video/${videoId}?autoplay=1`;
}

export function getVideoEmbedUrl(video) {
  if (video.type === "youtube") return getYouTubeEmbedUrl(video.videoId);
  if (video.type === "vimeo") return getVimeoEmbedUrl(video.videoId);
  return null;
}

export function getVideoThumbnailUrl(video) {
  if (video.type === "youtube") return getYouTubeThumbnailUrl(video.videoId);
  if (video.thumbnailUrl) return video.thumbnailUrl;
  return null; // Vimeo: use placeholder or add thumbnailUrl to config
}
