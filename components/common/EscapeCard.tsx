export interface Escape {
  id: number;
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
        <button className="mb-3 flex items-center gap-1.5 bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs sm:text-sm font-medium px-3.5 py-1.5 rounded-full transition-all duration-200 hover:bg-white/30">
          Explore
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>

        <h3 className="text-white font-bold text-xl sm:text-2xl leading-tight">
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
