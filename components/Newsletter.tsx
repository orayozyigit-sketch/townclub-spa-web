"use client";

import { FormEvent, useState, useEffect } from "react";

interface NewsletterData {
  title: string;
  description: string;
  placeholder: string;
  buttonText: string;
}

const defaultNewsletterData: NewsletterData = {
  title: "Yeniliklerden Haberdar Olun",
  description: "Özel kampanyalar, yeni hizmetler ve sağlıklı yaşam ipuçları için bültenimize abone olun.",
  placeholder: "E-posta adresiniz",
  buttonText: "Abone Ol",
};

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [newsletterData, setNewsletterData] = useState<NewsletterData>(defaultNewsletterData);

  useEffect(() => {
    const saved = localStorage.getItem("townclub_newsletter");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setNewsletterData({ ...defaultNewsletterData, ...parsed });
      } catch (e) {
        console.error("Error loading newsletter data:", e);
      }
    }

    const handleStorageChange = () => {
      const updated = localStorage.getItem("townclub_newsletter");
      if (updated) {
        try {
          const parsed = JSON.parse(updated);
          setNewsletterData({ ...defaultNewsletterData, ...parsed });
        } catch (e) {
          console.error("Error loading newsletter data:", e);
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("townclub-update", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("townclub-update", handleStorageChange);
    };
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Burada API çağrısı yapılabilir
    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="newsletter-section">
      <div className="container">
        <div className="newsletter-content">
          <h2>{newsletterData.title}</h2>
          <p>{newsletterData.description}</p>
          <form onSubmit={handleSubmit} className="newsletter-form">
            <input
              type="email"
              placeholder={newsletterData.placeholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary">
              {submitted ? "✓ Abone Oldunuz!" : newsletterData.buttonText}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

