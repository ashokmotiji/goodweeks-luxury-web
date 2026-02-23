import { Metadata } from 'next';
import Image from 'next/image';
import { getReviewsPage } from '@/services/review.service';
import { buildMetadata } from '@/components/common/SEO';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import ErrorState from '@/components/common/ErrorState';
import { getStarRating, formatDate } from '@/lib/helpers';

export async function generateMetadata(): Promise<Metadata> {
    try {
        const data = await getReviewsPage();
        return buildMetadata(data.seo, '/reviews');
    } catch {
        return { title: 'Reviews' };
    }
}

export default async function ReviewsPage() {
    try {
        const data = await getReviewsPage();

        return (
            <>
                <div className="bg-bg-dark text-inverse py-16 md:py-24 text-center">
                    <Container>
                        <h1 className="text-4xl font-bold text-inverse mb-2">
                            {data.title || 'Reviews'}
                        </h1>
                        {data.description && (
                            <p className="text-lg text-inverse/70 max-w-[580px] mx-auto">
                                {data.description}
                            </p>
                        )}
                    </Container>
                </div>

                <Section>
                    <Container>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {data.reviews.map((review) => (
                                <div
                                    key={review.id}
                                    className="bg-bg border border-border-default rounded-xl p-6 lg:p-8 transition-all duration-250 hover:shadow-card"
                                >
                                    {/* Header */}
                                    <div className="flex items-center gap-4 mb-4">
                                        {review.avatar && (
                                            <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 bg-bg-alt">
                                                <Image
                                                    src={review.avatar}
                                                    alt={review.author}
                                                    width={48}
                                                    height={48}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        )}
                                        <div>
                                            <div className="text-[0.9375rem] font-semibold text-secondary">
                                                {review.author}
                                            </div>
                                            {(review.role || review.company) && (
                                                <div className="text-[0.8125rem] text-muted">
                                                    {review.role}
                                                    {review.role && review.company ? ' at ' : ''}
                                                    {review.company}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Rating */}
                                    <div className="text-accent text-base mb-2 tracking-widest">
                                        {getStarRating(review.rating)}
                                    </div>

                                    {/* Content */}
                                    <p className="text-[0.9375rem] text-text-default leading-relaxed">
                                        {review.content}
                                    </p>

                                    {/* Date */}
                                    <div className="mt-4 text-[0.8125rem] text-muted">
                                        {formatDate(review.date)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Container>
                </Section>
            </>
        );
    } catch {
        return (
            <ErrorState
                title="Unable to load reviews"
                message="Reviews could not be loaded. Please try again later."
            />
        );
    }
}
