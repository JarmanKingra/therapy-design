import styles from "./Testimonials.module.css";

function PressedFern({ className = "" }) {
  return (
    <svg
      className={`${styles.fernSvg} ${className}`}
      viewBox="0 0 84 118"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 112C27 78 44 42 70 12"
        stroke="#687c56"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M36 68L14 60L24 75ZM42 54L64 46L51 61ZM28 84L8 78L17 92ZM33 73L55 66L43 80ZM49 38L30 30L39 45ZM55 25L76 20L64 33Z"
        fill="#758a61"
        opacity="0.88"
      />
    </svg>
  );
}

function PressedClover({ className = "" }) {
  return (
    <svg
      className={`${styles.cloverSvg} ${className}`}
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
      <circle cx="34" cy="24" r="9.5" fill="#778c63" opacity="0.86" />
      <circle cx="50" cy="24" r="9.5" fill="#778c63" opacity="0.86" />
      <circle cx="34" cy="38" r="9.5" fill="#637852" opacity="0.86" />
      <circle cx="50" cy="38" r="9.5" fill="#637852" opacity="0.86" />
    </svg>
  );
}

function DriedSprig({ className = "" }) {
  return (
    <svg
      className={`${styles.sprigSvg} ${className}`}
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

function WirePaperclip({ className = "" }) {
  return (
    <svg
      className={`${styles.paperclip} ${className}`}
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

export default function Testimonials({ commons }) {
  const section = commons?.testimonials || {};
  const items = section.items || [];

  const variantClasses = [
    styles.cardTorn,
    styles.cardVellumStack,
    styles.cardEnvelope,
  ];

  return (
    <section className={styles.section} id="testimonials">
      <div className={styles.backdropWash} aria-hidden="true" />

      <div className={styles.container}>
        <header className={styles.heading}>
          {section.eyebrow && <p className={styles.eyebrow}>{section.eyebrow}</p>}
          {section.title && (
            <h2 className={styles.sectionTitle}>{section.title}</h2>
          )}
        </header>

        <div className={styles.grid}>
          {items.map((item, index) => {
            const variantClass = variantClasses[index % variantClasses.length];

            return (
              <figure
                className={`${styles.card} ${variantClass}`}
                key={`${item.name || "client"}-${index}`}
              >
                {index === 0 && (
                  <>
                    <span
                      className={`${styles.tape} ${styles.tapeTop}`}
                      aria-hidden="true"
                    />
                    <span
                      className={`${styles.tape} ${styles.tapeLeaf}`}
                      aria-hidden="true"
                    />
                    <PressedFern className={styles.fernOverlay} />
                  </>
                )}

                {index === 1 && (
                  <>
                    <span className={styles.backSheet} aria-hidden="true" />
                    <span className={styles.brassPin} aria-hidden="true" />
                    <WirePaperclip className={styles.clipOverlay} />
                    <span
                      className={`${styles.tape} ${styles.tapeClover}`}
                      aria-hidden="true"
                    />
                    <PressedClover className={styles.cloverOverlay} />
                  </>
                )}

                {index === 2 && (
                  <>
                    <span className={styles.twineBand} aria-hidden="true" />
                    <DriedSprig className={styles.sprigOverlay} />
                  </>
                )}

                <div className={styles.cardInner}>
                  <div className={styles.stars} aria-label="5 out of 5 stars">
                    ★★★★★
                  </div>

                  <blockquote>“{item.quote}”</blockquote>

                  <figcaption>{item.name}</figcaption>
                </div>
              </figure>
            );
          })}
        </div>

        {section.disclaimer && (
          <p className={styles.disclaimer}>{section.disclaimer}</p>
        )}
      </div>
    </section>
  );
}