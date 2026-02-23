import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import Section from '@/components/ui/Section';
import { Service } from '@/types/service.types';

interface ServicesSectionProps {
    title: string;
    subtitle?: string;
    services: Service[];
}

export default function ServicesSection({ title, subtitle, services }: ServicesSectionProps) {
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
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service) => (
                        <Card
                            key={service.id}
                            title={service.title}
                            description={service.description}
                            image={service.image}
                        >
                            {service.features && service.features.length > 0 && (
                                <ul className="mt-4 pl-4 list-disc">
                                    {service.features.map((feature, index) => (
                                        <li key={index} className="text-sm text-muted mb-1">
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </Card>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
