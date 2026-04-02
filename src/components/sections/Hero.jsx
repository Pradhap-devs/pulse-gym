import FadeUp from "../ui/FadeUp";
import Button from "../ui/Button";
import { useCountUp } from "../../hooks/useCountUp";
import { HERO_STATS } from "../../constants/data";
import styles from "./Hero.module.css";
import gymBg from "../../assets/gym-bg.jpg"; // ✅ your image

function StatItem({ target, suffix, label, color }) {
  const { ref, count } = useCountUp(target);

  return (
    <div className={styles.statItem}>
      <span ref={ref} className={styles.statNum} style={{ color }}>
        {count}
        {suffix}
      </span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
}

export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      className={styles.hero}
      id="hero"
      style={{ backgroundImage: `url(${gymBg})` }}
    >
      {/* OVERLAY */}
      
      <div className={styles.overlay}></div>
        
      <div className={styles.content}>
        <p className={styles.badge}>
          <span className={styles.dot}></span>
          Live & serving gyms in Chennai
        </p>

        <h1 className={styles.heading}>
          Run your gym <br />
          like a <span className={styles.blue}>modern</span> <br />
          <span className={styles.teal}>business.</span>
        </h1>

        <p className={styles.sub}>
          PULSE is the all-in-one gym management platform that handles everything —
          from member check-ins to revenue analytics.
        </p>

        <div className={styles.cta}>
          <Button onClick={() => scrollTo("cta")}>
            Book a Free Demo →
          </Button>
          <Button variant="ghost" onClick={() => scrollTo("demo")}>
            See the Platform
          </Button>
        </div>

        <div className={styles.stats}>
          {HERO_STATS.map((s) => (
            <StatItem key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}