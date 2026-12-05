import { useEffect, useRef, useState } from 'react';

export default function LazyImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  style,
  eager = false,
}) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    setLoaded(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div className={`lazy-img-wrapper ${wrapperClassName}`} style={style}>
      {!loaded && <div className="lazy-img-skeleton" aria-hidden="true" />}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`lazy-img ${loaded ? 'loaded' : ''} ${className}`}
      />
    </div>
  );
}
