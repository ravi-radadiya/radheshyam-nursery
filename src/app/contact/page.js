"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import styles from "./page.module.css";

function ContactContent() {
  const searchParams = useSearchParams();
  const plantSlug = searchParams.get("plant") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Plant Inquiry",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  // Pre-fill message if inquiring about a specific plant
  useEffect(() => {
    if (plantSlug) {
      // Format slug into readable name (e.g. monstera-deliciosa -> Monstera Deliciosa)
      const plantName = plantSlug
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

      setFormData((prev) => ({
        ...prev,
        subject: `Inquiry: ${plantName}`,
        message: `Hi, I am interested in inquiring about the availability, sizes, and pricing for the "${plantName}" from your catalog. Please share the details.`,
      }));
    }
  }, [plantSlug]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission (since it is a static export, we can log it or show success)
    console.log("Form Submitted:", formData);
    setSubmitted(true);
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "General Inquiry",
      message: "",
    });
  };

  return (
    <>
      {/* Contact Header */}
      <section className={styles.header}>
        <div className="container">
          <h1 className={styles.title}>Contact & Visit Us</h1>
          <p className={styles.subtitle}>
            Have a question about plant care, wholesale supplies, or want to visit our nursery in Gujarat? Get in touch with us today.
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className={`${styles.section} container`}>
        <div className={styles.grid}>
          {/* Info Column */}
          <div className={styles.infoCol}>
            {/* Address Card */}
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>📍</div>
              <div className={styles.infoText}>
                <h3 className={styles.infoTitle}>Nursery Location</h3>
                <p className={styles.infoValue}>
                  Shree Radheshyam Farm & Nursery
                  <br />
                  Nr. Chokdi, Uttarsanda - 387 370,
                  <br />
                  Ta. Nadiad, Dist. Kheda,
                  <br />
                  Gujarat, India.
                </p>
              </div>
            </div>

            {/* Contact Details Card */}
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>📞</div>
              <div className={styles.infoText}>
                <h3 className={styles.infoTitle}>Call or Email</h3>
                <p className={styles.infoValue}>
                  <strong>Mobile:</strong> +91 972 594 5767
                  <br />
                  <strong>Email:</strong> shreeradheshyamnursery@gmail.com
                </p>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>⏰</div>
              <div className={styles.infoText}>
                <h3 className={styles.infoTitle}>Visiting Hours</h3>
                <p className={styles.infoValue}>
                  <strong>Monday to Sunday:</strong> 8:00 AM - 6:30 PM
                  <br />
                  Open all days of the week, including public holidays.
                </p>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className={styles.formCard}>
            <h2 className={styles.formTitle}>Send an Inquiry</h2>
            <p className={styles.formSubtitle}>
              Fill out the form below, and our horticulturist team will respond to you within 24 hours.
            </p>

            {submitted ? (
              <div className={styles.successMessage}>
                🎉 Thank you! Your inquiry has been submitted successfully. We will get back to you soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.label}>Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className={styles.input}
                    required
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.label}>Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className={styles.input}
                    required
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="phone" className={styles.label}>Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className={styles.input}
                    required
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="subject" className={styles.label}>Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className={styles.input}
                    required
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message" className={styles.label}>Message / Query</label>
                  <textarea
                    id="message"
                    name="message"
                    className={styles.textarea}
                    required
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className={styles.submitBtn}>
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Google Maps Location */}
        <div className={styles.mapCard}>
          <h3 className={styles.mapTitle}>Find Us On Google Maps</h3>
          <div className={styles.mapWrapper}>
            {/* Embedded Google Map iframe targeting Uttarsanda, Gujarat */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3683.8291771120014!2d72.879796!3d22.585501!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDM1JzA3LjgiTiA3MsKwNTInNDcuMyJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
}

export default function Contact() {
  return (
    <Suspense fallback={<div style={{ textAlign: "center", padding: "100px", fontSize: "1.2rem", color: "var(--primary)" }}>Loading Inquiry Form...</div>}>
      <ContactContent />
    </Suspense>
  );
}
