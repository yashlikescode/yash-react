import React, { useEffect, useRef, useState } from "react";
import photosData from "./selected-rows.json";
import "./Photos.css";

const featured = photosData[0];
const filters = [
  "All",
  "Street",
  "Landscape",
  "Nature",
  "Travel",
  "Birds",
  "Night",
  "Architecture",
  "Wildlife",
  "Product",
];
const titleOf = (name) => name.replace(/\.[^.]+$/, "");
const matchesFilter = (item, filter) =>
  filter === "All" || item.tags.some((tag) => tag.toLowerCase() === filter.toLowerCase());
const filterCounts = Object.fromEntries(
  filters.map((filter) => [
    filter,
    photosData.filter((item) => matchesFilter(item, filter)).length,
  ]),
);
const sortedPhotos = [...photosData].sort(
  (a, b) => (Date.parse(b.uploadedAt) || 0) - (Date.parse(a.uploadedAt) || 0),
);

function Photos() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(null);
  const closeRef = useRef(null);
  const filteredPhotos = sortedPhotos.filter((item) => matchesFilter(item, activeFilter));
  const selectedPhoto = selectedIndex === null ? null : filteredPhotos[selectedIndex];
  const isOpen = selectedIndex !== null;
  const photoCount = filteredPhotos.length;

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowRight") setSelectedIndex((index) => (index + 1) % photoCount);
      if (event.key === "ArrowLeft")
        setSelectedIndex((index) => (index - 1 + photoCount) % photoCount);
      if (event.key === "Tab") {
        const controls = Array.from(document.querySelectorAll(".photo-lightbox button"));
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, photoCount]);

  return (
    <main className="photo-page">
      <section className="photo-hero" aria-labelledby="photo-heading">
        <div className="photo-hero-image">
          <img
            src={featured.preview}
            width={featured.width}
            height={featured.height}
            fetchPriority="high"
            alt={featured.alt}
          />
        </div>
        <div className="photo-shell photo-hero-content">
          <div className="photo-eyebrow">
            <span>YASHASVI / PHOTOGRAPHY</span>
            <span>AN ONGOING COLLECTION</span>
          </div>
          <div className="photo-hero-copy">
            <span className="photo-overline">A DIFFERENT POINT OF VIEW</span>
            <h1 id="photo-heading">
              Photography <br />
              <em>by Yashasvi.</em>
            </h1>
            <p>
              My photographs of India, from the curve of Mumbai’s Marine Drive to the evening light
              on Qutub Minar in Delhi.
            </p>
            <a href="#photo-collection" className="photo-explore">
              Explore the collection <span aria-hidden="true">↘</span>
            </a>
          </div>
          <div className="photo-hero-bottom">
            <span>VISUAL JOURNAL / 01</span>
            <span>FEATURED: {titleOf(featured.name).toUpperCase()}</span>
          </div>
        </div>
      </section>
      <section className="photo-shell photo-collection" id="photo-collection">
        <div className="photo-collection-heading">
          <div>
            <span className="photo-overline">THE COLLECTION</span>
            <h2>
              Street, nature <em>and architecture.</em>
            </h2>
          </div>
          <p>Browse by subject or open a photograph to see it full size.</p>
        </div>
        <div className="photo-filter-bar">
          <div className="photo-filter-label">
            BROWSE BY <span>↘</span>
          </div>
          <div className="photo-filters" aria-label="Filter photographs by category">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={activeFilter === filter ? "active" : ""}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter} ({filterCounts[filter]})
              </button>
            ))}
          </div>
        </div>
        <div className="photo-count">
          <span>{activeFilter === "All" ? "ALL PHOTOGRAPHS" : activeFilter.toUpperCase()}</span>
          <span>{String(filteredPhotos.length).padStart(2, "0")} IMAGES</span>
        </div>
        {filteredPhotos.length ? (
          <div className="photo-grid">
            {filteredPhotos.map((item, index) => (
              <figure className="photo-item" key={item.url}>
                <button
                  type="button"
                  className="photo-image-button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`View ${titleOf(item.name)} in full screen`}
                >
                  <img
                    src={item.preview}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="photo-image-arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
                <figcaption>
                  <span>{titleOf(item.name)}</span>
                  <span>{item.tags[0]}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p className="photo-empty">No photographs in this collection yet.</p>
        )}
        <div className="photo-end">
          <span>END OF COLLECTION</span>
          <a href="#photo-heading">BACK TO TOP ↑</a>
        </div>
      </section>
      {selectedPhoto && (
        <div
          className="photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph: ${titleOf(selectedPhoto.name)}`}
          onClick={() => setSelectedIndex(null)}
        >
          <div className="photo-lightbox-inner" onClick={(event) => event.stopPropagation()}>
            <div className="photo-lightbox-top">
              <span>
                {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                {String(filteredPhotos.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                ref={closeRef}
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photograph"
              >
                CLOSE ×
              </button>
            </div>
            <div className="photo-lightbox-image">
              <img
                key={selectedPhoto.url}
                src={selectedPhoto.url}
                alt={selectedPhoto.alt}
                onError={(event) => {
                  if (event.currentTarget.getAttribute("src") !== selectedPhoto.preview) {
                    event.currentTarget.src = selectedPhoto.preview;
                  }
                }}
              />
            </div>
            <div className="photo-lightbox-bottom">
              <div>
                <h2>{titleOf(selectedPhoto.name)}</h2>
                <p>{selectedPhoto.tags.join(" / ")}</p>
              </div>
              <div className="photo-lightbox-nav">
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex - 1 + photoCount) % photoCount)}
                  aria-label="Previous photograph"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % photoCount)}
                  aria-label="Next photograph"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Photos;
