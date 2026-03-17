"use client";

import { useState, useEffect, useMemo } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { fetchHotelDetails } from "@/features/hotel/services/hotel-details.service";
import { HotelDetailItem } from "@/features/hotel/types/search.types";
import { useSearchStore } from "@/features/hotel/store/search.store";
import {
    MapPin,
    Star,
    Clock,
    Phone,
    Mail,
    Globe,
    ChevronLeft,
    AlertCircle,
    RefreshCw,
    Check,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { RoomList } from "@/features/hotel/components/hoteldetails";
import SearchFormWrapper from "@/features/hotel/components/SearchFormWrapper";

// ─── Skeleton ─────────────────────────────────────────────────────────────────

const DetailSkeleton = () => (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-pulse">
        <div className="h-5 w-32 bg-gray-200 rounded mb-6" />
        <div className="h-8 w-3/4 bg-gray-200 rounded mb-2" />
        <div className="h-4 w-1/2 bg-gray-200 rounded mb-6" />
        <div className="grid grid-cols-4 gap-2 mb-8">
            <div className="col-span-2 row-span-2 aspect-[4/3] bg-gray-200 rounded-xl" />
            <div className="aspect-[4/3] bg-gray-200 rounded-xl" />
            <div className="aspect-[4/3] bg-gray-200 rounded-xl" />
            <div className="aspect-[4/3] bg-gray-200 rounded-xl" />
            <div className="aspect-[4/3] bg-gray-200 rounded-xl" />
        </div>
        <div className="space-y-4">
            <div className="h-4 bg-gray-200 rounded w-full" />
            <div className="h-4 bg-gray-200 rounded w-5/6" />
            <div className="h-4 bg-gray-200 rounded w-4/6" />
        </div>
    </main>
);

// ─── Photo Gallery + Lightbox ─────────────────────────────────────────────────

const PhotoGallery = ({ images }: { images: string[] }) => {
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);

    if (!images || images.length === 0) return null;

    const visibleImages = images.slice(0, 5);
    const remaining = images.length - 5;

    const openLightbox = (index: number) => {
        setActiveIndex(index);
        setLightboxOpen(true);
    };

    const closeLightbox = () => setLightboxOpen(false);

    const goPrev = () => setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    const goNext = () => setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

    // Keyboard navigation
    useEffect(() => {
        if (!lightboxOpen) return;
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') goPrev();
            if (e.key === 'ArrowRight') goNext();
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [lightboxOpen, images.length]);

    // Prevent body scroll when lightbox is open
    useEffect(() => {
        if (lightboxOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [lightboxOpen]);

    return (
        <>
            {/* Grid */}
            <div className="grid grid-cols-4 gap-2 rounded-2xl overflow-hidden">
                {/* Main image */}
                <div
                    className="col-span-2 row-span-2 relative aspect-[4/3] cursor-pointer"
                    onClick={() => openLightbox(0)}
                >
                    <Image
                        src={visibleImages[0]}
                        alt="Hotel main"
                        fill
                        className="object-cover hover:brightness-90 transition-all"
                        sizes="50vw"
                        priority
                    />
                </div>
                {/* Other images */}
                {visibleImages.slice(1).map((src, i) => (
                    <div
                        key={i}
                        className="relative aspect-[4/3] cursor-pointer"
                        onClick={() => openLightbox(i + 1)}
                    >
                        <Image
                            src={src}
                            alt={`Hotel ${i + 2}`}
                            fill
                            className="object-cover hover:brightness-90 transition-all"
                            sizes="25vw"
                        />
                        {i === 3 && remaining > 0 && (
                            <div className="absolute inset-0 bg-black/50 hover:bg-black/40 transition-colors flex items-center justify-center">
                                <span className="text-white font-semibold text-lg">
                                    +{remaining} photos
                                </span>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Lightbox Modal */}
            {lightboxOpen && (
                <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center">
                    {/* Close button */}
                    <button
                        onClick={closeLightbox}
                        className="absolute top-4 right-4 z-10 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    {/* Counter */}
                    <div className="absolute top-4 left-4 text-white/70 text-sm font-medium">
                        {activeIndex + 1} / {images.length}
                    </div>

                    {/* Prev button */}
                    <button
                        onClick={goPrev}
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-white/70 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    {/* Image */}
                    <div className="relative w-full h-full max-w-5xl max-h-[80vh] mx-16">
                        <Image
                            src={images[activeIndex]}
                            alt={`Photo ${activeIndex + 1}`}
                            fill
                            className="object-contain"
                            sizes="90vw"
                            priority
                        />
                    </div>

                    {/* Next button */}
                    <button
                        onClick={goNext}
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-white/70 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    {/* Thumbnail strip */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 max-w-[90vw] overflow-x-auto px-4 py-2">
                        {images.map((src, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveIndex(i)}
                                className={`relative w-14 h-10 flex-shrink-0 rounded-md overflow-hidden transition-all ${i === activeIndex
                                    ? 'ring-2 ring-white opacity-100'
                                    : 'opacity-50 hover:opacity-80'
                                    }`}
                            >
                                <Image
                                    src={src}
                                    alt={`Thumb ${i + 1}`}
                                    fill
                                    className="object-cover"
                                    sizes="56px"
                                />
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </>
    );
}

// ─── Facilities Grid ──────────────────────────────────────────────────────────

const FacilitiesGrid = ({ facilities }: { facilities: string[] }) => {
    const [showAll, setShowAll] = useState(false);
    const visible = showAll ? facilities : facilities.slice(0, 6);

    return (
        <div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {visible.map((fac) => (
                    <div key={fac} className="flex items-center gap-2 text-sm p-4 rounded-lg bg-[#F0F0F0] text-[#4A5565]">
                        {/* <Check className="w-3.5 h-3.5 text-green-500 flex-shrink-0" /> */}
                        <span className="truncate">{fac}</span>
                    </div>
                ))}
            </div>
            {facilities.length > 6 && (
                <button
                    onClick={() => setShowAll(!showAll)}
                    className="mt-3 text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                    {showAll ? 'Show less' : `Show all ${facilities.length} facilities`}
                </button>
            )}
        </div>
    );
}

// ─── Attractions List ─────────────────────────────────────────────────────────

const AttractionsList = ({ attractions }: { attractions: { [key: string]: string } }) => {
    const entries = Object.entries(attractions);
    if (entries.length === 0) return null;
    const [showAll, setShowAll] = useState(false);
    const visible = showAll ? entries : entries.slice(0, 6);

    return (
        <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {visible.map(([key, value]) => (
                    <div key={key} className="flex items-center gap-2 text-sm text-gray-700 py-1 ">
                        <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                        <span>{value}</span>
                    </div>
                ))}
            </div>
            {entries.length > 6 && (
                <button
                    onClick={() => setShowAll(!showAll)}
                    className="mt-3 text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                    {showAll ? 'Show less' : `Show all ${entries.length} Attractions`}
                </button>
            )}
        </div>

    );
}

// ─── Info Card ────────────────────────────────────────────────────────────────

const InfoCard = ({ hotel }: { hotel: HotelDetailItem }) => {
    return (
        <div className="bg-white border border-gray-100 rounded-xl p-5 sticky top-6">
            <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-gray-900">{hotel.HotelRating}</span>
                </div>
                <span className="text-sm text-gray-500">Star Hotel</span>
            </div>

            <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2 text-gray-600">
                    <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-400" />
                    <div>
                        <p>Check-in: <span className="font-medium text-gray-900">{hotel.CheckInTime}</span></p>
                        <p>Check-out: <span className="font-medium text-gray-900">{hotel.CheckOutTime}</span></p>
                    </div>
                </div>

                {hotel.PhoneNumber && (
                    <div className="flex items-center gap-2 text-gray-600">
                        <Phone className="w-4 h-4 flex-shrink-0 text-gray-400" />
                        <span>{hotel.PhoneNumber}</span>
                    </div>
                )}

                {hotel.Email && (
                    <div className="flex items-center gap-2 text-gray-600">
                        <Mail className="w-4 h-4 flex-shrink-0 text-gray-400" />
                        <a href={`mailto:${hotel.Email}`} className="hover:text-blue-600 truncate">
                            {hotel.Email}
                        </a>
                    </div>
                )}

                {hotel.HotelWebsiteUrl && (
                    <div className="flex items-center gap-2 text-gray-600">
                        <Globe className="w-4 h-4 flex-shrink-0 text-gray-400" />
                        <a href={hotel.HotelWebsiteUrl} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 truncate">
                            Website
                        </a>
                    </div>
                )}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-400">
                    {hotel.Address}
                </p>
            </div>
        </div>
    );
}

// ─── Description Parser ───────────────────────────────────────────────────────

const HotelDescription = ({ html }: { html: string }) => {
    // Extract only the Hotel Overview section
    const overviewHtml = useMemo(() => {
        // Create a DOM parser to safely parse HTML
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');

        // Find all paragraph elements
        const paragraphs = doc.querySelectorAll('p');

        for (const p of paragraphs) {
            const text = p.textContent || '';
            // Check if this paragraph contains "Hotel Overview:"
            if (text.includes('Hotel Overview:')) {
                // Get the content after "Hotel Overview:"
                const strongElement = p.querySelector('strong');
                if (strongElement && strongElement.textContent?.includes('Hotel Overview')) {
                    // Extract the text content after the strong element
                    const overviewText = text.replace(/Hotel Overview:\s*/, '').trim();
                    // Return just the text wrapped in a paragraph
                    return `<p>${overviewText}</p>`;
                }
            }
        }

        // Fallback: if no Hotel Overview found, return empty string
        return '';
    }, [html]);

    if (!overviewHtml) {
        return null;
    }

    return (
        <div
            className="prose prose-sm max-w-none text-gray-600 
                        prose-headings:text-gray-900 prose-headings:text-base prose-headings:font-semibold
                        prose-p:mb-3 prose-p:leading-relaxed
                        prose-li:text-gray-600 prose-ul:pl-4"
            dangerouslySetInnerHTML={{ __html: overviewHtml }}
        />
    );
}

// ─── Main Page Component ──────────────────────────────────────────────────────

const HotelDetailPage = () => {
    const params = useParams();
    const searchParamsParams = useSearchParams();
    const hotelId = params.id as string;

    const [hotel, setHotel] = useState<HotelDetailItem | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Sync URL search params back to the global store so that RoomList correctly fetches updated dates/guests
    const setStoreSearchParams = useSearchStore((s) => s.setSearchParams);
    useEffect(() => {
        const city = searchParamsParams.get('city');
        const checkIn = searchParamsParams.get('checkIn');
        const checkOut = searchParamsParams.get('checkOut');

        if (city && checkIn && checkOut) {
            const children = parseInt(searchParamsParams.get('children') || '0', 10);
            const childrenAgesStr = searchParamsParams.get('childrenAges');
            let childrenAges: number[] = [];

            if (childrenAgesStr) {
                childrenAges = childrenAgesStr.split(',').map(age => parseInt(age, 10));
            } else if (children > 0) {
                childrenAges = Array(children).fill(5);
            }

            setStoreSearchParams({
                city,
                country: searchParamsParams.get('country') || '',
                checkIn,
                checkOut,
                adults: parseInt(searchParamsParams.get('adults') || '2', 10),
                children,
                childrenAges,
                rooms: parseInt(searchParamsParams.get('rooms') || '1', 10),
                hotelCode: searchParamsParams.get('hotelCode') || undefined,
            });
        }
    }, [searchParamsParams, setStoreSearchParams]);

    // Build back URL from stored search params
    const searchParams = useSearchStore((s) => s.searchParams);
    const backUrl = useMemo(() => {
        if (!searchParams) return '/hotel';

        const paramsArr: Record<string, string> = {
            city: searchParams.city,
            country: searchParams.country || '',
            checkIn: searchParams.checkIn,
            checkOut: searchParams.checkOut,
            adults: String(searchParams.adults),
            children: String(searchParams.children),
            rooms: String(searchParams.rooms),
        };

        if (searchParams.children > 0 && searchParams.childrenAges.length > 0) {
            paramsArr.childrenAges = searchParams.childrenAges.join(',');
        }

        const p = new URLSearchParams(paramsArr);
        if (searchParams.hotelCode) {
            p.set('hotelCode', searchParams.hotelCode);
        }
        return `/hotel?${p.toString()}`;
    }, [searchParams]);

    const loadHotelDetails = async () => {
        setIsLoading(true);
        setError(null);

        try {
            const data = await fetchHotelDetails(hotelId);
            if (data?.HotelDetails && data.HotelDetails.length > 0) {
                setHotel(data.HotelDetails[0]);
            } else {
                setError('Hotel not found.');
            }
        } catch (err: any) {
            console.error('Hotel details fetch failed:', err);
            setError(err?.message || 'Failed to load hotel details. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (hotelId) loadHotelDetails();
    }, [hotelId]);

    // ─── Loading ──────────────────────────────────────────────────────────────
    if (isLoading) return <DetailSkeleton />;

    // ─── Error ────────────────────────────────────────────────────────────────
    if (error || !hotel) {
        return (
            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mb-4 mx-auto">
                    <AlertCircle className="w-7 h-7 text-red-500" />
                </div>
                <p className="text-gray-800 font-medium mb-1">Could not load hotel</p>
                <p className="text-sm text-gray-500 mb-4">{error || 'Hotel not found'}</p>
                <div className="flex items-center justify-center gap-3">
                    <Link
                        href={backUrl}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        <ChevronLeft size={14} />
                        Back to Search
                    </Link>
                    <button
                        onClick={loadHotelDetails}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-700 transition-colors"
                    >
                        <RefreshCw size={14} />
                        Retry
                    </button>
                </div>
            </main>
        );
    }

    // ─── Success ──────────────────────────────────────────────────────────────
    return (
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 bg-[#fafafa]">
            {/* Back */}
            <Link
                href={backUrl}
                className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 mb-4 transition-colors"
            >
                <ChevronLeft size={16} />
                Back to results
            </Link>

            {/* Title */}
            <div className="mb-4">
                <div className="flex items-center gap-3 mb-1">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                        {hotel.HotelName}
                    </h1>
                    {hotel.HotelRating && (
                        <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                            {hotel.HotelRating}
                        </span>
                    )}
                </div>
                <p className="flex items-start gap-1.5 text-sm text-gray-500">
                    <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    {hotel.Address}
                </p>
            </div>

            {/* Gallery */}
            <PhotoGallery images={hotel.Images || []} />

            {/* Content */}
            <div className="mt-8 flex flex-col lg:flex-row gap-8">
                {/* Left Column */}
                <div className="flex-1 min-w-0">
                    {/* Description */}
                    {hotel.Description && (
                        <section className="mb-8">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">Overview</h3>
                            <HotelDescription html={hotel.Description} />
                        </section>
                    )}

                    {/* Facilities */}
                    {hotel.HotelFacilities && hotel.HotelFacilities.length > 0 && (
                        <section className="mb-8">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">Amenities</h3>
                            <FacilitiesGrid facilities={hotel.HotelFacilities} />
                        </section>
                    )}

                    {/* Attractions */}
                    {hotel.Attractions && Object.keys(hotel.Attractions).length > 0 && (
                        <section className="mb-8">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">Nearby Attractions</h3>
                            <AttractionsList attractions={hotel.Attractions} />
                        </section>
                    )}

                    {/* Filter / Search section for updating parameters */}
                    {searchParams && (
                        <div className="mb-8 p-6 bg-gray-50 border border-gray-100 rounded-2xl relative z-20">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Update Search</h3>
                            <SearchFormWrapper
                                initialCity={searchParams.city}
                                initialCountry={searchParams.country}
                                initialHotelCode={hotelId}
                                initialCheckIn={searchParams.checkIn}
                                initialCheckOut={searchParams.checkOut}
                                initialAdults={searchParams.adults}
                                initialChildren={searchParams.children}
                                initialChildrenAges={searchParams.childrenAges}
                                initialRooms={searchParams.rooms}
                            />
                        </div>
                    )}

                    {/* Rooms List Integration */}
                    {hotel && <RoomList hotelCode={hotelId} hotelDetails={hotel} />}
                </div>

                {/* Right Column */}
                <div className="w-full lg:w-80 xl:w-96 flex-shrink-0">
                    <InfoCard hotel={hotel} />
                </div>
            </div>
        </main>
    );
};

export default HotelDetailPage;
