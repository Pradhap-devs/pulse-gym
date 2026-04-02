import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";
import logo from "../../assets/logo.png";
import faq from "../sections/FAQ";


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#hero");
  const [menuOpen, setMenuOpen] = useState(false);

  // Scroll effect + active section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = [
        "#hero",
        "#features",
        "#demo",
        "#testimonials",
        "#pricing",
        "#faq",
        "#resources",
      ];

      sections.forEach((id) => {
        const el = document.querySelector(id);
        if (el) {
          const top = el.offsetTop - 120;
          const bottom = top + el.offsetHeight;

          if (window.scrollY >= top && window.scrollY < bottom) {
            setActive(id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll function
  const handleScrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActive(id);
      setMenuOpen(false);
    }
  };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>

      {/* LEFT SIDE */}
      <div className={styles.leftSection}>
        
        {/* HAMBURGER */}
        <div
          className={`${styles.menuIcon} ${
            menuOpen ? styles.menuOpen : ""
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </div>

        {/* LOGO */}
        <div className={styles.logo}>
          <img src={logo} alt="logo" />
        </div>

        {/* DROPDOWN */}
        {menuOpen && (
          <div className={`${styles.dropdownMenu} ${styles.showMenu}`}>
             <a onClick={() => handleScrollTo("#features")}>Features</a>
             <a onClick={() => handleScrollTo("#testimonials")}>Reviews</a>
            <a onClick={() => handleScrollTo("#pricing")}>Pricing</a>
              <a onClick={() => handleScrollTo("#demo")}>Product </a>
               
            <a onClick={() => handleScrollTo("#platform")}>Platform</a>
            
             <a onClick={() => handleScrollTo("#faq")}>FAQ</a>
            <a onClick={() => handleScrollTo("#cta")}>Book Demo</a>
          
          
            
             
          </div>
        )}
      </div>

      {/* RIGHT SIDE */}
      <div className={styles.links}>
        
        <a
          onClick={() => handleScrollTo("#hero")}
          className={`${styles.link} ${
            active === "#hero" ? styles.active : ""
          }`}
        >
          Home
        </a>

        <a
          onClick={() => handleScrollTo("#features")}
          className={`${styles.link} ${
            active === "#features" ? styles.active : ""
          }`}
        >
          Features
        </a>
            <a
          onClick={() => handleScrollTo("#testimonials")}
          className={`${styles.link} ${
            active === "#testimonials" ? styles.active : ""
          }`}
        >
          Reviews
        </a>
        
        <a
          onClick={() => handleScrollTo("#pricing")}
          className={`${styles.link} ${
            active === "#pricing" ? styles.active : ""
          }`}
        >
          Pricing
        </a>
          <a
          onClick={() => handleScrollTo("#demo")}
          className={`${styles.link} ${
            active === "#demo" ? styles.active : ""
          }`}
        >
          Product 
        </a>

             <a
          onClick={() => handleScrollTo("#resources")}
          className={`${styles.link} ${
            active === "#resources" ? styles.active : ""
          }`}
        >
          Blog
        </a>

      
    


        {/* CTA */}
        <button
          className={styles.navBtn}
          onClick={() => handleScrollTo("#cta")}
        >
          Book a Demo →
        </button>
      </div>
    </nav>
  );
}