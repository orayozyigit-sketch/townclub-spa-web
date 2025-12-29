"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface Category {
  id: number;
  name: string;
  image: string;
  description: string;
  purpose: string;
  benefits: string[];
}

const defaultCategories: Category[] = [
  {
    id: 1,
    name: "Fitness",
    image: "/images/Fitness.jpg",
    description: "Modern ekipmanlarla tam vücut antrenmanı",
    purpose: "Kardiyovasküler sağlığı geliştirmek, kas gücü ve dayanıklılığı artırmak, kilo kontrolü sağlamak ve genel fiziksel kondisyonu iyileştirmek için tasarlanmıştır.",
    benefits: [
      "Kalp sağlığını güçlendirir",
      "Kas kütlesini artırır",
      "Metabolizmayı hızlandırır",
      "Enerji seviyesini yükseltir",
      "Stresi azaltır",
      "Kemik yoğunluğunu artırır"
    ],
  },
  {
    id: 2,
    name: "Pilates",
    image: "/images/Pilates.jpg",
    description: "Esneklik ve güç kazanın",
    purpose: "Vücut farkındalığını artırmak, core gücünü geliştirmek, esnekliği artırmak ve duruş bozukluklarını düzeltmek için kullanılır.",
    benefits: [
      "Core gücünü geliştirir",
      "Duruşu düzeltir",
      "Esnekliği artırır",
      "Vücut dengesini iyileştirir",
      "Sırt ağrılarını azaltır",
      "Zihinsel odaklanmayı güçlendirir"
    ],
  },
  {
    id: 3,
    name: "Personel Training",
    image: "/images/Personel Training.jpg",
    description: "Kişisel antrenör eşliğinde özel program",
    purpose: "Kişisel hedeflere özel antrenman programları oluşturarak daha hızlı ve güvenli sonuçlar elde etmek için tasarlanmıştır.",
    benefits: [
      "Kişiselleştirilmiş program",
      "Hızlı sonuç alma",
      "Doğru teknik öğrenme",
      "Motivasyon desteği",
      "Yaralanma riskini azaltma",
      "Hedeflere odaklanma"
    ],
  },
  {
    id: 4,
    name: "Diyetisyen",
    image: "/images/Diyetisyen.jpg",
    description: "Profesyonel beslenme danışmanlığı",
    purpose: "Sağlıklı beslenme alışkanlıkları kazandırmak, kilo yönetimi sağlamak ve beslenme ile ilgili sağlık sorunlarını çözmek için hizmet verir.",
    benefits: [
      "Kişisel beslenme planı",
      "Kilo kontrolü",
      "Enerji seviyesini artırma",
      "Hastalık riskini azaltma",
      "Spor performansını artırma",
      "Sağlıklı yaşam alışkanlıkları"
    ],
  },
  {
    id: 5,
    name: "Masaj",
    image: "/images/Masaj.jpg",
    description: "Rahatlama ve iyileşme",
    purpose: "Kas gerginliğini azaltmak, kan dolaşımını iyileştirmek, stresi azaltmak ve genel rahatlama sağlamak için uygulanır.",
    benefits: [
      "Kas ağrılarını azaltır",
      "Kan dolaşımını iyileştirir",
      "Stresi ve gerginliği azaltır",
      "Uyku kalitesini artırır",
      "Bağışıklık sistemini güçlendirir",
      "Esnekliği artırır"
    ],
  },
  {
    id: 6,
    name: "Spa",
    image: "/images/Spa.jpg",
    description: "Lüks spa deneyimi",
    purpose: "Zihinsel ve fiziksel yenilenme sağlamak, cilt sağlığını iyileştirmek ve genel wellness deneyimi sunmak için tasarlanmıştır.",
    benefits: [
      "Derin rahatlama",
      "Cilt bakımı ve yenilenme",
      "Stres azaltma",
      "Detoks etkisi",
      "Kan dolaşımını iyileştirme",
      "Genel wellness"
    ],
  },
  {
    id: 7,
    name: "Hamam",
    image: "/images/Hamam.jpg",
    description: "Geleneksel hamam keyfi",
    purpose: "Geleneksel Türk hamamı ritüeli ile detoks, cilt temizliği ve derin rahatlama sağlamak için kullanılır.",
    benefits: [
      "Derin temizlik",
      "Cilt yenilenmesi",
      "Detoks etkisi",
      "Kas gevşemesi",
      "Stres azaltma",
      "Geleneksel kültür deneyimi"
    ],
  },
  {
    id: 8,
    name: "Sauna",
    image: "/images/Sauna.jpg",
    description: "Detoks ve rahatlama",
    purpose: "Yüksek sıcaklık ile terleme yoluyla toksin atımı, kas gevşemesi ve kardiyovasküler sağlığı desteklemek için kullanılır.",
    benefits: [
      "Toksin atımı",
      "Kas gevşemesi",
      "Kan dolaşımını artırma",
      "Cilt temizliği",
      "Stres azaltma",
      "Bağışıklık sistemini güçlendirme"
    ],
  },
  {
    id: 9,
    name: "Havuz",
    image: "/images/Havuz.jpg",
    description: "Yüzme ve su sporları",
    purpose: "Düşük etkili egzersiz ile kas güçlendirme, kardiyovasküler sağlık ve rehabilitasyon için ideal bir ortam sağlar.",
    benefits: [
      "Düşük etkili egzersiz",
      "Tüm vücut antrenmanı",
      "Eklem dostu",
      "Kardiyovasküler sağlık",
      "Rehabilitasyon desteği",
      "Eğlenceli aktivite"
    ],
  },
];

export default function Categories() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());
  const [categories, setCategories] = useState<Category[]>(defaultCategories);

  useEffect(() => {
    const saved = localStorage.getItem("townclub_categories");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCategories(parsed);
        }
      } catch (e) {
        console.error("Error loading categories:", e);
      }
    }

    const handleStorageChange = () => {
      const updated = localStorage.getItem("townclub_categories");
      if (updated) {
        try {
          const parsed = JSON.parse(updated);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setCategories(parsed);
          }
        } catch (e) {
          console.error("Error loading categories:", e);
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
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
            // Her kart için sıralı animasyon
            (entry.target as HTMLElement).style.transitionDelay = `${index * 0.1}s`;
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px" }
    );

    if (sectionRef.current) {
      const cards = sectionRef.current.querySelectorAll(".service-card");
      cards.forEach((card) => {
        observer.observe(card);
        // Eğer zaten görünür alandaysa hemen göster
        if (card.getBoundingClientRect().top < window.innerHeight) {
          card.classList.add("animate-in");
        }
      });
    }

    return () => observer.disconnect();
  }, []);

  const handleCardClick = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setFlippedCards((prev) => {
      const newSet = new Set(prev);
      // Eğer tıklanan kart zaten açıksa, kapat
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        // Diğer tüm kartları kapat ve sadece tıklanan kartı aç
        newSet.clear();
        newSet.add(id);
      }
      return newSet;
    });
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Eğer tıklanan element service-card veya içindeki bir elementse, kartları kapatma
      if (target.closest(".service-card")) {
        return;
      }
      setFlippedCards(new Set());
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return (
    <section id="kategoriler" className="services-preview" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">
          Hizmetlerimiz
        </h2>
        <div className="services-grid">
          {categories.map((category) => (
            <div
              key={category.id}
              className={`service-card ${flippedCards.has(category.id) ? "flipped" : ""}`}
              onClick={(e) => handleCardClick(e, category.id)}
            >
              <div className="service-card-inner">
                <div className="service-card-front">
                  <div className="service-image">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="service-img"
                    />
                  </div>
                  <div className="service-content">
                    <h3>{category.name}</h3>
                    <p>{category.description}</p>
                  </div>
                </div>
                <div className="service-card-back">
                  <div className="service-back-content">
                    <div className="service-back-section">
                      <h4>Amaç</h4>
                      <p>{category.purpose}</p>
                    </div>
                    <div className="service-back-section">
                      <h4>Faydalar</h4>
                      <ul>
                        {category.benefits.map((benefit, index) => (
                          <li key={index}>{benefit}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

