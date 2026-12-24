import { ArrowRight, ArrowUpRight, Download, Monitor, Puzzle, Smartphone, X } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { portfolio, type Screenshot } from "../data/portfolio";

import { TiltPreview } from "./PointerTilt";
import ScrambleText from "./ScrambleText";

const { projects, architecture, downloads } = portfolio;

function Preview({
  screenshot,
  kind,
}: {
  screenshot: Screenshot | null;
  kind: "web" | "extension" | "phone";
}) {
  const Icon = kind === "web" ? Monitor : kind === "extension" ? Puzzle : Smartphone;
  return (
    <div className={`device device-${kind}`}>
      {kind !== "phone" && (
        <div className="device-bar" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      )}
      <div className="device-screen">
        {screenshot ? (
          <img
            src={screenshot.src}
            alt={screenshot.alt}
            width={screenshot.width}
            height={screenshot.height}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <Icon
            className="device-icon"
            size={kind === "web" ? 56 : 39}
            strokeWidth={1.2}
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );
}

function WalletArchitecture() {
  return (
    <figure className="architecture">
      <figcaption>
        <h3>{architecture.title}</h3>
        <p>{architecture.description}</p>
      </figcaption>
      <svg viewBox="0 0 385 126" role="img" aria-label={architecture.description}>
        <defs>
          <marker
            id="flow-arrow"
            markerWidth="7"
            markerHeight="7"
            refX="6"
            refY="3.5"
            orient="auto"
          >
            <path d="M0 0 7 3.5 0 7Z" fill="currentColor" />
          </marker>
        </defs>
        <g fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M108 30H128Q138 30 138 40V53Q138 63 148 63H158" markerEnd="url(#flow-arrow)" />
          <path d="M108 96H128Q138 96 138 86V73Q138 63 148 63" />
          <path d="M266 63H290" markerEnd="url(#flow-arrow)" />
        </g>
        <g className="flow-nodes">
          <rect x="1" y="9" width="107" height="42" rx="5" />
          <rect x="1" y="75" width="107" height="42" rx="5" />
          <rect x="164" y="42" width="102" height="42" rx="5" />
          <rect x="296" y="42" width="88" height="42" rx="5" />
        </g>
        <g className="flow-labels" textAnchor="middle" dominantBaseline="central">
          <text x="54" y="30">
            {architecture.nodes[0]}
          </text>
          <text x="54" y="96">
            {architecture.nodes[1]}
          </text>
          <text x="215" y="63">
            {architecture.nodes[2]}
          </text>
          <text x="340" y="63">
            {architecture.nodes[3]}
          </text>
        </g>
      </svg>
    </figure>
  );
}

export default function Projects() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<keyof typeof projects>("web");
  const [apkRequested, setApkRequested] = useState(false);
  const reducedMotion = useReducedMotion();
  const project = projects[selected];

  return (
    <div className="work">
      <header className="work-header">
        <h2 id="projects-heading">Selected Projects</h2>
      </header>
      <div className="project-gallery">
        <ul className="project-picker" aria-label="Choose a project">
          {(["web", "extension", "mobile"] as const).map((id) => (
            <li key={id}>
              <m.button
                type="button"
                whileTap={{ scale: 0.97 }}
                aria-pressed={selected === id}
                aria-controls="project-preview"
                onClick={() => setSelected(id)}
              >
                <ScrambleText>{projects[id].name}</ScrambleText>
                <ArrowRight aria-hidden="true" size={17} />
              </m.button>
            </li>
          ))}
        </ul>
        <div id="project-preview">
          <m.article
            key={selected}
            className="project-feature"
            aria-labelledby="active-project-heading"
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <TiltPreview
              className={`${selected}-visual`}
              decorative={!Object.values(project.screenshotSlots).some(Boolean)}
            >
              {selected === "web" && (
                <>
                  <Preview screenshot={projects.web.screenshotSlots.desktop} kind="web" />
                  <Preview screenshot={projects.web.screenshotSlots.mobile} kind="phone" />
                </>
              )}
              {selected === "extension" && (
                <Preview screenshot={projects.extension.screenshotSlots.popup} kind="extension" />
              )}
              {selected === "mobile" && (
                <Preview screenshot={projects.mobile.screenshotSlots.screen} kind="phone" />
              )}
            </TiltPreview>
            <div className="project-copy">
              <p className="metadata">{project.platform}</p>
              <h3 id="active-project-heading">
                <ScrambleText>{project.name}</ScrambleText>
              </h3>
              {"description" in project && <p>{project.description}</p>}
              {selected === "web" && (
                <m.a
                  className="action action-primary"
                  href={projects.web.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.96 }}
                >
                  <ScrambleText>View Live App</ScrambleText>{" "}
                  <ArrowUpRight size={17} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </m.a>
              )}
              {selected === "extension" && (
                <m.button
                  className="action action-primary"
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => dialog.current?.showModal()}
                >
                  <ScrambleText>Install Extension</ScrambleText>{" "}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </m.button>
              )}
              {selected === "mobile" && (
                <>
                  <m.a
                    className="action action-primary"
                    href={projects.mobile.href}
                    download
                    whileTap={{ scale: 0.96 }}
                    onClick={(event) => {
                      if (!projects.mobile.downloadAvailable) event.preventDefault();
                      setApkRequested(true);
                    }}
                  >
                    <ScrambleText>Download APK</ScrambleText>{" "}
                    <Download size={17} aria-hidden="true" />
                  </m.a>
                  <div role="status">
                    {apkRequested && (
                      <p className="download-status">
                        {!projects.mobile.downloadAvailable && `${downloads.mobileUnavailable} `}
                        {downloads.mobileNotice}
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>
          </m.article>
        </div>
      </div>
      <WalletArchitecture />
      <dialog ref={dialog} className="install-dialog" aria-labelledby="install-heading">
        <div className="dialog-header">
          <h2 id="install-heading">Install the Chrome Extension</h2>
          <form method="dialog">
            <button type="submit" className="icon-button" aria-label="Close installation guide">
              <X size={22} aria-hidden="true" />
            </button>
          </form>
        </div>
        <p id="extension-download-notice" className="download-notice">
          {projects.extension.downloadAvailable
            ? downloads.extensionNotice
            : downloads.extensionUnavailable}
        </p>
        <a
          className="action action-primary"
          href={projects.extension.href}
          download
          onClick={(event) => {
            if (!projects.extension.downloadAvailable) event.preventDefault();
          }}
          aria-describedby="extension-download-notice"
        >
          <ScrambleText>Download Extension</ScrambleText> <Download size={17} aria-hidden="true" />
        </a>
        <details className="install-steps" open>
          <summary>Install an Unpacked Extension</summary>
          <ol>
            {downloads.extensionSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </details>
      </dialog>
    </div>
  );
}
