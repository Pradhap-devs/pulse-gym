import { useState } from "react";
import styles from "./CTA.module.css";
import demoThumbnail from "../../assets/demo-thumbnail.png";
import demoVideo from "../../assets/demo.mp4";

const isValidName = (name) => /^[a-zA-Z\s]{2,}$/.test(name);
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isValidPhone = (phone) =>
  /^(\+91)?[6-9]\d{9}$/.test(phone.replace(/\s/g, ""));

export default function CTA() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [showVideo, setShowVideo] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError("");

    const { name, email, phone } = form;

    if (!name || !email || !phone) {
      setError("Please fill all fields.");
      setLoading(false);
      return;
    }

    if (!isValidName(name)) {
      setError("Enter a valid name.");
      setLoading(false);
      return;
    }

    if (!isValidEmail(email)) {
      setError("Enter a valid email.");
      setLoading(false);
      return;
    }

    if (!isValidPhone(phone)) {
      setError("Enter a valid phone number.");
      setLoading(false);
      return;
    }

    // ✅ FAKE API (works without backend)
    await new Promise((res) => setTimeout(res, 1000));

    setSubmitted(true);
    setShowVideo(true);
    setForm({ name: "", email: "", phone: "" });
    setLoading(false);
  };

  return (
    <section className={styles.section} id="cta">
      <div className={styles.glow} />

      <div className={styles.container}>
        {/* LEFT */}
        <div className={styles.left}>
          <h2 className={styles.heading}>
            Ready to give your gym <br />
            an <span className={styles.accent}>unfair advantage?</span>
          </h2>

          <p className={styles.sub}>
            Book a free 30-minute demo. We'll show you PULSE live.
          </p>

          {submitted ? (
            <p className={styles.success}>
              ✅ Thanks! We'll contact you within 24 hours.
            </p>
          ) : (
            <div className={styles.form}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className={styles.input}
              />

              <input
                type="email"
                name="email"
                placeholder="your@gym.com"
                value={form.email}
                onChange={handleChange}
                className={styles.input}
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                className={styles.input}
                onKeyDown={(e) =>
                  e.key === "Enter" && handleSubmit()
                }
              />

              <button
                className={styles.button}
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? "Booking..." : "Book Demo →"}
              </button>

              <p className={styles.trust}>
                No spam. Just a quick demo. 🔒
              </p>
            </div>
          )}

          {error && <p className={styles.error}>{error}</p>}
        </div>

        {/* RIGHT */}
        <div className={styles.right}>
          {showVideo ? (
            <video
              className={styles.video}
              controls
              autoPlay
              muted
              loop
            >
              <source src={demoVideo} type="video/mp4" />
            </video>
          ) : (
            <div className={styles.videoWrapper}>
              <img
                src={demoThumbnail}
                alt="Demo"
                className={styles.thumbnail}
                onClick={() => setShowVideo(true)}
              />
              <button
                className={styles.playBtn}
                onClick={() => setShowVideo(true)}
              >
                ▶
              </button>
              
            </div>
            
          )}
        </div>
      </div>
      <div className={styles.whatsappContainer}>
  <a
    href="https://wa.me/917904944851"
    target="_blank"
    rel="noopener noreferrer"
    className={styles.whatsappIcon}
  >
       <svg
      viewBox="0 0 32 32"
      width="26"
      height="26"
      fill="white"
    >
      <path d="M19.11 17.53c-.28-.14-1.65-.82-1.9-.91-.25-.09-.43-.14-.61.14-.18.28-.7.91-.86 1.1-.16.18-.32.21-.6.07-.28-.14-1.17-.43-2.23-1.36-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.12-.12.28-.32.42-.48.14-.16.18-.28.28-.46.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.02-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.28-.96.94-.96 2.3s.98 2.67 1.11 2.86c.14.18 1.92 2.93 4.65 4.11.65.28 1.16.45 1.55.58.65.21 1.24.18 1.71.11.52-.08 1.65-.67 1.88-1.31.23-.64.23-1.19.16-1.31-.07-.11-.25-.18-.53-.32z" />
      <path d="M16.01 2.67C8.74 2.67 2.82 8.59 2.82 15.86c0 2.51.65 4.94 1.89 7.08L2.5 29.5l6.73-2.17c2.05 1.12 4.36 1.71 6.78 1.71 7.27 0 13.19-5.92 13.19-13.19S23.28 2.67 16.01 2.67zm0 24.01c-2.18 0-4.31-.58-6.17-1.67l-.44-.26-3.99 1.29 1.3-3.88-.28-.45c-1.19-1.9-1.82-4.1-1.82-6.35 0-6.54 5.32-11.86 11.86-11.86s11.86 5.32 11.86 11.86-5.32 11.86-11.86 11.86z" />
    </svg>
  </a>

  <span className={styles.whatsappText}>Chat with us</span>
</div>
    </section>
  );
}