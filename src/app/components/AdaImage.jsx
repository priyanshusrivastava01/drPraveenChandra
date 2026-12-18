import { useState } from 'react';

export default function AdaImage({ src, alt = '', className = '', style, objectPosition = 'center center', loading = 'lazy' }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`ada-img-fallback ${className}`.trim()}
        style={{
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, #242632 0%, #3a3d4d 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'rgba(234, 232, 232, 0.5)',
          fontFamily: 'var(--font-serif)',
          fontSize: '1.1rem',
          ...style,
        }}
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
      >
          {alt || 'Dr. Praveen Chandra'}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition,
        ...style,
      }}
    />
  );
}
