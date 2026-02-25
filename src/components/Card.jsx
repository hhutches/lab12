import { useLayoutEffect, useRef, useState } from "react";
import styles from "./Card.module.css";

export default function Card({
  title,
  description,
  image,
  isSelected,
  isSpinning,
  onClick,
  mode,
}) {
  // ✅ useRef: access the DOM element
  const cardRef = useRef(null);

  // local UI state driven by measurement
  const [isNarrow, setIsNarrow] = useState(false);

  // ✅ useLayoutEffect: measure BEFORE paint to avoid flicker
  useLayoutEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const update = () => {
      const w = el.getBoundingClientRect().width;
      setIsNarrow(w < 280);
    };

    update();

    const ro = new ResizeObserver(() => update());
    ro.observe(el);

    return () => ro.disconnect();
  }, []);

  const outerClass = [
    styles.card,
    mode === "dark" ? styles.dark : styles.light,
    isSelected ? styles.selected : "",
    isNarrow ? styles.narrow : "",
  ]
    .filter(Boolean)
    .join(" ");

  // Spin inner wrapper so hover translate doesn't fight rotate
  const innerClass = [styles.inner, isSpinning ? styles.spin : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <article
      ref={cardRef}
      className={outerClass}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick();
      }}
    >
      <div className={innerClass}>
        {/* guard image so API cards without image don't crash */}
        {image ? <img className={styles.img} src={image} alt={title} /> : null}

        <h3 className={styles.title}>{title}</h3>

        {/* Example: tighter layout when narrow */}
        <p className={styles.desc}>{description}</p>
      </div>
    </article>
  );
}