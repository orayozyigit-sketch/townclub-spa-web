"use client";

import { useEffect, useRef } from "react";

const testimonials = [
  {
    name: "Ayşe Yılmaz",
    role: "Üye - 2 Yıl",
    image: "👩",
    text: "TownClub sayesinde hem fiziksel hem de mental olarak çok daha iyi hissediyorum. Uzman kadro ve modern tesisler gerçekten fark yaratıyor.",
    rating: 5,
  },
  {
    name: "Mehmet Demir",
    role: "Üye - 1 Yıl",
    image: "👨",
    text: "Personel training programı ile hedeflerime çok daha hızlı ulaştım. Antrenörlerim çok profesyonel ve destekleyici.",
    rating: 5,
  },
  {
    name: "Zeynep Kaya",
    role: "Üye - 3 Yıl",
    image: "👩",
    text: "9 farklı kategori ile ihtiyacım olan her şeyi bulabiliyorum. Spa ve masaj hizmetleri de harika! Kesinlikle tavsiye ederim.",
    rating: 5,
  },
  {
    name: "Can Özkan",
    role: "Üye - 6 Ay",
    image: "👨",
    text: "Diyetisyen desteği ve fitness programı ile 3 ayda 15 kilo verdim. Sağlıklı yaşam yolculuğumda TownClub yanımda.",
    rating: 5,
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);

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
      const cards = sectionRef.current.querySelectorAll(".testimonial-card");
      cards.forEach((card) => observer.observe(card));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="testimonials-section" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">Üyelerimiz Ne Diyor?</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="testimonial-header">
                <div className="testimonial-avatar">{testimonial.image}</div>
                <div className="testimonial-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
              <div className="testimonial-rating">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}





