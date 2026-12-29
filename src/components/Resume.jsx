import { FaDownload, FaExternalLinkAlt, FaFilePdf } from "react-icons/fa";
import { experiences, profile, sectionNumber, stats } from "../data/portfolio";
import SectionHeading from "./ui/SectionHeading";
import Window from "./ui/Window";
import "./Resume.css";

// Page images made from the PDF by `npm run resume:preview`. Browsers don't let
// us style their built-in PDF viewer, so the preview shows these instead.
const pages = Object.entries(
  import.meta.glob("../assets/resume/page-*.webp", { eager: true, import: "default" })
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src);

const currentJob = experiences.find((job) => job.current) ?? experiences[0];

const highlights = [
  ["Current role", currentJob.role],
  ["Company", currentJob.company],
  ["Experience", stats.find((s) => s.label === "Experience")?.value],
  ["Core stack", "Python · FastAPI · React · SQL Server"],
  ["Education", profile.education],
  ["Location", profile.location],
].filter(([, value]) => value);

const Resume = () => {
  return (
    <section id="resume" className="section res" aria-labelledby="resume-title">
      <div className="container">
        <SectionHeading
          id="resume-title"
          index={sectionNumber("resume")}
          kicker="resume"
          title="The short"
          accent="version."
          lead="Everything above, condensed into one document. View it here or take a copy with you."
        />

        <div className="res-grid">
          <Window title="~/resume" meta="bash" className="res-term-window" bodyClassName="res-term" data-reveal>
            <div className="res-file">
              <span className="res-file-icon">
                <FaFilePdf aria-hidden="true" />
              </span>
              <div>
                <p className="res-file-name">{profile.resumeFileName}</p>
                <p className="res-file-meta">PDF document · {pages.length} pages</p>
              </div>
            </div>

            <div className="res-actions">
              <a href={profile.resume} download={profile.resumeFileName} className="btn btn-primary">
                <FaDownload aria-hidden="true" /> Download resume
              </a>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <FaExternalLinkAlt aria-hidden="true" /> Open in new tab
              </a>
            </div>

            <dl className="res-highlights">
              {highlights.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <figure className="res-quote">
              <blockquote>“Success is the sum of small efforts, repeated day in and day out.”</blockquote>
              <figcaption>— Robert Collier</figcaption>
            </figure>
          </Window>

          <Window
            title={profile.resumeFileName}
            meta="preview"
            className="res-preview"
            bodyClassName="res-preview-body"
            data-reveal
            style={{ "--reveal-delay": "100ms" }}
          >
            <div className="res-pages" role="region" aria-label="Resume preview" tabIndex={0}>
              {pages.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`Resume page ${i + 1} of ${pages.length}`}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
          </Window>
        </div>
      </div>
    </section>
  );
};

export default Resume;
