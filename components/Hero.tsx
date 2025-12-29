"use client";

import { useState, useEffect } from "react";

interface HeroData {
  title: string;
  subtitle: string;
  buttonText: string;
}

const defaultHeroData: HeroData = {
  title: "TownClub",
  subtitle: "Sağlıklı yaşamın kapılarını aralayın. Modern tesislerimiz ve uzman kadromuzla hedeflerinize ulaşın.",
  buttonText: "Hizmetlerimizi Keşfedin",
};

export default function Hero() {
  const [heroData, setHeroData] = useState<HeroData>(defaultHeroData);

  useEffect(() => {
    const saved = localStorage.getItem("townclub_hero");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setHeroData({ ...defaultHeroData, ...parsed });
      } catch (e) {
        console.error("Error loading hero data:", e);
      }
    }

    const handleStorageChange = () => {
      const updated = localStorage.getItem("townclub_hero");
      if (updated) {
        try {
          const parsed = JSON.parse(updated);
          setHeroData({ ...defaultHeroData, ...parsed });
        } catch (e) {
          console.error("Error loading hero data:", e);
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

  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">{heroData.title}</h1>
        <p className="hero-subtitle">{heroData.subtitle}</p>
        <div className="hero-buttons">
          <a href="#kategoriler" className="btn-primary">
            {heroData.buttonText}
          </a>
        </div>
      </div>
    </section>
  );
}

