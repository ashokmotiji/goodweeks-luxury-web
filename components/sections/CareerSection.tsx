import Link from 'next/link';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { Job } from '@/types/job.types';

interface CareerSectionProps {
    title: string;
    subtitle?: string;
    jobs: Job[];
}

export default function CareerSection({ title, subtitle, jobs }: CareerSectionProps) {
    return (
        <Section background="alt">
            <Container>
                {title && (
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-secondary mb-2">{title}</h2>
                        {subtitle && (
                            <p className="text-lg text-muted max-w-[600px] mx-auto">{subtitle}</p>
                        )}
                    </div>
                )}
                <div className="flex flex-col gap-4">
                    {jobs.map((job) => (
                        <Link
                            key={job.id}
                            href={`/jobs/${job.slug}`}
                            className="flex items-center justify-between px-6 lg:px-8 py-5 bg-bg border border-border-default rounded-xl transition-all duration-250 hover:border-primary-light hover:shadow-card hover:translate-x-1 no-underline text-inherit"
                        >
                            <div>
                                <h3 className="text-[1.0625rem] font-bold text-secondary mb-1">{job.title}</h3>
                                <div className="flex gap-2 text-sm text-muted flex-wrap">
                                    <span>{job.department}</span>
                                    <span className="text-border-dark">•</span>
                                    <span>{job.location}</span>
                                    <span className="text-border-dark">•</span>
                                    <span>{job.type}</span>
                                </div>
                            </div>
                            <span className="text-xl text-primary shrink-0">→</span>
                        </Link>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
