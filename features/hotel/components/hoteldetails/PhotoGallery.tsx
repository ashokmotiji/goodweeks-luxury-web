"use client";

import Image from "next/image";
import { Eye } from "lucide-react";
import Button from "@/components/ui/Button";

interface ImageType {
  src: string;
  alt: string;
}

interface PhotoGalleryProps {
  images: ImageType[];
  onViewAllPhotos?: () => void;
}

const PhotoGallery = ({ images, onViewAllPhotos }: PhotoGalleryProps) => {
  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 rounded-xl overflow-hidden">

        {/* Left Large Image */}
        <div className="relative h-[260px] md:h-[420px] group">
          <Image
            src={images[0]?.src}
            alt={images[0]?.alt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Right 4 Image Grid */}
        <div className="grid grid-cols-2 grid-rows-2 gap-2 h-[260px] md:h-[420px]">

          {images.slice(1, 5).map((img, idx) => (
            <div key={idx} className="relative group overflow-hidden">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* View All Photos Button */}
              {idx === 3 && (
                <Button
                  onClick={onViewAllPhotos}
                  size="md"
                  icon={<Eye size={16} />}
                  className="!absolute !bottom-3 !right-3 !bg-white/90 !backdrop-blur-sm !text-gray-900 !text-sm !font-medium !px-3 !py-1.5 !rounded-md !flex !items-center !gap-1 !shadow hover:!bg-white transition"
                >
                  View all photos
                </Button>
              )}
            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default PhotoGallery;