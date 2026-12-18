import styles from "./Services.module.css";

const DEFAULT_CTA = {
  prompt: "Not sure where to begin?",
  primaryLabel: "Book a consultation",
  primaryHref: "#consultation",
  secondaryLabel: "Or take our 2-minute questionnaire",
  secondaryHref: "#questionnaire",
};

function SpecimenArt({ variant }) {
  if (variant === 0) {
    return (
      <svg
        className={styles.specimenSvg}
        viewBox="0 0 86 118"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M16 112C26 78 44 42 70 12"
          stroke="#6b7e58"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M36 68L14 60L24 75ZM42 54L64 46L51 61ZM28 84L8 78L17 92ZM33 73L55 66L43 80ZM49 38L30 30L39 45ZM55 25L76 20L64 33Z"
          fill="#788d64"
          opacity="0.88"
        />
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg
        className={styles.specimenSvg}
        viewBox="0 0 84 96"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M18 90C23 68 31 50 40 36"
          stroke="#687c56"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="34" cy="24" r="9.5" fill="#7c9168" opacity="0.85" />
        <circle cx="50" cy="24" r="9.5" fill="#7c9168" opacity="0.85" />
        <circle cx="34" cy="38" r="9.5" fill="#677b55" opacity="0.85" />
        <circle cx="50" cy="38" r="9.5" fill="#677b55" opacity="0.85" />
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <svg
        className={styles.specimenSvg}
        viewBox="0 0 82 114"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M24 106C28 76 38 48 52 20"
          stroke="#798462"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="53" cy="18" r="3.5" fill="#c5a467" />
        <circle cx="46" cy="15" r="3" fill="#d9c69e" />
        <circle cx="60" cy="16" r="3" fill="#d9c69e" />
        <circle cx="51" cy="11" r="3" fill="#d9c69e" />
        <ellipse
          cx="28"
          cy="66"
          rx="9.5"
          ry="4.5"
          transform="rotate(-28 28 66)"
          fill="#85946d"
          opacity="0.82"
        />
        <ellipse
          cx="46"
          cy="48"
          rx="9.5"
          ry="4.5"
          transform="rotate(24 46 48)"
          fill="#85946d"
          opacity="0.82"
        />
      </svg>
    );
  }

  return (
    <svg
      className={styles.specimenSvg}
      viewBox="0 0 86 98"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M68 88C56 64 42 40 24 18"
        stroke="#667b54"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <ellipse
        cx="46"
        cy="44"
        rx="11"
        ry="5.5"
        transform="rotate(24 46 44)"
        fill="#72875e"
        opacity="0.86"
      />
      <ellipse
        cx="34"
        cy="30"
        rx="10"
        ry="5"
        transform="rotate(-22 34 30)"
        fill="#82976e"
        opacity="0.86"
      />
      <ellipse
        cx="58"
        cy="64"
        rx="10.5"
        ry="5"
        transform="rotate(28 58 64)"
        fill="#627650"
        opacity="0.86"
      />
    </svg>
  );
}

function WirePaperclip() {
  return (
    <svg
      className={styles.paperclip}
      viewBox="0 0 28 66"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7 18V48C7 53.5228 11.4772 58 17 58C22.5228 58 27 53.5228 27 48V12C27 7.58172 23.4183 4 19 4C14.5817 4 11 7.58172 11 12V44C11 46.7614 13.2386 49 16 49C18.7614 49 21 46.7614 21 44V16"
        stroke="#7a7667"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Services({ commons, business }) {
  const section = commons?.services || {};
  const items = business?.services?.items?.length ? business.services.items : section.items || [];
  const cta = { ...DEFAULT_CTA, ...(section.cta || {}) };

  const pieceStyles = [
    styles.pieceVellum,
    styles.pieceTorn,
    styles.pieceCard,
    styles.pieceEnvelope,
  ];
  const frameStyles = [
    styles.frameArch,
    styles.framePebble,
    styles.frameOval,
    styles.frameWindow,
  ];

  return (
    <section className={styles.services} id="services">
      <div className={styles.backgroundOverlay} aria-hidden="true" />

      <div className={styles.container}>
        <header className={styles.heading}>
          {section.eyebrow && (
            <p className={styles.eyebrow}>{section.eyebrow}</p>
          )}
          {section.title && <h2>{section.title}</h2>}
          {section.description && (
            <p className={styles.description}>{section.description}</p>
          )}
        </header>

        <div className={styles.specimenField}>
          {items.map((item, index) => {
            const pieceClass = pieceStyles[index % pieceStyles.length];
            const frameClass = frameStyles[index % frameStyles.length];

            return (
              <article
                key={item.title || index}
                className={`${styles.piece} ${pieceClass}`}
              >
                {index === 0 && (
                  <span
                    className={`${styles.tape} ${styles.tapeVellumTop}`}
                    aria-hidden="true"
                  />
                )}

                {index === 1 && (
                  <>
                    <div className={styles.clipTopCenter}>
                      <WirePaperclip />
                    </div>
                    <span
                      className={`${styles.tape} ${styles.tapeLeafStrip}`}
                      aria-hidden="true"
                    />
                  </>
                )}

                {index === 2 && (
                  <>
                    <span className={styles.brassPin} aria-hidden="true" />
                    <span
                      className={`${styles.tape} ${styles.tapeStemAnchor}`}
                      aria-hidden="true"
                    />
                  </>
                )}

                {index === 3 && (
                  <span className={styles.twineBand} aria-hidden="true" />
                )}

                <div
                  className={`${styles.botanicalAccent} ${
                    index === 0
                      ? styles.botanicalRightOver
                      : index === 3
                        ? styles.botanicalRightEdge
                        : styles.botanicalTopRight
                  }`}
                >
                  <SpecimenArt variant={index % 4} />
                </div>

                <div className={styles.pieceBody}>
                  <span className={styles.number}>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 className={styles.cardTitle}>{item.title}</h3>

                  {item.image && (
                    <div className={`${styles.photoCutout} ${frameClass}`}>
                      <img
                        className={styles.image}
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        loading="lazy"
                      />
                    </div>
                  )}

                  <p className={styles.cardText}>{item.text}</p>

                  <a
                    href={item.href || "#contact"}
                    className={styles.exploreLink}
                  >
                    <span>Explore focus area</span>
                    <span className={styles.arrow} aria-hidden="true">
                      →
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className={styles.bottomCta}>
          {cta.prompt && <p className={styles.ctaPrompt}>{cta.prompt}</p>}

          {cta.primaryLabel && (
            <a href={cta.primaryHref} className={styles.ctaButton}>
              {cta.primaryLabel}
            </a>
          )}

          {cta.secondaryLabel && (
            <a href={cta.secondaryHref} className={styles.ctaSecondary}>
              {cta.secondaryLabel}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
