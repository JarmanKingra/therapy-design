import styles from "./FAQ.module.css";

function CornerBotanical({ className = "" }) {
  return (
    <svg
      className={`${styles.botanicalSvg} ${className}`}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 108C28 74 52 44 96 18"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M42 74C30 70 22 60 22 48C34 50 42 59 42 74Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M54 58C44 46 43 32 49 21C58 29 61 42 54 58Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M66 44C76 46 86 41 93 32C83 29 73 33 66 44Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M48 66C58 72 70 72 80 66C72 58 60 58 48 66Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export default function FAQ({ commons }) {
  const section = commons?.faqs || {};
  const items = section.items || [];

  return (
    <section className={styles.section} id="faq">
      <div className={styles.backdropWash} aria-hidden="true" />
      <CornerBotanical className={styles.botanicalTopRight} />
      <CornerBotanical className={styles.botanicalBottomLeft} />

      <div className={styles.container}>
        <div className={styles.grid}>
          <aside className={styles.intro}>
            <div className={styles.introSheet}>
              <span className={styles.washiStrip} aria-hidden="true" />

              {section.eyebrow && (
                <p className={styles.eyebrow}>{section.eyebrow}</p>
              )}

              {section.title && <h2>{section.title}</h2>}

              <p className={styles.introNote}>
                Quiet answers to common questions about sessions, pace, and how
                we work together.
              </p>

              <a href="#contact" className={styles.questionLink}>
                <span>Still have a question?</span>
                <span className={styles.linkUnderline}>
                  Get in touch <span aria-hidden="true">→</span>
                </span>
              </a>
            </div>
          </aside>

          <div className={styles.list}>
            {items.map((item, index) => (
              <details
                key={item.question || index}
                className={styles.item}
                open={index === 0}
              >
                <summary className={styles.summary}>
                  <span className={styles.questionRow}>
                    <span className={styles.indexTag}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.question}>{item.question}</span>
                  </span>

                  <span className={styles.icon} aria-hidden="true">
                    +
                  </span>
                </summary>

                <div className={styles.answer}>
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}