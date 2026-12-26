import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Download } from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import cvFile from "../assets/Ibelachi_Chinedu_Frontend_Engineer_Resume.pdf";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

const ResumePage = () => {
  const sheetRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [pages, setPages] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const obs = new ResizeObserver(([entry]) => {
      const next = Math.floor(entry.contentRect.width);
      // Ignore 0 (page hidden), which would unmount and reload the PDF
      if (next > 0) setWidth(next);
    });
    obs.observe(sheetRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="dot-bg" style={{ padding:"148px 0 100px" }}>
      <div className="sec-wrap">
        <Link to="/" className="proj-link a-fu" style={{ marginBottom:32 }}>
          <ArrowLeft size={13}/> Back to home
        </Link>

        <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:40, flexWrap:"wrap", gap:20 }}>
          <div className="a-fu d1">
            <span className="sec-num">RESUME / CV</span>
            <h1 className="sec-title">Curriculum<br/><em style={{ color:"var(--s)" }}>Vitae</em></h1>
          </div>
          <a className="btn btn-blue btn-lg a-fu d2" href={cvFile} download="Ibelachi_Chinedu_Frontend_Engineer_Resume.pdf">
            <Download size={15}/> Download CV
          </a>
        </div>

        <div ref={sheetRef} className="cv-sheet">
          {!ready && (
            <p className="cv-status" role="status">
              {failed ? "The CV couldn't be displayed here. Please use the download button above." : "Loading CV…"}
            </p>
          )}
          {/* Holds the page's space from the start, then fades the CV in once it is drawn */}
          <div className={`cv-paper ${ready ? "is-ready" : ""}`}>
            {width > 0 && !failed && (
              // suspense={false}: otherwise loading the PDF swaps the whole page for the route's fallback
              <Document
                file={cvFile}
                suspense={false}
                externalLinkTarget="_blank"
                externalLinkRel="noopener noreferrer"
                onLoadSuccess={({ numPages }) => setPages(numPages)}
                onLoadError={() => setFailed(true)}
                loading={null}
                error={null}
              >
                {Array.from({ length: pages }, (_, i) => (
                  <Page
                    key={i}
                    pageNumber={i + 1}
                    width={width}
                    loading={null}
                    error={null}
                    onRenderSuccess={() => setReady(true)}
                    onRenderError={() => setFailed(true)}
                  />
                ))}
              </Document>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumePage;
