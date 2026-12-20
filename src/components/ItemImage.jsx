import { useState } from "react";

function ItemImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className="card-image card-image-placeholder"
        role="img"
        aria-label="No item image uploaded"
      >
        <svg
          className="placeholder-icon"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          <circle cx="21" cy="21" r="13" />
          <path d="m31 31 10 10" />
        </svg>
        <span>No image uploaded</span>
      </div>
    );
  }

  return (
    <img
      className="card-image"
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
    />
  );
}

export default ItemImage;
