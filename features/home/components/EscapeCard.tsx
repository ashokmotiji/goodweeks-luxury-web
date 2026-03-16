import { ArrowRight } from "lucide-react"
import Button from "@/components/ui/Button"
import Link from "next/link";

export interface Escape {
  id: string;
  title: string;
  address: string;
  country: string;
  city: string;
  rating: string;
  price: number;
  currency: string;
  image: string;
  alt: string;
}

interface EscapeCardProps {
  item: Escape;
}

const EscapeCard = ({ item }: EscapeCardProps) => {
  return (
    <div
      className="
        relative rounded-2xl overflow-hidden shrink-0 group cursor-pointer
        snap-start
        w-64 sm:w-72 lg:w-80
        h-80 sm:h-96 lg:h-[420px]
      "
    >
      {/* Image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.image}
        alt={item.alt}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        draggable={false}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
        {/* Explore pill */}
        <Link href={`/hotel/${item.id}`}>
          <Button
            size="md"
            icon={<ArrowRight size={16} />}
            className="!mb-3 !flex !items-center !gap-1.5 !bg-white/20 !backdrop-blur-md !border !border-white/30 !text-white !text-xs sm:!text-sm !font-medium !px-3.5 !py-1.5 !rounded-full transition-all duration-200 hover:!bg-white/30"
          >
            Explore
          </Button>
        </Link>

        <h3 className="text-white font-bold text-xl sm:text-2xl truncate leading-tight">
          {item.title}
        </h3>
        <p className="text-white/75 text-xs sm:text-sm mt-1 truncate">
          {item.address}
        </p>
      </div>
    </div>
  );
}

export default EscapeCard;
