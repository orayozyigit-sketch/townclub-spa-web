"use client";

import { useEffect, useRef, useState } from "react";

interface Package {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  duration: string;
  features: string[];
  popular?: boolean;
  campaign?: boolean;
}

const defaultPackages: Package[] = [
  {
    id: "basic",
    name: "Temel Paket",
    price: 299,
    duration: "Aylık",
    features: [
      "Fitness salonu kullanımı",
      "Grup dersleri",
      "Havuz kullanımı",
      "7/24 erişim",
    ],
  },
  {
    id: "premium",
    name: "Premium Paket",
    price: 499,
    originalPrice: 599,
    duration: "Aylık",
    features: [
      "Tüm tesislere erişim",
      "Sınırsız grup dersleri",
      "Havuz, Sauna, Hamam",
      "Personel training (4 seans)",
      "Diyetisyen danışmanlığı (1 seans)",
      "7/24 erişim",
    ],
    popular: true,
    campaign: true,
  },
  {
    id: "vip",
    name: "VIP Paket",
    price: 799,
    duration: "Aylık",
    features: [
      "Tüm tesislere erişim",
      "Sınırsız grup dersleri",
      "Sınırsız personel training",
      "Aylık diyetisyen danışmanlığı",
      "Spa ve masaj (2 seans)",
      "Özel antrenör desteği",
      "7/24 öncelikli erişim",
    ],
  },
  {
    id: "yearly",
    name: "Yıllık Paket",
    price: 4999,
    originalPrice: 5999,
    duration: "Yıllık",
    features: [
      "Tüm tesislere erişim",
      "Sınırsız tüm hizmetler",
      "Özel antrenör desteği",
      "Aylık diyetisyen danışmanlığı",
      "Spa ve masaj (aylık 2 seans)",
      "Özel indirimler",
      "7/24 öncelikli erişim",
    ],
    campaign: true,
  },
];

const defaultCampaigns = [
  {
    id: "summer",
    title: "Yaz Kampanyası",
    description: "Yaz aylarına özel %20 indirim! Tüm paketlerde geçerli.",
    discount: 20,
    validUntil: "31 Ağustos 2025",
    active: true,
  },
  {
    id: "student",
    title: "Öğrenci İndirimi",
    description: "Öğrencilere özel %15 indirim. Geçerli öğrenci belgesi gereklidir.",
    discount: 15,
    validUntil: "Süresiz",
    active: true,
  },
];

interface PackagesPageData {
  heroTitle: string;
  heroSubtitle: string;
  packagesSectionTitle: string;
  campaignsSectionTitle: string;
}

const defaultPackagesPageData: PackagesPageData = {
  heroTitle: "Paketlerimiz",
  heroSubtitle: "Size en uygun paketi seçin, sağlıklı yaşama başlayın",
  packagesSectionTitle: "Üyelik Paketleri",
  campaignsSectionTitle: "Kampanyalar",
};

interface PackagesPageProps {
  isAdminMode?: boolean;
  onPackageClick?: (pkg: Package) => void;
  onCampaignClick?: (campaign: any) => void;
  onHeroTitleClick?: () => void;
  onHeroSubtitleClick?: () => void;
  onCampaignsSectionTitleClick?: () => void;
  onPackagesSectionTitleClick?: () => void;
  onAddCampaignClick?: () => void;
  onAddPackageClick?: () => void;
}

export default function PackagesPage({ 
  isAdminMode = false, 
  onPackageClick, 
  onCampaignClick,
  onHeroTitleClick,
  onHeroSubtitleClick,
  onCampaignsSectionTitleClick,
  onPackagesSectionTitleClick,
  onAddCampaignClick,
  onAddPackageClick
}: PackagesPageProps) {
  const [packages, setPackages] = useState<Package[]>(defaultPackages);
  const [showDialog, setShowDialog] = useState(false);
  const [campaigns, setCampaigns] = useState(defaultCampaigns);
  const [pageData, setPageData] = useState<PackagesPageData>(defaultPackagesPageData);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const savedPageData = localStorage.getItem("townclub_packages_page");
    if (savedPageData) {
      try {
        const parsed = JSON.parse(savedPageData);
        if (parsed) {
          setPageData(parsed);
        }
      } catch (e) {
        console.error("Error loading packages page data:", e);
      }
    }

    const handlePageDataChange = () => {
      const updated = localStorage.getItem("townclub_packages_page");
      if (updated) {
        try {
          const parsed = JSON.parse(updated);
          if (parsed) {
            setPageData(parsed);
          }
        } catch (e) {
          console.error("Error loading packages page data:", e);
        }
      }
    };

    window.addEventListener("storage", handlePageDataChange);
    window.addEventListener("townclub-update", handlePageDataChange);

    return () => {
      window.removeEventListener("storage", handlePageDataChange);
      window.removeEventListener("townclub-update", handlePageDataChange);
    };
  }, []);

  useEffect(() => {
    // LocalStorage'dan paket ve kampanya verilerini yükle
    const loadData = () => {
      const savedPackages = localStorage.getItem("townclub_packages");
      const savedCampaigns = localStorage.getItem("townclub_campaigns");

      if (savedPackages) {
        setPackages(JSON.parse(savedPackages));
      }
      if (savedCampaigns) {
        setCampaigns(JSON.parse(savedCampaigns));
      }
    };

    // İlk yükleme
    loadData();

    // Storage değişikliklerini dinle (yayınlama için)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "townclub_packages" || e.key === "townclub_campaigns" || e.key === "townclub_last_update") {
        loadData();
      }
    };

    // Custom event için listener (aynı sekmede yayınlama)
    const handleCustomStorage = () => {
      loadData();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("townclub-update", handleCustomStorage);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("townclub-update", handleCustomStorage);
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
      const cards = sectionRef.current.querySelectorAll(".package-card");
      cards.forEach((card) => observer.observe(card));
    }

    return () => observer.disconnect();
  }, [packages]);

  const activeCampaigns = campaigns.filter((c) => c.active);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    if (!isAdminMode) return;
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/html", "");
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    if (!isAdminMode || draggedIndex === null) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverIndex(index);
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    if (!isAdminMode || draggedIndex === null || draggedIndex === dropIndex) {
      setDraggedIndex(null);
      setDragOverIndex(null);
      return;
    }
    e.preventDefault();

    // Paketlerin sırasını değiştir
    const reorderedPackages = [...packages];
    const [removed] = reorderedPackages.splice(draggedIndex, 1);
    reorderedPackages.splice(dropIndex, 0, removed);

    setPackages(reorderedPackages);
    localStorage.setItem("townclub_packages", JSON.stringify(reorderedPackages));
    window.dispatchEvent(new CustomEvent("townclub-update"));
    
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  return (
    <>
      <section className="packages-hero" style={{ pointerEvents: isAdminMode ? "auto" : "auto" }}>
        <div className="container" style={{ position: "relative" }}>
          <h1 style={{ position: "relative", display: "inline-block", width: "100%" }}>
            {isAdminMode && (
              <div 
                className="admin-edit-overlay"
                style={{
                  position: "absolute",
                  top: "0",
                  right: "0",
                  zIndex: 1000,
                  background: "rgba(0,0,0,0.8)",
                  color: "white",
                  padding: "0.5rem 0.75rem",
                  borderRadius: "5px",
                  fontSize: "0.875rem",
                  cursor: "pointer",
                  pointerEvents: "auto",
                  whiteSpace: "nowrap"
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  if (onHeroTitleClick) {
                    onHeroTitleClick();
                  }
                }}
              >
                ✏️ Düzenle
              </div>
            )}
            {pageData.heroTitle}
          </h1>
          <p style={{ position: "relative", display: "inline-block", width: "100%" }}>
            {isAdminMode && (
              <div 
                className="admin-edit-overlay"
                style={{
                  position: "absolute",
                  top: "0",
                  right: "0",
                  zIndex: 1000,
                  background: "rgba(0,0,0,0.8)",
                  color: "white",
                  padding: "0.5rem 0.75rem",
                  borderRadius: "5px",
                  fontSize: "0.875rem",
                  cursor: "pointer",
                  pointerEvents: "auto",
                  whiteSpace: "nowrap"
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  if (onHeroSubtitleClick) {
                    onHeroSubtitleClick();
                  }
                }}
              >
                ✏️ Düzenle
              </div>
            )}
            {pageData.heroSubtitle}
          </p>
        </div>
      </section>

      {activeCampaigns.length > 0 && (
        <section className="campaigns-section">
          <div className="container">
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginBottom: "2rem", position: "relative" }}>
              <h2 
                className="section-title"
                style={{ position: "relative", margin: 0, textAlign: "center" }}
              >
                {isAdminMode && (
                  <div 
                    className="admin-edit-overlay"
                    style={{
                      position: "absolute",
                      top: "0",
                      right: "0",
                      zIndex: 1000,
                      background: "rgba(0,0,0,0.8)",
                      color: "white",
                      padding: "0.5rem 0.75rem",
                      borderRadius: "5px",
                      fontSize: "0.875rem",
                      cursor: "pointer",
                      pointerEvents: "auto",
                      whiteSpace: "nowrap"
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      if (onCampaignsSectionTitleClick) {
                        onCampaignsSectionTitleClick();
                      }
                    }}
                  >
                    ✏️ Düzenle
                  </div>
                )}
                {pageData.campaignsSectionTitle}
              </h2>
              {isAdminMode && onAddCampaignClick && (
                <button
                  onClick={onAddCampaignClick}
                  style={{
                    background: "var(--primary)",
                    color: "white",
                    border: "none",
                    padding: "0.75rem 1.5rem",
                    borderRadius: "8px",
                    fontSize: "0.95rem",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    whiteSpace: "nowrap",
                    position: "absolute",
                    right: "0"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--primary-dark)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "var(--primary)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  + Yeni Kampanya Ekle
                </button>
              )}
            </div>
            <div className="campaigns-grid">
              {activeCampaigns.map((campaign) => (
                <div 
                  key={campaign.id} 
                  className="campaign-card"
                  style={{ position: "relative" }}
                >
                  {isAdminMode && (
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
                        border: "2px solid rgba(255,255,255,0.3)"
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        if (onCampaignClick) {
                          onCampaignClick(campaign);
                        }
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
                  <div className="campaign-badge">%{campaign.discount} İndirim</div>
                  <h3>{campaign.title}</h3>
                  <p>{campaign.description}</p>
                  <div className="campaign-footer">
                    <span>Geçerlilik: {campaign.validUntil}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="packages-section" ref={sectionRef}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginBottom: "2rem", position: "relative" }}>
            <h2 
              className="section-title"
              style={{ position: "relative", margin: 0, textAlign: "center" }}
            >
              {isAdminMode && (
                <div 
                  className="admin-edit-overlay"
                  style={{
                    position: "absolute",
                    top: "0",
                    right: "0",
                    zIndex: 1000,
                    background: "rgba(0,0,0,0.8)",
                    color: "white",
                    padding: "0.5rem 0.75rem",
                    borderRadius: "5px",
                    fontSize: "0.875rem",
                    cursor: "pointer",
                    pointerEvents: "auto",
                    whiteSpace: "nowrap"
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    if (onPackagesSectionTitleClick) {
                      onPackagesSectionTitleClick();
                    }
                  }}
                >
                  ✏️ Düzenle
                </div>
              )}
              {pageData.packagesSectionTitle}
            </h2>
            {isAdminMode && onAddPackageClick && (
              <button
                onClick={onAddPackageClick}
                style={{
                  background: "var(--primary)",
                  color: "white",
                  border: "none",
                  padding: "0.75rem 1.5rem",
                  borderRadius: "8px",
                  fontSize: "0.95rem",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  whiteSpace: "nowrap",
                  position: "absolute",
                  right: "0"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--primary-dark)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--primary)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                + Yeni Paket Ekle
              </button>
            )}
          </div>
          <div className="packages-grid">
            {packages.map((pkg, index) => (
              <div
                key={pkg.id}
                className={`package-card ${pkg.popular ? "popular" : ""} ${pkg.campaign ? "campaign" : ""} ${isAdminMode ? "draggable" : ""} ${draggedIndex === index ? "dragging" : ""} ${dragOverIndex === index ? "drag-over" : ""}`}
                style={{ 
                  position: "relative",
                  cursor: isAdminMode ? "move" : "default",
                  opacity: draggedIndex === index ? 0.5 : 1,
                  transform: dragOverIndex === index && draggedIndex !== null && draggedIndex !== index ? "scale(1.05)" : "scale(1)",
                  transition: "transform 0.2s, opacity 0.2s"
                }}
                draggable={isAdminMode}
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, index)}
                onDragEnd={handleDragEnd}
              >
                {pkg.popular && (
                  <div className="package-badge">En Popüler</div>
                )}
                {pkg.campaign && (
                  <div className="package-campaign-badge">Kampanya</div>
                )}
                {isAdminMode && (
                  <>
                    <div 
                      className="admin-drag-handle"
                      style={{
                        position: "absolute",
                        top: "0.5rem",
                        left: "0.5rem",
                        zIndex: 9999,
                        background: "rgba(0,0,0,0.7)",
                        color: "white",
                        padding: "0.5rem",
                        borderRadius: "8px",
                        fontSize: "1.2rem",
                        cursor: "move",
                        pointerEvents: "auto",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                        border: "2px solid rgba(255,255,255,0.3)",
                        transition: "all 0.2s ease",
                        userSelect: "none"
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "rgba(0,0,0,0.9)";
                        e.currentTarget.style.transform = "scale(1.1)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "rgba(0,0,0,0.7)";
                        e.currentTarget.style.transform = "scale(1)";
                      }}
                    >
                      ⋮⋮
                    </div>
                    <div 
                      className="admin-edit-overlay"
                      style={{
                        position: "absolute",
                        top: "0.5rem",
                        right: pkg.popular ? "calc(16px + 120px)" : "0.5rem",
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
                        if (onPackageClick) {
                          onPackageClick(pkg);
                        }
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
                  </>
                )}
                <h3>{pkg.name}</h3>
                <div className="package-price">
                  {pkg.originalPrice && (
                    <span className="package-original-price">
                      {pkg.originalPrice.toLocaleString("tr-TR")} ₺
                    </span>
                  )}
                  <span className="package-current-price">
                    {pkg.price.toLocaleString("tr-TR")} ₺
                  </span>
                  <span className="package-duration">/{pkg.duration}</span>
                </div>
                <ul className="package-features">
                  {pkg.features.map((feature, index) => (
                    <li key={index}>
                      <span className="feature-icon">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                {!isAdminMode && (
                  <button 
                    className="btn btn-primary package-btn" 
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowDialog(true);
                    }}
                    style={{ width: "100%" }}
                  >
                    İletişime Geçin
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {showDialog && (
        <div className="contact-dialog-overlay" onClick={() => setShowDialog(false)}>
          <div className="contact-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="contact-dialog-header">
              <h3>İletişim Seçenekleri</h3>
              <button className="contact-dialog-close" onClick={() => setShowDialog(false)}>
                ×
              </button>
            </div>
            <div className="contact-dialog-content">
              <a href="tel:+905333498253" className="contact-option-btn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span>Telefon ile Ara</span>
              </a>
              <a href="https://wa.me/905403430101" target="_blank" rel="noopener noreferrer" className="contact-option-btn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                <span>WhatsApp ile İletişim</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

