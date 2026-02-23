import { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getJobBySlug } from '@/services/job.service';
import { buildMetadata } from '@/components/common/SEO';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import ErrorState from '@/components/common/ErrorState';
import { formatDate } from '@/lib/helpers';

interface JobPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: JobPageProps): Promise<Metadata> {
    try {
        const { slug } = await params;
        const data = await getJobBySlug(slug);
        return buildMetadata(data.seo, `/jobs/${slug}`);
    } catch {
        return { title: 'Job Not Found' };
    }
}

export default async function JobDetailPage({ params }: JobPageProps) {
    try {
        const { slug } = await params;
        const data = await getJobBySlug(slug);

        if (!data || !data.job) {
            notFound();
        }

        const { job } = data;

        return (
            <>
                {/* Page header */}
                <div className="bg-bg-dark text-inverse py-16 md:py-24 text-center">
                    <Container>
                        <h1 className="text-4xl font-bold text-inverse mb-2">{job.title}</h1>
                        <p className="text-lg text-inverse/70">
                            {job.department} · {job.location} · {job.type}
                        </p>
                    </Container>
                </div>

                {/* Job detail */}
                <section className="py-12 md:py-16">
                    <Container narrow>
                        {/* Image */}
                        {job.image && (
                            <div className="mb-10 rounded-xl overflow-hidden">
                                <Image
                                    src={job.image}
                                    alt={job.title}
                                    width={800}
                                    height={400}
                                    className="w-full h-auto object-cover"
                                />
                            </div>
                        )}

                        {/* Meta */}
                        <div className="mb-10 pb-8 border-b border-border-default">
                            <div className="flex gap-6 flex-wrap text-[0.9375rem] text-muted">
                                <span className="flex items-center gap-1">📍 {job.location}</span>
                                <span className="flex items-center gap-1">💼 {job.type}</span>
                                <span className="flex items-center gap-1">🏢 {job.department}</span>
                                {job.salary && (
                                    <span className="flex items-center gap-1">💰 {job.salary}</span>
                                )}
                                <span className="flex items-center gap-1">📅 Posted {formatDate(job.postedAt)}</span>
                                {job.closingDate && (
                                    <span className="flex items-center gap-1">⏳ Closes {formatDate(job.closingDate)}</span>
                                )}
                            </div>
                        </div>

                        {/* Description */}
                        <div className="mb-10">
                            <h3 className="text-xl font-bold text-secondary mb-4">Description</h3>
                            <p className="text-[0.9375rem] text-text-default leading-relaxed">{job.description}</p>
                        </div>

                        {/* Requirements */}
                        {job.requirements.length > 0 && (
                            <div className="mb-10">
                                <h3 className="text-xl font-bold text-secondary mb-4">Requirements</h3>
                                <ul className="list-disc pl-6 space-y-2">
                                    {job.requirements.map((req, i) => (
                                        <li key={i} className="text-[0.9375rem] text-text-default leading-relaxed">
                                            {req}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Responsibilities */}
                        {job.responsibilities.length > 0 && (
                            <div className="mb-10">
                                <h3 className="text-xl font-bold text-secondary mb-4">Responsibilities</h3>
                                <ul className="list-disc pl-6 space-y-2">
                                    {job.responsibilities.map((resp, i) => (
                                        <li key={i} className="text-[0.9375rem] text-text-default leading-relaxed">
                                            {resp}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* CTA */}
                        <div className="mt-10">
                            <Button variant="primary" size="lg" href="/contact">
                                Apply Now
                            </Button>
                        </div>
                    </Container>
                </section>
            </>
        );
    } catch {
        return (
            <ErrorState
                title="Unable to load job"
                message="This job posting could not be loaded. Please try again later."
            />
        );
    }
}
