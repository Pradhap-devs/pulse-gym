import styles from "./Footer.module.css";
import { FaInstagram, FaWhatsapp, FaFacebookF } from "react-icons/fa";
import logo from "../../assets/logo.png"; // adjust path if needed
import FAQ from "../sections/FAQ"; 

const FOOTER_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Product Tour", href: "#demo" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#cta" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        {/* BRAND */}
        <div className={styles.brand}>
          <img src={logo} alt="Pulse Logo" className={styles.logo} />
          <p className={styles.by}>by Gentize Innovations</p>
          <p className={styles.tagline}>
            The all-in-one platform to run and grow your gym.
          </p>
        </div>

        {/* NAV LINKS */}
        <div className={styles.column}>
          <h4 className={styles.heading}>Product</h4>
          <nav className={styles.links}>
            {FOOTER_LINKS.map(({ label, href }) => (
              <a key={href} href={href} className={styles.link}>
                {label}
              </a>
            ))}
          </nav>
        </div>

        {/* SOCIAL */}
       <div className={styles.column}>
  <h4 className={styles.heading}>Contact Us</h4>

  <div className={styles.socialIcons}>
    <a href="#" className={styles.icon}><FaInstagram /></a>
    <a href="#" className={styles.icon}><FaWhatsapp /></a>
    <a href="#" className={styles.icon}><FaFacebookF /></a>
  </div>

  {/* ✅ NEW PROFESSIONAL MAP */}
  <div className={styles.mapBox}>
    <iframe
      src="https://www.google.com/maps?q=13.0276,80.1238&output=embed"
      loading="lazy"
    ></iframe>

    <div className={styles.mapOverlay}>
      📍 Chennai, India
    </div>
  </div>
</div>

      </div>

      {/* BOTTOM */}
      <div className={styles.bottom}>
      <a href="https://www.gentizeinnovations.com/"> © 2026 Gentize Innovations · Chennai, India</a> 
      </div>
 
    </footer>
  );
}