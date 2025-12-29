"use client";

import { useEffect, useRef, useState } from "react";

interface Stat {
  number: number;
  suffix: string;
  label: string;
  icon: React.ReactNode;
}

const defaultStats: Stat[] = [
  { 
    number: 5000, 
    suffix: "+", 
    label: "Mutlu Üye", 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
        <circle cx="9" cy="7" r="4"></circle>
        <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
      </svg>
    )
  },
  { 
    number: 50, 
    suffix: "+", 
    label: "Uzman Antrenör", 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
        <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
      </svg>
    )
  },
  { 
    number: 9, 
    suffix: "", 
    label: "Farklı Kategori", 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="7" height="7" x="3" y="3" rx="1"></rect>
        <rect width="7" height="7" x="14" y="3" rx="1"></rect>
        <rect width="7" height="7" x="14" y="14" rx="1"></rect>
        <rect width="7" height="7" x="3" y="14" rx="1"></rect>
      </svg>
    )
  },
  { 
    number: 15, 
    suffix: "+", 
    label: "Yıllık Deneyim", 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
        <path d="M4 22h16"></path>
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
      </svg>
    )
  },
];

export default function Stats() {
  const [stats, setStats] = useState<Stat[]>(defaultStats);
  const [counters, setCounters] = useState(stats.map(() => 0));
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const savedStats = localStorage.getItem("townclub_stats");
    if (savedStats) {
      try {
        const parsed = JSON.parse(savedStats);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // localStorage'dan gelen verilerde icon string olabilir, defaultStats'teki SVG icon'ları kullan
          const statsWithIcons = parsed.map((stat: any, index: number) => ({
            ...stat,
            icon: defaultStats[index]?.icon || defaultStats[0].icon
          }));
          setStats(statsWithIcons);
        }
      } catch (e) {
        console.error("Error loading stats:", e);
      }
    }

    const handleStorageChange = () => {
      const updated = localStorage.getItem("townclub_stats");
      if (updated) {
        try {
          const parsed = JSON.parse(updated);
          if (Array.isArray(parsed) && parsed.length > 0) {
            // localStorage'dan gelen verilerde icon string olabilir, defaultStats'teki SVG icon'ları kullan
            const statsWithIcons = parsed.map((stat: any, index: number) => ({
              ...stat,
              icon: defaultStats[index]?.icon || defaultStats[0].icon
            }));
            setStats(statsWithIcons);
            setHasAnimated(false);
            setCounters(statsWithIcons.map(() => 0));
          }
        } catch (e) {
          console.error("Error loading stats:", e);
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
    setCounters(stats.map(() => 0));
    setHasAnimated(false);
  }, [stats]);

  useEffect(() => {
    setCounters(stats.map(() => 0));
    setHasAnimated(false);
  }, [stats]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            stats.forEach((stat, index) => {
              const duration = 2000;
              const steps = 60;
              const increment = stat.number / steps;
              let current = 0;

              const timer = setInterval(() => {
                current += increment;
                if (current >= stat.number) {
                  setCounters((prev) => {
                    const newCounters = [...prev];
                    newCounters[index] = stat.number;
                    return newCounters;
                  });
                  clearInterval(timer);
                } else {
                  setCounters((prev) => {
                    const newCounters = [...prev];
                    newCounters[index] = Math.floor(current);
                    return newCounters;
                  });
                }
              }, duration / steps);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated, stats]);

  return (
    <section className="stats-section" ref={sectionRef}>
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-number">
                {counters[index].toLocaleString()}
                {stat.suffix}
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

