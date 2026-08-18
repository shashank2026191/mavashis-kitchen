import { useEffect, useState } from "react";
import galleryData, { galleryCategories } from "../data/gallery";
import "./Gallery.css";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxItem, setLightboxItem] = useState(null);

  const items =
    activeCategory === "all"
      ? galleryData
      : galleryData.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!lightboxItem) return;
    function onKeyDown(e) {
      if (e.key === "Escape") setLightboxItem(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem]);

  return (
    <div>
      <div className="gallery__filters" role="group" aria-label="Filter gallery by category">
        {galleryCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`gallery__filter-btn${activeCategory === cat.id ? " is-active" : ""}`}
            onClick={() => setActiveCategory(cat.id)}
            aria-pressed={activeCategory === cat.id}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="gallery__grid">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="gallery__thumb"
            onClick={() => setLightboxItem(item)}
            aria-label={`View larger image: ${item.title}`}
          >
            <img src={item.image} alt={item.title} loading="lazy" width="900" height="700" />
            <span className="gallery__thumb-label">{item.title}</span>
          </button>
        ))}
      </div>

      {lightboxItem && (
        <div
          className="gallery__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <button
            type="button"
            className="gallery__lightbox-close"
            onClick={() => setLightboxItem(null)}
            aria-label="Close image"
          >
            ×
          </button>
          <img
            src={lightboxItem.image}
            alt={lightboxItem.title}
            onClick={(e) => e.stopPropagation()}
          />
          <p onClick={(e) => e.stopPropagation()}>{lightboxItem.title}</p>
        </div>
      )}
    </div>
  );
}
