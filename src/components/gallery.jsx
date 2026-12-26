import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY, GALLERY_FILTERS, HAS_GALLERY } from "../utils/gallery";

const Gallery = () => {
  const dialogRef = useRef(null);
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState(null);

  const photos = filter === "all" ? GALLERY : GALLERY.filter((p) => p.category === filter);
  const photo = active === null ? null : photos[active];
  const isOpen = photo !== null;

  useEffect(() => {
    if (isOpen) dialogRef.current?.showModal();
  }, [isOpen]);

  if (!HAS_GALLERY) return null;

  const step = (by) => setActive((i) => (i + by + photos.length) % photos.length);
  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  return (
    <section id="gallery" style={{ padding:"100px 0", background:"rgba(10,22,40,0.3)", borderTop:"1px solid rgba(13,138,255,0.06)" }}>
      <div className="sec-wrap">
        <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:40, flexWrap:"wrap", gap:20 }}>
          <div className="rv">
            <span className="sec-num">05 / GALLERY</span>
            <h2 className="sec-title">Beyond the<br/><em style={{ color:"var(--s)" }}>Code</em></h2>
          </div>
          <p className="rv td2" style={{ fontSize:14.5, color:"var(--mw)", maxWidth:300, lineHeight:1.75, textAlign:"right" }}>
            Tech events, talks, and the classrooms where I teach and mentor.
          </p>
        </div>

        {GALLERY_FILTERS.length > 1 && (
          <div className="gal-filters rv" role="group" aria-label="Filter photos">
            {[{ id:"all", label:"All" }, ...GALLERY_FILTERS].map(({ id, label }) => (
              <button key={id} type="button" className="gal-filter" aria-pressed={filter === id} onClick={() => setFilter(id)}>
                {label}
              </button>
            ))}
          </div>
        )}

        <div className="gal-grid">
          {photos.map((p, i) => (
            <button key={p.src} type="button" className="gal-item" onClick={() => setActive(i)} aria-label={`View photo: ${p.caption}`}>
              <img src={p.src} alt="" loading="lazy" decoding="async"/>
              <span className="gal-cap">
                <span className="gal-cat">{p.label}</span>
                {p.caption}
              </span>
            </button>
          ))}
        </div>
      </div>

      {photo && (
        <dialog
          ref={dialogRef}
          className="gal-dialog"
          aria-label="Photo viewer"
          onClose={() => setActive(null)}
          onKeyDown={onKeyDown}
          onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        >
          <figure className="gal-figure">
            <img src={photo.src} alt={photo.caption}/>
            <figcaption>
              <span className="gal-cat">{photo.label} · {active + 1} / {photos.length}</span>
              {photo.caption}
            </figcaption>
          </figure>
          <button type="button" className="gal-btn gal-close" aria-label="Close" onClick={() => dialogRef.current.close()}><X size={20}/></button>
          {photos.length > 1 && (
            <>
              <button type="button" className="gal-btn gal-prev" aria-label="Previous photo" onClick={() => step(-1)}><ChevronLeft size={22}/></button>
              <button type="button" className="gal-btn gal-next" aria-label="Next photo" onClick={() => step(1)}><ChevronRight size={22}/></button>
            </>
          )}
        </dialog>
      )}
    </section>
  );
};

export default Gallery;
