"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: "manager" | "reception" | "it" | "trainer";
  image: string;
  description: string;
}

const defaultTeamMembers: TeamMember[] = [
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

interface TeamHeroData {
  title: string;
  subtitle: string;
}

const defaultTeamHeroData: TeamHeroData = {
  title: "Kadromuz",
  subtitle: "Alanında uzman ekibimizle tanışın",
};

interface TeamProps {
  isAdminMode?: boolean;
  onMemberClick?: (member: TeamMember) => void;
  onHeroTitleClick?: () => void;
  onHeroSubtitleClick?: () => void;
  onAddMemberClick?: () => void;
}

export default function Team({ isAdminMode = false, onMemberClick, onHeroTitleClick, onHeroSubtitleClick, onAddMemberClick }: TeamProps = {} as TeamProps) {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(defaultTeamMembers);
  const [heroData, setHeroData] = useState<TeamHeroData>(defaultTeamHeroData);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [draggedManagerIndex, setDraggedManagerIndex] = useState<number | null>(null);
  const [dragOverManagerIndex, setDragOverManagerIndex] = useState<number | null>(null);
  const [draggedManagementIndex, setDraggedManagementIndex] = useState<number | null>(null);
  const [dragOverManagementIndex, setDragOverManagementIndex] = useState<number | null>(null);

  useEffect(() => {
    const savedTeam = localStorage.getItem("townclub_team");
    if (savedTeam) {
      try {
        const parsed = JSON.parse(savedTeam);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setTeamMembers(parsed);
        }
      } catch (e) {
        console.error("Error loading team:", e);
      }
    }

    const savedHero = localStorage.getItem("townclub_team_hero");
    if (savedHero) {
      try {
        const parsed = JSON.parse(savedHero);
        setHeroData({ ...defaultTeamHeroData, ...parsed });
      } catch (e) {
        console.error("Error loading team hero:", e);
      }
    }

    const handleStorageChange = () => {
      const updated = localStorage.getItem("townclub_team");
      if (updated) {
        try {
          const parsed = JSON.parse(updated);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setTeamMembers(parsed);
          }
        } catch (e) {
          console.error("Error loading team:", e);
        }
      }

      const updatedHero = localStorage.getItem("townclub_team_hero");
      if (updatedHero) {
        try {
          const parsed = JSON.parse(updatedHero);
          setHeroData({ ...defaultTeamHeroData, ...parsed });
        } catch (e) {
          console.error("Error loading team hero:", e);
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

  const manager = teamMembers.filter((m) => m.department === "manager");
  const reception = teamMembers.filter((m) => m.department === "reception");
  const it = teamMembers.filter((m) => m.department === "it");
  const trainers = teamMembers.filter((m) => m.department === "trainer");

  // Antrenörler için drag handlers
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

    // Antrenörlerin sırasını değiştir
    const reorderedTrainers = [...trainers];
    const [removed] = reorderedTrainers.splice(draggedIndex, 1);
    reorderedTrainers.splice(dropIndex, 0, removed);

    // Tüm team members'ı güncelle - diğer departmanları koru, sadece antrenörleri yeniden sırala
    const otherMembers = teamMembers.filter(m => m.department !== "trainer");
    const finalMembers = [...otherMembers, ...reorderedTrainers];

    setTeamMembers(finalMembers);
    localStorage.setItem("townclub_team", JSON.stringify(finalMembers));
    window.dispatchEvent(new CustomEvent("townclub-update"));
    
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  // Manager için drag handlers
  const handleManagerDragStart = (e: React.DragEvent, index: number) => {
    if (!isAdminMode) return;
    setDraggedManagerIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/html", "");
  };

  const handleManagerDragOver = (e: React.DragEvent, index: number) => {
    if (!isAdminMode || draggedManagerIndex === null) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverManagerIndex(index);
  };

  const handleManagerDragLeave = () => {
    setDragOverManagerIndex(null);
  };

  const handleManagerDrop = (e: React.DragEvent, dropIndex: number) => {
    if (!isAdminMode || draggedManagerIndex === null || draggedManagerIndex === dropIndex) {
      setDraggedManagerIndex(null);
      setDragOverManagerIndex(null);
      return;
    }
    e.preventDefault();

    // Manager'ların sırasını değiştir
    const reorderedManagers = [...manager];
    const [removed] = reorderedManagers.splice(draggedManagerIndex, 1);
    reorderedManagers.splice(dropIndex, 0, removed);

    // Tüm team members'ı güncelle
    const otherMembers = teamMembers.filter(m => m.department !== "manager");
    const finalMembers = [...otherMembers, ...reorderedManagers];

    setTeamMembers(finalMembers);
    localStorage.setItem("townclub_team", JSON.stringify(finalMembers));
    window.dispatchEvent(new CustomEvent("townclub-update"));
    
    setDraggedManagerIndex(null);
    setDragOverManagerIndex(null);
  };

  const handleManagerDragEnd = () => {
    setDraggedManagerIndex(null);
    setDragOverManagerIndex(null);
  };

  // Yönetim (reception + it) için drag handlers
  const handleManagementDragStart = (e: React.DragEvent, index: number, department: "reception" | "it") => {
    if (!isAdminMode) return;
    setDraggedManagementIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/html", "");
    e.dataTransfer.setData("department", department);
  };

  const handleManagementDragOver = (e: React.DragEvent, index: number) => {
    if (!isAdminMode || draggedManagementIndex === null) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverManagementIndex(index);
  };

  const handleManagementDragLeave = () => {
    setDragOverManagementIndex(null);
  };

  const handleManagementDrop = (e: React.DragEvent, dropIndex: number) => {
    if (!isAdminMode || draggedManagementIndex === null || draggedManagementIndex === dropIndex) {
      setDraggedManagementIndex(null);
      setDragOverManagementIndex(null);
      return;
    }
    e.preventDefault();

    // Reception ve IT'yi birleştir ve sırala
    const allManagement = [...reception, ...it];
    const reorderedManagement = [...allManagement];
    const [removed] = reorderedManagement.splice(draggedManagementIndex, 1);
    reorderedManagement.splice(dropIndex, 0, removed);

    // Tüm team members'ı güncelle
    const otherMembers = teamMembers.filter(m => m.department !== "reception" && m.department !== "it");
    const finalMembers = [...otherMembers, ...reorderedManagement];

    setTeamMembers(finalMembers);
    localStorage.setItem("townclub_team", JSON.stringify(finalMembers));
    window.dispatchEvent(new CustomEvent("townclub-update"));
    
    setDraggedManagementIndex(null);
    setDragOverManagementIndex(null);
  };

  const handleManagementDragEnd = () => {
    setDraggedManagementIndex(null);
    setDragOverManagementIndex(null);
  };

  return (
    <>
      <section className="team-hero">
        <div className="container">
          <h1 style={{ position: "relative" }}>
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
            {heroData.title}
          </h1>
          <p style={{ position: "relative" }}>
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
            {heroData.subtitle}
          </p>
        </div>
      </section>

      <section className="team-section">
        <div className="container" style={{ position: "relative" }}>
          {isAdminMode && onAddMemberClick && (
            <button
              onClick={onAddMemberClick}
              style={{
                position: "absolute",
                top: "0",
                right: "0",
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
                zIndex: 100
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
              + Kişi Ekle
            </button>
          )}
          {/* İşletme Müdürümüz */}
          {manager.length > 0 && (
            <div className="team-section-group">
              <div className={manager.length === 1 ? "team-grid-single" : "team-grid-double"}>
                {manager.map((member, index) => (
                  <div 
                    key={member.id} 
                    className={`team-card ${isAdminMode ? "draggable" : ""} ${draggedManagerIndex === index ? "dragging" : ""} ${dragOverManagerIndex === index ? "drag-over" : ""}`}
                    style={{ 
                      position: "relative",
                      cursor: isAdminMode ? "move" : "default",
                      opacity: draggedManagerIndex === index ? 0.5 : 1,
                      transform: dragOverManagerIndex === index && draggedManagerIndex !== null && draggedManagerIndex !== index ? "scale(1.05)" : "scale(1)",
                      transition: "transform 0.2s, opacity 0.2s"
                    }}
                    draggable={isAdminMode}
                    onDragStart={(e) => handleManagerDragStart(e, index)}
                    onDragOver={(e) => handleManagerDragOver(e, index)}
                    onDragLeave={handleManagerDragLeave}
                    onDrop={(e) => handleManagerDrop(e, index)}
                    onDragEnd={handleManagerDragEnd}
                  >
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
                            if (onMemberClick) {
                              onMemberClick(member);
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
                    <div className="team-image-wrapper">
                      {member.image.startsWith("data:") ? (
                        <img
                          src={member.image}
                          alt={member.name}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      ) : (
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          style={{ objectFit: "cover" }}
                        />
                      )}
                    </div>
                    <div className="team-content">
                      <h3>{member.name}</h3>
                      <p className="team-role">{member.role}</p>
                      <p className="team-description">{member.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Resepsiyon ve Bilgi İşlem */}
          {(reception.length > 0 || it.length > 0) && (
            <div className="team-section-group">
              <div className="team-grid-double">
                {[...reception, ...it].map((member, index) => (
                  <div 
                    key={member.id} 
                    className={`team-card ${isAdminMode ? "draggable" : ""} ${draggedManagementIndex === index ? "dragging" : ""} ${dragOverManagementIndex === index ? "drag-over" : ""}`}
                    style={{ 
                      position: "relative",
                      cursor: isAdminMode ? "move" : "default",
                      opacity: draggedManagementIndex === index ? 0.5 : 1,
                      transform: dragOverManagementIndex === index && draggedManagementIndex !== null && draggedManagementIndex !== index ? "scale(1.05)" : "scale(1)",
                      transition: "transform 0.2s, opacity 0.2s"
                    }}
                    draggable={isAdminMode}
                    onDragStart={(e) => handleManagementDragStart(e, index, member.department as "reception" | "it")}
                    onDragOver={(e) => handleManagementDragOver(e, index)}
                    onDragLeave={handleManagementDragLeave}
                    onDrop={(e) => handleManagementDrop(e, index)}
                    onDragEnd={handleManagementDragEnd}
                  >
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
                            if (onMemberClick) {
                              onMemberClick(member);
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
                    <div className="team-image-wrapper">
                      {member.image.startsWith("data:") ? (
                        <img
                          src={member.image}
                          alt={member.name}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      ) : (
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          style={{ objectFit: "cover" }}
                        />
                      )}
                    </div>
                    <div className="team-content">
                      <h3>{member.name}</h3>
                      <p className="team-role">{member.role}</p>
                      <p className="team-description">{member.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Antrenörler */}
          {trainers.length > 0 && (
            <div className="team-section-group">
              <h2 className="team-section-title">Antrenörlerimiz</h2>
              <div className="team-grid-trainers">
                {trainers.map((member, index) => (
                  <div 
                    key={member.id} 
                    className={`team-card ${isAdminMode ? "draggable" : ""} ${draggedIndex === index ? "dragging" : ""} ${dragOverIndex === index ? "drag-over" : ""}`}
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
                            if (onMemberClick) {
                              onMemberClick(member);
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
                    <div className="team-image-wrapper">
                      {member.image.startsWith("data:") ? (
                        <img
                          src={member.image}
                          alt={member.name}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      ) : (
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          style={{ objectFit: "cover" }}
                        />
                      )}
                    </div>
                    <div className="team-content">
                      <h3>{member.name}</h3>
                      <p className="team-role">{member.role}</p>
                      <p className="team-description">{member.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
