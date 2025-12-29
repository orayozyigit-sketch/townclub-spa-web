"use client";

import { useEffect, useRef, FormEvent, useState } from "react";

interface FAQ {
  question: string;
  answer: string;
}

interface ContactPageData {
  heroTitle: string;
  heroSubtitle: string;
  faqs: FAQ[];
}

const defaultContactPageData: ContactPageData = {
  heroTitle: "İletişim",
  heroSubtitle: "Sorularınız için bizimle iletişime geçin",
  faqs: [
  {
    question: "Üyelik ücretleri nasıl belirleniyor?",
    answer:
      "Üyelik ücretleri seçtiğiniz pakete ve süreye göre değişiklik gösterir. Detaylı bilgi için iletişim sayfamızdan bize ulaşabilir veya tesislerimizi ziyaret edebilirsiniz.",
  },
  {
    question: "Hangi saatler arasında açıksınız?",
    answer:
      "Tesislerimiz hafta içi 07:00 - 23:00, hafta sonu 10:00 - 22:00 saatleri arasında hizmet vermektedir. Özel programlar ve grup dersleri için rezervasyon yapmanız gerekmektedir.",
  },
  {
    question: "İlk kez geliyorum, ne yapmalıyım?",
    answer:
      "İlk ziyaretinizde ücretsiz tesis turu ve fitness değerlendirmesi yapıyoruz. Rezervasyon için iletişim sayfamızdan bize ulaşabilir veya tesislerimizi ziyaret edebilirsiniz.",
  },
  {
    question: "Personel training hizmeti nasıl çalışır?",
    answer:
      "Personel training hizmetimizde, size özel antrenör eşliğinde kişiselleştirilmiş programlar hazırlanır. İlk görüşmede hedefleriniz belirlenir ve size uygun program oluşturulur.",
  },
  {
    question: "Diyetisyen hizmeti dahil mi?",
    answer:
      "Diyetisyen hizmeti ayrı bir paket olarak sunulmaktadır. Ancak bazı üyelik paketlerimizde diyetisyen danışmanlığı dahildir. Detaylı bilgi için iletişime geçebilirsiniz.",
  },
  {
    question: "Spa ve masaj hizmetleri için rezervasyon gerekli mi?",
    answer:
      "Evet, Spa ve masaj hizmetlerimiz için önceden rezervasyon yapmanız gerekmektedir. Rezervasyon için telefon veya online sistemimizi kullanabilirsiniz.",
  },
  {
    question: "Havuz kullanımı için özel bir ücret var mı?",
    answer:
      "Havuz kullanımı üyelik paketinize dahildir. Ancak yüzme dersleri ve özel programlar için ek ücret uygulanmaktadır.",
  },
  {
    question: "Üyelik iptal edebilir miyim?",
    answer:
      "Evet, üyeliğinizi sözleşme koşullarına göre iptal edebilirsiniz. İptal işlemleri için en az 30 gün önceden bildirim yapmanız gerekmektedir.",
  },
  ],
};

export default function ContactPage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [pageData, setPageData] = useState<ContactPageData>(defaultContactPageData);

  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const saved = localStorage.getItem("townclub_contact_page");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.faqs && Array.isArray(parsed.faqs) && parsed.faqs.length > 0) {
          setPageData(parsed);
        }
      } catch (e) {
        console.error("Error loading contact page data:", e);
      }
    }

    const handleStorageChange = () => {
      const updated = localStorage.getItem("townclub_contact_page");
      if (updated) {
        try {
          const parsed = JSON.parse(updated);
          if (parsed && parsed.faqs && Array.isArray(parsed.faqs) && parsed.faqs.length > 0) {
            setPageData(parsed);
          }
        } catch (e) {
          console.error("Error loading contact page data:", e);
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

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      const info = sectionRef.current.querySelector(".contact-info");
      const form = sectionRef.current.querySelector(".contact-form");
      const map = sectionRef.current.querySelector(".contact-map");
      if (info) observer.observe(info);
      if (form) observer.observe(form);
      if (map) observer.observe(map);
    }

    if (faqRef.current) {
      const items = faqRef.current.querySelectorAll(".faq-item");
      items.forEach((item) => observer.observe(item));
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Mesajınız alındı! En kısa sürede size dönüş yapacağız.");
    e.currentTarget.reset();
  };

  return (
    <>
      <section className="contact-hero">
        <div className="container">
          <h1>{pageData.heroTitle}</h1>
          <p>{pageData.heroSubtitle}</p>
        </div>
      </section>

      <section className="contact-section" ref={sectionRef}>
        <div className="container">
          <div className="contact-content">
            <div className="contact-info">
              <h3>İletişim Bilgileri</h3>
              <div className="contact-item">
                <i>📍</i>
                <div>
                  <strong>Adres</strong>
                  <p>
                    Mahfesığmaz, 79053. Sk. No:27
                    <br />
                    01170 Çukurova/Adana
                  </p>
                </div>
              </div>
              <div className="contact-item">
                <i>📞</i>
                <div>
                  <strong>Telefon</strong>
                  <p><a href="tel:+905333498253" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>+90 533 349 8253</a></p>
                </div>
              </div>
              <div className="contact-item">
                <i>✉️</i>
                <div>
                  <strong>E-posta</strong>
                  <p><a href="mailto:info@townclubspafitness.com" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>info@townclubspafitness.com</a></p>
                </div>
              </div>
              <div className="contact-item">
                <i>🕒</i>
                <div>
                  <strong>Çalışma Saatleri</strong>
                  <p>Hafta içi: 07:00 - 23:00<br />Hafta sonu: 10:00 - 22:00</p>
                </div>
              </div>
              <div className="contact-map">
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Town+Club+Spa+Fitness+Adana"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "block", position: "relative", textDecoration: "none" }}
                >
                  <iframe
                    src="https://www.google.com/maps?q=Town+Club+Spa+Fitness+Adana&output=embed&zoom=15"
                    width="100%"
                    height="250"
                    style={{ border: 0, borderRadius: "15px", pointerEvents: "none" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="TownClub Konum"
                  ></iframe>
                  <div className="map-overlay">
                    <span className="map-click-hint">📍 Haritaya tıklayarak Google Maps'te aç</span>
                  </div>
                </a>
              </div>
            </div>

            <div className="contact-form">
              <h3>Bize Mesaj Gönderin</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Ad Soyad</label>
                  <input type="text" id="name" name="name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">E-posta</label>
                  <input type="email" id="email" name="email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Telefon</label>
                  <input type="tel" id="phone" name="phone" />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Mesajınız</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    placeholder="Sorularınızı buraya yazabilirsiniz..."
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary">
                  Gönder
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="faq-section" ref={faqRef}>
        <div className="container">
          <h2 className="section-title">Sık Sorulan Sorular</h2>
          <div className="faq-list">
            {pageData.faqs.map((faq, index) => (
              <div
                key={index}
                className={`faq-item ${openIndex === index ? "active" : ""}`}
              >
                <button
                  className="faq-question"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span>{faq.question}</span>
                  <span className="faq-icon">
                    {openIndex === index ? "−" : "+"}
                  </span>
                </button>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

