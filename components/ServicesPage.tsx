"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface Service {
  id: string;
  name: string;
  image: string;
  description: string;
  features: string[];
}

const defaultServices: Service[] = [
  {
    id: "fitness",
    name: "Fitness",
    image: "/images/Fitness.jpg",
    description: "Modern ekipmanlarla tam vücut antrenmanı yapın. Kardiyovasküler sağlığınızı geliştirin ve güç kazanın.",
    features: [
      "Son teknoloji fitness ekipmanları",
      "Kişisel antrenör desteği",
      "Grup dersleri",
      "7/24 açık tesisler",
    ],
  },
  {
    id: "pilates",
    name: "Pilates",
    image: "/images/Pilates.jpg",
    description: "Esneklik, güç ve denge kazanın. Pilates ile vücut farkındalığınızı artırın.",
    features: [
      "Mat Pilates dersleri",
      "Reformer Pilates",
      "Küçük grup sınıfları",
      "Uzman eğitmenler",
    ],
  },
  {
    id: "personel-training",
    name: "Personel Training",
    image: "/images/Personel Training.jpg",
    description: "Kişisel antrenör eşliğinde özel program. Hedeflerinize daha hızlı ulaşın.",
    features: [
      "Kişiselleştirilmiş antrenman programları",
      "Beslenme danışmanlığı",
      "Hedef odaklı yaklaşım",
      "Esnek randevu sistemi",
    ],
  },
  {
    id: "diyetisyen",
    name: "Diyetisyen",
    image: "/images/Diyetisyen.jpg",
    description: "Profesyonel beslenme danışmanlığı ile sağlıklı yaşam tarzı oluşturun.",
    features: [
      "Kişisel beslenme planları",
      "Metabolizma analizi",
      "Düzenli takip görüşmeleri",
      "Sağlıklı yaşam koçluğu",
    ],
  },
  {
    id: "masaj",
    name: "Masaj",
    image: "/images/Masaj.jpg",
    description: "Rahatlama ve iyileşme için profesyonel masaj hizmetleri.",
    features: [
      "Spor masajı",
      "Rahatlama masajı",
      "Derin doku masajı",
      "Uzman masaj terapistleri",
    ],
  },
  {
    id: "spa",
    name: "Spa",
    image: "/images/Spa.jpg",
    description: "Lüks spa deneyimi ile kendinizi şımartın ve yenilenin.",
    features: [
      "Buhar odası",
      "Jakuzi",
      "Cilt bakımı",
      "Tam gün paketleri",
    ],
  },
  {
    id: "hamam",
    name: "Hamam",
    image: "/images/Hamam.jpg",
    description: "Geleneksel Türk hamamı deneyimi ile detoks ve rahatlama.",
    features: [
      "Geleneksel hamam ritüeli",
      "Kese ve köpük masajı",
      "Buhar odası",
      "Rahatlama alanları",
    ],
  },
  {
    id: "sauna",
    name: "Sauna",
    image: "/images/Sauna.jpg",
    description: "Detoks ve rahatlama için finlandiya tipi sauna.",
    features: [
      "Geleneksel finlandiya saunası",
      "Buhar odası",
      "Soğuk duş alanları",
      "Rahatlama odaları",
    ],
  },
  {
    id: "havuz",
    name: "Havuz",
    image: "/images/Havuz.jpg",
    description: "Yüzme ve su sporları için modern havuz tesislerimiz.",
    features: [
      "Olimpik havuz",
      "Yüzme dersleri",
      "Aqua fitness",
      "Çocuk havuzu",
    ],
  },
];

interface ServicesPageData {
  heroTitle: string;
  heroSubtitle: string;
  services: Service[];
}

const defaultServicesPageData: ServicesPageData = {
  heroTitle: "Hizmetlerimiz",
  heroSubtitle: "Sağlıklı yaşam için ihtiyacınız olan her şey tek çatı altında",
  services: defaultServices,
};

export default function ServicesPage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [pageData, setPageData] = useState<ServicesPageData>(defaultServicesPageData);

  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const saved = localStorage.getItem("townclub_services_page");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.services && Array.isArray(parsed.services) && parsed.services.length > 0) {
          setPageData(parsed);
        }
      } catch (e) {
        console.error("Error loading services page data:", e);
      }
    }

    const handleStorageChange = () => {
      const updated = localStorage.getItem("townclub_services_page");
      if (updated) {
        try {
          const parsed = JSON.parse(updated);
          if (parsed && parsed.services && Array.isArray(parsed.services) && parsed.services.length > 0) {
            setPageData(parsed);
          }
        } catch (e) {
          console.error("Error loading services page data:", e);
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
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;
            // Her kart için sıralı animasyon
            const parent = element.parentElement;
            if (parent) {
              const index = Array.from(parent.children).indexOf(element);
              element.style.transitionDelay = `${index * 0.1}s`;
            }
            element.classList.add("animate-in");
            // Bir kez göründükten sonra observer'dan çıkar
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 0px 0px" }
    );

    // Observer'ı başlat - kısa gecikme ile
    setTimeout(() => {
      if (!sectionRef.current) return;
      
      const details = sectionRef.current.querySelectorAll(".service-detail");
      details.forEach((detail, index) => {
        const element = detail as HTMLElement;
        // Yukarıdan aşağıya animasyon
        element.style.opacity = "0";
        element.style.transform = "translateY(50px) scale(0.95)";
        
        // Eğer zaten görünür alandaysa hemen göster
        const rect = element.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight + 200 && rect.bottom > -200;
        
        if (isVisible) {
          element.style.transitionDelay = `${index * 0.1}s`;
          // Kısa gecikme ile animasyonu başlat
          setTimeout(() => {
            element.classList.add("animate-in");
          }, 100);
        } else {
          observer.observe(element);
        }
      });
    }, 100);

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="services-hero">
        <div className="container">
          <h1>{pageData.heroTitle}</h1>
          <p>{pageData.heroSubtitle}</p>
        </div>
      </section>

      <section className="services-details" ref={sectionRef}>
        <div className="container">
          {pageData.services.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={service.id} id={service.id} className="service-detail">
                <div className="service-detail-content">
                  {isEven && (
                    <div className="service-detail-image">
                      <Image
                        src={service.image}
                        alt={service.name}
                        fill
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                  )}
                  <div className="service-detail-text">
                    <h3>{service.name}</h3>
                    <p>{service.description}</p>
                    <ul className="service-features">
                      {service.features.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                  {!isEven && (
                    <div className="service-detail-image">
                      <Image
                        src={service.image}
                        alt={service.name}
                        fill
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

