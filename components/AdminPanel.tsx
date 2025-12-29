"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Categories from "@/components/Categories";
import Stats from "@/components/Stats";
import Newsletter from "@/components/Newsletter";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ServicesPage from "@/components/ServicesPage";
import PackagesPage from "@/components/PackagesPage";
import Team from "@/components/Team";
import AboutPage from "@/components/AboutPage";
import GalleryPage from "@/components/GalleryPage";
import ContactPage from "@/components/ContactPage";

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

interface Campaign {
  id: string;
  title: string;
  description: string;
  discount: number;
  validUntil: string;
  active: boolean;
}

interface Stat {
  number: number;
  suffix: string;
  label: string;
  icon: string;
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

const defaultCampaigns: Campaign[] = [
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

interface AdminPanelProps {
  onLogout: () => void;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: "manager" | "reception" | "it" | "trainer";
  image: string;
  description: string;
}

interface GalleryImage {
  id: string;
  src: string;
  category: string;
  title: string;
}

const defaultGalleryImages: GalleryImage[] = [
  { id: "1", src: "/images/Fitness.jpg", category: "Fitness", title: "Fitness Salonu" },
  { id: "2", src: "/images/Pilates.jpg", category: "Pilates", title: "Pilates Stüdyosu" },
  { id: "3", src: "/images/Personel Training.jpg", category: "Training", title: "Personel Training" },
  { id: "4", src: "/images/Spa.jpg", category: "Spa", title: "Spa Merkezi" },
  { id: "5", src: "/images/Havuz.jpg", category: "Havuz", title: "Yüzme Havuzu" },
  { id: "6", src: "/images/Hamam.jpg", category: "Hamam", title: "Geleneksel Hamam" },
  { id: "7", src: "/images/Sauna.jpg", category: "Sauna", title: "Sauna" },
  { id: "8", src: "/images/Masaj.jpg", category: "Masaj", title: "Masaj Odası" },
  { id: "9", src: "/images/Diyetisyen.jpg", category: "Diyetisyen", title: "Diyetisyen Ofisi" },
];

const defaultStats: Stat[] = [
  { number: 5000, suffix: "+", label: "Mutlu Üye", icon: "👥" },
  { number: 50, suffix: "+", label: "Uzman Antrenör", icon: "🏋️" },
  { number: 9, suffix: "", label: "Farklı Kategori", icon: "⭐" },
  { number: 15, suffix: "+", label: "Yıllık Deneyim", icon: "🏆" },
];

export default function AdminPanel({ onLogout }: AdminPanelProps) {
  // Initialize with default values to prevent empty state
  const [packages, setPackages] = useState<Package[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("townclub_packages");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        } catch (e) {
          console.error("Error parsing packages:", e);
        }
      }
    }
    return defaultPackages;
  });

  const [campaigns, setCampaigns] = useState<Campaign[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("townclub_campaigns");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        } catch (e) {
          console.error("Error parsing campaigns:", e);
        }
      }
    }
    return defaultCampaigns;
  });

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("townclub_team");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        } catch (e) {
          console.error("Error parsing team:", e);
        }
      }
    }
    return [
      {
        id: "manager1",
        name: "İşletme Müdürü",
        role: "İşletme Müdürü",
        department: "manager",
        image: "/images/Fitness.jpg",
        description: "İşletme yönetimi ve operasyonel süreçlerden sorumlu.",
      },
      {
        id: "reception1",
        name: "Resepsiyon Görevlisi",
        role: "Resepsiyon",
        department: "reception",
        image: "/images/Pilates.jpg",
        description: "Müşteri hizmetleri ve kayıt işlemleri.",
      },
      {
        id: "it1",
        name: "Bilgi İşlem Uzmanı",
        role: "Bilgi İşlem",
        department: "it",
        image: "/images/Personel Training.jpg",
        description: "Teknoloji altyapısı ve sistem yönetimi.",
      },
      {
        id: "trainer1",
        name: "Antrenör 1",
        role: "Fitness Antrenörü",
        department: "trainer",
        image: "/images/Fitness.jpg",
        description: "Fitness ve kardiyovasküler antrenman uzmanı.",
      },
      {
        id: "trainer2",
        name: "Antrenör 2",
        role: "Pilates Eğitmeni",
        department: "trainer",
        image: "/images/Pilates.jpg",
        description: "Pilates ve esneklik eğitimi uzmanı.",
      },
      {
        id: "trainer3",
        name: "Antrenör 3",
        role: "Personel Training Uzmanı",
        department: "trainer",
        image: "/images/Personel Training.jpg",
        description: "Kişisel antrenman ve beslenme danışmanlığı.",
      },
      {
        id: "trainer4",
        name: "Antrenör 4",
        role: "Diyetisyen",
        department: "trainer",
        image: "/images/Diyetisyen.jpg",
        description: "Beslenme planlaması ve sağlıklı yaşam koçluğu.",
      },
    ];
  });

  interface TeamHeroData {
    title: string;
    subtitle: string;
  }

  const [teamHeroData, setTeamHeroData] = useState<TeamHeroData>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("townclub_team_hero");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          return parsed;
        } catch (e) {
          console.error("Error parsing team hero:", e);
        }
      }
    }
    return {
      title: "Kadromuz",
      subtitle: "Alanında uzman ekibimizle tanışın",
    };
  });

  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("townclub_gallery");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        } catch (e) {
          console.error("Error parsing gallery:", e);
        }
      }
    }
    return defaultGalleryImages;
  });

  interface GalleryHeroData {
    title: string;
    subtitle: string;
  }

  const [galleryHeroData, setGalleryHeroData] = useState<GalleryHeroData>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("townclub_gallery_hero");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error("Error parsing gallery hero:", e);
        }
      }
    }
    return { title: "Galeri", subtitle: "Tesislerimizden kareler" };
  });

  const [stats, setStats] = useState<Stat[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("townclub_stats");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        } catch (e) {
          console.error("Error parsing stats:", e);
        }
      }
    }
    return defaultStats;
  });

  const [activeTab, setActiveTab] = useState<"home" | "services" | "packages" | "team" | "about" | "gallery" | "contact">("home");
  const [editingPackage, setEditingPackage] = useState<Package | null>(null);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);
  const [editingTeamMember, setEditingTeamMember] = useState<TeamMember | null>(null);
  const [editingTeamHeroTitle, setEditingTeamHeroTitle] = useState(false);
  const [editingTeamHeroSubtitle, setEditingTeamHeroSubtitle] = useState(false);
  const [showAddPackage, setShowAddPackage] = useState(false);
  const [showAddCampaign, setShowAddCampaign] = useState(false);
  const [showAddTeamMember, setShowAddTeamMember] = useState(false);
  const [showAddGallery, setShowAddGallery] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [editingHero, setEditingHero] = useState(false);
  const [editingFeatures, setEditingFeatures] = useState(false);
  const [editingNewsletter, setEditingNewsletter] = useState(false);
  const [editingCTA, setEditingCTA] = useState(false);
  const [editingStats, setEditingStats] = useState(false);
  const [editingCategories, setEditingCategories] = useState(false);
  const [editingFooter, setEditingFooter] = useState(false);
  const [heroData, setHeroData] = useState<{ title: string; subtitle: string; buttonText: string }>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("townclub_hero");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error("Error parsing hero data:", e);
        }
      }
    }
    return { title: "TownClub", subtitle: "Sağlıklı yaşamın kapılarını aralayın. Modern tesislerimiz ve uzman kadromuzla hedeflerinize ulaşın.", buttonText: "Hizmetlerimizi Keşfedin" };
  });
  
  const [featuresData, setFeaturesData] = useState<{ title: string; description: string }[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("townclub_features");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed.map((f: any) => ({ title: f.title, description: f.description }));
          }
        } catch (e) {
          console.error("Error parsing features data:", e);
        }
      }
    }
    return [
      { title: "Modern Tesisler", description: "En son teknoloji ekipmanlarla donatılmış, ferah ve hijyenik tesislerimizde antrenman yapın" },
      { title: "Uzman Kadro", description: "Alanında deneyimli antrenörlerimiz ve diyetisyenlerimizle kişisel hedeflerinize ulaşın" },
      { title: "9 Farklı Kategori", description: "Fitness, Pilates, Spa, Havuz ve daha fazlası. Tüm ihtiyaçlarınız tek çatı altında" },
      { title: "Esnek Çalışma Saatleri", description: "Hafta içi 07:00 - 23:00, Hafta sonu 10:00 - 22:00 saatleri arasında hizmet veriyoruz" },
    ];
  });

  const [newsletterData, setNewsletterData] = useState<{ title: string; description: string; placeholder: string; buttonText: string }>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("townclub_newsletter");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error("Error parsing newsletter data:", e);
        }
      }
    }
    return { title: "Yeniliklerden Haberdar Olun", description: "Özel kampanyalar, yeni hizmetler ve sağlıklı yaşam ipuçları için bültenimize abone olun.", placeholder: "E-posta adresiniz", buttonText: "Abone Ol" };
  });

  const [ctaData, setCTAData] = useState<{ title: string; description: string; primaryButtonText: string; secondaryButtonText: string }>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("townclub_cta");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error("Error parsing CTA data:", e);
        }
      }
    }
    return { title: "Sağlıklı Yaşamın Kapılarını Açın", description: "Modern tesislerimiz ve uzman kadromuzla hedeflerinize ulaşın. Hemen üye olun ve sağlıklı yaşam yolculuğunuza başlayın.", primaryButtonText: "Hemen İletişime Geçin", secondaryButtonText: "Hizmetlerimizi Keşfedin" };
  });

  interface Category {
    id: number;
    name: string;
    image: string;
    description: string;
    purpose: string;
    benefits: string[];
  }

  const [categoriesData, setCategoriesData] = useState<Category[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("townclub_categories");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        } catch (e) {
          console.error("Error parsing categories data:", e);
        }
      }
    }
    return [
      { id: 1, name: "Fitness", image: "/images/Fitness.jpg", description: "Modern ekipmanlarla tam vücut antrenmanı", purpose: "Kardiyovasküler sağlığı geliştirmek, kas gücü ve dayanıklılığı artırmak, kilo kontrolü sağlamak ve genel fiziksel kondisyonu iyileştirmek için tasarlanmıştır.", benefits: ["Kalp sağlığını güçlendirir", "Kas kütlesini artırır", "Metabolizmayı hızlandırır", "Enerji seviyesini yükseltir", "Stresi azaltır", "Kemik yoğunluğunu artırır"] },
      { id: 2, name: "Pilates", image: "/images/Pilates.jpg", description: "Esneklik ve güç kazanın", purpose: "Vücut farkındalığını artırmak, core gücünü geliştirmek, esnekliği artırmak ve duruş bozukluklarını düzeltmek için kullanılır.", benefits: ["Core gücünü geliştirir", "Duruşu düzeltir", "Esnekliği artırır", "Vücut dengesini iyileştirir", "Sırt ağrılarını azaltır", "Zihinsel odaklanmayı güçlendirir"] },
      { id: 3, name: "Personel Training", image: "/images/Personel Training.jpg", description: "Kişisel antrenör eşliğinde özel program", purpose: "Kişisel hedeflere özel antrenman programları oluşturarak daha hızlı ve güvenli sonuçlar elde etmek için tasarlanmıştır.", benefits: ["Kişiselleştirilmiş program", "Hızlı sonuç alma", "Doğru teknik öğrenme", "Motivasyon desteği", "Yaralanma riskini azaltma", "Hedeflere odaklanma"] },
      { id: 4, name: "Diyetisyen", image: "/images/Diyetisyen.jpg", description: "Profesyonel beslenme danışmanlığı", purpose: "Sağlıklı beslenme alışkanlıkları kazandırmak, kilo yönetimi sağlamak ve beslenme ile ilgili sağlık sorunlarını çözmek için hizmet verir.", benefits: ["Kişisel beslenme planı", "Kilo kontrolü", "Enerji seviyesini artırma", "Hastalık riskini azaltma", "Spor performansını artırma", "Sağlıklı yaşam alışkanlıkları"] },
      { id: 5, name: "Masaj", image: "/images/Masaj.jpg", description: "Rahatlama ve iyileşme", purpose: "Kas gerginliğini azaltmak, kan dolaşımını iyileştirmek, stresi azaltmak ve genel rahatlama sağlamak için uygulanır.", benefits: ["Kas ağrılarını azaltır", "Kan dolaşımını iyileştirir", "Stresi ve gerginliği azaltır", "Uyku kalitesini artırır", "Bağışıklık sistemini güçlendirir", "Esnekliği artırır"] },
      { id: 6, name: "Spa", image: "/images/Spa.jpg", description: "Lüks spa deneyimi", purpose: "Zihinsel ve fiziksel yenilenme sağlamak, cilt sağlığını iyileştirmek ve genel wellness deneyimi sunmak için tasarlanmıştır.", benefits: ["Derin rahatlama", "Cilt bakımı ve yenilenme", "Stres azaltma", "Detoks etkisi", "Kan dolaşımını iyileştirme", "Genel wellness"] },
      { id: 7, name: "Hamam", image: "/images/Hamam.jpg", description: "Geleneksel hamam keyfi", purpose: "Geleneksel Türk hamamı ritüeli ile detoks, cilt temizliği ve derin rahatlama sağlamak için kullanılır.", benefits: ["Derin temizlik", "Cilt yenilenmesi", "Detoks etkisi", "Kas gevşemesi", "Stres azaltma", "Geleneksel kültür deneyimi"] },
      { id: 8, name: "Sauna", image: "/images/Sauna.jpg", description: "Detoks ve rahatlama", purpose: "Yüksek sıcaklık ile terleme yoluyla toksin atımı, kas gevşemesi ve kardiyovasküler sağlığı desteklemek için kullanılır.", benefits: ["Toksin atımı", "Kas gevşemesi", "Kan dolaşımını artırma", "Cilt temizliği", "Stres azaltma", "Bağışıklık sistemini güçlendirme"] },
      { id: 9, name: "Havuz", image: "/images/Havuz.jpg", description: "Yüzme ve su sporları", purpose: "Düşük etkili egzersiz ile kas güçlendirme, kardiyovasküler sağlık ve rehabilitasyon için ideal bir ortam sağlar.", benefits: ["Düşük etkili egzersiz", "Tüm vücut antrenmanı", "Eklem dostu", "Kardiyovasküler sağlık", "Rehabilitasyon desteği", "Eğlenceli aktivite"] },
    ];
  });

  interface FooterData {
    description: string;
    email: string;
    phone: string;
    address: string;
    workingHours: string;
    facebookUrl: string;
    instagramUrl: string;
    whatsappUrl: string;
    youtubeUrl: string;
    actifgymUrl: string;
    copyright: string;
    developer: string;
  }

  const [footerData, setFooterData] = useState<FooterData>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("townclub_footer");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error("Error parsing footer data:", e);
        }
      }
    }
    return {
      description: "Sağlıklı yaşamın kapılarını aralayın. Modern tesislerimiz ve uzman kadromuzla hedeflerinize ulaşın.",
      email: "info@townclubspafitness.com",
      phone: "+90 533 349 8253",
      address: "Mahfesığmaz, 79053. Sk. No:27\n01170 Çukurova/Adana",
      workingHours: "Hafta içi: 07:00 - 23:00\nHafta sonu: 10:00 - 22:00",
      facebookUrl: "https://www.facebook.com/townclubspafitness/",
      instagramUrl: "https://www.instagram.com/townclubspafitness/",
      whatsappUrl: "https://wa.me/905403430101",
      youtubeUrl: "#",
      actifgymUrl: "https://actifgym.com",
      copyright: "© {year} TownClub. Tüm hakları saklıdır.",
      developer: "YakalaHadi Yazılım Hizmetleri LTD. tarafından geliştirilmiştir.",
    };
  });

  interface Service {
    id: string;
    name: string;
    image: string;
    description: string;
    features: string[];
  }

  interface ServicesPageData {
    heroTitle: string;
    heroSubtitle: string;
    services: Service[];
  }

  const [servicesPageData, setServicesPageData] = useState<ServicesPageData>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("townclub_services_page");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.services && Array.isArray(parsed.services) && parsed.services.length > 0) {
            return parsed;
          }
        } catch (e) {
          console.error("Error parsing services page data:", e);
        }
      }
    }
    return {
      heroTitle: "Hizmetlerimiz",
      heroSubtitle: "Sağlıklı yaşam için ihtiyacınız olan her şey tek çatı altında",
      services: [
        { id: "fitness", name: "Fitness", image: "/images/Fitness.jpg", description: "Modern ekipmanlarla tam vücut antrenmanı yapın. Kardiyovasküler sağlığınızı geliştirin ve güç kazanın.", features: ["Son teknoloji fitness ekipmanları", "Kişisel antrenör desteği", "Grup dersleri", "7/24 açık tesisler"] },
        { id: "pilates", name: "Pilates", image: "/images/Pilates.jpg", description: "Esneklik, güç ve denge kazanın. Pilates ile vücut farkındalığınızı artırın.", features: ["Mat Pilates dersleri", "Reformer Pilates", "Küçük grup sınıfları", "Uzman eğitmenler"] },
        { id: "personel-training", name: "Personel Training", image: "/images/Personel Training.jpg", description: "Kişisel antrenör eşliğinde özel program. Hedeflerinize daha hızlı ulaşın.", features: ["Kişiselleştirilmiş antrenman programları", "Beslenme danışmanlığı", "Hedef odaklı yaklaşım", "Esnek randevu sistemi"] },
        { id: "diyetisyen", name: "Diyetisyen", image: "/images/Diyetisyen.jpg", description: "Profesyonel beslenme danışmanlığı ile sağlıklı yaşam tarzı oluşturun.", features: ["Kişisel beslenme planları", "Metabolizma analizi", "Düzenli takip görüşmeleri", "Sağlıklı yaşam koçluğu"] },
        { id: "masaj", name: "Masaj", image: "/images/Masaj.jpg", description: "Rahatlama ve iyileşme için profesyonel masaj hizmetleri.", features: ["Spor masajı", "Rahatlama masajı", "Derin doku masajı", "Uzman masaj terapistleri"] },
        { id: "spa", name: "Spa", image: "/images/Spa.jpg", description: "Lüks spa deneyimi ile kendinizi şımartın ve yenilenin.", features: ["Buhar odası", "Jakuzi", "Cilt bakımı", "Tam gün paketleri"] },
        { id: "hamam", name: "Hamam", image: "/images/Hamam.jpg", description: "Geleneksel Türk hamamı deneyimi ile detoks ve rahatlama.", features: ["Geleneksel hamam ritüeli", "Kese ve köpük masajı", "Buhar odası", "Rahatlama alanları"] },
        { id: "sauna", name: "Sauna", image: "/images/Sauna.jpg", description: "Detoks ve rahatlama için finlandiya tipi sauna.", features: ["Geleneksel finlandiya saunası", "Buhar odası", "Soğuk duş alanları", "Rahatlama odaları"] },
        { id: "havuz", name: "Havuz", image: "/images/Havuz.jpg", description: "Yüzme ve su sporları için modern havuz tesislerimiz.", features: ["Olimpik havuz", "Yüzme dersleri", "Aqua fitness", "Çocuk havuzu"] },
      ],
    };
  });

  const [editingServices, setEditingServices] = useState(false);
  const [editingAboutHeroTitle, setEditingAboutHeroTitle] = useState(false);
  const [editingAboutHeroSubtitle, setEditingAboutHeroSubtitle] = useState(false);
  const [editingAboutSection, setEditingAboutSection] = useState<number | null>(null);
  const [editingGalleryHeroTitle, setEditingGalleryHeroTitle] = useState(false);
  const [editingGalleryHeroSubtitle, setEditingGalleryHeroSubtitle] = useState(false);
  const [editingGalleryImage, setEditingGalleryImage] = useState<GalleryImage | null>(null);
  const [editingContact, setEditingContact] = useState(false);
  const [editingPackagesPage, setEditingPackagesPage] = useState(false);
  const [editingPackagesHeroTitle, setEditingPackagesHeroTitle] = useState(false);
  const [editingPackagesHeroSubtitle, setEditingPackagesHeroSubtitle] = useState(false);
  const [editingPackagesCampaignsTitle, setEditingPackagesCampaignsTitle] = useState(false);
  const [editingPackagesSectionTitle, setEditingPackagesSectionTitle] = useState(false);

  interface PackagesPageData {
    heroTitle: string;
    heroSubtitle: string;
    packagesSectionTitle: string;
    campaignsSectionTitle: string;
  }

  const [packagesPageData, setPackagesPageData] = useState<PackagesPageData>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("townclub_packages_page");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed) {
            return parsed;
          }
        } catch (e) {
          console.error("Error parsing packages page data:", e);
        }
      }
    }
    return {
      heroTitle: "Paketlerimiz",
      heroSubtitle: "Size en uygun paketi seçin, sağlıklı yaşama başlayın",
      packagesSectionTitle: "Üyelik Paketleri",
      campaignsSectionTitle: "Kampanyalar",
    };
  });

  interface ContactPageData {
    heroTitle: string;
    heroSubtitle: string;
    faqs: {
      question: string;
      answer: string;
    }[];
  }

  const [contactPageData, setContactPageData] = useState<ContactPageData>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("townclub_contact_page");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.faqs && Array.isArray(parsed.faqs) && parsed.faqs.length > 0) {
            return parsed;
          }
        } catch (e) {
          console.error("Error parsing contact page data:", e);
        }
      }
    }
    return {
      heroTitle: "İletişim",
      heroSubtitle: "Sorularınız için bizimle iletişime geçin",
      faqs: [
        { question: "Üyelik ücretleri nasıl belirleniyor?", answer: "Üyelik ücretleri seçtiğiniz pakete ve süreye göre değişiklik gösterir. Detaylı bilgi için iletişim sayfamızdan bize ulaşabilir veya tesislerimizi ziyaret edebilirsiniz." },
        { question: "Hangi saatler arasında açıksınız?", answer: "Tesislerimiz hafta içi 07:00 - 23:00, hafta sonu 10:00 - 22:00 saatleri arasında hizmet vermektedir. Özel programlar ve grup dersleri için rezervasyon yapmanız gerekmektedir." },
        { question: "İlk kez geliyorum, ne yapmalıyım?", answer: "İlk ziyaretinizde ücretsiz tesis turu ve fitness değerlendirmesi yapıyoruz. Rezervasyon için iletişim sayfamızdan bize ulaşabilir veya tesislerimizi ziyaret edebilirsiniz." },
        { question: "Personel training hizmeti nasıl çalışır?", answer: "Personel training hizmetimizde, size özel antrenör eşliğinde kişiselleştirilmiş programlar hazırlanır. İlk görüşmede hedefleriniz belirlenir ve size uygun program oluşturulur." },
        { question: "Diyetisyen hizmeti dahil mi?", answer: "Diyetisyen hizmeti ayrı bir paket olarak sunulmaktadır. Ancak bazı üyelik paketlerimizde diyetisyen danışmanlığı dahildir. Detaylı bilgi için iletişime geçebilirsiniz." },
        { question: "Spa ve masaj hizmetleri için rezervasyon gerekli mi?", answer: "Evet, Spa ve masaj hizmetlerimiz için önceden rezervasyon yapmanız gerekmektedir. Rezervasyon için telefon veya online sistemimizi kullanabilirsiniz." },
        { question: "Havuz kullanımı için özel bir ücret var mı?", answer: "Havuz kullanımı üyelik paketinize dahildir. Ancak yüzme dersleri ve özel programlar için ek ücret uygulanmaktadır." },
        { question: "Üyelik iptal edebilir miyim?", answer: "Evet, üyeliğinizi sözleşme koşullarına göre iptal edebilirsiniz. İptal işlemleri için en az 30 gün önceden bildirim yapmanız gerekmektedir." },
      ],
    };
  });

  interface AboutPageData {
    heroTitle: string;
    heroSubtitle: string;
    sections: {
      title: string;
      content: string[];
    }[];
  }

  const [aboutPageData, setAboutPageData] = useState<AboutPageData>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("townclub_about_page");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.sections && Array.isArray(parsed.sections) && parsed.sections.length > 0) {
            return parsed;
          }
        } catch (e) {
          console.error("Error parsing about page data:", e);
        }
      }
    }
    return {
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
  });

  useEffect(() => {
    // Listen for storage changes and updates
    const handleStorageChange = () => {
      const savedPackages = localStorage.getItem("townclub_packages");
      const savedCampaigns = localStorage.getItem("townclub_campaigns");
      const savedGallery = localStorage.getItem("townclub_gallery");

      if (savedPackages) {
        try {
          const parsed = JSON.parse(savedPackages);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setPackages(parsed);
          }
        } catch (e) {
          console.error("Error parsing packages:", e);
        }
      }

      if (savedCampaigns) {
        try {
          const parsed = JSON.parse(savedCampaigns);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setCampaigns(parsed);
          }
        } catch (e) {
          console.error("Error parsing campaigns:", e);
        }
      }

      if (savedGallery) {
        try {
          const parsed = JSON.parse(savedGallery);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setGalleryImages(parsed);
          }
        } catch (e) {
          console.error("Error parsing gallery:", e);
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
    console.log("Packages state:", packages);
    console.log("Packages length:", packages.length);
  }, [packages]);

  const handlePublish = () => {
    localStorage.setItem("townclub_packages", JSON.stringify(packages));
    localStorage.setItem("townclub_campaigns", JSON.stringify(campaigns));
    localStorage.setItem("townclub_team", JSON.stringify(teamMembers));
    localStorage.setItem("townclub_gallery", JSON.stringify(galleryImages));
    localStorage.setItem("townclub_gallery_hero", JSON.stringify(galleryHeroData));
    localStorage.setItem("townclub_stats", JSON.stringify(stats));
    localStorage.setItem("townclub_hero", JSON.stringify(heroData));
    localStorage.setItem("townclub_features", JSON.stringify(featuresData));
    localStorage.setItem("townclub_newsletter", JSON.stringify(newsletterData));
    localStorage.setItem("townclub_cta", JSON.stringify(ctaData));
    localStorage.setItem("townclub_categories", JSON.stringify(categoriesData));
    localStorage.setItem("townclub_footer", JSON.stringify(footerData));
    localStorage.setItem("townclub_services_page", JSON.stringify(servicesPageData));
    localStorage.setItem("townclub_about_page", JSON.stringify(aboutPageData));
    localStorage.setItem("townclub_contact_page", JSON.stringify(contactPageData));
    localStorage.setItem("townclub_packages_page", JSON.stringify(packagesPageData));
    localStorage.setItem("townclub_packages_published", "true");
    localStorage.setItem("townclub_campaigns_published", "true");
    localStorage.setItem("townclub_team_published", "true");
    localStorage.setItem("townclub_gallery_published", "true");
    localStorage.setItem("townclub_stats_published", "true");
    localStorage.setItem("townclub_hero_published", "true");
    localStorage.setItem("townclub_features_published", "true");
    localStorage.setItem("townclub_newsletter_published", "true");
    localStorage.setItem("townclub_cta_published", "true");
    localStorage.setItem("townclub_categories_published", "true");
    localStorage.setItem("townclub_footer_published", "true");
    localStorage.setItem("townclub_last_update", Date.now().toString());
    
    window.dispatchEvent(new CustomEvent("townclub-update"));
    window.dispatchEvent(new StorageEvent("storage", {
      key: "townclub_last_update",
      newValue: Date.now().toString()
    }));
    
    alert("✅ Değişiklikler yayınlandı! Sayfalar otomatik olarak güncellenecek.");
  };

  const handleHeroSave = () => {
    if (!confirm("Hero bölümünü güncellemek istediğinize emin misiniz?")) {
      return;
    }
    localStorage.setItem("townclub_hero", JSON.stringify(heroData));
    setEditingHero(false);
    window.dispatchEvent(new CustomEvent("townclub-update"));
  };

  const handleFeaturesSave = () => {
    if (!confirm("Features bölümünü güncellemek istediğinize emin misiniz?")) {
      return;
    }
    localStorage.setItem("townclub_features", JSON.stringify(featuresData));
    setEditingFeatures(false);
    window.dispatchEvent(new CustomEvent("townclub-update"));
  };

  const handleFeatureChange = (index: number, field: "title" | "description", value: string) => {
    const updated = [...featuresData];
    updated[index] = { ...updated[index], [field]: value };
    setFeaturesData(updated);
  };

  const handleNewsletterSave = () => {
    if (!confirm("Newsletter bölümünü güncellemek istediğinize emin misiniz?")) {
      return;
    }
    localStorage.setItem("townclub_newsletter", JSON.stringify(newsletterData));
    setEditingNewsletter(false);
    window.dispatchEvent(new CustomEvent("townclub-update"));
  };

  const handleCTASave = () => {
    if (!confirm("CTA bölümünü güncellemek istediğinize emin misiniz?")) {
      return;
    }
    localStorage.setItem("townclub_cta", JSON.stringify(ctaData));
    setEditingCTA(false);
    window.dispatchEvent(new CustomEvent("townclub-update"));
  };

  const handleStatsSave = () => {
    if (!confirm("Stats bölümünü güncellemek istediğinize emin misiniz?")) {
      return;
    }
    localStorage.setItem("townclub_stats", JSON.stringify(stats));
    setEditingStats(false);
    window.dispatchEvent(new CustomEvent("townclub-update"));
  };

  const handleCategoriesSave = () => {
    if (!confirm("Categories bölümünü güncellemek istediğinize emin misiniz?")) {
      return;
    }
    localStorage.setItem("townclub_categories", JSON.stringify(categoriesData));
    setEditingCategories(false);
    window.dispatchEvent(new CustomEvent("townclub-update"));
  };

  const handleFooterSave = () => {
    if (!confirm("Footer bölümünü güncellemek istediğinize emin misiniz?")) {
      return;
    }
    localStorage.setItem("townclub_footer", JSON.stringify(footerData));
    setEditingFooter(false);
    window.dispatchEvent(new CustomEvent("townclub-update"));
  };

  const handleServicesSave = () => {
    if (!confirm("Services sayfasını güncellemek istediğinize emin misiniz?")) {
      return;
    }
    localStorage.setItem("townclub_services_page", JSON.stringify(servicesPageData));
    setEditingServices(false);
    window.dispatchEvent(new CustomEvent("townclub-update"));
  };

  const handleServiceChange = (index: number, field: keyof Service, value: string | string[]) => {
    const updated = [...servicesPageData.services];
    updated[index] = { ...updated[index], [field]: value };
    setServicesPageData({ ...servicesPageData, services: updated });
  };

  const handleAboutSave = () => {
    if (!confirm("Hakkımızda sayfasını güncellemek istediğinize emin misiniz?")) {
      return;
    }
    localStorage.setItem("townclub_about_page", JSON.stringify(aboutPageData));
    window.dispatchEvent(new CustomEvent("townclub-update"));
  };

  const handleAboutSectionChange = (sectionIndex: number, field: "title" | "content", value: string | string[]) => {
    const updated = [...aboutPageData.sections];
    updated[sectionIndex] = { ...updated[sectionIndex], [field]: value };
    setAboutPageData({ ...aboutPageData, sections: updated });
  };

  const handleContactSave = () => {
    if (!confirm("İletişim sayfasını güncellemek istediğinize emin misiniz?")) {
      return;
    }
    localStorage.setItem("townclub_contact_page", JSON.stringify(contactPageData));
    setEditingContact(false);
    window.dispatchEvent(new CustomEvent("townclub-update"));
  };

  const handleFAQChange = (index: number, field: "question" | "answer", value: string) => {
    const updated = [...contactPageData.faqs];
    updated[index] = { ...updated[index], [field]: value };
    setContactPageData({ ...contactPageData, faqs: updated });
  };

  const handlePackagesPageSave = () => {
    if (!confirm("Paketler sayfasını güncellemek istediğinize emin misiniz?")) {
      return;
    }
    localStorage.setItem("townclub_packages_page", JSON.stringify(packagesPageData));
    setEditingPackagesPage(false);
    window.dispatchEvent(new CustomEvent("townclub-update"));
  };

  const handleCategoryChange = (index: number, field: keyof Category, value: string | string[]) => {
    const updated = [...categoriesData];
    updated[index] = { ...updated[index], [field]: value };
    setCategoriesData(updated);
  };

  const handleStatChange = (index: number, field: keyof Stat, value: string | number) => {
    const updated = [...stats];
    if (field === "number") {
      // Boş string geldiğinde 0 olarak sakla (input'ta boş gösterilecek)
      updated[index] = { ...updated[index], [field]: value === "" ? 0 : (typeof value === "number" ? value : parseInt(value as string) || 0) };
    } else {
      updated[index] = { ...updated[index], [field]: value };
    }
    setStats(updated);
    localStorage.setItem("townclub_stats", JSON.stringify(updated));
  };

  const handlePackageClick = (pkg: Package) => {
    setEditingPackage({ ...pkg });
  };

  const handlePackageSave = () => {
    if (!editingPackage) return;
    // Confirmation is handled in PackageEditForm component
    const updated = packages.map((p) =>
      p.id === editingPackage.id ? editingPackage : p
    );
    setPackages(updated);
    localStorage.setItem("townclub_packages", JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("townclub-update"));
    setEditingPackage(null);
  };

  const handleCampaignClick = (campaign: Campaign) => {
    setEditingCampaign({ ...campaign });
  };

  const handleCampaignSave = () => {
    if (!editingCampaign) return;
    // Confirmation is handled in CampaignEditForm component
    const updated = campaigns.map((c) =>
      c.id === editingCampaign.id ? editingCampaign : c
    );
    setCampaigns(updated);
    localStorage.setItem("townclub_campaigns", JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("townclub-update"));
    setEditingCampaign(null);
  };

  const handleAddPackage = (newPackage: Package) => {
    const updated = [...packages, newPackage];
    setPackages(updated);
    localStorage.setItem("townclub_packages", JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("townclub-update"));
    setShowAddPackage(false);
  };

  const handleAddCampaign = (newCampaign: Campaign) => {
    const updated = [...campaigns, newCampaign];
    setCampaigns(updated);
    localStorage.setItem("townclub_campaigns", JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("townclub-update"));
    setShowAddCampaign(false);
  };

  const handleDeletePackage = (id: string) => {
    if (confirm("Bu paketi silmek istediğinize emin misiniz?")) {
      const updated = packages.filter((p) => p.id !== id);
      setPackages(updated);
      localStorage.setItem("townclub_packages", JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent("townclub-update"));
    }
  };

  const handleDeleteCampaign = (id: string) => {
    if (confirm("Bu kampanyayı silmek istediğinize emin misiniz?")) {
      const updated = campaigns.filter((c) => c.id !== id);
      setCampaigns(updated);
      localStorage.setItem("townclub_campaigns", JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent("townclub-update"));
    }
  };

  const handleAddGalleryImage = (image: GalleryImage) => {
    const updated = [...galleryImages, image];
    setGalleryImages(updated);
    localStorage.setItem("townclub_gallery", JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("townclub-update"));
    setShowAddGallery(false);
  };

  const handleGalleryImageClick = (image: GalleryImage) => {
    setEditingGalleryImage({ ...image });
  };

  const handleGalleryImageSave = () => {
    if (!editingGalleryImage) return;
    // Confirmation is handled in GalleryEditForm component
    const updated = galleryImages.map((img) =>
      img.id === editingGalleryImage.id ? editingGalleryImage : img
    );
    setGalleryImages(updated);
    localStorage.setItem("townclub_gallery", JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("townclub-update"));
    setEditingGalleryImage(null);
  };

  const handleDeleteGalleryImage = (id: string) => {
    if (confirm("Bu fotoğrafı silmek istediğinize emin misiniz?")) {
      const updated = galleryImages.filter((img) => img.id !== id);
      setGalleryImages(updated);
      localStorage.setItem("townclub_gallery", JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent("townclub-update"));
    }
  };

  const handleTeamMemberClick = (member: TeamMember) => {
    setEditingTeamMember({ ...member });
  };

  const handleTeamMemberSave = () => {
    if (!editingTeamMember) return;
    // Confirmation is handled in TeamMemberEditForm component
    const updated = teamMembers.map((m) =>
      m.id === editingTeamMember.id ? editingTeamMember : m
    );
    setTeamMembers(updated);
    localStorage.setItem("townclub_team", JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("townclub-update"));
    setEditingTeamMember(null);
  };

  const handleAddTeamMember = (newMember: TeamMember): boolean => {
    try {
      // ID kontrolü
      const existingMember = teamMembers.find((m) => m.id === newMember.id);
      if (existingMember) {
        setSuccessMessage("❌ Hata: Bu ID zaten kullanılıyor!");
        setShowSuccessMessage(true);
        setTimeout(() => {
          setShowSuccessMessage(false);
        }, 3000);
        return false;
      }

      const updated = [...teamMembers, newMember];
      setTeamMembers(updated);
      localStorage.setItem("townclub_team", JSON.stringify(updated));
      setShowAddTeamMember(false);
      setSuccessMessage("✅ Kişi başarıyla eklendi!");
      setShowSuccessMessage(true);
      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 3000);
      return true;
    } catch (error) {
      setSuccessMessage("❌ Hata: Kişi eklenirken bir sorun oluştu.");
      setShowSuccessMessage(true);
      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 3000);
      return false;
    }
  };

  const handleDeleteTeamMember = (id: string) => {
    if (confirm("Bu kişiyi silmek istediğinize emin misiniz?")) {
      const updated = teamMembers.filter((m) => m.id !== id);
      setTeamMembers(updated);
      localStorage.setItem("townclub_team", JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent("townclub-update"));
    }
  };

  const activeCampaigns = campaigns.filter((c) => c.active);

  return (
    <div className="admin-panel">
      {showSuccessMessage && (
        <div className="success-message-overlay">
          <div className="success-message">
            {successMessage}
          </div>
        </div>
      )}
          <div className="admin-header">
        <div className="container">
          <h1>TownClub Admin Paneli</h1>
          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <button 
              onClick={() => setShowSettings(true)} 
              className="btn btn-secondary"
              style={{ fontSize: "1.2rem", padding: "0.5rem 1rem", minWidth: "auto" }}
              title="Ayarlar"
            >
              ⚙️
            </button>
            <button onClick={onLogout} className="btn btn-secondary">
              Çıkış Yap
            </button>
          </div>
        </div>
      </div>

      {showSettings && (
        <div className="admin-modal-overlay" onClick={() => setShowSettings(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>Ayarlar</h3>
              <button onClick={() => setShowSettings(false)}>×</button>
            </div>
            <div className="admin-modal-content">
              <SettingsForm onClose={() => setShowSettings(false)} />
            </div>
          </div>
        </div>
      )}

      <div className="admin-tabs">
        <div className="container">
          <button
            className={`admin-tab ${activeTab === "home" ? "active" : ""}`}
            onClick={() => setActiveTab("home")}
          >
            Ana Sayfa
          </button>
          <button
            className={`admin-tab ${activeTab === "services" ? "active" : ""}`}
            onClick={() => setActiveTab("services")}
          >
            Hizmetlerimiz
          </button>
          <button
            className={`admin-tab ${activeTab === "packages" ? "active" : ""}`}
            onClick={() => setActiveTab("packages")}
          >
            Paketler
          </button>
          <button
            className={`admin-tab ${activeTab === "team" ? "active" : ""}`}
            onClick={() => setActiveTab("team")}
          >
            Kadromuz
          </button>
          <button
            className={`admin-tab ${activeTab === "about" ? "active" : ""}`}
            onClick={() => setActiveTab("about")}
          >
            Hakkımızda
          </button>
          <button
            className={`admin-tab ${activeTab === "gallery" ? "active" : ""}`}
            onClick={() => setActiveTab("gallery")}
          >
            Galeri
          </button>
          <button
            className={`admin-tab ${activeTab === "contact" ? "active" : ""}`}
            onClick={() => setActiveTab("contact")}
          >
            İletişim
          </button>
        </div>
      </div>

      <div className="admin-content">
        <div className="container" style={{ maxWidth: "100%", padding: 0 }}>
          {activeTab === "home" && (
            <div style={{ background: "#fff", minHeight: "100vh", position: "relative" }}>
              <div style={{ position: "relative", pointerEvents: "none" }}>
                <div style={{ pointerEvents: "auto" }}>
                  <Hero />
                </div>
                <div 
                  className="admin-edit-overlay" 
                  style={{ 
                    position: "absolute", 
                    top: "1rem", 
                    right: "1rem", 
                    zIndex: 1000,
                    background: "rgba(0,0,0,0.7)",
                    color: "white",
                    padding: "0.5rem 1rem",
                    borderRadius: "5px",
                    cursor: "pointer",
                    pointerEvents: "auto"
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    setEditingHero(true);
                  }}
                >
                  ✏️ Hero Bölümünü Düzenle
                </div>
              </div>
              <div style={{ position: "relative" }}>
                <div 
                  className="admin-edit-overlay" 
                  style={{ 
                    position: "absolute", 
                    top: "1rem", 
                    right: "1rem", 
                    zIndex: 1000,
                    background: "rgba(0,0,0,0.7)",
                    color: "white",
                    padding: "0.5rem 1rem",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                  onClick={() => setEditingFeatures(true)}
                >
                  ✏️ Features Bölümünü Düzenle
                </div>
                <Features />
              </div>
              <div style={{ position: "relative" }}>
                <div 
                  className="admin-edit-overlay" 
                  style={{ 
                    position: "absolute", 
                    top: "1rem", 
                    right: "1rem", 
                    zIndex: 1000,
                    background: "rgba(0,0,0,0.7)",
                    color: "white",
                    padding: "0.5rem 1rem",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                  onClick={() => setEditingCategories(true)}
                >
                  ✏️ Categories Bölümünü Düzenle
                </div>
                <Categories />
              </div>
              <div style={{ position: "relative" }}>
                <div 
                  className="admin-edit-overlay" 
                  style={{ 
                    position: "absolute", 
                    top: "1rem", 
                    right: "1rem", 
                    zIndex: 1000,
                    background: "rgba(0,0,0,0.7)",
                    color: "white",
                    padding: "0.5rem 1rem",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                  onClick={() => setEditingStats(true)}
                >
                  ✏️ Stats Bölümünü Düzenle
                </div>
                <Stats />
              </div>
              <div style={{ position: "relative" }}>
                <div 
                  className="admin-edit-overlay" 
                  style={{ 
                    position: "absolute", 
                    top: "1rem", 
                    right: "1rem", 
                    zIndex: 1000,
                    background: "rgba(0,0,0,0.7)",
                    color: "white",
                    padding: "0.5rem 1rem",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                  onClick={() => setEditingNewsletter(true)}
                >
                  ✏️ Newsletter Bölümünü Düzenle
                </div>
                <Newsletter />
              </div>
              <div style={{ position: "relative" }}>
                <div 
                  className="admin-edit-overlay" 
                  style={{ 
                    position: "absolute", 
                    top: "1rem", 
                    right: "1rem", 
                    zIndex: 1000,
                    background: "rgba(0,0,0,0.7)",
                    color: "white",
                    padding: "0.5rem 1rem",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                  onClick={() => setEditingCTA(true)}
                >
                  ✏️ CTA Bölümünü Düzenle
                </div>
                <CTA />
              </div>
              <div style={{ position: "relative" }}>
                <div 
                  className="admin-edit-overlay" 
                  style={{ 
                    position: "absolute", 
                    top: "1rem", 
                    right: "1rem", 
                    zIndex: 1000,
                    background: "rgba(0,0,0,0.7)",
                    color: "white",
                    padding: "0.5rem 1rem",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                  onClick={() => setEditingFooter(true)}
                >
                  ✏️ Footer Bölümünü Düzenle
                </div>
                <Footer />
              </div>
            </div>
          )}
          
          {editingHero && (
            <div className="admin-modal-overlay" onClick={() => setEditingHero(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "600px" }}>
                <div className="admin-modal-header">
                  <h3>Hero Bölümünü Düzenle</h3>
                  <button onClick={() => setEditingHero(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Başlık</label>
                    <input
                      type="text"
                      value={heroData.title}
                      onChange={(e) => setHeroData({ ...heroData, title: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Alt Başlık</label>
                    <textarea
                      value={heroData.subtitle}
                      onChange={(e) => setHeroData({ ...heroData, subtitle: e.target.value })}
                      rows={3}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Buton Metni</label>
                    <input
                      type="text"
                      value={heroData.buttonText}
                      onChange={(e) => setHeroData({ ...heroData, buttonText: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingHero(false)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={handleHeroSave}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {editingFeatures && (
            <div className="admin-modal-overlay" onClick={() => setEditingFeatures(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "800px", maxHeight: "90vh", overflowY: "auto" }}>
                <div className="admin-modal-header">
                  <h3>Features Bölümünü Düzenle</h3>
                  <button onClick={() => setEditingFeatures(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  {featuresData.map((feature, index) => (
                    <div key={index} style={{ marginBottom: "2rem", padding: "1rem", background: "var(--surface)", borderRadius: "10px", border: "1px solid var(--border)" }}>
                      <h4 style={{ marginBottom: "1rem", color: "var(--primary)" }}>Kart {index + 1}</h4>
                      <div style={{ marginBottom: "1rem" }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Başlık</label>
                        <input
                          type="text"
                          value={feature.title}
                          onChange={(e) => handleFeatureChange(index, "title", e.target.value)}
                          style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--text-primary)" }}
                        />
                      </div>
                      <div style={{ marginBottom: "1rem" }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Açıklama</label>
                        <textarea
                          value={feature.description}
                          onChange={(e) => handleFeatureChange(index, "description", e.target.value)}
                          rows={3}
                          style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--text-primary)" }}
                        />
                      </div>
                    </div>
                  ))}
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", marginTop: "1rem" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingFeatures(false)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={handleFeaturesSave}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {editingCTA && (
            <div className="admin-modal-overlay" onClick={() => setEditingCTA(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "600px" }}>
                <div className="admin-modal-header">
                  <h3>CTA Bölümünü Düzenle</h3>
                  <button onClick={() => setEditingCTA(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Başlık</label>
                    <input
                      type="text"
                      value={ctaData.title}
                      onChange={(e) => setCTAData({ ...ctaData, title: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Açıklama</label>
                    <textarea
                      value={ctaData.description}
                      onChange={(e) => setCTAData({ ...ctaData, description: e.target.value })}
                      rows={3}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Birincil Buton Metni</label>
                    <input
                      type="text"
                      value={ctaData.primaryButtonText}
                      onChange={(e) => setCTAData({ ...ctaData, primaryButtonText: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>İkincil Buton Metni</label>
                    <input
                      type="text"
                      value={ctaData.secondaryButtonText}
                      onChange={(e) => setCTAData({ ...ctaData, secondaryButtonText: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingCTA(false)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={handleCTASave}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {editingStats && (
            <div className="admin-modal-overlay" onClick={() => setEditingStats(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "800px", maxHeight: "90vh", overflowY: "auto" }}>
                <div className="admin-modal-header">
                  <h3>Sayaç Bölümünü Düzenle</h3>
                  <button onClick={() => setEditingStats(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  {stats.map((stat, index) => (
                    <div key={index} style={{ marginBottom: "2rem", padding: "1rem", background: "var(--surface)", borderRadius: "10px", border: "1px solid var(--border)" }}>
                      <h4 style={{ marginBottom: "1rem", color: "var(--primary)" }}>Kart {index + 1}</h4>
                      <div style={{ marginBottom: "1rem" }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Sayı</label>
                        <input
                          type="number"
                          value={stat.number === 0 ? "" : stat.number}
                          onChange={(e) => handleStatChange(index, "number", e.target.value === "" ? 0 : Number(e.target.value) || 0)}
                          style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--text-primary)" }}
                        />
                      </div>
                      <div style={{ marginBottom: "1rem" }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Suffix (örn: +, %, vb.)</label>
                        <input
                          type="text"
                          value={stat.suffix}
                          onChange={(e) => handleStatChange(index, "suffix", e.target.value)}
                          style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--text-primary)" }}
                        />
                      </div>
                      <div style={{ marginBottom: "1rem" }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Etiket</label>
                        <input
                          type="text"
                          value={stat.label}
                          onChange={(e) => handleStatChange(index, "label", e.target.value)}
                          style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--text-primary)" }}
                        />
                      </div>
                    </div>
                  ))}
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", marginTop: "1rem" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingStats(false)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={handleStatsSave}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {editingCategories && (
            <div className="admin-modal-overlay" onClick={() => setEditingCategories(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "900px", maxHeight: "90vh", overflowY: "auto" }}>
                <div className="admin-modal-header">
                  <h3>Hizmetlerimiz (Categories) Bölümünü Düzenle</h3>
                  <button onClick={() => setEditingCategories(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  {categoriesData.map((category, index) => (
                    <div key={category.id} style={{ marginBottom: "2rem", padding: "1.5rem", background: "var(--surface)", borderRadius: "10px", border: "1px solid var(--border)" }}>
                      <h4 style={{ marginBottom: "1rem", color: "var(--primary)" }}>{category.name}</h4>
                      <div style={{ marginBottom: "1rem" }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>İsim</label>
                        <input
                          type="text"
                          value={category.name}
                          onChange={(e) => handleCategoryChange(index, "name", e.target.value)}
                          style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--text-primary)" }}
                        />
                      </div>
                      <div style={{ marginBottom: "1rem" }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Kısa Açıklama</label>
                        <input
                          type="text"
                          value={category.description}
                          onChange={(e) => handleCategoryChange(index, "description", e.target.value)}
                          style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--text-primary)" }}
                        />
                      </div>
                      <div style={{ marginBottom: "1rem" }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Amaç</label>
                        <textarea
                          value={category.purpose}
                          onChange={(e) => handleCategoryChange(index, "purpose", e.target.value)}
                          rows={3}
                          style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--text-primary)" }}
                        />
                      </div>
                      <div style={{ marginBottom: "1rem" }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Faydalar (Her satıra bir fayda)</label>
                        <textarea
                          value={category.benefits.join("\n")}
                          onChange={(e) => handleCategoryChange(index, "benefits", e.target.value.split("\n").filter(b => b.trim()))}
                          rows={6}
                          style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--text-primary)" }}
                        />
                      </div>
                    </div>
                  ))}
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", marginTop: "1rem" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingCategories(false)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={handleCategoriesSave}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {editingFooter && (
            <div className="admin-modal-overlay" onClick={() => setEditingFooter(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "700px", maxHeight: "90vh", overflowY: "auto" }}>
                <div className="admin-modal-header">
                  <h3>Footer Bölümünü Düzenle</h3>
                  <button onClick={() => setEditingFooter(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Açıklama</label>
                    <textarea
                      value={footerData.description}
                      onChange={(e) => setFooterData({ ...footerData, description: e.target.value })}
                      rows={3}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>E-posta</label>
                    <input
                      type="email"
                      value={footerData.email}
                      onChange={(e) => setFooterData({ ...footerData, email: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Telefon</label>
                    <input
                      type="text"
                      value={footerData.phone}
                      onChange={(e) => setFooterData({ ...footerData, phone: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Adres (Her satıra bir satır)</label>
                    <textarea
                      value={footerData.address}
                      onChange={(e) => setFooterData({ ...footerData, address: e.target.value })}
                      rows={2}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Çalışma Saatleri (Her satıra bir satır)</label>
                    <textarea
                      value={footerData.workingHours}
                      onChange={(e) => setFooterData({ ...footerData, workingHours: e.target.value })}
                      rows={2}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Facebook URL</label>
                    <input
                      type="url"
                      value={footerData.facebookUrl}
                      onChange={(e) => setFooterData({ ...footerData, facebookUrl: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Instagram URL</label>
                    <input
                      type="url"
                      value={footerData.instagramUrl}
                      onChange={(e) => setFooterData({ ...footerData, instagramUrl: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>WhatsApp URL</label>
                    <input
                      type="url"
                      value={footerData.whatsappUrl}
                      onChange={(e) => setFooterData({ ...footerData, whatsappUrl: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>YouTube URL</label>
                    <input
                      type="url"
                      value={footerData.youtubeUrl}
                      onChange={(e) => setFooterData({ ...footerData, youtubeUrl: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>ActifGym URL</label>
                    <input
                      type="url"
                      value={footerData.actifgymUrl}
                      onChange={(e) => setFooterData({ ...footerData, actifgymUrl: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Copyright Metni ({'{year}'} yıl için kullanılacak)</label>
                    <input
                      type="text"
                      value={footerData.copyright}
                      onChange={(e) => setFooterData({ ...footerData, copyright: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Geliştirici Metni</label>
                    <input
                      type="text"
                      value={footerData.developer}
                      onChange={(e) => setFooterData({ ...footerData, developer: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingFooter(false)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={handleFooterSave}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === "services" && (
            <div style={{ background: "#fff", minHeight: "100vh", position: "relative" }}>
              <div
                className="admin-edit-overlay"
                style={{
                  position: "absolute",
                  top: "1rem",
                  right: "1rem",
                  zIndex: 1000,
                  background: "rgba(0,0,0,0.7)",
                  color: "white",
                  padding: "0.5rem 1rem",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
                onClick={() => setEditingServices(true)}
              >
                ✏️ Hizmetlerimiz Sayfasını Düzenle
              </div>
              <ServicesPage />
              <Footer />
            </div>
          )}

          {editingServices && (
            <div className="admin-modal-overlay" onClick={() => setEditingServices(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "900px", maxHeight: "90vh", overflowY: "auto" }}>
                <div className="admin-modal-header">
                  <h3>Hizmetlerimiz Sayfasını Düzenle</h3>
                  <button onClick={() => setEditingServices(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <div style={{ marginBottom: "2rem", padding: "1.5rem", background: "var(--surface)", borderRadius: "10px", border: "1px solid var(--border)" }}>
                    <h4 style={{ marginBottom: "1rem", color: "var(--primary)" }}>Hero Bölümü</h4>
                    <div style={{ marginBottom: "1rem" }}>
                      <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Başlık</label>
                      <input
                        type="text"
                        value={servicesPageData.heroTitle}
                        onChange={(e) => setServicesPageData({ ...servicesPageData, heroTitle: e.target.value })}
                        style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                      />
                    </div>
                    <div style={{ marginBottom: "1rem" }}>
                      <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Alt Başlık</label>
                      <input
                        type="text"
                        value={servicesPageData.heroSubtitle}
                        onChange={(e) => setServicesPageData({ ...servicesPageData, heroSubtitle: e.target.value })}
                        style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                      />
                    </div>
                  </div>
                  
                  {servicesPageData.services.map((service, index) => (
                    <div key={service.id} style={{ marginBottom: "2rem", padding: "1.5rem", background: "var(--surface)", borderRadius: "10px", border: "1px solid var(--border)" }}>
                      <h4 style={{ marginBottom: "1rem", color: "var(--primary)" }}>{service.name}</h4>
                      <div style={{ marginBottom: "1rem" }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>İsim</label>
                        <input
                          type="text"
                          value={service.name}
                          onChange={(e) => handleServiceChange(index, "name", e.target.value)}
                          style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--text-primary)" }}
                        />
                      </div>
                      <div style={{ marginBottom: "1rem" }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Açıklama</label>
                        <textarea
                          value={service.description}
                          onChange={(e) => handleServiceChange(index, "description", e.target.value)}
                          rows={3}
                          style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--text-primary)" }}
                        />
                      </div>
                      <div style={{ marginBottom: "1rem" }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Özellikler (Her satıra bir özellik)</label>
                        <textarea
                          value={service.features.join("\n")}
                          onChange={(e) => handleServiceChange(index, "features", e.target.value.split("\n").filter(f => f.trim() !== ""))}
                          rows={4}
                          style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--text-primary)" }}
                        />
                      </div>
                    </div>
                  ))}
                  
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", marginTop: "1rem" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingServices(false)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={handleServicesSave}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeTab === "packages" && (
            <div style={{ background: "#fff", minHeight: "100vh", position: "relative" }}>
              <PackagesPage 
                isAdminMode={true}
                onPackageClick={(pkg) => handlePackageClick(pkg)}
                onCampaignClick={(campaign) => handleCampaignClick(campaign)}
                onHeroTitleClick={() => setEditingPackagesHeroTitle(true)}
                onHeroSubtitleClick={() => setEditingPackagesHeroSubtitle(true)}
                onCampaignsSectionTitleClick={() => setEditingPackagesCampaignsTitle(true)}
                onPackagesSectionTitleClick={() => setEditingPackagesSectionTitle(true)}
                onAddCampaignClick={() => setShowAddCampaign(true)}
                onAddPackageClick={() => setShowAddPackage(true)}
              />
              <Footer />
            </div>
          )}

          {editingPackagesPage && (
            <div className="admin-modal-overlay" onClick={() => setEditingPackagesPage(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "600px" }}>
                <div className="admin-modal-header">
                  <h3>Paketler Sayfasını Düzenle</h3>
                  <button onClick={() => setEditingPackagesPage(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Hero Başlık</label>
                    <input
                      type="text"
                      value={packagesPageData.heroTitle}
                      onChange={(e) => setPackagesPageData({ ...packagesPageData, heroTitle: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Hero Alt Başlık</label>
                    <input
                      type="text"
                      value={packagesPageData.heroSubtitle}
                      onChange={(e) => setPackagesPageData({ ...packagesPageData, heroSubtitle: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Kampanyalar Bölüm Başlığı</label>
                    <input
                      type="text"
                      value={packagesPageData.campaignsSectionTitle}
                      onChange={(e) => setPackagesPageData({ ...packagesPageData, campaignsSectionTitle: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Paketler Bölüm Başlığı</label>
                    <input
                      type="text"
                      value={packagesPageData.packagesSectionTitle}
                      onChange={(e) => setPackagesPageData({ ...packagesPageData, packagesSectionTitle: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", marginTop: "1rem" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingPackagesPage(false)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={handlePackagesPageSave}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {editingPackage && (
            <div className="admin-modal-overlay" onClick={() => setEditingPackage(null)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
                <div className="admin-modal-header">
                  <h3>Paket Düzenle</h3>
                  <button onClick={() => setEditingPackage(null)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <PackageEditForm
                    pkg={editingPackage}
                    onSave={handlePackageSave}
                    onCancel={() => setEditingPackage(null)}
                    onDelete={() => {
                      handleDeletePackage(editingPackage.id);
                      setEditingPackage(null);
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {editingCampaign && (
            <div className="admin-modal-overlay" onClick={() => setEditingCampaign(null)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
                <div className="admin-modal-header">
                  <h3>Kampanya Düzenle</h3>
                  <button onClick={() => setEditingCampaign(null)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <CampaignEditForm
                    campaign={editingCampaign}
                    onSave={handleCampaignSave}
                    onCancel={() => setEditingCampaign(null)}
                    onDelete={() => {
                      handleDeleteCampaign(editingCampaign.id);
                      setEditingCampaign(null);
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {editingTeamMember && (
            <div className="admin-modal-overlay" onClick={() => setEditingTeamMember(null)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
                <div className="admin-modal-header">
                  <h3>Kadro Üyesi Düzenle</h3>
                  <button onClick={() => setEditingTeamMember(null)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <TeamMemberEditForm
                    member={editingTeamMember}
                    onSave={handleTeamMemberSave}
                    onCancel={() => setEditingTeamMember(null)}
                    onDelete={() => {
                      handleDeleteTeamMember(editingTeamMember.id);
                      setEditingTeamMember(null);
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {editingTeamHeroTitle && (
            <div className="admin-modal-overlay" onClick={() => setEditingTeamHeroTitle(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "500px" }}>
                <div className="admin-modal-header">
                  <h3>Kadromuz Hero Başlık Düzenle</h3>
                  <button onClick={() => setEditingTeamHeroTitle(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Hero Başlık</label>
                    <input
                      type="text"
                      value={teamHeroData.title}
                      onChange={(e) => setTeamHeroData({ ...teamHeroData, title: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", marginTop: "1rem" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingTeamHeroTitle(false)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={() => {
                      if (!confirm("Kadromuz hero başlığını güncellemek istediğinize emin misiniz?")) {
                        return;
                      }
                      localStorage.setItem("townclub_team_hero", JSON.stringify(teamHeroData));
                      setEditingTeamHeroTitle(false);
                      window.dispatchEvent(new CustomEvent("townclub-update"));
                    }}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {editingTeamHeroSubtitle && (
            <div className="admin-modal-overlay" onClick={() => setEditingTeamHeroSubtitle(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "500px" }}>
                <div className="admin-modal-header">
                  <h3>Kadromuz Hero Alt Başlık Düzenle</h3>
                  <button onClick={() => setEditingTeamHeroSubtitle(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Hero Alt Başlık</label>
                    <input
                      type="text"
                      value={teamHeroData.subtitle}
                      onChange={(e) => setTeamHeroData({ ...teamHeroData, subtitle: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", marginTop: "1rem" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingTeamHeroSubtitle(false)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={() => {
                      if (!confirm("Kadromuz hero alt başlığını güncellemek istediğinize emin misiniz?")) {
                        return;
                      }
                      localStorage.setItem("townclub_team_hero", JSON.stringify(teamHeroData));
                      setEditingTeamHeroSubtitle(false);
                      window.dispatchEvent(new CustomEvent("townclub-update"));
                    }}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {editingPackagesHeroTitle && (
            <div className="admin-modal-overlay" onClick={() => setEditingPackagesHeroTitle(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "500px" }}>
                <div className="admin-modal-header">
                  <h3>Hero Başlık Düzenle</h3>
                  <button onClick={() => setEditingPackagesHeroTitle(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Hero Başlık</label>
                    <input
                      type="text"
                      value={packagesPageData.heroTitle}
                      onChange={(e) => setPackagesPageData({ ...packagesPageData, heroTitle: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", marginTop: "1rem" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingPackagesHeroTitle(false)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={() => {
                      if (!confirm("Paketler hero başlığını güncellemek istediğinize emin misiniz?")) {
                        return;
                      }
                      localStorage.setItem("townclub_packages_page", JSON.stringify(packagesPageData));
                      setEditingPackagesHeroTitle(false);
                      window.dispatchEvent(new CustomEvent("townclub-update"));
                    }}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {editingPackagesHeroSubtitle && (
            <div className="admin-modal-overlay" onClick={() => setEditingPackagesHeroSubtitle(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "500px" }}>
                <div className="admin-modal-header">
                  <h3>Hero Alt Başlık Düzenle</h3>
                  <button onClick={() => setEditingPackagesHeroSubtitle(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Hero Alt Başlık</label>
                    <input
                      type="text"
                      value={packagesPageData.heroSubtitle}
                      onChange={(e) => setPackagesPageData({ ...packagesPageData, heroSubtitle: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", marginTop: "1rem" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingPackagesHeroSubtitle(false)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={() => {
                      if (!confirm("Paketler hero alt başlığını güncellemek istediğinize emin misiniz?")) {
                        return;
                      }
                      localStorage.setItem("townclub_packages_page", JSON.stringify(packagesPageData));
                      setEditingPackagesHeroSubtitle(false);
                      window.dispatchEvent(new CustomEvent("townclub-update"));
                    }}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {editingPackagesCampaignsTitle && (
            <div className="admin-modal-overlay" onClick={() => setEditingPackagesCampaignsTitle(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "500px" }}>
                <div className="admin-modal-header">
                  <h3>Kampanyalar Bölüm Başlığı Düzenle</h3>
                  <button onClick={() => setEditingPackagesCampaignsTitle(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Kampanyalar Bölüm Başlığı</label>
                    <input
                      type="text"
                      value={packagesPageData.campaignsSectionTitle}
                      onChange={(e) => setPackagesPageData({ ...packagesPageData, campaignsSectionTitle: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", marginTop: "1rem" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingPackagesCampaignsTitle(false)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={() => {
                      if (!confirm("Kampanyalar bölüm başlığını güncellemek istediğinize emin misiniz?")) {
                        return;
                      }
                      localStorage.setItem("townclub_packages_page", JSON.stringify(packagesPageData));
                      setEditingPackagesCampaignsTitle(false);
                      window.dispatchEvent(new CustomEvent("townclub-update"));
                    }}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {editingPackagesSectionTitle && (
            <div className="admin-modal-overlay" onClick={() => setEditingPackagesSectionTitle(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "500px" }}>
                <div className="admin-modal-header">
                  <h3>Paketler Bölüm Başlığı Düzenle</h3>
                  <button onClick={() => setEditingPackagesSectionTitle(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Paketler Bölüm Başlığı</label>
                    <input
                      type="text"
                      value={packagesPageData.packagesSectionTitle}
                      onChange={(e) => setPackagesPageData({ ...packagesPageData, packagesSectionTitle: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", marginTop: "1rem" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingPackagesSectionTitle(false)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={() => {
                      if (!confirm("Paketler bölüm başlığını güncellemek istediğinize emin misiniz?")) {
                        return;
                      }
                      localStorage.setItem("townclub_packages_page", JSON.stringify(packagesPageData));
                      setEditingPackagesSectionTitle(false);
                      window.dispatchEvent(new CustomEvent("townclub-update"));
                    }}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {showAddPackage && (
            <div className="admin-modal-overlay" onClick={() => setShowAddPackage(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
                <div className="admin-modal-header">
                  <h3>Yeni Paket Ekle</h3>
                  <button onClick={() => setShowAddPackage(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <PackageForm
                    onSave={(newPackage) => {
                      handleAddPackage(newPackage);
                      window.dispatchEvent(new CustomEvent("townclub-update"));
                    }}
                    onCancel={() => setShowAddPackage(false)}
                  />
                </div>
              </div>
            </div>
          )}

          {showAddCampaign && (
            <div className="admin-modal-overlay" onClick={() => setShowAddCampaign(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
                <div className="admin-modal-header">
                  <h3>Yeni Kampanya Ekle</h3>
                  <button onClick={() => setShowAddCampaign(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <CampaignForm
                    onSave={(newCampaign) => {
                      handleAddCampaign(newCampaign);
                      window.dispatchEvent(new CustomEvent("townclub-update"));
                    }}
                    onCancel={() => setShowAddCampaign(false)}
                  />
                </div>
              </div>
            </div>
          )}

          {showAddTeamMember && (
            <div className="admin-modal-overlay" onClick={() => setShowAddTeamMember(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
                <div className="admin-modal-header">
                  <h3>Yeni Kişi Ekle</h3>
                  <button onClick={() => setShowAddTeamMember(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <TeamMemberForm
                    onSave={(newMember) => {
                      if (handleAddTeamMember(newMember)) {
                        window.dispatchEvent(new CustomEvent("townclub-update"));
                      }
                    }}
                    onCancel={() => setShowAddTeamMember(false)}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "team" && (
            <div style={{ background: "#fff", minHeight: "100vh" }}>
              <Team 
                isAdminMode={true}
                onMemberClick={(member) => handleTeamMemberClick(member)}
                onHeroTitleClick={() => setEditingTeamHeroTitle(true)}
                onHeroSubtitleClick={() => setEditingTeamHeroSubtitle(true)}
                onAddMemberClick={() => setShowAddTeamMember(true)}
              />
              <Footer />
            </div>
          )}
          {activeTab === "about" && (
            <div style={{ background: "#fff", minHeight: "100vh", position: "relative" }}>
              <AboutPage 
                isAdminMode={true}
                onHeroTitleClick={() => setEditingAboutHeroTitle(true)}
                onHeroSubtitleClick={() => setEditingAboutHeroSubtitle(true)}
                onSectionClick={(sectionIndex) => setEditingAboutSection(sectionIndex)}
              />
              <Footer />
            </div>
          )}

          {editingAboutHeroTitle && (
            <div className="admin-modal-overlay" onClick={() => setEditingAboutHeroTitle(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "500px" }}>
                <div className="admin-modal-header">
                  <h3>Hakkımızda Hero Başlık Düzenle</h3>
                  <button onClick={() => setEditingAboutHeroTitle(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Hero Başlık</label>
                    <input
                      type="text"
                      value={aboutPageData.heroTitle}
                      onChange={(e) => setAboutPageData({ ...aboutPageData, heroTitle: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", marginTop: "1rem" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingAboutHeroTitle(false)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={() => {
                      handleAboutSave();
                      setEditingAboutHeroTitle(false);
                    }}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {editingAboutHeroSubtitle && (
            <div className="admin-modal-overlay" onClick={() => setEditingAboutHeroSubtitle(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "500px" }}>
                <div className="admin-modal-header">
                  <h3>Hakkımızda Hero Alt Başlık Düzenle</h3>
                  <button onClick={() => setEditingAboutHeroSubtitle(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Hero Alt Başlık</label>
                    <input
                      type="text"
                      value={aboutPageData.heroSubtitle}
                      onChange={(e) => setAboutPageData({ ...aboutPageData, heroSubtitle: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", marginTop: "1rem" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingAboutHeroSubtitle(false)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={() => {
                      handleAboutSave();
                      setEditingAboutHeroSubtitle(false);
                    }}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {editingAboutSection !== null && (
            <div className="admin-modal-overlay" onClick={() => setEditingAboutSection(null)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "800px", maxHeight: "90vh", overflowY: "auto" }}>
                <div className="admin-modal-header">
                  <h3>Bölüm Düzenle: {aboutPageData.sections[editingAboutSection]?.title || ""}</h3>
                  <button onClick={() => setEditingAboutSection(null)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Başlık</label>
                    <input
                      type="text"
                      value={aboutPageData.sections[editingAboutSection].title}
                      onChange={(e) => handleAboutSectionChange(editingAboutSection, "title", e.target.value)}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>İçerik (Her satıra bir paragraf veya liste öğesi)</label>
                    <textarea
                      value={aboutPageData.sections[editingAboutSection].content.join("\n")}
                      onChange={(e) => handleAboutSectionChange(editingAboutSection, "content", e.target.value.split("\n").filter(c => c.trim() !== ""))}
                      rows={aboutPageData.sections[editingAboutSection].title === "Değerlerimiz" ? 5 : 6}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", marginTop: "1rem" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingAboutSection(null)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={() => {
                      handleAboutSave();
                      setEditingAboutSection(null);
                    }}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "gallery" && (
            <div style={{ background: "#fff", minHeight: "100vh", position: "relative" }}>
              <GalleryPage 
                isAdminMode={true}
                onHeroTitleClick={() => setEditingGalleryHeroTitle(true)}
                onHeroSubtitleClick={() => setEditingGalleryHeroSubtitle(true)}
                onImageClick={(image) => handleGalleryImageClick(image)}
                onAddImageClick={() => setShowAddGallery(true)}
              />
              <Footer />
            </div>
          )}

          {editingGalleryHeroTitle && (
            <div className="admin-modal-overlay" onClick={() => setEditingGalleryHeroTitle(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "500px" }}>
                <div className="admin-modal-header">
                  <h3>Galeri Hero Başlık Düzenle</h3>
                  <button onClick={() => setEditingGalleryHeroTitle(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Hero Başlık</label>
                    <input
                      type="text"
                      value={galleryHeroData.title}
                      onChange={(e) => setGalleryHeroData({ ...galleryHeroData, title: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", marginTop: "1rem" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingGalleryHeroTitle(false)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={() => {
                      if (!confirm("Galeri hero başlığını güncellemek istediğinize emin misiniz?")) {
                        return;
                      }
                      localStorage.setItem("townclub_gallery_hero", JSON.stringify(galleryHeroData));
                      window.dispatchEvent(new CustomEvent("townclub-update"));
                      setEditingGalleryHeroTitle(false);
                    }}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {editingGalleryHeroSubtitle && (
            <div className="admin-modal-overlay" onClick={() => setEditingGalleryHeroSubtitle(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "500px" }}>
                <div className="admin-modal-header">
                  <h3>Galeri Hero Alt Başlık Düzenle</h3>
                  <button onClick={() => setEditingGalleryHeroSubtitle(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Hero Alt Başlık</label>
                    <input
                      type="text"
                      value={galleryHeroData.subtitle}
                      onChange={(e) => setGalleryHeroData({ ...galleryHeroData, subtitle: e.target.value })}
                      style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", marginTop: "1rem" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingGalleryHeroSubtitle(false)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={() => {
                      if (!confirm("Galeri hero alt başlığını güncellemek istediğinize emin misiniz?")) {
                        return;
                      }
                      localStorage.setItem("townclub_gallery_hero", JSON.stringify(galleryHeroData));
                      window.dispatchEvent(new CustomEvent("townclub-update"));
                      setEditingGalleryHeroSubtitle(false);
                    }}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {editingGalleryImage && (
            <div className="admin-modal-overlay" onClick={() => setEditingGalleryImage(null)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "600px", maxHeight: "90vh", overflowY: "auto" }}>
                <div className="admin-modal-header">
                  <h3>Fotoğraf Düzenle</h3>
                  <button onClick={() => setEditingGalleryImage(null)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <GalleryEditForm
                    image={editingGalleryImage}
                    onSave={handleGalleryImageSave}
                    onCancel={() => setEditingGalleryImage(null)}
                    onDelete={() => {
                      handleDeleteGalleryImage(editingGalleryImage.id);
                      setEditingGalleryImage(null);
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {showAddGallery && (
            <div className="admin-modal-overlay" onClick={() => setShowAddGallery(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "600px", maxHeight: "90vh", overflowY: "auto" }}>
                <div className="admin-modal-header">
                  <h3>Yeni Fotoğraf Ekle</h3>
                  <button onClick={() => setShowAddGallery(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <GalleryForm
                    onSave={(newImage) => {
                      handleAddGalleryImage(newImage);
                    }}
                    onCancel={() => setShowAddGallery(false)}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "contact" && (
            <div style={{ background: "#fff", minHeight: "100vh", position: "relative" }}>
              <div
                className="admin-edit-overlay"
                style={{
                  position: "absolute",
                  top: "1rem",
                  right: "1rem",
                  zIndex: 1000,
                  background: "rgba(0,0,0,0.7)",
                  color: "white",
                  padding: "0.5rem 1rem",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
                onClick={() => setEditingContact(true)}
              >
                ✏️ İletişim Sayfasını Düzenle
              </div>
              <ContactPage />
              <Footer />
            </div>
          )}

          {editingContact && (
            <div className="admin-modal-overlay" onClick={() => setEditingContact(false)}>
              <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "900px", maxHeight: "90vh", overflowY: "auto" }}>
                <div className="admin-modal-header">
                  <h3>İletişim Sayfasını Düzenle</h3>
                  <button onClick={() => setEditingContact(false)}>×</button>
                </div>
                <div className="admin-modal-content">
                  <div style={{ marginBottom: "2rem", padding: "1.5rem", background: "var(--surface)", borderRadius: "10px", border: "1px solid var(--border)" }}>
                    <h4 style={{ marginBottom: "1rem", color: "var(--primary)" }}>Hero Bölümü</h4>
                    <div style={{ marginBottom: "1rem" }}>
                      <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Başlık</label>
                      <input
                        type="text"
                        value={contactPageData.heroTitle}
                        onChange={(e) => setContactPageData({ ...contactPageData, heroTitle: e.target.value })}
                        style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                      />
                    </div>
                    <div style={{ marginBottom: "1rem" }}>
                      <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Alt Başlık</label>
                      <input
                        type="text"
                        value={contactPageData.heroSubtitle}
                        onChange={(e) => setContactPageData({ ...contactPageData, heroSubtitle: e.target.value })}
                        style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)" }}
                      />
                    </div>
                  </div>
                  
                  <h4 style={{ marginBottom: "1rem", color: "var(--primary)" }}>Sık Sorulan Sorular (SSS)</h4>
                  {contactPageData.faqs.map((faq, index) => (
                    <div key={index} style={{ marginBottom: "2rem", padding: "1.5rem", background: "var(--surface)", borderRadius: "10px", border: "1px solid var(--border)" }}>
                      <h5 style={{ marginBottom: "1rem", color: "var(--text-primary)" }}>Soru {index + 1}</h5>
                      <div style={{ marginBottom: "1rem" }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Soru</label>
                        <input
                          type="text"
                          value={faq.question}
                          onChange={(e) => handleFAQChange(index, "question", e.target.value)}
                          style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--text-primary)" }}
                        />
                      </div>
                      <div style={{ marginBottom: "1rem" }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>Cevap</label>
                        <textarea
                          value={faq.answer}
                          onChange={(e) => handleFAQChange(index, "answer", e.target.value)}
                          rows={3}
                          style={{ width: "100%", padding: "0.5rem", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--text-primary)" }}
                        />
                      </div>
                    </div>
                  ))}
                  
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", marginTop: "1rem" }}>
                    <button className="btn btn-secondary" onClick={() => setEditingContact(false)}>
                      İptal
                    </button>
                    <button className="btn btn-primary" onClick={handleContactSave}>
                      Güncelle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Package Edit Form Component
function PackageEditForm({
  pkg,
  onSave,
  onCancel,
  onDelete,
}: {
  pkg: Package;
  onSave: () => void;
  onCancel: () => void;
  onDelete: () => void;
}) {
  const [formData, setFormData] = useState<Package>(pkg);

  const handleSave = () => {
    if (!confirm("Bu paketi güncellemek istediğinize emin misiniz?")) {
      return;
    }
    // Boş satırları temizle
    const cleanedFeatures = formData.features.filter((f) => f.trim() !== "");
    Object.assign(pkg, { ...formData, features: cleanedFeatures });
    onSave();
  };

  return (
    <div className="admin-form">
      <div className="form-group">
        <label>Paket Adı</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>
      <div className="form-group">
        <label>Fiyat</label>
        <input
          type="number"
          value={formData.price === 0 ? "" : formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value === "" ? 0 : Number(e.target.value) || 0 })}
        />
      </div>
      <div className="form-group">
        <label>Eski Fiyat (Opsiyonel)</label>
        <input
          type="number"
          value={formData.originalPrice || ""}
          onChange={(e) =>
            setFormData({
              ...formData,
              originalPrice: e.target.value ? Number(e.target.value) : undefined,
            })
          }
        />
      </div>
      <div className="form-group">
        <label>Süre</label>
        <input
          type="text"
          value={formData.duration}
          onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
        />
      </div>
      <div className="form-group">
        <label>Özellikler (Her satıra bir özellik)</label>
        <textarea
          value={formData.features.join("\n")}
          onChange={(e) => {
            const lines = e.target.value.split("\n");
            setFormData({
              ...formData,
              features: lines,
            });
          }}
          rows={6}
        />
      </div>
      <div className="form-group">
        <label style={{ display: "flex", alignItems: "center", gap: "0.75rem", cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={formData.popular || false}
            onChange={(e) => setFormData({ ...formData, popular: e.target.checked })}
            style={{ width: "18px", height: "18px", cursor: "pointer", margin: 0 }}
          />
          <span style={{ fontSize: "0.95rem", color: "var(--text-primary)" }}>En Popüler</span>
        </label>
      </div>
      <div className="form-group">
        <label style={{ display: "flex", alignItems: "center", gap: "0.75rem", cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={formData.campaign || false}
            onChange={(e) => setFormData({ ...formData, campaign: e.target.checked })}
            style={{ width: "18px", height: "18px", cursor: "pointer", margin: 0 }}
          />
          <span style={{ fontSize: "0.95rem", color: "var(--text-primary)" }}>Kampanyalı</span>
        </label>
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <button type="button" className="btn btn-primary" onClick={handleSave}>
          Güncelle
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          İptal
        </button>
        <button type="button" className="btn btn-danger" onClick={onDelete}>
          Sil
        </button>
      </div>
    </div>
  );
}

// Campaign Edit Form Component
function CampaignEditForm({
  campaign,
  onSave,
  onCancel,
  onDelete,
}: {
  campaign: Campaign;
  onSave: () => void;
  onCancel: () => void;
  onDelete: () => void;
}) {
  const [formData, setFormData] = useState<Campaign>(campaign);

  const handleSave = () => {
    if (!confirm("Bu kampanyayı güncellemek istediğinize emin misiniz?")) {
      return;
    }
    Object.assign(campaign, formData);
    onSave();
  };

  return (
    <div className="admin-form">
      <div className="form-group">
        <label>Kampanya Başlığı</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
      </div>
      <div className="form-group">
        <label>Açıklama</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={3}
        />
      </div>
      <div className="form-group">
        <label>İndirim Oranı (%)</label>
        <input
          type="number"
          value={formData.discount === 0 ? "" : formData.discount}
          onChange={(e) => setFormData({ ...formData, discount: e.target.value === "" ? 0 : Number(e.target.value) || 0 })}
          min={0}
          max={100}
        />
      </div>
      <div className="form-group">
        <label>Geçerlilik Tarihi</label>
        <input
          type="text"
          value={formData.validUntil}
          onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
        />
      </div>
      <div className="form-group">
        <label style={{ display: "flex", alignItems: "center", gap: "0.75rem", cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={formData.active}
            onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
            style={{ width: "18px", height: "18px", cursor: "pointer", margin: 0 }}
          />
          <span style={{ fontSize: "0.95rem", color: "var(--text-primary)" }}>Aktif</span>
        </label>
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <button type="button" className="btn btn-primary" onClick={handleSave}>
          Güncelle
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          İptal
        </button>
        <button type="button" className="btn btn-danger" onClick={onDelete}>
          Sil
        </button>
      </div>
    </div>
  );
}

// Package Form Component
function PackageForm({
  onSave,
  onCancel,
}: {
  onSave: (pkg: Package) => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState<Partial<Package>>({
    id: "",
    name: "",
    price: 0,
    duration: "Aylık",
    features: [],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.id && formData.name && formData.price) {
      // Boş satırları temizle
      const cleanedFeatures = (formData.features || []).filter((f) => f.trim() !== "");
      onSave({
        id: formData.id,
        name: formData.name,
        price: formData.price,
        originalPrice: formData.originalPrice,
        duration: formData.duration || "Aylık",
        features: cleanedFeatures,
        popular: formData.popular,
        campaign: formData.campaign,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="admin-form">
      <div className="form-group">
        <label>Paket ID</label>
        <input
          type="text"
          value={formData.id}
          onChange={(e) => setFormData({ ...formData, id: e.target.value })}
          required
        />
      </div>
      <div className="form-group">
        <label>Paket Adı</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>
      <div className="form-group">
        <label>Fiyat</label>
        <input
          type="number"
          value={formData.price === 0 ? "" : formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value === "" ? 0 : Number(e.target.value) || 0 })}
          required
        />
      </div>
      <div className="form-group">
        <label>Eski Fiyat (Opsiyonel)</label>
        <input
          type="number"
          value={formData.originalPrice || ""}
          onChange={(e) =>
            setFormData({
              ...formData,
              originalPrice: e.target.value ? Number(e.target.value) : undefined,
            })
          }
        />
      </div>
      <div className="form-group">
        <label>Süre</label>
        <input
          type="text"
          value={formData.duration}
          onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
        />
      </div>
      <div className="form-group">
        <label>Özellikler (Her satıra bir özellik)</label>
        <textarea
          value={formData.features?.join("\n") || ""}
          onChange={(e) => {
            const lines = e.target.value.split("\n");
            setFormData({
              ...formData,
              features: lines,
            });
          }}
          rows={6}
        />
      </div>
      <div className="form-group" style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <input
          type="checkbox"
          checked={formData.popular || false}
          onChange={(e) => setFormData({ ...formData, popular: e.target.checked })}
          style={{ width: "18px", height: "18px", cursor: "pointer" }}
        />
        <label style={{ margin: 0, color: "var(--text-primary)", fontSize: "1rem", fontWeight: "normal", cursor: "pointer" }}>
          <span>En Popüler</span>
        </label>
      </div>
      <div className="form-group" style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <input
          type="checkbox"
          checked={formData.campaign || false}
          onChange={(e) => setFormData({ ...formData, campaign: e.target.checked })}
          style={{ width: "18px", height: "18px", cursor: "pointer" }}
        />
        <label style={{ margin: 0, color: "var(--text-primary)", fontSize: "1rem", fontWeight: "normal", cursor: "pointer" }}>
          <span>Kampanyalı</span>
        </label>
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <button type="submit" className="btn btn-primary">
          Ekle
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          İptal
        </button>
      </div>
    </form>
  );
}

// Campaign Form Component
function CampaignForm({
  onSave,
  onCancel,
}: {
  onSave: (campaign: Campaign) => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState<Partial<Campaign>>({
    id: "",
    title: "",
    description: "",
    discount: 0,
    validUntil: "",
    active: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.id && formData.title && formData.discount !== undefined) {
      onSave({
        id: formData.id,
        title: formData.title,
        description: formData.description || "",
        discount: formData.discount,
        validUntil: formData.validUntil || "",
        active: formData.active || false,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="admin-form">
      <div className="form-group">
        <label>Kampanya ID</label>
        <input
          type="text"
          value={formData.id}
          onChange={(e) => setFormData({ ...formData, id: e.target.value })}
          required
        />
      </div>
      <div className="form-group">
        <label>Kampanya Başlığı</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
      </div>
      <div className="form-group">
        <label>Açıklama</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={3}
          required
        />
      </div>
      <div className="form-group">
        <label>İndirim Oranı (%)</label>
        <input
          type="number"
          value={formData.discount === 0 ? "" : formData.discount}
          onChange={(e) => setFormData({ ...formData, discount: e.target.value === "" ? 0 : Number(e.target.value) || 0 })}
          required
          min={0}
          max={100}
        />
      </div>
      <div className="form-group">
        <label>Geçerlilik Tarihi</label>
        <input
          type="text"
          value={formData.validUntil}
          onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
          required
        />
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <button type="submit" className="btn btn-primary">
          Ekle
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          İptal
        </button>
      </div>
    </form>
  );
}

// Gallery Form Component
function GalleryEditForm({
  image,
  onSave,
  onCancel,
  onDelete,
}: {
  image: GalleryImage;
  onSave: () => void;
  onCancel: () => void;
  onDelete: () => void;
}) {
  const [formData, setFormData] = useState<GalleryImage>(image);
  const [preview, setPreview] = useState<string>(image.src);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    setFormData(image);
    setPreview(image.src);
  }, [image]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Lütfen bir resim dosyası seçin!");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert("Dosya boyutu 5MB'dan küçük olmalıdır!");
        return;
      }
      setUploading(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormData({ ...formData, src: base64String });
        setPreview(base64String);
        setUploading(false);
      };
      reader.onerror = () => {
        alert("Dosya okunurken bir hata oluştu!");
        setUploading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    if (confirm("Resmi silmek istediğinize emin misiniz?")) {
      setFormData({ ...formData, src: "" });
      setPreview("");
    }
  };

  const handleSave = () => {
    if (!confirm("Bu fotoğrafı güncellemek istediğinize emin misiniz?")) {
      return;
    }
    Object.assign(image, formData);
    onSave();
  };

  return (
    <div className="admin-form">
      <div className="form-group">
        <label>Fotoğraf ID</label>
        <input
          type="text"
          value={formData.id}
          onChange={(e) => setFormData({ ...formData, id: e.target.value })}
        />
      </div>
      <div className="form-group">
        <label>Kategori</label>
        <input
          type="text"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        />
      </div>
      <div className="form-group">
        <label>Başlık</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
      </div>
      <div className="form-group">
        <label>Fotoğraf Yükle</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ marginBottom: "1rem" }}
        />
        {uploading && (
          <div style={{ color: "var(--text-secondary)", marginBottom: "1rem" }}>
            Yükleniyor...
          </div>
        )}
        {preview && (
          <div style={{ marginTop: "1rem", marginBottom: "1rem", position: "relative" }}>
            <img
              src={preview}
              alt="Önizleme"
              style={{
                maxWidth: "100%",
                maxHeight: "300px",
                borderRadius: "8px",
                border: "2px solid var(--border)",
              }}
            />
            <button
              type="button"
              onClick={handleRemoveImage}
              style={{
                position: "absolute",
                top: "5px",
                right: "5px",
                background: "rgba(255, 0, 0, 0.7)",
                color: "white",
                border: "none",
                borderRadius: "50%",
                width: "30px",
                height: "30px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                fontSize: "1.2rem",
                fontWeight: "bold",
              }}
            >
              ×
            </button>
          </div>
        )}
        <small style={{ color: "var(--text-secondary)", marginTop: "0.5rem", display: "block" }}>
          Bilgisayarınızdan bir resim dosyası seçin (Max 5MB)
        </small>
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <button type="button" className="btn btn-primary" onClick={handleSave}>
          Güncelle
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          İptal
        </button>
        <button type="button" className="btn btn-danger" onClick={onDelete}>
          Sil
        </button>
      </div>
    </div>
  );
}

function GalleryForm({
  onSave,
  onCancel,
}: {
  onSave: (image: GalleryImage) => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState<Partial<GalleryImage>>({
    id: "",
    src: "",
    category: "",
    title: "",
  });
  const [preview, setPreview] = useState<string>("");
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Lütfen bir resim dosyası seçin!");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert("Dosya boyutu 5MB'dan küçük olmalıdır!");
        return;
      }
      setUploading(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormData({ ...formData, src: base64String });
        setPreview(base64String);
        setUploading(false);
      };
      reader.onerror = () => {
        alert("Dosya okunurken bir hata oluştu!");
        setUploading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.id && formData.src && formData.category && formData.title) {
      onSave({
        id: formData.id,
        src: formData.src,
        category: formData.category,
        title: formData.title,
      });
      // Form'u temizle
      setFormData({ id: "", src: "", category: "", title: "" });
      setPreview("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="admin-form">
      <div className="form-group">
        <label>Fotoğraf ID</label>
        <input
          type="text"
          value={formData.id}
          onChange={(e) => setFormData({ ...formData, id: e.target.value })}
          required
          placeholder="örn: 10"
        />
      </div>
      <div className="form-group">
        <label>Fotoğraf Yükle</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          required={!formData.src}
          style={{ marginBottom: "1rem" }}
        />
        {uploading && (
          <div style={{ color: "var(--text-secondary)", marginBottom: "1rem" }}>
            Yükleniyor...
          </div>
        )}
        {preview && (
          <div style={{ marginTop: "1rem", marginBottom: "1rem" }}>
            <img
              src={preview}
              alt="Önizleme"
              style={{
                maxWidth: "100%",
                maxHeight: "300px",
                borderRadius: "8px",
                border: "2px solid var(--border)",
              }}
            />
          </div>
        )}
        <small style={{ color: "var(--text-secondary)", marginTop: "0.5rem", display: "block" }}>
          Bilgisayarınızdan bir resim dosyası seçin (Max 5MB)
        </small>
      </div>
      <div className="form-group">
        <label>Kategori</label>
        <input
          type="text"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          required
          placeholder="örn: Fitness"
        />
      </div>
      <div className="form-group">
        <label>Başlık</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
          placeholder="örn: Fitness Salonu"
        />
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <button type="submit" className="btn btn-primary">
          Ekle
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          İptal
        </button>
      </div>
    </form>
  );
}

// Team Member Form Component
function TeamMemberForm({
  onSave,
  onCancel,
  initialDepartment,
}: {
  onSave: (member: TeamMember) => void;
  onCancel: () => void;
  initialDepartment?: TeamMember["department"];
}) {
  const [formData, setFormData] = useState<Partial<TeamMember>>({
    id: "",
    name: "",
    role: "",
    department: initialDepartment || "trainer",
    image: "",
    description: "",
  });
  const [preview, setPreview] = useState<string>("");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (initialDepartment) {
      setFormData((prev) => ({ ...prev, department: initialDepartment }));
    }
  }, [initialDepartment]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Lütfen bir resim dosyası seçin!");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert("Dosya boyutu 5MB'dan küçük olmalıdır!");
        return;
      }
      setUploading(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormData({ ...formData, image: base64String });
        setPreview(base64String);
        setUploading(false);
      };
      reader.onerror = () => {
        alert("Dosya okunurken bir hata oluştu!");
        setUploading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      formData.id &&
      formData.name &&
      formData.role &&
      formData.department &&
      formData.image &&
      formData.description
    ) {
      onSave({
        id: formData.id,
        name: formData.name,
        role: formData.role,
        department: formData.department,
        image: formData.image,
        description: formData.description,
      });
      setFormData({
        id: "",
        name: "",
        role: "",
        department: initialDepartment || "trainer",
        image: "",
        description: "",
      });
      setPreview("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="admin-form">
      <div className="form-group">
        <label>Kişi ID</label>
        <input
          type="text"
          value={formData.id}
          onChange={(e) => setFormData({ ...formData, id: e.target.value })}
          required
          placeholder="örn: trainer5"
        />
      </div>
      <div className="form-group">
        <label>Ad Soyad</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
          placeholder="örn: Ahmet Yılmaz"
        />
      </div>
      <div className="form-group">
        <label>Pozisyon/Unvan</label>
        <input
          type="text"
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          required
          placeholder="örn: Fitness Antrenörü"
        />
      </div>
      <div className="form-group">
        <label>Departman</label>
        <select
          value={formData.department}
          onChange={(e) =>
            setFormData({
              ...formData,
              department: e.target.value as TeamMember["department"],
            })
          }
          required
        >
          <option value="manager">İşletme Müdürü</option>
          <option value="reception">Yönetim</option>
          <option value="trainer">Antrenör</option>
        </select>
      </div>
      <div className="form-group">
        <label>Fotoğraf Yükle</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          required={!formData.image}
          style={{ marginBottom: "1rem" }}
        />
        {uploading && (
          <div style={{ color: "var(--text-secondary)", marginBottom: "1rem" }}>
            Yükleniyor...
          </div>
        )}
        {preview && (
          <div style={{ marginTop: "1rem", marginBottom: "1rem" }}>
            <img
              src={preview}
              alt="Önizleme"
              style={{
                maxWidth: "100%",
                maxHeight: "300px",
                borderRadius: "8px",
                border: "2px solid var(--border)",
              }}
            />
          </div>
        )}
        <small style={{ color: "var(--text-secondary)", marginTop: "0.5rem", display: "block" }}>
          Bilgisayarınızdan bir resim dosyası seçin (Max 5MB)
        </small>
      </div>
      <div className="form-group">
        <label>Açıklama</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={4}
          required
          placeholder="örn: Fitness ve kardiyovasküler antrenman uzmanı."
        />
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <button type="submit" className="btn btn-primary">
          Ekle
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          İptal
        </button>
      </div>
    </form>
  );
}

// Team Member Edit Form Component
function TeamMemberEditForm({
  member,
  onSave,
  onCancel,
  onDelete,
}: {
  member: TeamMember;
  onSave: () => void;
  onCancel: () => void;
  onDelete: () => void;
}) {
  const [formData, setFormData] = useState<TeamMember>(member);
  const [preview, setPreview] = useState<string>(member.image);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    setFormData(member);
    setPreview(member.image);
  }, [member]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Lütfen bir resim dosyası seçin!");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert("Dosya boyutu 5MB'dan küçük olmalıdır!");
        return;
      }
      setUploading(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormData({ ...formData, image: base64String });
        setPreview(base64String);
        setUploading(false);
      };
      reader.onerror = () => {
        alert("Dosya okunurken bir hata oluştu!");
        setUploading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (!confirm("Bu kadro üyesini güncellemek istediğinize emin misiniz?")) {
      return;
    }
    Object.assign(member, formData);
    onSave();
  };

  return (
    <div className="admin-form">
      <div className="form-group">
        <label>Ad Soyad</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>
      <div className="form-group">
        <label>Pozisyon/Unvan</label>
        <input
          type="text"
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
        />
      </div>
      <div className="form-group">
        <label>Departman</label>
        <select
          value={formData.department}
          onChange={(e) =>
            setFormData({
              ...formData,
              department: e.target.value as TeamMember["department"],
            })
          }
        >
          <option value="manager">İşletme Müdürü</option>
          <option value="reception">Yönetim</option>
          <option value="trainer">Antrenör</option>
        </select>
      </div>
      <div className="form-group">
        <label>Fotoğraf Yükle</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ marginBottom: "1rem" }}
        />
        {uploading && (
          <div style={{ color: "var(--text-secondary)", marginBottom: "1rem" }}>
            Yükleniyor...
          </div>
        )}
        {preview && (
          <div style={{ marginTop: "1rem", marginBottom: "1rem", position: "relative", display: "inline-block" }}>
            <img
              src={preview}
              alt="Önizleme"
              style={{
                maxWidth: "100%",
                maxHeight: "300px",
                borderRadius: "8px",
                border: "2px solid var(--border)",
                display: "block",
              }}
            />
            <button
              type="button"
              onClick={() => {
                setFormData({ ...formData, image: "" });
                setPreview("");
              }}
              style={{
                position: "absolute",
                top: "8px",
                right: "8px",
                background: "rgba(220, 53, 69, 0.9)",
                color: "white",
                border: "none",
                borderRadius: "50%",
                width: "32px",
                height: "32px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                fontWeight: "bold",
                boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
              }}
              title="Resmi Sil"
            >
              ×
            </button>
          </div>
        )}
        <small style={{ color: "var(--text-secondary)", marginTop: "0.5rem", display: "block" }}>
          Bilgisayarınızdan bir resim dosyası seçin (Max 5MB)
        </small>
      </div>
      <div className="form-group">
        <label>Açıklama</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={4}
        />
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <button type="button" className="btn btn-primary" onClick={handleSave}>
          Güncelle
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          İptal
        </button>
        <button type="button" className="btn btn-danger" onClick={onDelete}>
          Sil
        </button>
      </div>
    </div>
  );
}

// Settings Form Component
function SettingsForm({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    // Mevcut kullanıcı adını yükle
    const savedUsername = localStorage.getItem("admin_username") || "İlkernuran";
    setFormData((prev) => ({ ...prev, username: savedUsername }));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.username || !formData.password) {
      setError("Kullanıcı adı ve şifre boş bırakılamaz!");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Şifreler eşleşmiyor!");
      return;
    }

    if (formData.password.length < 4) {
      setError("Şifre en az 4 karakter olmalıdır!");
      return;
    }

    // Kullanıcı adı ve şifreyi kaydet
    localStorage.setItem("admin_username", formData.username);
    localStorage.setItem("admin_password", formData.password);

    setSuccess("✅ Kullanıcı adı ve şifre başarıyla güncellendi!");
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="admin-form">
      <div className="form-group">
        <label>Yeni Kullanıcı Adı</label>
        <input
          type="text"
          value={formData.username}
          onChange={(e) => setFormData({ ...formData, username: e.target.value })}
          required
          placeholder="Kullanıcı adınızı girin"
        />
      </div>
      <div className="form-group">
        <label>Yeni Şifre</label>
        <input
          type="password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required
          placeholder="Yeni şifrenizi girin"
        />
      </div>
      <div className="form-group">
        <label>Şifre Tekrar</label>
        <input
          type="password"
          value={formData.confirmPassword}
          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
          required
          placeholder="Şifrenizi tekrar girin"
        />
      </div>
      {error && <div style={{ color: "var(--error)", marginBottom: "1rem" }}>{error}</div>}
      {success && <div style={{ color: "var(--success)", marginBottom: "1rem" }}>{success}</div>}
      <div style={{ display: "flex", gap: "1rem" }}>
        <button type="submit" className="btn btn-primary">
          Kaydet
        </button>
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          İptal
        </button>
      </div>
    </form>
  );
}
