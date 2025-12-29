"use client";

import { useEffect, useRef, useState } from "react";

interface AboutPageData {
  heroTitle: string;
  heroSubtitle: string;
  sections: {
    title: string;
    content: string[];
  }[];
}

const defaultAboutPageData: AboutPageData = {
  heroTitle: "Hakkımızda",
  heroSubtitle: "TownClub - Sağlıklı yaşamın merkezi",
  sections: [
    {
      title: "Biz Kimiz?",
      content: [
        "TownClub, sağlıklı yaşam ve fitness alanında öncü bir spor kompleksidir. Modern tesislerimiz, uzman kadromuz ve geniş hizmet yelpazemizle, her yaştan ve her seviyeden insana sağlıklı yaşam yolculuğunda rehberlik ediyoruz.",
        "Misyonumuz, üyelerimizin fiziksel ve mental sağlığını desteklemek, onlara en iyi ekipmanları, en kaliteli hizmetleri ve en profesyonel danışmanlığı sunmaktır. Fitness, Pilates, Spa, Havuz ve daha fazlası ile tüm ihtiyaçlarınızı tek çatı altında topluyoruz.",
      ],
    },
    {
      title: "Vizyonumuz",
      content: [
        "Türkiye'nin en modern ve kapsamlı spor komplekslerinden biri olmak. Üyelerimizin sağlıklı yaşam hedeflerine ulaşmalarını sağlamak ve toplumda sağlıklı yaşam bilincini yaymak.",
      ],
    },
    {
      title: "Değerlerimiz",
      content: [
        "Müşteri Odaklılık: Üyelerimizin memnuniyeti ve başarısı bizim önceliğimizdir.",
        "Profesyonellik: Alanında uzman kadromuzla kaliteli ve güvenilir hizmet sunuyoruz.",
        "İnovasyon: En son teknoloji ekipmanlar ve modern yöntemlerle hizmet veriyoruz.",
        "Erişilebilirlik: Her yaştan ve her seviyeden insana uygun programlar sunuyoruz.",
        "Güvenlik: Hijyen ve güvenlik standartlarımız en üst seviyededir.",
      ],
    },
    {
      title: "Tesislerimiz",
      content: [
        "TownClub, 9 farklı kategori ile kapsamlı bir hizmet sunmaktadır: Fitness, Pilates, Personel Training, Diyetisyen, Masaj, Spa, Hamam, Sauna ve Havuz. Her kategori için özel olarak tasarlanmış alanlarımız ve uzman kadromuz bulunmaktadır.",
        "Modern ekipmanlarımız, ferah ve hijyenik tesislerimizde, hafta içi 07:00 - 23:00, hafta sonu 10:00 - 22:00 çalışma saatlerimiz ve kişiselleştirilmiş programlarımızla, sağlıklı yaşam hedeflerinize ulaşmanızı sağlıyoruz.",
      ],
    },
  ],
};

interface AboutPageProps {
  isAdminMode?: boolean;
  onHeroTitleClick?: () => void;
  onHeroSubtitleClick?: () => void;
  onSectionClick?: (sectionIndex: number) => void;
}

export default function AboutPage({ isAdminMode = false, onHeroTitleClick, onHeroSubtitleClick, onSectionClick }: AboutPageProps = {} as AboutPageProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [pageData, setPageData] = useState<AboutPageData>(defaultAboutPageData);

  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const saved = localStorage.getItem("townclub_about_page");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.sections && Array.isArray(parsed.sections) && parsed.sections.length > 0) {
          setPageData(parsed);
        }
      } catch (e) {
        console.error("Error loading about page data:", e);
      }
    }

    const handleStorageChange = () => {
      const updated = localStorage.getItem("townclub_about_page");
      if (updated) {
        try {
          const parsed = JSON.parse(updated);
          if (parsed && parsed.sections && Array.isArray(parsed.sections) && parsed.sections.length > 0) {
            setPageData(parsed);
          }
        } catch (e) {
          console.error("Error loading about page data:", e);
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
      const contents = sectionRef.current.querySelectorAll(".about-content");
      contents.forEach((content) => observer.observe(content));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="about-hero">
        <div className="container" style={{ position: "relative" }}>
          <h1 style={{ position: "relative", display: "inline-block", width: "100%" }}>
            {isAdminMode && onHeroTitleClick && (
              <div
                className="admin-edit-overlay"
                style={{
                  position: "absolute",
                  top: "0",
                  right: "0",
                  zIndex: 9999,
                  background: "rgba(0,0,0,0.9)",
                  color: "white",
                  padding: "0.75rem 1rem",
                  borderRadius: "8px",
                  fontSize: "0.875rem",
                  fontWeight: "600",
                  cursor: "pointer",
                  pointerEvents: "auto",
                  whiteSpace: "nowrap",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                  border: "2px solid rgba(255,255,255,0.3)",
                  transition: "all 0.2s ease"
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  onHeroTitleClick();
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(0,0,0,1)";
                  e.currentTarget.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(0,0,0,0.9)";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                ✏️ Düzenle
              </div>
            )}
            {pageData.heroTitle}
          </h1>
          <p style={{ position: "relative", display: "inline-block", width: "100%" }}>
            {isAdminMode && onHeroSubtitleClick && (
              <div
                className="admin-edit-overlay"
                style={{
                  position: "absolute",
                  top: "0",
                  right: "0",
                  zIndex: 9999,
                  background: "rgba(0,0,0,0.9)",
                  color: "white",
                  padding: "0.75rem 1rem",
                  borderRadius: "8px",
                  fontSize: "0.875rem",
                  fontWeight: "600",
                  cursor: "pointer",
                  pointerEvents: "auto",
                  whiteSpace: "nowrap",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                  border: "2px solid rgba(255,255,255,0.3)",
                  transition: "all 0.2s ease"
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  onHeroSubtitleClick();
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(0,0,0,1)";
                  e.currentTarget.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(0,0,0,0.9)";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                ✏️ Düzenle
              </div>
            )}
            {pageData.heroSubtitle}
          </p>
        </div>
      </section>

      <section className="about-section" ref={sectionRef}>
        <div className="container">
          {pageData.sections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="about-content" style={{ position: "relative" }}>
              {isAdminMode && onSectionClick && (
                <div
                  className="admin-edit-overlay"
                  style={{
                    position: "absolute",
                    top: "0.5rem",
                    right: "0.5rem",
                    zIndex: 9999,
                    background: "rgba(0,0,0,0.9)",
                    color: "white",
                    padding: "0.75rem 1rem",
                    borderRadius: "8px",
                    fontSize: "0.875rem",
                    fontWeight: "600",
                    cursor: "pointer",
                    pointerEvents: "auto",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                    border: "2px solid rgba(255,255,255,0.3)",
                    transition: "all 0.2s ease"
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    onSectionClick(sectionIndex);
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(0,0,0,1)";
                    e.currentTarget.style.transform = "scale(1.05)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(0,0,0,0.9)";
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                >
                  ✏️ Düzenle
                </div>
              )}
              <h2>{section.title}</h2>
              {section.title === "Değerlerimiz" ? (
                <ul>
                  {section.content.map((item, itemIndex) => {
                    const parts = item.split(": ");
                    const boldPart = parts[0];
                    const restPart = parts.slice(1).join(": ");
                    return (
                      <li key={itemIndex}>
                        <strong>{boldPart}:</strong> {restPart}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                section.content.map((paragraph, pIndex) => (
                  <p key={pIndex}>{paragraph}</p>
                ))
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

