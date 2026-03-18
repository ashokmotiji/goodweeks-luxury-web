"use client";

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

export default DetailSkeleton;
