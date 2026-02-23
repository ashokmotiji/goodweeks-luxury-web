import { Metadata } from 'next';
import { getCareersPage } from '@/services/job.service';
import { buildMetadata } from '@/components/common/SEO';
import Container from '@/components/ui/Container';
import CareerSection from '@/components/sections/CareerSection';
import ErrorState from '@/components/common/ErrorState';

export async function generateMetadata(): Promise<Metadata> {
    try {
        const data = await getCareersPage();
        return buildMetadata(data.seo, '/careers');
    } catch {
        return { title: 'Careers' };
    }
}

export default async function CareersPage() {
    try {
        const data = await getCareersPage();

        return (
            <>
                <div className="bg-bg-dark text-inverse py-16 md:py-24 text-center">
                    <Container>
                        <h1 className="text-4xl font-bold text-inverse mb-2">
                            {data.title || 'Careers'}
                        </h1>
                        {data.description && (
                            <p className="text-lg text-inverse/70 max-w-[580px] mx-auto">
                                {data.description}
                            </p>
                        )}
                    </Container>
                </div>

                <CareerSection title="" subtitle={data.subtitle} jobs={data.jobs} />
            </>
        );
    } catch {
        return (
            <ErrorState
                title="Unable to load careers"
                message="Our careers page could not be loaded. Please try again later."
            />
        );
    }
}
