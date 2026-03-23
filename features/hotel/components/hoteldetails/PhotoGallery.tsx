"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/image-gallery.css";

export interface PhotoImage {
  src: string;
  alt: string;
  large?: boolean;
}

export interface PhotoGalleryProps {
  images: (string | PhotoImage)[];
}

// Map string[] or PhotoImage[] to react-image-gallery format
interface GalleryImage {
  original: string;
  thumbnail: string;
  originalAlt: string;
  thumbnailAlt: string;
}

const PhotoGallery = ({ images }: PhotoGalleryProps) => {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images || images.length === 0) return null;

  // Normalize images to always be PhotoImage objects
  const normalizedImages: PhotoImage[] = images.map((img, index) => 
    typeof img === 'string' ? { src: img, alt: `Hotel photo ${index + 1}` } : img
  );

  // Map all images to gallery format
  const galleryImages: GalleryImage[] = normalizedImages.map((img, index) => ({
    original: img.src,
    thumbnail: img.src,
    originalAlt: img.alt || `Hotel photo ${index + 1}`,
    thumbnailAlt: `Thumbnail ${index + 1}`,
  }));

  // Show first 5 images in grid
  const visibleImages = normalizedImages.slice(0, 5);
  const remaining = normalizedImages.length - 5;

  const openGallery = (index: number) => {
    setActiveIndex(index);
    setGalleryOpen(true);
  };

  const closeGallery = () => {
    setGalleryOpen(false);
  };

  // Prevent body scroll when gallery is open
  useEffect(() => {
    if (galleryOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [galleryOpen]);

  return (
    <>
      {/* Grid - First 5 Images */}
      <div className="grid grid-cols-4 gap-2 rounded-2xl overflow-hidden">
        {/* Main image - takes 2x2 space */}
        <div
          className="col-span-2 row-span-2 relative aspect-[4/3] cursor-pointer group"
          onClick={() => openGallery(0)}
        >
          <Image
            src={visibleImages[0].src}
            alt={visibleImages[0].alt || "Hotel main"}
            fill
            className="object-cover group-hover:brightness-90 transition-all"
            sizes="50vw"
            priority
          />
        </div>
        {/* Other images */}
        {visibleImages.slice(1).map((img, i) => (
          <div
            key={i}
            className="relative aspect-[4/3] cursor-pointer group"
            onClick={() => openGallery(i + 1)}
          >
            <Image
              src={img.src}
              alt={img.alt || `Hotel ${i + 2}`}
              fill
              className="object-cover group-hover:brightness-90 transition-all"
              sizes="25vw"
            />
            {/* Show +N overlay on the 4th thumbnail (5th image overall) */}
            {i === 3 && remaining > 0 && (
              <div
                className="absolute inset-0 bg-black/50 hover:bg-black/40 transition-colors flex items-center justify-center cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  openGallery(4);
                }}
              >
                <span className="text-white font-semibold text-lg">
                  +{remaining} Photos
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Full Screen Gallery Modal */}
      {galleryOpen && (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-black/80 flex-shrink-0">
            <div className="text-white/90 text-sm font-medium">
              {activeIndex + 1} / {normalizedImages.length}
            </div>
            <button
              onClick={closeGallery}
              className="text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* react-image-gallery */}
          <div className="flex-1 min-h-0 gallery-container">
            <ImageGallery
              items={galleryImages}
              startIndex={activeIndex}
              onSlide={(index: number) => setActiveIndex(index)}
              showThumbnails={true}
              showNav={true}
              showIndex={false}
              showFullscreenButton={false}
              showPlayButton={false}
              showBullets={false}
              infinite={true}
              lazyLoad={false}
            />
          </div>
        </div>
      )}

      {/* Custom CSS for react-image-gallery in modal */}
      <style jsx global>{`
        .gallery-container .image-gallery {
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        .gallery-container .image-gallery-content {
          flex: 1;
          min-height: 0;
        }
        .gallery-container .image-gallery-slide-wrapper {
          height: calc(100% - 100px);
        }
        .gallery-container .image-gallery-swipe {
          height: 100%;
        }
        .gallery-container .image-gallery-slide {
          height: 100%;
        }
        .gallery-container .image-gallery-image {
          max-height: calc(100vh - 200px) !important;
          object-fit: contain !important;
        }
        .gallery-container .image-gallery-thumbnails-wrapper {
          height: 100px;
          flex-shrink: 0;
        }
        .gallery-container .image-gallery-thumbnails {
          padding: 10px 0;
        }
        .gallery-container .image-gallery-thumbnail {
          width: 80px;
          height: 60px;
          border: 2px solid transparent;
          transition: all 0.2s;
        }
        .gallery-container .image-gallery-thumbnail.active,
        .gallery-container .image-gallery-thumbnail:hover {
          border-color: white;
        }
        .gallery-container .image-gallery-thumbnail-image {
          object-fit: cover;
          width: 100%;
          height: 100%;
        }
        .gallery-container .image-gallery-icon {
          color: white;
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5));
        }
        .gallery-container .image-gallery-left-nav,
        .gallery-container .image-gallery-right-nav {
          padding: 20px;
        }
      `}</style>
    </>
  );
};

export default PhotoGallery;