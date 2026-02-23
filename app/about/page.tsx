// 'use client'
import { Metadata } from 'next';
import Image from 'next/image';
import { getAboutPage } from '@/services/page.service';
import { buildMetadata } from '@/components/common/SEO';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import ErrorState from '@/components/common/ErrorState';

export const dynamic = "force-dynamic"; // Force SSR (no cache)

export async function generateMetadata(): Promise<Metadata> {
    try {
        const data = await getAboutPage();
        return buildMetadata(data.seo, '/about');
    } catch {
        return { title: 'About Us' };
    }
}

export default async function AboutPage() {
    try {
        const data = await getAboutPage();

        // Format time nicely if description contains ISO time
        const formatTime = (timeString?: string) => {
            if (!timeString) return '';
            const date = new Date(timeString);
            return new Intl.DateTimeFormat('en-IN', {
                dateStyle: 'full',
                timeStyle: 'long',
            }).format(date);
        };

        return (
            <>
                {/* Hero Section */}
                <div className="bg-bg-dark text-inverse py-16 md:py-24 text-center">
                    <Container>
                        <h1 className="text-4xl font-bold mb-4">
                            {data.seo.title || 'About Us'}
                        </h1>
                        {data.seo.description && (
                            <p className="text-lg text-inverse/70 max-w-[580px] mx-auto">
                                {data.seo.description}
                            </p>
                        )}

                        {/* Highlighted SSR Time Badge */}
                        <div className="mt-8 inline-block bg-primary/10 text-primary px-6 py-3 rounded-xl text-sm font-medium shadow">
                            Server Generated At:{" "}
                            {formatTime(data.sections[0]?.description)}
                        </div>
                    </Container>
                </div>

                {/* Sections */}
                {data.sections.map((section) => (
                    <Section key={section.id}>
                        <Container>
                            <div className="text-center mb-12">
                                <h2 className="text-3xl font-bold text-secondary mb-2">
                                    {section.title}
                                </h2>
                                {section.subtitle && (
                                    <p className="text-lg text-muted max-w-[600px] mx-auto">
                                        {section.subtitle}
                                    </p>
                                )}
                            </div>

                            {section.image && (
                                <div className="mb-8 rounded-xl overflow-hidden shadow-md">
                                    <Image
                                        src={section.image}
                                        alt={section.title}
                                        width={1200}
                                        height={500}
                                        className="w-full h-auto object-cover"
                                    />
                                </div>
                            )}

                            {section.description && (
                                <div className="max-w-[700px] mx-auto text-center">
                                    <p className="leading-relaxed text-muted text-lg">
                                        {formatTime(section.description)}
                                    </p>
                                </div>
                            )}
                        </Container>
                    </Section>
                ))}
            </>
        );
    } catch {
        return (
            <ErrorState
                title="Unable to load page"
                message="The about page content could not be loaded. Please try again later."
            />
        );
    }
}
