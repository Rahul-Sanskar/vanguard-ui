import React, { useState } from 'react';

/**
 * Real photo & looping HD video renderer with Anduril-style moody industrial grading,
 * smooth fade-in, hover zoom, and clean dark backdrop while loading.
 */
export function MediaFrame({
  image,
  video,
  alt = '',
  className = '',
  mediaClassName = '',
  hoverZoom = true,
  grade = 'industrial', // 'industrial' | 'editorial' | 'raw'
}) {
  const [loaded, setLoaded] = useState(false);

  const gradeClass =
    grade === 'industrial'
      ? 'contrast-[1.08] saturate-[0.78] brightness-[0.84]'
      : grade === 'editorial'
      ? 'contrast-[1.05] saturate-[0.85] brightness-[0.94]'
      : '';

  const zoomClass = hoverZoom
    ? 'transition-transform duration-700 ease-out group-hover:scale-[1.045]'
    : '';

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#0b0d0e] ${className}`}>
      {video ? (
        <video
          src={video}
          poster={image}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onLoadedData={() => setLoaded(true)}
          className={`w-full h-full object-cover ${gradeClass} ${zoomClass} ${mediaClassName}`}
        />
      ) : (
        <img
          src={image}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`w-full h-full object-cover transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-85'
          } ${gradeClass} ${zoomClass} ${mediaClassName}`}
        />
      )}
    </div>
  );
}
