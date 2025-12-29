"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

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

interface GalleryHeroData {
  title: string;
  subtitle: string;
}

const defaultGalleryHeroData: GalleryHeroData = {
  title: "Galeri",
  subtitle: "Tesislerimizden kareler",
};

interface GalleryPageProps {
  isAdminMode?: boolean;
  onHeroTitleClick?: () => void;
  onHeroSubtitleClick?: () => void;
  onImageClick?: (image: GalleryImage) => void;
  onAddImageClick?: () => void;
}

export default function GalleryPage({ isAdminMode = false, onHeroTitleClick, onHeroSubtitleClick, onImageClick, onAddImageClick }: GalleryPageProps = {} as GalleryPageProps) {
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>(defaultGalleryImages);
  const [heroData, setHeroData] = useState<GalleryHeroData>(defaultGalleryHeroData);
  const [selectedCategory, setSelectedCategory] = useState<string>("Tümü");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  useEffect(() => {
    const savedGallery = localStorage.getItem("townclub_gallery");
    if (savedGallery) {
      try {
        const parsed = JSON.parse(savedGallery);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setGalleryImages(parsed);
        }
      } catch (e) {
        console.error("Error loading gallery:", e);
      }
    }

    const savedHero = localStorage.getItem("townclub_gallery_hero");
    if (savedHero) {
      try {
        const parsed = JSON.parse(savedHero);
        setHeroData({ ...defaultGalleryHeroData, ...parsed });
      } catch (e) {
        console.error("Error loading gallery hero:", e);
      }
    }

    const handleStorageChange = () => {
      const updated = localStorage.getItem("townclub_gallery");
      if (updated) {
        try {
          const parsed = JSON.parse(updated);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setGalleryImages(parsed);
          }
        } catch (e) {
          console.error("Error loading gallery:", e);
        }
      }

      const updatedHero = localStorage.getItem("townclub_gallery_hero");
      if (updatedHero) {
        try {
          const parsed = JSON.parse(updatedHero);
          setHeroData({ ...defaultGalleryHeroData, ...parsed });
        } catch (e) {
          console.error("Error loading gallery hero:", e);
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

  const categories = ["Tümü", ...Array.from(new Set(galleryImages.map(img => img.category)))];

  const filteredImages = selectedCategory === "Tümü"
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory);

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

    // Fotoğrafların sırasını değiştir
    const reorderedImages = [...galleryImages];
    const [removed] = reorderedImages.splice(draggedIndex, 1);
    reorderedImages.splice(dropIndex, 0, removed);

    setGalleryImages(reorderedImages);
    localStorage.setItem("townclub_gallery", JSON.stringify(reorderedImages));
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
      <section className="gallery-hero">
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
            {heroData.title}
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
            {heroData.subtitle}
          </p>
        </div>
      </section>

      <section className="gallery-section">
        <div className="container" style={{ position: "relative" }}>
          {isAdminMode && onAddImageClick && (
            <button
              onClick={onAddImageClick}
              style={{
                position: "absolute",
                top: "4rem",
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
                zIndex: 100,
                marginBottom: "2rem"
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
              + Fotoğraf Ekle
            </button>
          )}
          <div className="gallery-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? "active" : ""}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filteredImages.map((image, index) => {
              const originalIndex = galleryImages.findIndex(img => img.id === image.id);
              const isDragging = draggedIndex === originalIndex;
              const isDragOver = dragOverIndex === originalIndex && draggedIndex !== null && draggedIndex !== originalIndex;
              return (
              <div
                key={image.id}
                className={`gallery-item ${isAdminMode ? "draggable" : ""} ${isDragging ? "dragging" : ""} ${isDragOver ? "drag-over" : ""}`}
                onClick={() => {
                  if (isAdminMode && onImageClick) {
                    onImageClick(image);
                  } else {
                    setSelectedImage(index);
                  }
                }}
                style={{ 
                  position: "relative",
                  cursor: isAdminMode ? "move" : "pointer",
                  opacity: isDragging ? 0.5 : 1,
                  transform: isDragOver ? "scale(1.05)" : "scale(1)",
                  transition: "transform 0.2s, opacity 0.2s"
                }}
                draggable={isAdminMode}
                onDragStart={(e) => handleDragStart(e, originalIndex)}
                onDragOver={(e) => handleDragOver(e, originalIndex)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, originalIndex)}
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
                        if (onImageClick) {
                          onImageClick(image);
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
                <div className="gallery-image-wrapper">
                  {image.src.startsWith("data:") ? (
                    <img
                      src={image.src}
                      alt={image.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        filter: "blur(1px)",
                      }}
                      className="gallery-image"
                    />
                  ) : (
                    <Image
                      src={image.src}
                      alt={image.title}
                      fill
                      style={{ objectFit: "cover" }}
                      className="gallery-image"
                    />
                  )}
                  <div className="gallery-overlay">
                    <span>{image.title}</span>
                  </div>
                </div>
              </div>
            );
            })}
          </div>
        </div>
      </section>

      {selectedImage !== null && !isAdminMode && (
        <div
          className="gallery-modal"
          onClick={() => setSelectedImage(null)}
        >
          <div className="gallery-modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="gallery-modal-close"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>
            {filteredImages[selectedImage].src.startsWith("data:") ? (
              <img
                src={filteredImages[selectedImage].src}
                alt={filteredImages[selectedImage].title}
                style={{
                  maxWidth: "100%",
                  maxHeight: "80vh",
                  objectFit: "contain",
                }}
              />
            ) : (
              <Image
                src={filteredImages[selectedImage].src}
                alt={filteredImages[selectedImage].title}
                width={800}
                height={600}
                style={{ objectFit: "contain" }}
              />
            )}
            <h3>{filteredImages[selectedImage].title}</h3>
          </div>
        </div>
      )}
    </>
  );
}

