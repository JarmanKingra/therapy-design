import styles from "./Fees.module.css";
import { FaCircleArrowRight } from "react-icons/fa6";

function PressedBotanicalSprig({ className = "" }) {
  return (
    <svg
      className={`${styles.sprigSvg} ${className}`}
      viewBox="0 0 110 132"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M24 124C34 88 54 50 84 18"
        stroke="#687c56"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M44 74L22 65L32 82ZM51 58L74 49L60 66ZM35 92L14 85L23 101ZM41 80L63 72L51 88ZM59 42L38 33L48 49ZM66 28L88 22L75 36Z"
        fill="#758a61"
        opacity="0.88"
      />
      <path
        d="M52 62C42 46 41 28 48 14C57 24 59 40 52 62Z"
        fill="#82976e"
        opacity="0.72"
      />
    </svg>
  );
}

export default function Fees({ commons }) {
  const section = commons?.fees || {};
  const session = section.session || {};
  const notes = section.notes || [];

  return (
    <section className={styles.section} id="fees">
      <div className={styles.backdropWash} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.intro}>
          {section.eyebrow && (
            <p className={styles.eyebrow}>{section.eyebrow}</p>
          )}

          {section.title && <h2>{section.title}</h2>}

          {section.description && (
            <p className={styles.description}>{section.description}</p>
          )}
        </div>

        <div className={styles.ledgerSheet}>
          <span
            className={`${styles.tape} ${styles.tapeTop}`}
            aria-hidden="true"
          />
          <span
            className={`${styles.tape} ${styles.tapeSprig}`}
            aria-hidden="true"
          />
          {/* leaf tree */}
          {/* <PressedBotanicalSprig className={styles.sprigOverlay} />  */}

          <div className={styles.content}>
            <div className={styles.rateHeader}>
              <div>
                {session.name && (
                  <span className={styles.label}>{session.name}</span>
                )}

                {session.duration && <h3>{session.duration}</h3>}
              </div>

              <div className={styles.price}>
                {session.price && <strong>{session.price}</strong>}
                {session.detail && <span>{session.detail}</span>}
              </div>
            </div>

            <div className={styles.divider} />

            <div className={styles.notes}>
              {notes.map((note, index) => (
                <div className={styles.note} key={`${note}-${index}`}>
                  <span aria-hidden="true">✓</span>
                  <p>{note}</p>
                </div>
              ))}
            </div>

            <div className={styles.footer}>
              <a href="#contact">
                <span>Ask a question about fees</span>
                <FaCircleArrowRight className={styles.arrowIcon} aria-hidden="true" />
              </a>

              <span className={styles.reassurance}>
                No pressure. You can ask before deciding.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}