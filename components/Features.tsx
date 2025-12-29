"use client";

import { useEffect, useRef, useState } from "react";

interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const defaultFeatures: Feature[] = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-building">
        <rect width="16" height="20" x="4" y="2" rx="2" ry="2"></rect>
        <path d="M9 22v-4h6v4"></path>
        <path d="M8 6h.01"></path>
        <path d="M16 6h.01"></path>
        <path d="M12 6h.01"></path>
        <path d="M12 10h.01"></path>
        <path d="M12 14h.01"></path>
        <path d="M8 10h.01"></path>
        <path d="M16 10h.01"></path>
        <path d="M16 14h.01"></path>
        <path d="M8 14h.01"></path>
      </svg>
    ),
    title: "Modern Tesisler",
    description: "En son teknoloji ekipmanlarla donatılmış, ferah ve hijyenik tesislerimizde antrenman yapın",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
        <circle cx="9" cy="7" r="4"></circle>
        <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
      </svg>
    ),
    title: "Uzman Kadro",
    description: "Alanında deneyimli antrenörlerimiz ve diyetisyenlerimizle kişisel hedeflerinize ulaşın",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-layout-grid">
        <rect width="7" height="7" x="3" y="3" rx="1"></rect>
        <rect width="7" height="7" x="14" y="3" rx="1"></rect>
        <rect width="7" height="7" x="14" y="14" rx="1"></rect>
        <rect width="7" height="7" x="3" y="14" rx="1"></rect>
      </svg>
    ),
    title: "9 Farklı Kategori",
    description: "Fitness, Pilates, Spa, Havuz ve daha fazlası. Tüm ihtiyaçlarınız tek çatı altında",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
      </svg>
    ),
    title: "Esnek Çalışma Saatleri",
    description: "Hafta içi 07:00 - 23:00, Hafta sonu 10:00 - 22:00 saatleri arasında hizmet veriyoruz",
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [features, setFeatures] = useState<Feature[]>(defaultFeatures);

  useEffect(() => {
    const saved = localStorage.getItem("townclub_features");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // localStorage'dan gelen verilerde icon olmayabilir, default'tan icon'ları al
          const featuresWithIcons = parsed.map((feature: any, index: number) => ({
            title: feature.title || defaultFeatures[index]?.title || "",
            description: feature.description || defaultFeatures[index]?.description || "",
            icon: defaultFeatures[index]?.icon || defaultFeatures[0].icon
          }));
          setFeatures(featuresWithIcons);
        }
      } catch (e) {
        console.error("Error loading features:", e);
      }
    }

    const handleStorageChange = () => {
      const updated = localStorage.getItem("townclub_features");
      if (updated) {
        try {
          const parsed = JSON.parse(updated);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const featuresWithIcons = parsed.map((feature: any, index: number) => ({
              title: feature.title || defaultFeatures[index]?.title || "",
              description: feature.description || defaultFeatures[index]?.description || "",
              icon: defaultFeatures[index]?.icon || defaultFeatures[0].icon
            }));
            setFeatures(featuresWithIcons);
          }
        } catch (e) {
          console.error("Error loading features:", e);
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
      const cards = sectionRef.current.querySelectorAll(".feature-card");
      cards.forEach((card) => observer.observe(card));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="features" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">Neden TownClub?</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

