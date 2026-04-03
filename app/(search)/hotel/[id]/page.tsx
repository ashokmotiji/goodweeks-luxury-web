"use client";

import { useState, useEffect, useMemo } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { fetchHotelDetails } from "@/features/hotel/services/hotel-details.service";
import { HotelDetailItem, HotelRoom, CancelPolicy } from "@/features/hotel/types/search.types";
import { useSearchStore } from "@/features/hotel/store/search.store";
import {
    MapPin,
    Star,
    ChevronLeft,
    AlertCircle,
    RefreshCw,
} from "lucide-react";
import Link from "next/link";
import {
    RoomList,
    PhotoGallery,
    FacilitiesGrid,
    AttractionsList,
    HotelDescription,
    InfoCard,
    CancellationPolicyModal,
    DetailSkeleton
} from "@/features/hotel/components/hoteldetails";
import SearchFormWrapper from "@/features/hotel/components/SearchFormWrapper";
import GoogleMap from "@/components/ui/GoogleMap";

// ─── Main Page Component ──────────────────────────────────────────────────────

const HotelDetailPage = () => {
    const params = useParams();
    const searchParamsParams = useSearchParams();
    const hotelId = params.id as string;

    const [hotel, setHotel] = useState<HotelDetailItem | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Cancellation Policy Modal State
    const [cancellationModalOpen, setCancellationModalOpen] = useState(false);
    const [selectedRoomName, setSelectedRoomName] = useState('');
    const [selectedCancelPolicies, setSelectedCancelPolicies] = useState<CancelPolicy[]>([]);

    // Selected Room State for InfoCard pricing
    const [selectedRoom, setSelectedRoom] = useState<HotelRoom | null>(null);

    // RoomList loading state for InfoCard skeleton
    const [isRoomListLoading, setIsRoomListLoading] = useState(true);

    // Handle room selection
    const handleRoomSelect = (room: HotelRoom) => {
        setSelectedRoom(room);
    };

    // Handle rooms loaded - set first room as default selected
    const handleRoomsLoaded = (rooms: HotelRoom[]) => {
        if (rooms.length > 0 && !selectedRoom) {
            setSelectedRoom(rooms[0]);
        }else{
            setSelectedRoom(null);
        }
    };

    // Handle RoomList loading state changes
    const handleRoomListLoadingChange = (isLoading: boolean) => {
        setIsRoomListLoading(isLoading);
    };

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

            // Update store with current URL params
            let parsedRoomData;
            try {
                const roomDataStr = searchParamsParams.get('roomData');
                if (roomDataStr) {
                    parsedRoomData = JSON.parse(roomDataStr);
                }
            } catch (error) {
                console.error('Failed to parse roomData:', error);
                parsedRoomData = undefined;
            }

            const storePayload = {
                name: searchParamsParams.get('name') || '',
                city: city,
                country: searchParamsParams.get('country') || '',
                checkIn: checkIn,
                checkOut: checkOut,
                adults: parseInt(searchParamsParams.get('adults') || '1', 10),
                children: children,
                rooms: parseInt(searchParamsParams.get('rooms') || '1', 10),
                childrenAges: childrenAges,
                roomData: parsedRoomData,
                hotelCode: hotelId,
            };

            setStoreSearchParams(storePayload);
        }
    }, [searchParamsParams, setStoreSearchParams, hotelId]);

    // Build back URL from stored search params
    const searchParams = useSearchStore((s) => s.searchParams);
    const backUrl = useMemo(() => {
        if (!searchParams) return '/hotel';

        const paramsArr: Record<string, string> = {
            name: searchParams.name,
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

    const handleShowCancellationPolicy = (room: HotelRoom) => {
        const roomName = room.Name && room.Name.length > 0 ? room.Name[0] : 'Room';
        setSelectedRoomName(roomName);
        setSelectedCancelPolicies(room.CancelPolicies || []);
        setCancellationModalOpen(true);
    };

    const handleCloseCancellationModal = () => {
        setCancellationModalOpen(false);
    };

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
        <>
            <div className="container pt-10 pb-5 bg-white sticky top-[60px] z-10">
                <SearchFormWrapper
                    initialDescription={searchParams?.name || ''}
                    initialCity={searchParams?.city || ''}
                    initialCountry={searchParams?.country || ''}
                    initialHotelCode={hotelId}
                    initialCheckIn={searchParams?.checkIn || ''}
                    initialCheckOut={searchParams?.checkOut || ''}
                    roomsData={searchParams?.roomData}
                />
            </div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 bg-[#fafafa]">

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
                    <p className="flex items-start gap-1.5 text-[#999999] text-[18px] leading-[22px]">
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
                        <div className="w-96 inline-flex flex-col justify-start items-start gap-2.5 mb-5">
                            <h2 className="text-neutral-950 text-[26px] leading-[30px] font-bold ">About Property</h2>
                            <div className="self-stretch inline-flex justify-start items-center gap-9">
                                <div className="flex justify-start items-center gap-2">
                                    <MapPin className="w-5 h-5 text-[#99A1AF]" />
                                    <p className="text-gray-600 text-base font-normal ">{hotel.CityName}</p>
                                </div>
                                <div className="w-40 h-6 flex justify-start items-center gap-2">
                                    <Star className="w-5 h-5 text-yellow-400" />
                                    <p className="text-neutral-950 text-base font-semibold">{hotel.HotelRating}</p>
                                </div>
                            </div>
                        </div>
                        {hotel.Description && (
                            <section className="mb-8">
                                <h3 className="text-neutral-950 text-[26px] leading-[30px] font-bold mb-5">Overview</h3>
                                <HotelDescription html={hotel.Description} />
                            </section>
                        )}

                        {/* Facilities */}
                        {hotel.HotelFacilities && hotel.HotelFacilities.length > 0 && (
                            <section className="mb-8">
                                <h3 className="text-neutral-950 text-[26px] leading-[30px] font-bold mb-5">Amenities</h3>
                                <FacilitiesGrid facilities={hotel.HotelFacilities} />
                            </section>
                        )}

                        {/* Attractions */}
                        {hotel.Attractions && Object.keys(hotel.Attractions).length > 0 && (
                            <section className="mb-8">
                                <h3 className="text-neutral-950 text-[26px] leading-[30px] font-bold mb-5">Nearby Attractions</h3>
                                <AttractionsList attractions={hotel.Attractions} />
                            </section>
                        )}

                        {/* Rooms List Integration */}
                        {hotel && (
                            <section className="mb-8">
                                <h3 className="text-neutral-950 text-[26px] leading-[30px] font-bold mb-5">Room Types</h3>
                                <RoomList
                                    hotelCode={hotelId}
                                    hotelDetails={hotel}
                                    selectedRoom={selectedRoom}
                                    onRoomSelect={handleRoomSelect}
                                    onRoomsLoaded={handleRoomsLoaded}
                                    onShowCancellationPolicy={handleShowCancellationPolicy}
                                    onLoadingChange={handleRoomListLoadingChange}
                                />
                            </section>
                        )}

                        {/* Hotel Location Map */}
                        {hotel.Latitude && hotel.Longitude && (
                            <section className="mb-8">
                                <h3 className="text-neutral-950 text-[26px] leading-[30px] font-bold mb-5">Location</h3>
                                <GoogleMap
                                    latitude={Number(hotel.Latitude)}
                                    longitude={Number(hotel.Longitude)}
                                    zoom={15}
                                />
                            </section>
                        )}

                        {/* Cancellation Policy Modal */}
                        <CancellationPolicyModal
                            isOpen={cancellationModalOpen}
                            onClose={handleCloseCancellationModal}
                            roomName={selectedRoomName}
                            cancelPolicies={selectedCancelPolicies}
                        />
                    </div>

                    {/* Right Column */}
                    <div className="w-full lg:w-80 xl:w-96 flex-shrink-0 lg:sticky lg:top-50 self-start">
                        {selectedRoom && <InfoCard hotel={hotel} searchParams={searchParams} selectedRoom={selectedRoom} isLoading={isRoomListLoading} />}
                    </div>
                </div>
            </div>
        </>
    );
};

export default HotelDetailPage;
