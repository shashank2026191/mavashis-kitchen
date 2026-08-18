import Gallery from "../components/Gallery";
import usePageMeta from "../hooks/usePageMeta";
import "./GalleryPage.css";

export default function GalleryPage() {
  usePageMeta(
    "Gallery | Mavshi's Kitchen — Kokani Food Photos, Panvel",
    "Browse photos of Mavshi's Kitchen's Kokani thalis, seafood fry, chicken specials and restaurant in Panvel, Navi Mumbai."
  );

  return (
    <div className="section gallery-page">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Gallery</span>
          <h1>A Taste of Our Kitchen</h1>
          <p>
            Photos will be replaced with real shots from our kitchen soon —
            for now, here's a preview of what's on the menu.
          </p>
        </div>
        <Gallery />
      </div>
    </div>
  );
}
